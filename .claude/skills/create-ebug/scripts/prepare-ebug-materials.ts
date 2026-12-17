#!/usr/bin/env node
import childProcess from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { parse } from "yaml";
import { cropImage, renderAnnotations } from "./annotation-renderer.ts";
import { prepareHumanDelivery, readHumanReport, type Attachment } from "./human-delivery.ts";

const DEFAULT_MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

type AnyRecord = Record<string, unknown>;
type EvidenceItem = {
  boxes?: unknown;
  filename?: unknown;
  highlightFilename?: unknown;
  path?: unknown;
  text?: unknown;
  caption?: unknown;
  crop?: unknown;
};

const EBUG_TARGET_KEYS = [
  "product",
  "productId",
  "project",
  "templateId",
  "version",
  "buildNo",
  "releaseLabel"
];

function usage(): string {
  return `Usage:
  node .codex/skills/create-ebug/scripts/prepare-ebug-materials.ts <config.json>
  node .codex/skills/create-ebug/scripts/prepare-ebug-materials.ts --config-json '<json>'

New QA: use deliveryFormat: "html-v1" and humanDelivery fields from
  .codex/skills/create-ebug/examples/human-delivery.config.sample.json
  (generates Summary-first Description, Evidence HTML and embedded For AI Markdown).
Unmarked configs retain individual-file delivery. See references/human-delivery.md.

Legacy individual-file config shape:
{
  "outputDir": ".scratch/create-ebug/my-bug",
  "ebugTarget": {
    "product": "MyEdit",
    "productId": "274",
    "project": "(23209)MyEdit 5.7.0 (2026 July)",
    "templateId": "23209",
    "version": "5.7.0",
    "buildNo": "07072225",
    "releaseLabel": "2026 July"
  },
  "featureName": "Cinematics Shorts",
  "verificationContract": {
    "specSource": "test-specs/features/example/feature.yaml",
    "preflightYaml": "test-cases/generated/example/example-suite-preflight.yaml",
    "testCases": [
      {
        "path": "test-cases/generated/example/TC-EXAMPLE-001.yaml",
        "claimIds": ["EXAMPLE-CLAIM-001"],
        "remoteScope": "exact",
        "reason": "Produces the reproduction published in this eBug"
      }
    ]
  },
  "shortDescription": "MyEdit 5.7.0 - [AIAgent]Cinematics Shorts: concise summary",
  "description": "Full eBug Description/Suggestion text",
  "actual": [
    {
      "path": "evidence/.../screenshot.png",
      "filename": "Actual_clear_name.jpg",
      "highlightFilename": "Highlight_clear_name.png",
      "boxes": [
        { "x": 780, "y": 115, "width": 370, "height": 260, "label": "RETURNS 404" }
      ]
    }
  ],
  "spec": [
    { "path": "test-specs/.../slide.jpg", "filename": "Spec_expected.jpg" },
    { "text": "Expected behavior text", "filename": "Spec_source_expected.txt" }
  ],
  "fixture": [
    { "path": "test-cases/.../fixtures/input.webp", "filename": "Fixture_reproduction_input.webp" }
  ],
  "maxAttachmentBytes": 5242880
}`;
}

function asRecord(value: unknown): AnyRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as AnyRecord) : {};
}

