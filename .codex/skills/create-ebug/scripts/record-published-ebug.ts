#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { verifyHumanDelivery } from "./human-delivery.ts";

type AnyRecord = Record<string, unknown>;

const DEFAULT_BUG_URL_PREFIX = "https://ecl.cyberlink.com/Ebug/eBugHandle/HandleMainEbug2.asp?BugCode=";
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
  node .codex/skills/create-ebug/scripts/record-published-ebug.ts <config.json>
  node .codex/skills/create-ebug/scripts/record-published-ebug.ts --config-json '<json>'

Config shape:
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
  "bugCode": "MYE260707-0017",
  "bugUrl": "https://ecl.cyberlink.com/Ebug/eBugHandle/HandleMainEbug2.asp?BugCode=MYE260707-0017",
  "publishedAt": "2026-07-08 21:30 Asia/Taipei",
  "publishedBy": "ISAAC_LIN",
  "severity": "Must Fix",
  "publishVerification": {
    "workflowState": "RD Fixing",
    "statusLog": "NewCreated - RD"
  }
}`;
}

function asRecord(value: unknown): AnyRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as AnyRecord) : {};
}

function stringValue(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function requireString(record: AnyRecord, key: string): string {
  const value = stringValue(record[key]);
  if (!value) throw new Error(`${key} is required`);
  return value;
}

function targetValue(config: AnyRecord, manifest: AnyRecord, key: string): string {
  const configTarget = asRecord(config.ebugTarget);
  const manifestTarget = asRecord(manifest.ebugTarget);
  const value = stringValue(configTarget[key]) || stringValue(config[key]) || stringValue(manifestTarget[key]);
  if (!value) throw new Error(`ebugTarget.${key} is required`);
  return value;
}

function ebugTargetFromInputs(config: AnyRecord, manifest: AnyRecord): AnyRecord {
  return Object.fromEntries(EBUG_TARGET_KEYS.map((key) => [key, targetValue(config, manifest, key)]));
}

function inputValue(config: AnyRecord, manifest: AnyRecord, key: string): string {
  const value = stringValue(config[key]) || stringValue(manifest[key]);
  if (!value) throw new Error(`${key} is required`);
  return value;
}

// Keep the filed title's source tag: [AIAgent] (runner), [AIFound] (AI exploratory)
// or [Manual] (QA manual testing filed manually).
function buildShortDescriptionPrefix(ebugTarget: AnyRecord, featureName: string, shortDescription = ""): string {
  const product = stringValue(ebugTarget.product);
  if (!product) throw new Error("ebugTarget.product is required to build shortDescriptionPrefix");
  const version = stringValue(ebugTarget.version);
  if (!version) throw new Error("ebugTarget.version is required to build shortDescriptionPrefix");
  const tag = ["[AIAgent]", "[AIFound]", "[Manual]"].find(candidate => shortDescription.startsWith(`${product} ${version} - ${candidate}`)) ?? "[AIAgent]";
  return /^(MyEdit|MyEdit Biz)$/i.test(product)
    ? `${product} ${version} - ${tag}${featureName}:`
    : `${product} - ${version} [Agent Filed] ${featureName} :`;
}

function booleanValue(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function stringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  const items = value.map((item) => stringValue(item)).filter(Boolean);
  return items;
}

function formatTaipei(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    day: "2-digit",
    hour: "2-digit",
    hour12: false,
    minute: "2-digit",
    month: "2-digit",
    timeZone: "Asia/Taipei",
    year: "numeric"
  }).formatToParts(date);
  const byType = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${byType.year}-${byType.month}-${byType.day} ${byType.hour}:${byType.minute} Asia/Taipei`;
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

function readJsonFile(filePath: string): AnyRecord {
  if (!fs.existsSync(filePath)) throw new Error(`File not found: ${filePath}`);
  return asRecord(JSON.parse(fs.readFileSync(filePath, "utf8")));
}

function basenameFromManifestPath(value: unknown): string {
  const filePath = stringValue(value);
  return filePath ? path.basename(filePath) : "";
}

