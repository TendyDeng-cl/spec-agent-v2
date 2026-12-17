import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import test from "node:test";
import { existsSync } from "node:fs";

// the scratch root the scripts write under (git-ignored); the Contract Runner keeps one, this repo makes it on demand
await mkdir(path.join(process.cwd(), ".scratch"), { recursive: true });

const prepareScript = ".codex/skills/verify-ebug/scripts/prepare-verification-plan.ts";
const finalizeScript = ".codex/skills/verify-ebug/scripts/finalize-verification.ts";
const stateScript = ".codex/skills/verify-ebug/scripts/update-local-ebug-state.ts";
const exactCase = "test-cases/generated/ai-cinematic-shorts-cinestory/TC-CINESTORY-ENTRANCE-002-seo-page.yaml";
const relatedCase = "test-cases/generated/ai-cinematic-shorts-cinestory/TC-CINESTORY-ENTRANCE-003-left-panel.yaml";
const specSource = "test-specs/features/ai-cinematic-shorts-cinestory/testable-contracts.yaml";
const preflightYaml = "test-cases/generated/ai-cinematic-shorts-cinestory/ai-cinematic-shorts-cinestory-suite-preflight.yaml";
// These tests run on the Contract Runner's CineStory Test Cases and contracts; this repo has no copy of them, so they
// are skipped here (user, 2026-11-30) and still run in the Contract Runner.
const runnerData = [exactCase, relatedCase, specSource, preflightYaml].every(f => existsSync(f));
const needsRunnerData = runnerData ? {} : { skip: "needs the Contract Runner's CineStory test data (test-cases/, test-specs/)" };

function run(script: string, config: Record<string, unknown>) {
  return spawnSync(process.execPath, [script, "--config-json", JSON.stringify(config)], { cwd: process.cwd(), encoding: "utf8" });
}

async function fixture() {
  const ebugDir = await mkdtemp(path.join(process.cwd(), ".scratch", "verify-ebug-test-"));
  await writeFile(path.join(ebugDir, "manifest.json"), `${JSON.stringify({
    featureName: "Cinematics Shorts",
    ebugTarget: { buildNo: "07072225" },
    verificationContract: {
      specSource, preflightYaml,
      testCases: [
        { path: exactCase, claimIds: ["CINESTORY-S006-B001"], remoteScope: "exact", reason: "Published reproduction" },
        { path: relatedCase, claimIds: ["CINESTORY-S007-B001"], remoteScope: "related_only", reason: "Unsynced follow-up" }
      ]
    },
    ebug: { bugCode: "MYE260707-0017", bugUrl: "https://example.test/?BugCode=MYE260707-0017", buildNo: "07072225", publishVerification: { bugCodeVisible: true } }
  }, null, 2)}\n`, "utf8");
  return ebugDir;
}

async function preparedAttempt(ebugDir: string, verificationId = "attempt-001") {
  const prepared = run(prepareScript, { ebugDir, targetBuild: "07192000", verificationId });
  assert.equal(prepared.status, 0, prepared.stderr);
  return JSON.parse(prepared.stdout) as { planPath: string; controllerInputs: Record<string, unknown> };
}

function passedOutcome(evidenceRoot: string) {
  return [{
    testCase: exactCase, status: "passed", summary: "Expected destination observed.",
    evidenceRunDir: path.join(evidenceRoot, "run-1"), evidenceReviewYaml: path.join(evidenceRoot, "run-1", "evidence-review.yaml"), gapTriageYaml: path.join(evidenceRoot, "run-1", "gap-triage.yaml"),
    claimOutcomes: [{ claimId: "CINESTORY-S006-B001", status: "passed", summary: "Decisive Evidence passed." }]
  }];
}

test("plan selects exact remote coverage", needsRunnerData, async (t) => {
  const ebugDir = await fixture(); t.after(() => rm(ebugDir, { recursive: true, force: true }));
  const prepared = await preparedAttempt(ebugDir);
  assert.deepEqual(prepared.controllerInputs.test_cases, [exactCase]);
  const context = prepared.controllerInputs.verification_context as { target_build: string; target_build_policy: { mode: string; comparison: string } };
  assert.equal(context.target_build, "07192000");
  assert.deepEqual(context.target_build_policy, {
    mode: "at_or_after",
    comparison: "same_release_lineage_eight_digit_deployment"
  });
});

