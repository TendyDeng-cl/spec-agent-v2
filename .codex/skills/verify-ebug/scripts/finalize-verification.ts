#!/usr/bin/env node
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

type R = Record<string, unknown>;
type Status = "passed" | "failed" | "blocked" | "inconclusive";
type Result = "verified" | "failed" | "blocked" | "inconclusive" | "verified_with_follow_up";
const statuses = new Set<Status>(["passed", "failed", "blocked", "inconclusive"]);
const results = new Set<Result>(["verified", "failed", "blocked", "inconclusive", "verified_with_follow_up"]);
const roles = new Set(["precondition", "decisive_result", "blocker", "inconclusive_state", "context"]);
const reserved = new Set(["evidence-package.json", "verification-evidence.md", "SHA256SUMS"]);

function rec(value: unknown): R { return value && typeof value === "object" && !Array.isArray(value) ? value as R : {}; }
function text(value: unknown): string { return typeof value === "string" ? value.trim() : ""; }
function required(r: R, key: string): string { const value = text(r[key]); if (!value) throw new Error(`${key} is required`); return value; }
function strings(value: unknown): string[] { return Array.isArray(value) ? value.map(text).filter(Boolean) : []; }
function inside(parent: string, child: string): boolean { const rel = path.relative(parent, child); return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel)); }
function json(file: string): R { if (!fs.existsSync(file)) throw new Error(`File not found: ${file}`); return rec(JSON.parse(fs.readFileSync(file, "utf8"))); }
function hash(file: string): string { return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex"); }
function load(): R {
  const [first, second] = process.argv.slice(2);
  if (!first || first === "--help") { process.stdout.write("Usage: finalize-verification.ts <config.json> | --config-json '<json>'\n"); process.exit(first ? 0 : 1); }
  return rec(first === "--config-json" ? JSON.parse(second || "") : JSON.parse(fs.readFileSync(first, "utf8")));
}

function normalizeOutcomes(config: R, selected: R[]): R[] {
  const expected = selected.map((item) => required(item, "path"));
  const supplied = Array.isArray(config.testCaseOutcomes) ? config.testCaseOutcomes.map(rec) : [];
  if (supplied.length !== expected.length) throw new Error("testCaseOutcomes must contain exactly one outcome for every selected Test Case");
  const byPath = new Map<string, R>();
  for (const outcome of supplied) {
    const testCase = required(outcome, "testCase");
    const status = required(outcome, "status") as Status;
    if (!statuses.has(status)) throw new Error(`Invalid Test Case status: ${status}`);
    required(outcome, "summary");
    const claims = Array.isArray(outcome.claimOutcomes) ? outcome.claimOutcomes.map(rec) : [];
    if (!claims.length) throw new Error(`${testCase} claimOutcomes is required`);
    for (const claim of claims) {
      required(claim, "claimId");
      const claimStatus = required(claim, "status") as Status;
      if (!statuses.has(claimStatus)) throw new Error(`Invalid Claim status: ${claimStatus}`);
      required(claim, "summary");
    }
    if (byPath.has(testCase)) throw new Error(`Duplicate Test Case outcome: ${testCase}`);
    byPath.set(testCase, { ...outcome, status, claimOutcomes: claims });
  }
  for (const selectedCase of selected) {
    const testCase = required(selectedCase, "path");
    const expectedClaims = strings(selectedCase.claimIds);
    const outcome = byPath.get(testCase);
    if (!outcome) throw new Error(`Missing Test Case outcome: ${testCase}`);
    const actualClaims = (outcome.claimOutcomes as R[]).map((claim) => required(claim, "claimId"));
    if (expectedClaims.length !== actualClaims.length || expectedClaims.some((claim) => !actualClaims.includes(claim))) {
      throw new Error(`Claim outcomes must exactly cover selected in-scope Claims for ${testCase}`);
    }
    const claimStatuses = (outcome.claimOutcomes as R[]).map((claim) => required(claim, "status"));
    const status = required(outcome, "status");
    if (status === "passed" && claimStatuses.some((value) => value !== "passed")) throw new Error(`${testCase} cannot pass while an in-scope Claim did not pass`);
    if (status !== "passed" && !claimStatuses.includes(status)) throw new Error(`${testCase} ${status} requires a matching in-scope Claim outcome`);
    if (["passed", "failed"].includes(status)) for (const key of ["evidenceRunDir", "evidenceReviewYaml", "gapTriageYaml"]) required(outcome, key);
  }
  for (const actual of byPath.keys()) if (!expected.includes(actual)) throw new Error(`Unexpected Test Case outcome: ${actual}`);
  return expected.map((item) => byPath.get(item) as R);
}

function validateResult(result: Result, outcomes: R[], followUps: unknown): void {
  const values = outcomes.flatMap((outcome) => (outcome.claimOutcomes as R[]).map((claim) => required(claim, "status")));
  if (["verified", "verified_with_follow_up"].includes(result) && values.some((value) => value !== "passed")) throw new Error(`${result} requires every selected Claim to pass`);
  if (["failed", "blocked", "inconclusive"].includes(result) && !values.includes(result)) throw new Error(`${result} requires at least one ${result} selected Claim`);
  if (result === "verified_with_follow_up" && (!Array.isArray(followUps) || !followUps.length)) throw new Error("verified_with_follow_up requires at least one follow-up issue");
}

function verificationMarkdown(record: R): string {
  const rows = (record.testCaseOutcomes as R[]).map((o) => `| \`${o.testCase}\` | \`${o.status}\` | ${String(o.summary).replace(/\|/g, "\\|")} |`).join("\n");
  return `# eBug Fix Verification\n\nBugCode: \`${record.bugCode}\`\n\nTarget build: \`${record.targetBuild}\`\n\nResult: \`${record.result}\`\n\nEvaluated at: \`${record.evaluatedAt}\`\n\nEvidence Root: \`${record.evidenceRoot}\`\n\n## Summary\n\n${record.summary}\n\n## In-scope Test Cases\n\n| Test Case | Status | Summary |\n| --- | --- | --- |\n${rows}\n`;
}

function evidenceMarkdown(pkg: R): string {
  const sections = (pkg.attachments as R[]).map((item) => `### ${item.filename}\n\n- Claims: ${(item.claimIds as string[]).map((claim) => `\`${claim}\``).join(", ")}\n- Role: \`${item.role}\`\n- Summary: ${item.summary}\n- Source: \`${item.sourcePath}\`\n- SHA-256: \`${item.sha256}\``).join("\n\n");
  return `# ${pkg.bugCode} Verification Evidence\n\nResult: \`${pkg.result}\`\n\nTarget build: \`${pkg.targetBuild}\`\n\n## Key Evidence\n\n${sections}\n`;
}