function uploadedAttachmentNames(manifest: AnyRecord): string[] {
  const uploadFiles = Array.isArray(manifest.uploadFiles) ? manifest.uploadFiles : [];
  return uploadFiles
    .map((item) => basenameFromManifestPath(asRecord(item).path))
    .filter(Boolean);
}

function markdownList(items: string[]): string {
  return items.length ? items.map((item) => `- \`${item}\``).join("\n") : "- Not recorded";
}

function buildPublishedMarkdown(manifest: AnyRecord, ebug: AnyRecord, attachmentNames: string[]): string {
  const shortDescription = stringValue(manifest.shortDescription) || "Not recorded";
  const publishVerification = Object.keys(asRecord(ebug.publishVerification)).length
    ? asRecord(ebug.publishVerification)
    : asRecord(ebug.verification);
  const statusActions = stringArray(publishVerification.statusActionsVisible, []);
  const localEvidence = [
    "`ebug-draft.md`: source short description and description/suggestion text.",
    "`manifest.json`: machine-readable attachment and eBug metadata.",
    "`expanded/highlight/`: reviewed annotated screenshots.",
    "`expanded/spec/`: expected behavior screenshots and source text.",
    "`expanded/actual/`: original actual screenshots.",
    "`expanded/fixture/`: test input files required to reproduce the issue, when applicable."
  ];
  if (manifest.deliveryFormat === "html-v1") {
    localEvidence.push(
      "`delivery/`: Evidence HTML and its embedded For AI Markdown; only the HTML is uploaded directly.",
      "`manifest.json.embeddedAttachments`: image/Markdown members retained locally and embedded in the uploaded HTML.",
      "`manifest.json.sourceAttachments`: prepared source files, crop provenance and SHA256 values."
    );
  }

  return `# Published eBug

BugCode: \`${ebug.bugCode}\`

URL: ${ebug.bugUrl}

Status: \`${ebug.status}\`

Published at: \`${ebug.publishedAt}\`

Published by: \`${ebug.publishedBy}\`

Workflow state: \`${publishVerification.workflowState}\`

## Summary

Short Description:
\`${shortDescription}\`

Short Description prefix: \`${ebug.shortDescriptionPrefix}\`

Feature: \`${ebug.featureName}\`

Product: \`${ebug.product}\`

Project: \`${ebug.project}\`

Product ID: \`${ebug.productId}\`

Template ID: \`${ebug.templateId}\`

Version: \`${ebug.version}\`

Build No: \`${ebug.buildNo}\`

Release: \`${ebug.releaseLabel}\`

Severity: \`${ebug.severity}\`

Priority(RD): \`${ebug.priorityRD}\`

## Publish Verification

- Detail page opened: ${publishVerification.detailPageOpened === true ? "Observed" : "Not captured"} for \`${ebug.bugCode}\`.
- Status actions: ${statusActions.length ? statusActions.map((item) => `\`${item}\``).join(", ") : "Not visible in the captured detail page"}.
- Upload File section: ${publishVerification.uploadFileSectionVisible === true ? "Observed" : "Not captured"}. Expected attachments: ${publishVerification.allExpectedAttachmentsVisible === true ? "All observed" : "Not confirmed"}.
- Status Log: \`${publishVerification.statusLog}\`.
- Workflow state: \`${publishVerification.workflowState}\`.

## Uploaded Attachments

${markdownList(attachmentNames)}

## Local Evidence

${localEvidence.map((item) => `- ${item}`).join("\n")}
`;
}