test("finalization records the verdict and immutable Evidence Package together", needsRunnerData, async (t) => {
  const ebugDir = await fixture(); t.after(() => rm(ebugDir, { recursive: true, force: true }));
  const prepared = await preparedAttempt(ebugDir);
  const evidenceRoot = path.join(ebugDir, "suite"); await mkdir(evidenceRoot, { recursive: true });
  const before = path.join(evidenceRoot, "before.jpg"); const after = path.join(evidenceRoot, "after.jpg");
  await writeFile(before, "before", "utf8"); await writeFile(after, "after", "utf8");
  const finalized = run(finalizeScript, {
    planPath: prepared.planPath, result: "verified", summary: "Fixed.", evidenceRoot, evaluatedAt: "2026-07-23T00:00:00.000Z",
    testCaseOutcomes: passedOutcome(evidenceRoot),
    attachments: [
      { sourcePath: before, filename: "01-before.jpg", claimIds: ["CINESTORY-S006-B001"], role: "precondition", summary: "Before state." },
      { sourcePath: after, filename: "02-after.jpg", claimIds: ["CINESTORY-S006-B001"], role: "decisive_result", summary: "Expected state." }
    ]
  });
  assert.equal(finalized.status, 0, finalized.stderr);
  const attemptDir = path.dirname(prepared.planPath);
  assert.equal(await readFile(path.join(attemptDir, "evidence", "01-before.jpg"), "utf8"), "before");
  assert.equal(await readFile(before, "utf8"), "before");
  const pkg = JSON.parse(await readFile(path.join(attemptDir, "evidence", "evidence-package.json"), "utf8")) as { attachments: Array<{ filename: string; sha256: string }> };
  assert.deepEqual(pkg.attachments.map((item) => item.filename), ["01-before.jpg", "02-after.jpg"]);
  assert.match(pkg.attachments[0].sha256, /^[a-f0-9]{64}$/);
  const manifest = JSON.parse(await readFile(path.join(ebugDir, "manifest.json"), "utf8")) as { ebug: { fixVerifications: Array<{ result: string; evidencePackage: string }> } };
  assert.equal(manifest.ebug.fixVerifications[0].result, "verified");
  assert.match(manifest.ebug.fixVerifications[0].evidencePackage, /evidence-package\.json$/);
  const repeated = run(finalizeScript, { planPath: prepared.planPath });
  assert.notEqual(repeated.status, 0);
  assert.match(repeated.stderr, /Finalized output already exists/);
});

test("finalization rejects an inconsistent verdict and out-of-root Evidence", needsRunnerData, async (t) => {
  const ebugDir = await fixture(); t.after(() => rm(ebugDir, { recursive: true, force: true }));
  const prepared = await preparedAttempt(ebugDir, "attempt-gates");
  const evidenceRoot = path.join(ebugDir, "suite"); await mkdir(evidenceRoot, { recursive: true });
  const outside = path.join(ebugDir, "outside.jpg"); await writeFile(outside, "outside", "utf8");
  const blocked = [{ testCase: exactCase, status: "blocked", summary: "Blocked.", claimOutcomes: [{ claimId: "CINESTORY-S006-B001", status: "blocked", summary: "Wrong build." }] }];
  const badVerdict = run(finalizeScript, { planPath: prepared.planPath, result: "verified", summary: "Incorrect.", evidenceRoot, testCaseOutcomes: blocked, attachments: [] });
  assert.notEqual(badVerdict.status, 0); assert.match(badVerdict.stderr, /verified requires every selected Claim to pass/);
  const badSource = run(finalizeScript, { planPath: prepared.planPath, result: "blocked", summary: "Blocked.", evidenceRoot, testCaseOutcomes: blocked, attachments: [{ sourcePath: outside, filename: "blocker.jpg", claimIds: ["CINESTORY-S006-B001"], role: "blocker", summary: "Blocker." }] });
  assert.notEqual(badSource.status, 0); assert.match(badSource.stderr, /must be beneath evidenceRoot/);
});

test("local state updater records current status", async (t) => {
  const ebugDir = await fixture(); t.after(() => rm(ebugDir, { recursive: true, force: true }));
  const synced = run(stateScript, { action: "status_sync", ebugDir, bugCode: "MYE260707-0017", syncId: "sync-001", observedAt: "2026-07-23T02:00:00.000Z", workflowState: "TRCreated", statusLog: "TRCreated", closedBuildNo: "5.7.0-07192000", statusHistory: ["TRCreated"], testingRequests: [], bugCodeVisible: true });
  assert.equal(synced.status, 0, synced.stderr);
  const manifest = JSON.parse(await readFile(path.join(ebugDir, "manifest.json"), "utf8")) as { ebug: { remoteStatus: { syncId: string }; publishVerification: unknown } };
  assert.equal(manifest.ebug.remoteStatus.syncId, "sync-001"); assert.ok(manifest.ebug.publishVerification);

});