function arrayValue(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function requireString(record: AnyRecord, key: string): string {
  const value = typeof record[key] === "string" ? record[key].trim() : "";
  if (!value) throw new Error(`${key} is required`);
  return value;
}

function stringValue(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function requireEbugTarget(config: AnyRecord): AnyRecord {
  const record = asRecord(config.ebugTarget);
  const values: AnyRecord = {};
  for (const key of EBUG_TARGET_KEYS) {
    const value = typeof record[key] === "string" ? record[key].trim() : "";
    if (!value) throw new Error(`ebugTarget.${key} is required`);
    if (value) values[key] = value;
  }
  return values;
}

// MyEdit source tags: [AIAgent] runner bugs, [AIFound] AI exploratory testing,
// [Manual] QA manual testing filed manually. [AIAgent] is the default.
const SOURCE_TAGS = ["[AIAgent]", "[AIFound]", "[Manual]"] as const;
function sourceTag(ebugTarget: AnyRecord, shortDescription: string): string {
  const head = `${stringValue(ebugTarget.product)} ${stringValue(ebugTarget.version)} - `;
  return SOURCE_TAGS.find(tag => shortDescription.startsWith(`${head}${tag}`)) ?? "[AIAgent]";
}

function buildShortDescriptionPrefix(ebugTarget: AnyRecord, featureName: string, shortDescription = ""): string {
  const product = stringValue(ebugTarget.product);
  if (!product) throw new Error("ebugTarget.product is required to build shortDescriptionPrefix");
  const version = stringValue(ebugTarget.version);
  if (!version) throw new Error("ebugTarget.version is required to build shortDescriptionPrefix");
  return /^(MyEdit|MyEdit Biz)$/i.test(product)
    ? `${product} ${version} - ${sourceTag(ebugTarget, shortDescription)}${featureName}:`
    : `${product} - ${version} [Agent Filed] ${featureName} :`;
}

function normalizeVerificationContract(value: unknown): AnyRecord | undefined {
  const contract = asRecord(value);
  if (!Object.keys(contract).length) return undefined;
  const specSource = requireString(contract, "specSource");
  const preflightYaml = requireString(contract, "preflightYaml");
  for (const [key, filePath] of [["specSource", specSource], ["preflightYaml", preflightYaml]]) {
    if (path.isAbsolute(filePath) || filePath.split(path.sep).includes("..")) {
      throw new Error(`verificationContract.${key} must be a safe repository-relative path`);
    }
    ensureFile(path.resolve(filePath));
  }
  const cases = arrayValue(contract.testCases).map((rawCase, index) => {
    const item = asRecord(rawCase);
    const testCasePath = requireString(item, "path");
    if (path.isAbsolute(testCasePath) || testCasePath.split(path.sep).includes("..")) {
      throw new Error(`verificationContract.testCases[${index}].path must be repository-relative`);
    }
    ensureFile(path.resolve(testCasePath));
    const claimIds = arrayValue(item.claimIds).map(stringValue).filter(Boolean);
    if (!claimIds.length) throw new Error(`verificationContract.testCases[${index}].claimIds is required`);
    const remoteScope = stringValue(item.remoteScope) || "exact";
    if (remoteScope !== "exact" && remoteScope !== "related_only") {
      throw new Error(`verificationContract.testCases[${index}].remoteScope must be exact or related_only`);
    }
    const yaml = asRecord(parse(fs.readFileSync(testCasePath, "utf8")));
    const declaredClaims = new Set(
      arrayValue(yaml.claims).map((claim) => stringValue(asRecord(claim).id)).filter(Boolean)
    );
    for (const claimId of claimIds) {
      if (!declaredClaims.has(claimId)) throw new Error(`${claimId} is not declared by ${testCasePath}`);
    }
    return {
      path: testCasePath,
      claimIds,
      remoteScope,
      reason: requireString(item, "reason")
    };
  });
  if (!cases.length) throw new Error("verificationContract.testCases is required");
  if (!cases.some((item) => item.remoteScope === "exact")) {
    throw new Error("verificationContract requires at least one exact remote-scope Test Case");
  }
  const normalized: AnyRecord = { specSource, preflightYaml, testCases: cases };
  for (const key of ["collectionProfile", "executionProfile", "actionAuthorizations"]) {
    if (Object.keys(asRecord(contract[key])).length) normalized[key] = contract[key];
  }
  return normalized;
}

function readableFilename(value: unknown, fallback: string, tagged = false): string {
  const raw = (typeof value === "string" && value.trim()) || fallback;
  return raw.replace(/[\\/]/g, "_").replace(tagged ? /[^A-Za-z0-9._\[\] -]/g : /[^A-Za-z0-9._-]/g, "_");
}

function fileStem(filePath: string): string {
  return path.basename(filePath).replace(/\.[^.]+$/, "");
}

function ensureFile(filePath: string): void {
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    throw new Error(`File not found: ${filePath}`);
  }
}

function ensureAttachmentSize(filePath: string, maxAttachmentBytes: number): number {
  const size = fs.statSync(filePath).size;
  if (size > maxAttachmentBytes) {
    throw new Error(`${path.basename(filePath)} is ${size} bytes and exceeds the per-file limit of ${maxAttachmentBytes} bytes`);
  }
  return size;
}

function convertToPng(sourcePath: string, targetPath: string): void {
  if (fs.readFileSync(sourcePath).toString("hex", 0, 8) === "89504e470d0a1a0a") {
    fs.copyFileSync(sourcePath, targetPath);
    return;
  }
  if (process.platform === "darwin") {
    childProcess.execFileSync("/usr/bin/sips", ["-s", "format", "png", sourcePath, "--out", targetPath], {
      stdio: "ignore"
    });
    return;
  }
  childProcess.execFileSync("ffmpeg", ["-y", "-i", sourcePath, "-frames:v", "1", targetPath], {
    stdio: "ignore"
  });
}

async function annotateImage(sourcePath: string, targetPath: string, boxes: unknown[], tempDir: string): Promise<void> {
  const convertedPath = path.join(tempDir, `${fileStem(targetPath)}.png`);
  convertToPng(sourcePath, convertedPath);
  await renderAnnotations(convertedPath, targetPath, boxes);
}

function writeTextItem(item: EvidenceItem, outputDir: string, fallbackFilename: string, tagged = false): string {
  const filename = readableFilename(item.filename, fallbackFilename, tagged);
  const finalName = filename.toLowerCase().endsWith(".txt") ? filename : `${filename}.txt`;
  const target = path.join(outputDir, finalName);
  fs.writeFileSync(target, tagged ? String(item.text) : `${String(item.text).trim()}\n`, "utf8");
  return target;
}

function copyPathItem(item: EvidenceItem, outputDir: string, fallbackFilename: string, tagged = false): string {
  const source = path.resolve(requireString(asRecord(item), "path"));
  ensureFile(source);
  const target = path.join(outputDir, readableFilename(item.filename, fallbackFilename || path.basename(source), tagged));
  fs.copyFileSync(source, target);
  return target;
}

async function cropSpec(item: EvidenceItem, sourceCopy: string): Promise<Attachment> {
  const crop = asRecord(item.crop);
  const sourcePath = path.resolve(requireString(asRecord(item), "path"));
  if (!Object.keys(crop).length) return { group: "spec", path: sourceCopy, sourcePath, caption: stringValue(item.caption) };
  const { x, y, width, height } = crop;
  const requirementIds = arrayValue(crop.requirementIds).map(stringValue).filter(Boolean);
  if (crop.visuallyChecked !== true || !requirementIds.length) {
    throw new Error("Spec crop requires requirementIds and visuallyChecked: true from actual visual inspection");
  }
  if (![x, y, width, height].every(value => typeof value === "number" && Number.isInteger(value))) {
    throw new Error("Spec crop coordinates must be integers");
  }
  const [cx, cy, cw, ch] = [x, y, width, height] as number[];
  const croppedPath = path.join(path.dirname(sourceCopy), `[Spec] crop-${fileStem(sourceCopy)}.png`);
  await cropImage(sourceCopy, croppedPath, { x: cx, y: cy, width: cw, height: ch });
  return { group: "spec", path: croppedPath, sourcePath, originalPath: sourceCopy, requirementIds, crop: { x: cx, y: cy, width: cw, height: ch }, caption: stringValue(item.caption) || requirementIds.join(", ") };
}

function loadConfig(): unknown {
  const [first, second] = process.argv.slice(2);
  if (!first || first === "--help" || first === "-h") {
    process.stdout.write(`${usage()}\n`);
    process.exit(first ? 0 : 1);
  }
  if (first === "--config-json") {
    if (!second) throw new Error("--config-json requires a JSON string");
    return JSON.parse(second);
  }
  return JSON.parse(fs.readFileSync(first, "utf8"));
}

async function main(): Promise<void> {
  const config = asRecord(loadConfig());
  const outputDir = path.resolve(requireString(config, "outputDir"));
  const ebugTarget = requireEbugTarget(config);
  const featureName = requireString(config, "featureName");
  // Keep the user's reviewed title and description exactly; only require them to be non-empty.
  requireString(config, "shortDescription");
  const shortDescription = String(config.shortDescription);
  const shortDescriptionPrefix = config.writingContract === "ebug-writing"
    ? `${ebugTarget.product} ${ebugTarget.version} - ${sourceTag(ebugTarget, shortDescription)}`
    : buildShortDescriptionPrefix(ebugTarget, featureName, shortDescription);
  if (SOURCE_TAGS.filter(tag => shortDescription.includes(tag)).length > 1) {
    throw new Error("shortDescription must use exactly one source tag: [AIAgent], [AIFound] or [Manual]");
  }
  const deliveryFormat = stringValue(config.deliveryFormat) || "individual-v1";
  if (!["individual-v1", "html-v1"].includes(deliveryFormat)) throw new Error("deliveryFormat must be individual-v1 or html-v1");
  const htmlDelivery = deliveryFormat === "html-v1";
  const report = htmlDelivery ? readHumanReport(config.humanDelivery) : undefined;
  if (!htmlDelivery) requireString(config, "description");
  let description = htmlDelivery ? "" : String(config.description);
  if (htmlDelivery && config.description !== undefined) {
    throw new Error("html-v1 generates description from humanDelivery; remove the separate description field");
  }
  const verificationContract = normalizeVerificationContract(config.verificationContract);
  // Reviewed titles are preserved, but a prohibited legacy [Agent Filed] title is flagged for correction.
  const enforcePrefix = config.enforceLegacyPrefix === true || /\[Agent Filed\]/i.test(shortDescription);
  if (enforcePrefix && !shortDescription.startsWith(shortDescriptionPrefix)) {
    throw new Error(`shortDescription must start with shortDescriptionPrefix: ${shortDescriptionPrefix}`);
  }
  const recordings = htmlDelivery ? [] : arrayValue(config.recording);
  // Validate before cleaning: capture sources must survive material regeneration.
  for (const raw of recordings) {
    const source = path.resolve(requireString(asRecord(raw), "path"));
    const relative = path.relative(outputDir, source);
    if (!relative.startsWith("..") && !path.isAbsolute(relative)) {
      throw new Error("recording source must be outside outputDir to survive clean");
    }
    ensureFile(source);
    const probe = JSON.parse(childProcess.execFileSync("ffprobe", [
      "-v", "error", "-show_streams", "-show_format", "-of", "json", source
    ], { encoding: "utf8" }));
    if (!probe.streams?.some((stream: AnyRecord) => stream.codec_type === "video") ||
        !(Number(probe.format?.duration) > 0)) {
      throw new Error("recording must contain a playable video with positive duration");
    }
  }
  const clean = config.clean !== false;
  const maxAttachmentBytes = Number(config.maxAttachmentBytes) > 0
    ? Number(config.maxAttachmentBytes)
    : DEFAULT_MAX_ATTACHMENT_BYTES;

  // New revisions preserve prior review, approval and publication files.
  if (htmlDelivery && fs.existsSync(outputDir)) throw new Error("html-v1 requires a new outputDir; existing drafts are preserved");
  if (clean && !htmlDelivery) {
    const relative = path.relative(process.cwd(), outputDir);
    if (!relative || relative.startsWith(`..${path.sep}`) || relative === ".." || path.isAbsolute(relative)) {
      throw new Error("clean outputDir must resolve inside the current workspace, below its root");
    }
    fs.rmSync(outputDir, { recursive: true, force: true });
  }

  const expandedDir = path.join(outputDir, "expanded");
  const tempDir = path.join(outputDir, "tmp");
  const actualDir = path.join(expandedDir, "actual");
  const fixtureDir = path.join(expandedDir, "fixture");
  const highlightDir = path.join(expandedDir, "highlight");
  const specDir = path.join(expandedDir, "spec");
  const recordingDir = path.join(expandedDir, "recording");
  for (const dir of [actualDir, fixtureDir, highlightDir, specDir, tempDir]) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (recordings.length) fs.mkdirSync(recordingDir, { recursive: true });

  const recordingFiles = recordings.map((raw, index) => {
    const item = asRecord(raw) as EvidenceItem;
    const source = requireString(asRecord(item), "path");
    const filename = readableFilename(item.filename, `Repro_${index + 1}_${path.basename(source)}`);
    if (path.extname(filename).toLowerCase() !== path.extname(source).toLowerCase()) {
      throw new Error("recording filename must preserve the source video extension");
    }
    return copyPathItem({ ...item, filename }, recordingDir, filename);
  });

  const actualFiles: string[] = [];
  const fixtureFiles: string[] = [];
  const highlightFiles: string[] = [];
  const specFiles: string[] = [];
  const stagedAttachments: Attachment[] = [];

  for (const [index, rawItem] of arrayValue(config.actual).entries()) {
    const item = asRecord(rawItem) as EvidenceItem;
    const source = path.resolve(requireString(item, "path"));
    ensureFile(source);
    const actualFile = copyPathItem(item, actualDir, `Actual_${index + 1}_${path.basename(source)}`, htmlDelivery);
    actualFiles.push(actualFile);
    stagedAttachments.push({ group: "actual", path: actualFile, sourcePath: source });

    const boxes = arrayValue(item.boxes);
    if (!boxes.length) throw new Error(`actual[${index}].boxes is required to create highlight evidence`);
    const highlightFilename = readableFilename(
      item.highlightFilename,
      htmlDelivery ? `[Result] ${index + 1}-${fileStem(source)}.png` : `Highlight_${index + 1}_${fileStem(source)}.png`,
      htmlDelivery
    );
    const highlightFile = path.join(highlightDir, highlightFilename.toLowerCase().endsWith(".png")
      ? highlightFilename
      : `${highlightFilename}.png`);
    await annotateImage(source, highlightFile, boxes, tempDir);
    highlightFiles.push(highlightFile);
    stagedAttachments.push({ group: "highlight", path: highlightFile, originalPath: actualFile, sourcePath: source, caption: stringValue(item.caption) });
  }

  if (!actualFiles.length) throw new Error("actual evidence is required");
  if (!highlightFiles.length) throw new Error("highlight evidence is required");

  for (const [index, rawItem] of arrayValue(config.spec).entries()) {
    const item = asRecord(rawItem) as EvidenceItem;
    if (typeof item.text === "string" && item.text.trim()) {
      const specFile = writeTextItem(item, specDir, htmlDelivery ? `[Spec] source-${index + 1}.txt` : `Spec_source_${index + 1}.txt`, htmlDelivery);
      specFiles.push(specFile);
      stagedAttachments.push({ group: "spec", path: specFile, caption: stringValue(item.caption) });
    } else {
      const sourceCopy = copyPathItem(item, specDir, `${htmlDelivery ? "[Spec] " : "Spec_"}${index + 1}_${path.basename(String(item.path || "source"))}`, htmlDelivery);
      const specItem: Attachment = htmlDelivery ? await cropSpec(item, sourceCopy) : { group: "spec", path: sourceCopy };
      specFiles.push(specItem.path);
      stagedAttachments.push(specItem);
    }
  }
  if (!specFiles.length) throw new Error("spec evidence is required");

  for (const [index, rawItem] of arrayValue(config.fixture).entries()) {
    const item = asRecord(rawItem) as EvidenceItem;
    const source = path.resolve(requireString(item, "path"));
    ensureFile(source);
    const fixtureFile = copyPathItem(item, fixtureDir, `${htmlDelivery ? "[Source] " : "Fixture_"}${index + 1}_${path.basename(source)}`, htmlDelivery);
    fixtureFiles.push(fixtureFile);
    stagedAttachments.push({ group: "fixture", path: fixtureFile, sourcePath: source });
  }

  if (htmlDelivery) {
    for (const group of ["expected", "diagnostic", "recording"] as const) {
      const dir = path.join(expandedDir, group);
      for (const [index, rawItem] of arrayValue(config[group]).entries()) {
        fs.mkdirSync(dir, { recursive: true });
        const item = asRecord(rawItem) as EvidenceItem;
        const prefix = { expected: "Expected", diagnostic: "RD Log", recording: "Recording" }[group];
        const source = requireString(asRecord(item), "path");
        const file = copyPathItem(item, dir, `[${prefix}] ${index + 1}-${path.basename(source)}`, true);
        stagedAttachments.push({ group, path: file, sourcePath: path.resolve(source), caption: stringValue(item.caption) });
      }
    }
  } else if (["expected", "diagnostic"].some(key => arrayValue(config[key]).length)) {
    throw new Error("expected/diagnostic groups require deliveryFormat: html-v1");
  }
  const delivery = report ? prepareHumanDelivery(outputDir, shortDescription, report, stagedAttachments, verificationContract) : undefined;
  if (delivery) description = delivery.description;
  const uploadFiles = delivery?.uploadFiles ?? [
    ...recordingFiles.map((filePath) => ({ group: "recording", path: filePath })),
    ...highlightFiles.map((filePath) => ({ group: "highlight", path: filePath })),
    ...specFiles.map((filePath) => ({ group: "spec", path: filePath })),
    ...actualFiles.map((filePath) => ({ group: "actual", path: filePath })),
    ...fixtureFiles.map((filePath) => ({ group: "fixture", path: filePath }))
  ];
  const attachmentSizes = uploadFiles.map((item) => ({
    group: item.group,
    path: item.path,
    bytes: ensureAttachmentSize(item.path, maxAttachmentBytes)
  }));

  fs.writeFileSync(
    path.join(outputDir, "ebug-draft.md"),
    `Short Description:\n${shortDescription}\n\nDescription/Suggestion:\n${description}\n`,
    "utf8"
  );

  const manifest = {
    ebugTarget,
    featureName,
    ...(verificationContract ? { verificationContract } : {}),
    shortDescriptionPrefix,
    shortDescription,
    description,
    ...(delivery ? {
      deliveryFormat,
      descriptionLayout: "qa-v3",
      humanDelivery: delivery.humanDelivery,
      sourceAttachments: delivery.sourceAttachments,
      embeddedAttachments: delivery.embeddedAttachments
    } : {}),
    uploadFiles,
    attachmentSizes,
    maxAttachmentBytes,
    expanded: {
      ...(recordingFiles.length ? { recording: recordingDir } : {}),
      actual: actualDir,
      fixture: fixtureDir,
      highlight: highlightDir,
      spec: specDir
    },
    counts: {
      recording: recordingFiles.length,
      actual: actualFiles.length,
      fixture: fixtureFiles.length,
      highlight: highlightFiles.length,
      spec: specFiles.length
    }
  };
  fs.writeFileSync(path.join(outputDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  fs.rmSync(tempDir, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify({ outputDir, ...manifest }, null, 2)}\n`);
}

try {
  await main();
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.stderr.write(`${usage()}\n`);
  process.exit(1);
}