function main(): void {
  const config = asRecord(loadConfig());
  const outputDir = path.resolve(requireString(config, "outputDir"));
  const bugCode = requireString(config, "bugCode");
  if (!/^[A-Z]{2,}\d{6}(?:-|P)\d{4,}$/i.test(bugCode)) {
    throw new Error(`bugCode does not match expected eBug format: ${bugCode}`);
  }

  const manifestPath = path.join(outputDir, "manifest.json");
  const manifest = readJsonFile(manifestPath);
  verifyHumanDelivery(manifest);
  const ebugTarget = ebugTargetFromInputs(config, manifest);
  const featureName = inputValue(config, manifest, "featureName");
  const shortDescriptionPrefix = stringValue(manifest.shortDescriptionPrefix)
    || buildShortDescriptionPrefix(ebugTarget, featureName, stringValue(manifest.shortDescription));
  const publishVerificationInput = Object.keys(asRecord(config.publishVerification)).length
    ? asRecord(config.publishVerification)
    : asRecord(config.verification);
  const previousEbug = asRecord(manifest.ebug);
  const previousPublishVerification = Object.keys(asRecord(previousEbug.publishVerification)).length
    ? asRecord(previousEbug.publishVerification)
    : asRecord(previousEbug.verification);
  const previousObservations = stringValue(previousEbug.bugCode).toUpperCase() === bugCode.toUpperCase()
    ? previousPublishVerification
    : {};
  const statusActionsVisible = stringArray(
    publishVerificationInput.statusActionsVisible ?? config.statusActionsVisible ?? previousObservations.statusActionsVisible,
    []
  );
  const statusLog = stringValue(publishVerificationInput.statusLog)
    || stringValue(config.statusLog)
    || stringValue(previousObservations.statusLog)
    || "Not captured";
  const workflowState = stringValue(publishVerificationInput.workflowState)
    || stringValue(config.workflowState)
    || stringValue(previousObservations.workflowState)
    || "Not captured";

  const ebug = {
    ...previousEbug,
    status: stringValue(config.status) || "created",
    bugCode: bugCode.toUpperCase(),
    bugUrl: stringValue(config.bugUrl) || `${DEFAULT_BUG_URL_PREFIX}${bugCode.toUpperCase()}`,
    publishedAt: stringValue(config.publishedAt) || formatTaipei(new Date()),
    publishedBy: stringValue(config.publishedBy) || stringValue(config.userName) || "unknown",
    featureName,
    shortDescriptionPrefix,
    product: ebugTarget.product,
    productId: ebugTarget.productId,
    project: ebugTarget.project,
    templateId: ebugTarget.templateId,
    version: ebugTarget.version,
    buildNo: ebugTarget.buildNo,
    releaseLabel: ebugTarget.releaseLabel,
    severity: stringValue(config.severity)
      || (stringValue(ebugTarget.product).toLowerCase() === "powerdirector" ? "2 Major" : "Must Fix"),
    priorityRD: stringValue(config.priorityRD) || (/^(MyEdit|MyEdit Biz)$/i.test(stringValue(ebugTarget.product)) ? "Must Fix" : "N/A"),
    publishVerification: {
      ...previousPublishVerification,
      detailPageOpened: booleanValue(publishVerificationInput.detailPageOpened, previousObservations.detailPageOpened === true),
      bugCodeVisible: booleanValue(publishVerificationInput.bugCodeVisible, previousObservations.bugCodeVisible === true),
      statusActionsVisible,
      uploadFileSectionVisible: booleanValue(publishVerificationInput.uploadFileSectionVisible, previousObservations.uploadFileSectionVisible === true),
      allExpectedAttachmentsVisible: booleanValue(publishVerificationInput.allExpectedAttachmentsVisible, previousObservations.allExpectedAttachmentsVisible === true),
      statusLog,
      workflowState
    }
  };

  const attachmentNames = uploadedAttachmentNames(manifest);
  const updatedManifest = { ...manifest, ebugTarget, featureName, shortDescriptionPrefix, ebug };
  fs.writeFileSync(manifestPath, `${JSON.stringify(updatedManifest, null, 2)}\n`, "utf8");
  fs.writeFileSync(
    path.join(outputDir, "published-ebug.md"),
    buildPublishedMarkdown(updatedManifest, ebug, attachmentNames),
    "utf8"
  );

  process.stdout.write(`${JSON.stringify({ outputDir, ebug, attachmentNames }, null, 2)}\n`);
}

try {
  main();
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.stderr.write(`${usage()}\n`);
  process.exit(1);
}
