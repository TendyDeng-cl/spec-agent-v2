import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

// the scratch root the scripts write under (git-ignored); the Contract Runner keeps one, this repo makes it on demand
await mkdir(path.join(process.cwd(), ".scratch"), { recursive: true });

const script = ".codex/skills/publish-ebug-verification/scripts/record-remote-verification.ts";
function run(config: Record<string, unknown>) { return spawnSync(process.execPath, [script, "--config-json", JSON.stringify(config)], { cwd: process.cwd(), encoding: "utf8" }); }

async function fixture(result: string) {
  const dir = await mkdtemp(path.join(process.cwd(), ".scratch", "publish-ebug-test-"));
  await mkdir(path.join(dir, "evidence"));
  await writeFile(path.join(dir, "verification.json"), `${JSON.stringify({ bugCode: "MYE260709-0001", verificationId: "attempt-001", result }, null, 2)}\n`);
  await writeFile(path.join(dir, "evidence", "proof.jpg"), "proof");
  await writeFile(path.join(dir, "evidence", "evidence-package.json"), `${JSON.stringify({ attachments: [{ filename: "proof.jpg" }] }, null, 2)}\n`);
  return dir;
}

for (const [result, tag] of [["verified", "[Agent][Verification][Passed]"], ["failed", "[Agent][Verification][Failed]"], ["blocked", "[Agent][Verification][Failed]"]] as const) {
  test(`records ${result} publication with the correct tag`, async (t) => {
    const dir = await fixture(result); t.after(() => rm(dir, { recursive: true, force: true }));
    const output = run({ verificationPath: path.join(dir, "verification.json"), uploadedAttachments: ["proof.jpg"], tag, postedAt: "2026-07-23T03:00:00.000Z", postedBy: "ISAAC_LIN", commentVisible: true });
    assert.equal(output.status, 0, output.stderr);
    const record = JSON.parse(await readFile(path.join(dir, "remote-update.json"), "utf8"));
    assert.equal(record.localResult, result); assert.equal(record.tag, tag);
  });
}

test("rejects an attachment set that differs from the immutable package", async (t) => {
  const dir = await fixture("verified"); t.after(() => rm(dir, { recursive: true, force: true }));
  const output = run({ verificationPath: path.join(dir, "verification.json"), uploadedAttachments: [], tag: "[Agent][Verification][Passed]", postedAt: "2026-07-23T03:00:00.000Z", postedBy: "ISAAC_LIN", commentVisible: true });
  assert.notEqual(output.status, 0); assert.match(output.stderr, /exactly match/);
});
