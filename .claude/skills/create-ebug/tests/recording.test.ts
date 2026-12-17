import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

test("materials require highlighted screenshots with or without recordings and preserve video bytes", (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "ebug-video-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const video = path.join(root, "source.mp4");
  const image = path.join(root, "source.png");
  for (const args of [
    ["-f", "lavfi", "-i", "testsrc2=size=320x240:rate=15", "-t", "1", "-c:v", "libx264", video],
    ["-f", "lavfi", "-i", "color=blue:size=320x240", "-frames:v", "1", "-pix_fmt", "rgb24", image]
  ]) {
    const result = spawnSync("ffmpeg", ["-v", "error", ...args], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
  }
  const config = {
    outputDir: path.join(root, "materials"),
    ebugTarget: { product: "MyEdit", productId: "274", project: "test", templateId: "1", version: "1", buildNo: "1", releaseLabel: "test" },
    featureName: "Test", shortDescription: "MyEdit 1 - [AIAgent]Test: example", description: "Test",
    // Fresh temp outputs need no clean; the clean guard only allows workspace paths.
    clean: false,
    actual: [{ path: image, boxes: [{ x: 10, y: 10, width: 50, height: 50, label: "TEST" }] }], spec: [{ text: "Expected result" }],
    recording: [{ path: video, filename: "Repro_example.mp4" }],
    fixture: [{ path: video, filename: "Fixture_source_original_video.mp4" }]
  };
  const run = (value: unknown) => spawnSync(process.execPath, [
    ".codex/skills/create-ebug/scripts/prepare-ebug-materials.ts", "--config-json", JSON.stringify(value)
  ], { encoding: "utf8" });
  let result = run(config);
  assert.equal(result.status, 0, result.stderr);
  const manifest = JSON.parse(readFileSync(path.join(config.outputDir, "manifest.json"), "utf8"));
  assert.equal(manifest.uploadFiles[0].group, "recording");
  assert.equal(manifest.counts.highlight, 1);
  assert.equal(manifest.uploadFiles[1].group, "highlight");
  assert.deepEqual(readFileSync(manifest.uploadFiles[0].path), readFileSync(video));
  const fixtureUpload = manifest.uploadFiles.find((item: { group: string }) => item.group === "fixture");
  assert.ok(fixtureUpload, "Source video must be a separate attachment from the action recording");
  assert.notEqual(fixtureUpload.path, manifest.uploadFiles[0].path);
  assert.equal(path.basename(fixtureUpload.path), "Fixture_source_original_video.mp4");
  assert.deepEqual(readFileSync(fixtureUpload.path), readFileSync(video));
  const unannotated = run({ ...config, actual: [{ path: image }] });
  assert.notEqual(unannotated.status, 0);
  assert.match(unannotated.stderr, /boxes is required/);
  result = run({ ...config, recording: [], actual: [{ path: image, boxes: [{ x: 10, y: 10, width: 50, height: 50, label: "TEST" }] }] });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(readFileSync(path.join(config.outputDir, "manifest.json"), "utf8")).counts.highlight, 1);
  result = run({ ...config, recording: [], actual: [{ path: image }] });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /boxes is required/);
  const invalid = path.join(root, "invalid.mp4");
  writeFileSync(invalid, "not a video");
  assert.notEqual(run({ ...config, recording: [{ path: invalid }] }).status, 0);
  result = run({ ...config, maxAttachmentBytes: 1 });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /per-file limit/);
  result = run({ ...config, recording: [{ path: path.join(config.outputDir, "expanded/recording/Repro_example.mp4") }] });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /outside outputDir/);
});
