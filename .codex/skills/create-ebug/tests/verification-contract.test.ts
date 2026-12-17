import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

test("create-ebug preserves exact Test Case provenance for later fix verification", async () => {
  const [skill, sop, prepare, record] = await Promise.all([
    readFile(".codex/skills/create-ebug/SKILL.md", "utf8"),
    readFile(".codex/skills/create-ebug/references/ebug-creation-sop.md", "utf8"),
    readFile(".codex/skills/create-ebug/scripts/prepare-ebug-materials.ts", "utf8"),
    readFile(".codex/skills/create-ebug/scripts/record-published-ebug.ts", "utf8")
  ]);
  const docs = `${skill}\n${sop}`;

  assert.match(docs, /verificationContract/);
  assert.match(docs, /remoteScope: exact/);
  assert.match(docs, /related_only/);
  assert.match(prepare, /normalizeVerificationContract/);
  assert.match(prepare, /is not declared by/);
  assert.match(record, /publishVerification/);
  assert.doesNotMatch(record, /\n    verification: \{/);
});

test("published record separates publish verification and preserves fix history", async (t) => {
  const outputDir = await mkdtemp(path.join(os.tmpdir(), "create-ebug-record-test-"));
  t.after(async () => rm(outputDir, { recursive: true, force: true }));
  const ebugTarget = {
    product: "MyEdit",
    productId: "274",
    project: "(23209)MyEdit 5.7.0 (2026 July)",
    templateId: "23209",
    version: "5.7.0",
    buildNo: "07072225",
    releaseLabel: "2026 July"
  };
  await writeFile(path.join(outputDir, "manifest.json"), `${JSON.stringify({
    ebugTarget,
    featureName: "Cinematics Shorts",
    shortDescription: "MyEdit - 5.7.0 [Agent Filed] Cinematics Shorts : Example",
    uploadFiles: [],
    ebug: {
      verification: { statusHistory: ["NewCreated - RD"] },
      fixVerifications: [{ verificationId: "older-attempt", result: "failed" }]
    }
  }, null, 2)}\n`, "utf8");
  const executed = spawnSync(process.execPath, [
    ".codex/skills/create-ebug/scripts/record-published-ebug.ts",
    "--config-json",
    JSON.stringify({
      outputDir,
      ebugTarget,
      featureName: "Cinematics Shorts",
      bugCode: "MYE260707-0017",
      publishVerification: {
        detailPageOpened: true,
        workflowState: "RD Fixing",
        statusLog: "NewCreated - RD"
      }
    })
  ], { cwd: process.cwd(), encoding: "utf8" });
  assert.equal(executed.status, 0, executed.stderr);
  const manifest = JSON.parse(await readFile(path.join(outputDir, "manifest.json"), "utf8")) as {
    shortDescription: string;
    shortDescriptionPrefix: string;
    ebug: {
      publishVerification: { workflowState: string; statusHistory: string[] };
      fixVerifications: Array<{ verificationId: string }>;
    };
  };
  // New defaults use the current format, without rewriting an existing filed title.
  assert.equal(manifest.shortDescriptionPrefix, "MyEdit 5.7.0 - [AIAgent]Cinematics Shorts:");
  assert.equal(manifest.shortDescription, "MyEdit - 5.7.0 [Agent Filed] Cinematics Shorts : Example");
  assert.equal(manifest.ebug.publishVerification.workflowState, "RD Fixing");
  assert.deepEqual(manifest.ebug.publishVerification.statusHistory, ["NewCreated - RD"]);
  assert.equal(manifest.ebug.fixVerifications[0].verificationId, "older-attempt");

  const foundTitle = "MyEdit 5.7.0 - [AIFound]Cinematics Shorts (SEO entry): Entry opens a 404 page";
  const foundManifest = { ...manifest, shortDescription: foundTitle };
  delete (foundManifest as Partial<typeof manifest>).shortDescriptionPrefix;
  await writeFile(path.join(outputDir, "manifest.json"), JSON.stringify(foundManifest), "utf8");
  const foundRun = spawnSync(process.execPath, [
    ".codex/skills/create-ebug/scripts/record-published-ebug.ts",
    "--config-json", JSON.stringify({ outputDir, bugCode: "MYE260707-0017" })
  ], { cwd: process.cwd(), encoding: "utf8" });
  assert.equal(foundRun.status, 0, foundRun.stderr);
  const foundRecord = JSON.parse(await readFile(path.join(outputDir, "manifest.json"), "utf8"));
  assert.equal(foundRecord.ebug.publishVerification.detailPageOpened, true);
  assert.equal(foundRecord.ebug.publishVerification.allExpectedAttachmentsVisible, false);
  assert.deepEqual(foundRecord.ebug.publishVerification.statusActionsVisible, []);
  assert.equal(foundRecord.ebug.publishVerification.workflowState, "RD Fixing");
  assert.equal(foundRecord.shortDescription, foundTitle);
  assert.equal(foundRecord.shortDescriptionPrefix, "MyEdit 5.7.0 - [AIFound]Cinematics Shorts:");
  const if3Run = spawnSync(process.execPath, [
    ".codex/skills/create-ebug/scripts/record-published-ebug.ts",
    "--config-json", JSON.stringify({ outputDir, bugCode: "MYB261110P0035" })
  ], { cwd: process.cwd(), encoding: "utf8" });
  assert.equal(if3Run.status, 0, if3Run.stderr);
  const if3Record = JSON.parse(await readFile(path.join(outputDir, "manifest.json"), "utf8"));
  assert.equal(if3Record.ebug.bugCode, "MYB261110P0035");
  assert.equal(if3Record.ebug.publishVerification.detailPageOpened, false);
  assert.equal(if3Record.ebug.publishVerification.workflowState, "Not captured");
  assert.equal(if3Record.ebug.publishVerification.statusLog, "Not captured");
  const published = await readFile(path.join(outputDir, "published-ebug.md"), "utf8");
  assert.match(published, /Detail page opened: Not captured/);
  assert.match(published, /Expected attachments: Not confirmed/);
});