test("skill stops after local packaging and human-selection handoff", async () => {
  const skill = await readFile(".codex/skills/verify-ebug/SKILL.md", "utf8");
  assert.match(skill, /evidence-suite-controller/);
  assert.match(skill, /chrome:control-chrome/);
  assert.match(skill, /awaiting_human_publication_selection/);
  assert.match(skill, /publish-ebug-verification/);
  assert.match(skill, /finalize-verification\.ts/);
  assert.match(skill, /update-local-ebug-state\.ts/);
  assert.doesNotMatch(skill, /Save Comments|Create QA Report/);
  assert.doesNotMatch(skill, /build-verification-inventory\.ts|build-remote-update-readiness\.ts|package-verification-evidence\.ts/);
});

test("skill replaces legacy unpackaged results instead of treating them as complete", async () => {
  const skill = await readFile(".codex/skills/verify-ebug/SKILL.md", "utf8");
  assert.match(skill, /needs_replacement_attempt/);
  assert.match(skill, /Never backfill, patch, delete, or reinterpret the old attempt/);
  assert.match(skill, /Automatically create a new verification attempt/);
  assert.match(skill, /target_build_policy\.mode: at_or_after/);
  assert.doesNotMatch(skill, /needs_evidence_package/);
});

test("skill automatically authorizes bounded published Generate coverage", async () => {
  const skill = await readFile(".codex/skills/verify-ebug/SKILL.md", "utf8");
  assert.match(skill, /Published-Scope Action Authorization/);
  assert.match(skill, /one Generate submission per distinct published reproduction path/);
  assert.match(skill, /one additional retry only when the published reproduction explicitly includes that retry/);
  assert.match(skill, /controllerInputs\.action_authorizations/);
  assert.match(skill, /Do not purchase credits/);
  assert.match(skill, /synthesize the smallest exact coverage/);
});

test("shared ad-hoc plans require pinned sibling ownership and independent Claim scope", needsRunnerData, async (t) => {
  const root = await mkdtemp(path.join(process.cwd(), ".scratch", "shared-ad-hoc-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const owner = path.join(root, "owner"), sibling = path.join(root, "sibling");
  for (const [dir, code] of [[owner, "MYB260101P0001"], [sibling, "MYB260101P0002"]]) {
    await mkdir(dir);
    await writeFile(path.join(dir, "manifest.json"), JSON.stringify({ ebug: { bugCode: code, buildNo: "01010000" } }));
    await writeFile(path.join(dir, "published-ebug.md"), code);
  }
  const relative = (file: string) => path.relative(process.cwd(), file).split(path.sep).join("/");
  const casePath = relative(path.join(owner, "TC-EBUG-MYB260101P0001-SHARED.yaml"));
  await writeFile(casePath, "id: SHARED\nclaims:\n  - id: EBUG-MYB260101P0001-EXPECTED-001\n  - id: EBUG-MYB260101P0002-EXPECTED-001\n");
  const common = {
    targetBuild: "11060839", verificationId: "shared-attempt", coverageOrigin: "ad_hoc_synthesized",
    verificationContract: {
      specSource: "test-specs/features/ai-cinematic-shorts-cinestory/testable-contracts.yaml",
      preflightYaml: "test-cases/generated/ai-cinematic-shorts-cinestory/ai-cinematic-shorts-cinestory-suite-preflight.yaml",
      testCases: [{ path: casePath, claimIds: ["EBUG-MYB260101P0001-EXPECTED-001"], remoteScope: "exact", reason: "Published shared path" }]
    }
  };
  const prepared = run(prepareScript, { ...common, ebugDir: owner });
  assert.equal(prepared.status, 0, prepared.stderr);
  const ownerPlan = JSON.parse(prepared.stdout).planPath as string;
  const sha256 = createHash("sha256").update(await readFile(ownerPlan)).digest("hex");
  const siblingConfig = { ...common, ebugDir: sibling, verificationContract: { ...common.verificationContract, testCases: [{ ...common.verificationContract.testCases[0], claimIds: ["EBUG-MYB260101P0002-EXPECTED-001"] }] } };
  assert.match(run(prepareScript, siblingConfig).stderr, /stored directly/);
  const sharedAdHocOwnerPlans = { [casePath]: { path: relative(ownerPlan), sha256 } };
  assert.match(run(prepareScript, { ...siblingConfig, sharedAdHocOwnerPlans: { [casePath]: { path: relative(ownerPlan), sha256: "0".repeat(64) } } }).stderr, /hash mismatch/);
  assert.match(run(prepareScript, { ...siblingConfig, targetBuild: "11060840", sharedAdHocOwnerPlans }).stderr, /Shared ad-hoc coverage must match/);
  assert.match(run(prepareScript, { ...siblingConfig, verificationContract: common.verificationContract, sharedAdHocOwnerPlans }).stderr, /independently scoped Claims/);
  const result = run(prepareScript, { ...siblingConfig, sharedAdHocOwnerPlans });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout).controllerInputs.test_cases, [casePath]);
});
