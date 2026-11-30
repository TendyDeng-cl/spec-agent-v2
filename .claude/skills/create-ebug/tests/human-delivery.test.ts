import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtemp, readFile, rm, writeFile, mkdir, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import zlib from "node:zlib";
import test from "node:test";
import { readHumanReport, sha256, verifyHumanDelivery } from "../scripts/human-delivery.ts";

const require = createRequire(import.meta.url);
const skillDir = path.resolve(".codex/skills/create-ebug");

function png(): Buffer {
  function chunk(type: string, bytes: Buffer): Buffer {
    const size = Buffer.alloc(4);
    size.writeUInt32BE(bytes.length);
    const body = Buffer.concat([Buffer.from(type), bytes]);
    let crc = 0xffffffff;
    for (const value of body) {
      crc ^= value;
      for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
    const checksum = Buffer.alloc(4);
    checksum.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
    return Buffer.concat([size, body, checksum]);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(320, 0);
  header.writeUInt32BE(180, 4);
  header[8] = 8;
  header[9] = 6;
  const rows = Buffer.alloc(180 * (320 * 4 + 1), 245);
  for (let y = 0; y < 180; y++) {
    rows[y * (320 * 4 + 1)] = 0;
    for (let x = 0; x < 320; x++) {
      const pos = y * (320 * 4 + 1) + 1 + x * 4;
      rows[pos + 3] = 255;
      if (x >= 40 && x < 120 && y >= 70 && y < 120) {
        rows[pos] = 32; rows[pos + 1] = 90; rows[pos + 2] = 180;
      }
    }
  }
  return Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", header), chunk("IDAT", zlib.deflateSync(rows)), chunk("IEND", Buffer.alloc(0))]);
}

function run(root: string, script: string, config: unknown) {
  return spawnSync(process.execPath, [path.join(skillDir, "scripts", script), "--config-json", JSON.stringify(config)], {
    cwd: root, encoding: "utf8", maxBuffer: 1024 * 1024
  });
}

async function setup(t: { after: (callback: () => Promise<void>) => void }) {
  const root = await mkdtemp(path.join(os.tmpdir(), "create-ebug-delivery-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(path.join(root, "screenshot.png"), png());
  await writeFile(path.join(root, "input.pds"), "synthetic project\r\n\x00");
  await writeFile(path.join(root, "incident.log"), "synthetic diagnostics\r\n");
  await writeFile(path.join(root, "original.mkv"), "synthetic recording bytes");
  const sample = JSON.parse(await readFile(path.join(skillDir, "examples/human-delivery.config.sample.json"), "utf8"));
  const config = {
    ...sample, outputDir: path.join(root, "new-output"),
    humanDelivery: { ...sample.humanDelivery, environment: "Synthetic build 1.2.3\r\nWindows synthetic\r\nGPU: test", technicalNotes: "Synthetic-only. <script>not executable</script>" },
    actual: [{ path: "screenshot.png", caption: "Synthetic <actual> & image", boxes: [{ x: 35, y: 65, width: 90, height: 60, label: "BUTTON" }] }],
    spec: [{ path: "screenshot.png", filename: "[Spec] requirement.png", crop: { x: 20, y: 50, width: 130, height: 90, requirementIds: ["SYNTHETIC-001"], visuallyChecked: true } }, { text: "Synthetic expected <text>", filename: "[Spec] source.txt" }],
    fixture: [{ path: "input.pds" }], diagnostic: [{ path: "incident.log" }], recording: [{ path: "original.mkv" }],
    expected: [{ path: "screenshot.png" }]
  };
  return { root, config };
}

test("HTML delivery embeds exact image/Markdown bytes, preserves inputs and publishes only direct files", async t => {
  const { root, config } = await setup(t);
  await mkdir(path.join(root, "contracts"));
  await writeFile(path.join(root, "contracts/spec.yaml"), "synthetic: true\n");
  await writeFile(path.join(root, "contracts/preflight.yaml"), "synthetic: true\n");
  await writeFile(path.join(root, "contracts/case.yaml"), "claims:\n  - id: SYNTHETIC-001\n");
  const verificationContract = {
    specSource: "contracts/spec.yaml", preflightYaml: "contracts/preflight.yaml",
    testCases: [{ path: "contracts/case.yaml", claimIds: ["SYNTHETIC-001"], remoteScope: "exact", reason: "Synthetic provenance check" }]
  };
  const prepared = run(root, "prepare-ebug-materials.ts", { ...config, verificationContract });
  assert.equal(prepared.status, 0, prepared.stderr);
  const manifest = JSON.parse(await readFile(path.join(config.outputDir, "manifest.json"), "utf8"));
  assert.deepEqual(manifest.verificationContract, verificationContract);
  assert.deepEqual(manifest.uploadFiles.map((item: { group: string }) => item.group), ["evidence", "spec", "fixture", "diagnostic", "recording"]);
  assert.equal(manifest.embeddedAttachments.length, 4); // Result, cropped Spec, Expected, For AI.
  assert.equal(manifest.attachmentSizes.length, manifest.uploadFiles.length);
  const html = await readFile(manifest.humanDelivery.htmlPath, "utf8");
  const markdown = await readFile(manifest.humanDelivery.markdownPath, "utf8");
  const download = /href="data:text\/markdown;charset=utf-8;base64,([^"]+)"/.exec(html);
  assert.ok(download);
  assert.equal(Buffer.from(download[1], "base64").toString("utf8"), markdown);
  assert.ok(markdown.includes(manifest.description));
  assert.ok(markdown.includes(config.humanDelivery.technicalNotes));
  assert.ok(manifest.description.includes(config.humanDelivery.environment));
  assert.ok(html.includes(config.humanDelivery.environment));
  assert.ok(html.includes("Synthetic &lt;actual&gt; &amp; image"));
  assert.ok(!html.includes("<script>not executable</script>"));
  const headings = [...manifest.description.matchAll(/^(Summary|Preconditions|Repro Steps|Result|Expect Result|Environment|Reproducibility \/ Scope|Attachments):/gm)].map(match => match[1]);
  assert.deepEqual(headings, ["Summary", "Preconditions", "Repro Steps", "Result", "Expect Result", "Environment", "Reproducibility / Scope", "Attachments"]);
  for (const member of manifest.embeddedAttachments) {
    const bytes = await readFile(member.path);
    assert.equal(sha256(bytes), member.sha256);
    assert.ok(html.includes(bytes.toString("base64")));
    assert.ok(!manifest.uploadFiles.some((upload: { path: string }) => upload.path === member.path));
  }
  const cropped = manifest.sourceAttachments.find((item: { crop?: unknown }) => item.crop);
  const cropBytes = await readFile(cropped.path);
  assert.equal(cropBytes.readUInt32BE(16), 130);
  assert.equal(cropBytes.readUInt32BE(20), 90);
  assert.deepEqual(cropped.crop, { x: 20, y: 50, width: 130, height: 90 });
  assert.deepEqual(await readFile(cropped.originalPath), png());
  assert.equal(cropped.sourcePath, path.join(root, "screenshot.png"));
  assert.equal(cropped.sourceSha256, sha256(png()));
  for (const [group, original] of [["fixture", "input.pds"], ["diagnostic", "incident.log"], ["recording", "original.mkv"]]) {
    const upload = manifest.uploadFiles.find((item: { group: string }) => item.group === group);
    assert.deepEqual(await readFile(upload.path), await readFile(path.join(root, original)));
  }
  verifyHumanDelivery(manifest);
  const recorded = run(root, "record-published-ebug.ts", { outputDir: config.outputDir, bugCode: "MYE261106-0001", severity: "Must Fix" });
  assert.equal(recorded.status, 0, recorded.stderr);
  const published = JSON.parse(await readFile(path.join(config.outputDir, "manifest.json"), "utf8"));
  assert.deepEqual(published.embeddedAttachments, manifest.embeddedAttachments);
  assert.deepEqual(published.sourceAttachments, manifest.sourceAttachments);
  const record = await readFile(path.join(config.outputDir, "published-ebug.md"), "utf8");
  const uploaded = record.split("## Uploaded Attachments")[1].split("## Local Evidence")[0];
  assert.ok(uploaded.includes(path.basename(manifest.humanDelivery.htmlPath)));
  assert.ok(!uploaded.includes(path.basename(manifest.humanDelivery.markdownPath)));
  await writeFile(manifest.humanDelivery.htmlPath, html + "tampered");
  const changed = run(root, "record-published-ebug.ts", { outputDir: config.outputDir, bugCode: "MYE261106-0001" });
  assert.equal(changed.status, 1);
  assert.match(changed.stderr, /content changed/);
  await writeFile(manifest.humanDelivery.htmlPath, html);
  const fixture = manifest.uploadFiles.find((item: { group: string }) => item.group === "fixture");
  await writeFile(fixture.path, "changed input bytes");
  assert.throws(() => verifyHumanDelivery(manifest), /Prepared evidence changed/);
});

test("fresh invisible-only Environment and conflicting free-text descriptions fail before creating output", async t => {
  const { root, config } = await setup(t);
  for (const environment of ["", "\u200b\u2060\x00\r\n"]) {
    const prepared = run(root, "prepare-ebug-materials.ts", { ...config, humanDelivery: { ...config.humanDelivery, environment } });
    assert.equal(prepared.status, 1);
    assert.match(prepared.stderr, /environment must contain visible information/);
  }
  const conflicting = run(root, "prepare-ebug-materials.ts", { ...config, description: "Other text" });
  assert.equal(conflicting.status, 1);
  await assert.rejects(stat(config.outputDir), { code: "ENOENT" });
  const meaningful = "Build\u200b 1\r\nOS: synthetic";
  assert.equal(readHumanReport({ ...config.humanDelivery, environment: meaningful }).environment, meaningful);
});

test("new revisions preserve existing output; invalid Spec crops and oversized HTML remain unpublishable", async t => {
  const { root, config } = await setup(t);
  const prepared = run(root, "prepare-ebug-materials.ts", config);
  assert.equal(prepared.status, 0, prepared.stderr);
  const original = await readFile(path.join(config.outputDir, "manifest.json"));
  const rerun = run(root, "prepare-ebug-materials.ts", config);
  assert.equal(rerun.status, 1);
  assert.match(rerun.stderr, /existing drafts are preserved/);
  assert.deepEqual(await readFile(path.join(config.outputDir, "manifest.json")), original);
  const badCrop = run(root, "prepare-ebug-materials.ts", { ...config, outputDir: path.join(root, "bad-crop"), spec: [{ path: "screenshot.png", crop: { x: 300, y: 50, width: 100, height: 50, requirementIds: ["SYNTHETIC-001"], visuallyChecked: true } }] });
  assert.equal(badCrop.status, 1);
  assert.match(badCrop.stderr, /outside the original image/);
  const outputDir = path.join(root, "oversized");
  const oversized = run(root, "prepare-ebug-materials.ts", { ...config, outputDir, maxAttachmentBytes: 1000 });
  assert.equal(oversized.status, 1);
  assert.match(oversized.stderr, /Evidence.html.*exceeds the per-file limit/);
  await assert.rejects(stat(path.join(outputDir, "manifest.json")), { code: "ENOENT" });
});

test("unmarked legacy configs keep free-text Description and individual-file delivery", async t => {
  const { root, config } = await setup(t);
  const legacy = {
    ...config, deliveryFormat: undefined, clean: false, expected: [], diagnostic: [], recording: [],
    description: "Build: synthetic\n\nIssue: retained old text", spec: [{ text: "Original source text", filename: "Spec source.txt" }]
  };
  const prepared = run(root, "prepare-ebug-materials.ts", legacy);
  assert.equal(prepared.status, 0, prepared.stderr);
  const manifest = JSON.parse(await readFile(path.join(config.outputDir, "manifest.json"), "utf8"));
  assert.equal(manifest.description, legacy.description);
  assert.deepEqual(manifest.uploadFiles.map((item: { group: string }) => item.group), ["highlight", "spec", "actual", "fixture"]);
  assert.equal(manifest.deliveryFormat, undefined);
  assert.equal(manifest.humanDelivery, undefined);
  assert.equal(path.basename(manifest.uploadFiles[1].path), "Spec_source.txt");
});