function main(): void {
  const config = load();
  const planPath = path.resolve(required(config, "planPath"));
  const plan = json(planPath);
  if (text(plan.schemaVersion) !== "verify_ebug_plan/v1") throw new Error("Unsupported verification plan schema");
  const ebugDir = path.resolve(required(plan, "ebugDir"));
  if (!inside(ebugDir, planPath)) throw new Error("planPath must be beneath ebugDir");
  const attemptDir = path.dirname(planPath);
  const resultPath = path.resolve(required(plan, "resultRecordPath"));
  const markdownPath = path.join(attemptDir, "verification.md");
  const evidenceDir = path.join(attemptDir, "evidence");
  for (const output of [resultPath, markdownPath, evidenceDir]) if (fs.existsSync(output)) throw new Error(`Finalized output already exists: ${output}`);

  const selected = Array.isArray(plan.selectedTestCases) ? plan.selectedTestCases.map(rec) : [];
  const outcomes = normalizeOutcomes(config, selected);
  const result = required(config, "result") as Result;
  if (!results.has(result)) throw new Error(`Invalid verification result: ${result}`);
  validateResult(result, outcomes, config.followUps);
  const evidenceRoot = path.resolve(required(config, "evidenceRoot"));
  if (!fs.existsSync(evidenceRoot) || !fs.statSync(evidenceRoot).isDirectory()) throw new Error(`Evidence Root not found: ${evidenceRoot}`);
  const claimIds = new Set(outcomes.flatMap((o) => (o.claimOutcomes as R[]).map((c) => required(c, "claimId"))));
  const covered = new Set<string>();
  const names = new Set<string>();
  const sources = new Set<string>();
  const attachments = (Array.isArray(config.attachments) ? config.attachments : []).map((value, index) => {
    const item = rec(value);
    const sourcePath = path.resolve(required(item, "sourcePath"));
    if (!inside(evidenceRoot, sourcePath)) throw new Error(`attachments[${index}].sourcePath must be beneath evidenceRoot`);
    if (!fs.existsSync(sourcePath) || !fs.statSync(sourcePath).isFile()) throw new Error(`Attachment source not found: ${sourcePath}`);
    if (sources.has(sourcePath)) throw new Error(`Duplicate attachment source: ${sourcePath}`); sources.add(sourcePath);
    const filename = required(item, "filename");
    if (filename !== path.basename(filename) || reserved.has(filename)) throw new Error(`Invalid attachment filename: ${filename}`);
    if (names.has(filename)) throw new Error(`Duplicate attachment filename: ${filename}`); names.add(filename);
    const claims = strings(item.claimIds);
    if (!claims.length) throw new Error(`attachments[${index}].claimIds is required`);
    for (const claim of claims) { if (!claimIds.has(claim)) throw new Error(`Attachment references out-of-scope Claim: ${claim}`); covered.add(claim); }
    const role = required(item, "role"); if (!roles.has(role)) throw new Error(`Invalid evidence role: ${role}`);
    return { sourcePath, filename, claimIds: claims, role, summary: required(item, "summary") };
  });
  if (!attachments.length) throw new Error("attachments is required");
  const missing = [...claimIds].filter((claim) => !covered.has(claim));
  if (missing.length) throw new Error(`Evidence package does not cover in-scope Claims: ${missing.join(", ")}`);

  const evaluatedAt = text(config.evaluatedAt) || new Date().toISOString();
  const record: R = {
    schemaVersion: "verify_ebug_result/v1", verificationId: required(plan, "verificationId"), bugCode: required(plan, "bugCode"),
    bugUrl: text(plan.bugUrl), originalBuild: required(plan, "originalBuild"), targetBuild: required(plan, "targetBuild"), evaluatedAt,
    result, summary: required(config, "summary"), evidenceRoot: required(config, "evidenceRoot"), suiteReport: text(config.suiteReport),
    testCaseOutcomes: outcomes, followUps: Array.isArray(config.followUps) ? config.followUps : [], remoteUpdate: "not_requested"
  };
  const tempDir = path.join(attemptDir, `.finalize.tmp-${crypto.randomUUID()}`);
  const tempEvidence = path.join(tempDir, "evidence");
  fs.mkdirSync(tempEvidence, { recursive: true });
  try {
    const packaged = attachments.map((item) => {
      const destination = path.join(tempEvidence, item.filename); fs.copyFileSync(item.sourcePath, destination, fs.constants.COPYFILE_EXCL);
      return { ...item, sourcePath: path.relative(process.cwd(), item.sourcePath).split(path.sep).join("/"), sizeBytes: fs.statSync(destination).size, sha256: hash(destination) };
    });
    const pkg: R = { schemaVersion: "ebug_verification_evidence_package/v1", createdAt: evaluatedAt, bugCode: record.bugCode, targetBuild: record.targetBuild, result, verificationPath: path.relative(process.cwd(), resultPath).split(path.sep).join("/"), evidenceRoot: path.relative(process.cwd(), evidenceRoot).split(path.sep).join("/"), attachments: packaged };
    fs.writeFileSync(path.join(tempDir, "verification.json"), `${JSON.stringify(record, null, 2)}\n`, { flag: "wx" });
    fs.writeFileSync(path.join(tempDir, "verification.md"), verificationMarkdown(record), { flag: "wx" });
    fs.writeFileSync(path.join(tempEvidence, "evidence-package.json"), `${JSON.stringify(pkg, null, 2)}\n`, { flag: "wx" });
    fs.writeFileSync(path.join(tempEvidence, "verification-evidence.md"), evidenceMarkdown(pkg), { flag: "wx" });
    const checksumFiles = [...packaged.map((item) => item.filename), "evidence-package.json", "verification-evidence.md"];
    fs.writeFileSync(path.join(tempEvidence, "SHA256SUMS"), `${checksumFiles.map((name) => `${hash(path.join(tempEvidence, name))}  ${name}`).join("\n")}\n`, { flag: "wx" });

    fs.renameSync(path.join(tempDir, "verification.json"), resultPath);
    fs.renameSync(path.join(tempDir, "verification.md"), markdownPath);
    fs.renameSync(tempEvidence, evidenceDir);
    fs.rmSync(tempDir, { recursive: true, force: true });
    const manifestPath = path.join(ebugDir, "manifest.json");
    const manifest = json(manifestPath); const ebug = rec(manifest.ebug); const prior = Array.isArray(ebug.fixVerifications) ? ebug.fixVerifications : [];
    const summary = { verificationId: record.verificationId, targetBuild: record.targetBuild, result, evaluatedAt, recordPath: path.relative(process.cwd(), resultPath), evidenceRoot: record.evidenceRoot, evidencePackage: path.relative(process.cwd(), path.join(evidenceDir, "evidence-package.json")), remoteUpdate: "not_requested" };
    fs.writeFileSync(manifestPath, `${JSON.stringify({ ...manifest, ebug: { ...ebug, fixVerifications: [...prior, summary] } }, null, 2)}\n`, "utf8");
    process.stdout.write(`${JSON.stringify({ resultPath, evidenceDir, summary }, null, 2)}\n`);
  } catch (error) { fs.rmSync(tempDir, { recursive: true, force: true }); throw error; }
}

try { main(); } catch (error) { process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`); process.exit(1); }
