import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// [AIAgent] figma-runner/spec-runner, [AIFound] AI exploratory, [Manual] QA manual testing.
test("materials keep the title's single source tag: [AIAgent], [AIFound] or [Manual]", (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "ebug-source-tag-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const image = path.join(root, "source.png");
  const made = spawnSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "color=blue:size=160x120", "-frames:v", "1", "-pix_fmt", "rgb24", image], { encoding: "utf8" });
  assert.equal(made.status, 0, made.stderr);
  const base = {
    ebugTarget: { product: "MyEdit Biz", productId: "1", project: "test", templateId: "1", version: "1.8.0", buildNo: "1", releaseLabel: "test" },
    featureName: "AI Try On", description: "Test", clean: false,
    actual: [{ path: image, boxes: [{ x: 10, y: 10, width: 50, height: 50, label: "TEST" }] }], spec: [{ text: "Expected result" }]
  };
  const run = (name: string, shortDescription: string) => {
    const outputDir = path.join(root, name);
    const result = spawnSync(process.execPath, [".codex/skills/create-ebug/scripts/prepare-ebug-materials.ts",
      "--config-json", JSON.stringify({ ...base, outputDir, shortDescription })], { encoding: "utf8" });
    return { result, manifest: () => JSON.parse(readFileSync(path.join(outputDir, "manifest.json"), "utf8")) };
  };

  const found = run("found", "MyEdit Biz 1.8.0 - [AIFound]AI Try On: Clothing photo field is missing info icon");
  assert.equal(found.result.status, 0, found.result.stderr);
  assert.equal(found.manifest().shortDescriptionPrefix, "MyEdit Biz 1.8.0 - [AIFound]AI Try On:");

  const agent = run("agent", "MyEdit Biz 1.8.0 - [AIAgent]AI Try On: Clothing photo field is missing info icon");
  assert.equal(agent.result.status, 0, agent.result.stderr);
  assert.equal(agent.manifest().shortDescriptionPrefix, "MyEdit Biz 1.8.0 - [AIAgent]AI Try On:");

  const manual = run("manual", "MyEdit Biz 1.8.0 - [Manual]AI Try On: Clothing photo field is missing info icon");
  assert.equal(manual.result.status, 0, manual.result.stderr);
  assert.equal(manual.manifest().shortDescriptionPrefix, "MyEdit Biz 1.8.0 - [Manual]AI Try On:");

  const manualAndAgent = run("manual-agent", "MyEdit Biz 1.8.0 - [Manual][AIAgent]AI Try On: Clothing photo field is missing info icon");
  assert.notEqual(manualAndAgent.result.status, 0);
  assert.match(manualAndAgent.result.stderr, /exactly one source tag/);

  const both = run("both","MyEdit Biz 1.8.0 - [AIFound][AIAgent]AI Try On: Clothing photo field is missing info icon");
  assert.notEqual(both.result.status, 0);
  assert.match(both.result.stderr, /exactly one source tag/);

  const legacy = run("legacy", "MyEdit Biz - 1.8.0 [Agent Filed] AI Try On : Clothing photo field is missing info icon");
  assert.notEqual(legacy.result.status, 0);
  assert.match(legacy.result.stderr, /must start with shortDescriptionPrefix/);
});
