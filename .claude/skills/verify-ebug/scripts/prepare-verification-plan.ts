#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { parse } from "yaml";

type AnyRecord = Record<string, unknown>;
type ContractCase = {
  claimIds: string[];
  path: string;
  reason: string;
  remoteScope: "exact" | "related_only";
};
type CoverageOrigin = "manifest_contract" | "legacy_resolved" | "ad_hoc_synthesized";

const DEFAULT_REQUIREMENTS = [
  "Capture the visible state immediately before the original failing action.",
  "Capture decisive visible Evidence after the action and record the final URL.",
  "Verify the observed product build is eligible under target_build_policy before deciding any in-scope Claim.",
  "Compare the observed result with the original published symptom without expanding the eBug scope."
];

function usage(): string {
  return `Usage:
  node .codex/skills/verify-ebug/scripts/prepare-verification-plan.ts <config.json>
  node .codex/skills/verify-ebug/scripts/prepare-verification-plan.ts --config-json '<json>'

Required config: ebugDir, targetBuild. New records read verificationContract from manifest.json.
Legacy and ad-hoc records must supply config.verificationContract with exact Test Case paths and Claim ids.
Use coverageOrigin=ad_hoc_synthesized for reviewed coverage created from a published ad-hoc eBug.
For a shared multi-Claim case owned by a sibling eBug, explicitly supply
sharedAdHocOwnerPlans[casePath]={path: repository-relative prepared owner plan, sha256: pinned plan digest}.
The owner must use the same build, Spec Source and preflight; each sibling selects only its own eBug-prefixed Claims.`;
}

function asRecord(value: unknown): AnyRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? value as AnyRecord : {};
}

function stringValue(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function requireString(record: AnyRecord, key: string): string {
  const value = stringValue(record[key]);
  if (!value) throw new Error(`${key} is required`);
  return value;
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.map(stringValue).filter(Boolean) : [];
}

function loadConfig(): AnyRecord {
  const [first, second] = process.argv.slice(2);
  if (!first || first === "--help" || first === "-h") {
    process.stdout.write(`${usage()}\n`);
    process.exit(first ? 0 : 1);
  }
  const raw = first === "--config-json"
    ? (() => {
      if (!second) throw new Error("--config-json requires a JSON string");
      return JSON.parse(second);
    })()
    : JSON.parse(fs.readFileSync(first, "utf8"));
  return asRecord(raw);
}

function readJson(filePath: string): AnyRecord {
  if (!fs.existsSync(filePath)) throw new Error(`File not found: ${filePath}`);
  return asRecord(JSON.parse(fs.readFileSync(filePath, "utf8")));
}

function repoRelativeFile(value: unknown, key: string): string {
  const filePath = stringValue(value);
  if (!filePath) throw new Error(`${key} is required`);
  if (path.isAbsolute(filePath) || filePath.split(path.sep).includes("..")) {
    throw new Error(`${key} must be a safe repository-relative path`);
  }
  const absolute = path.resolve(filePath);
  if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
    throw new Error(`${key} not found: ${filePath}`);
  }
  return filePath;
}

function normalizeCase(value: unknown, index: number): ContractCase {
  const item = asRecord(value);
  const casePath = repoRelativeFile(item.path, `verificationContract.testCases[${index}].path`);
  const remoteScope = stringValue(item.remoteScope) || "exact";
  if (remoteScope !== "exact" && remoteScope !== "related_only") {
    throw new Error(`verificationContract.testCases[${index}].remoteScope must be exact or related_only`);
  }
  const claimIds = stringArray(item.claimIds);
  if (!claimIds.length) throw new Error(`verificationContract.testCases[${index}].claimIds is required`);
  const reason = requireString(item, "reason");

  const yaml = asRecord(parse(fs.readFileSync(casePath, "utf8")));
  const testCaseId = requireString(yaml, "id");
  const declaredClaims = new Set(
    (Array.isArray(yaml.claims) ? yaml.claims : [])
      .map((claim) => stringValue(asRecord(claim).id))
      .filter(Boolean)
  );
  for (const claimId of claimIds) {
    if (!declaredClaims.has(claimId)) {
      throw new Error(`${claimId} is not declared by ${casePath} (${testCaseId})`);
    }
  }
  return { claimIds, path: casePath, reason, remoteScope };
}

function normalizeCollectionProfile(value: unknown): AnyRecord {
  const profile = asRecord(value);
  if (!Object.keys(profile).length) {
    return { agent: "web-evidence-agent", browser: "Chrome", control: "chrome_plugin" };
  }
  const agent = requireString(profile, "agent");
  const browser = requireString(profile, "browser");
  const control = requireString(profile, "control");
  const allowed = [
    "web-evidence-agent|Chrome|chrome_plugin",
    "safari-visual-evidence-agent|Safari|computer_use"
  ];
  if (!allowed.includes(`${agent}|${browser}|${control}`)) {
    throw new Error("collectionProfile is not an evidence-suite-controller supported combination");
  }
  return { agent, browser, control };
}

function safeSegment(value: string, key: string): string {
  const normalized = value.replace(/[^A-Za-z0-9._-]/g, "-").replace(/-+/g, "-");
  if (!normalized || normalized === "." || normalized === "..") throw new Error(`${key} is invalid`);
  return normalized;
}

function defaultVerificationId(): string {
  const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  return `verify-${now}`;
}

function normalizeCoverageOrigin(value: unknown, hasConfigContract: boolean): CoverageOrigin {
  const origin = stringValue(value) || (hasConfigContract ? "legacy_resolved" : "manifest_contract");
  const allowed: CoverageOrigin[] = ["manifest_contract", "legacy_resolved", "ad_hoc_synthesized"];
  if (!allowed.includes(origin as CoverageOrigin)) {
    throw new Error(`coverageOrigin must be one of: ${allowed.join(", ")}`);
  }
  if (origin === "ad_hoc_synthesized" && !hasConfigContract) {
    throw new Error("ad_hoc_synthesized coverage requires config.verificationContract");
  }
  return origin as CoverageOrigin;
}

function main(): void {
  const config = loadConfig();
  const ebugDir = path.resolve(requireString(config, "ebugDir"));
  const manifestPath = path.join(ebugDir, "manifest.json");
  const manifest = readJson(manifestPath);
  const ebug = asRecord(manifest.ebug);
  const bugCode = requireString(ebug, "bugCode");
  const targetBuild = requireString(config, "targetBuild");
  const originalBuild = stringValue(ebug.buildNo) || stringValue(asRecord(manifest.ebugTarget).buildNo);
  if (!originalBuild) throw new Error("original eBug build is missing from manifest.json");

  const configContract = asRecord(config.verificationContract);
  const hasConfigContract = Object.keys(configContract).length > 0;
  const coverageOrigin = normalizeCoverageOrigin(config.coverageOrigin, hasConfigContract);
  if (coverageOrigin === "ad_hoc_synthesized" && !fs.existsSync(path.join(ebugDir, "published-ebug.md"))) {
    throw new Error("ad_hoc_synthesized coverage requires published-ebug.md in ebugDir");
  }
  const contract = hasConfigContract
    ? configContract
    : asRecord(manifest.verificationContract);
  if (!Object.keys(contract).length) {
    throw new Error("verificationContract is missing; resolve exact Test Case paths and Claim ids from the published eBug and pass config.verificationContract");
  }
  const specSource = repoRelativeFile(contract.specSource, "verificationContract.specSource");
  const preflightYaml = repoRelativeFile(contract.preflightYaml, "verificationContract.preflightYaml");
  const contractCases = Array.isArray(contract.testCases)
    ? contract.testCases.map(normalizeCase)
    : [];
  if (!contractCases.length) throw new Error("verificationContract.testCases is required");
  const selectedCases = contractCases.filter((item) => item.remoteScope === "exact");
  if (!selectedCases.length) throw new Error("verificationContract has no exact remote-scope Test Cases");
  if (new Set(selectedCases.map((item) => item.path)).size !== selectedCases.length) {
    throw new Error("verificationContract exact Test Case paths must be unique");
  }
  if (coverageOrigin === "ad_hoc_synthesized") {
    const relativeEbugDir = path.relative(process.cwd(), ebugDir).split(path.sep).join("/");
    if (!relativeEbugDir || relativeEbugDir.startsWith("../") || path.isAbsolute(relativeEbugDir)) {
      throw new Error("ad_hoc_synthesized ebugDir must be inside the repository");
    }
    for (const item of selectedCases) {
      const normalizedPath = item.path.split(path.sep).join("/");
      if (path.posix.dirname(normalizedPath) !== relativeEbugDir
        || !path.posix.basename(normalizedPath).startsWith(`TC-EBUG-${bugCode}-`)) {
        // A batch may execute one reviewed multi-Claim Journey for sibling eBugs.
        // Require a pinned, already prepared owner plan; never silently relax ownership.
        const shared = asRecord(asRecord(config.sharedAdHocOwnerPlans)[item.path]);
        if (!Object.keys(shared).length) {
          throw new Error(`ad_hoc_synthesized Test Case must be stored directly in ebugDir as TC-EBUG-${bugCode}-*.yaml: ${item.path}`);
        }
        const ownerPlanPath = repoRelativeFile(shared.path, "sharedAdHocOwnerPlans.path");
        const ownerBytes = fs.readFileSync(ownerPlanPath);
        if (createHash("sha256").update(ownerBytes).digest("hex") !== requireString(shared, "sha256")) {
          throw new Error("Shared ad-hoc owner plan hash mismatch");
        }
        const owner = asRecord(JSON.parse(ownerBytes.toString("utf8")));
        const ownerDir = path.resolve(requireString(owner, "ebugDir"));
        const ownerCode = requireString(owner, "bugCode");
        const ownerManifest = readJson(path.join(ownerDir, "manifest.json"));
        const ownerInputs = asRecord(owner.controllerInputs);
        const ownerCases = Array.isArray(owner.selectedTestCases) ? owner.selectedTestCases.map(asRecord) : [];
        if (ownerDir === ebugDir || path.dirname(ownerDir) !== path.dirname(ebugDir)
          || path.resolve(ownerPlanPath) !== path.join(ownerDir, "verification", safeSegment(targetBuild, "targetBuild"), safeSegment(requireString(owner, "verificationId"), "verificationId"), "verification-plan.json")
          || fs.realpathSync(path.dirname(ownerDir)) !== fs.realpathSync(path.dirname(ebugDir))
          || fs.realpathSync(path.dirname(path.resolve(item.path))) !== fs.realpathSync(ownerDir)
          || stringValue(asRecord(ownerManifest.ebug).bugCode) !== ownerCode
          || !fs.existsSync(path.join(ownerDir, "published-ebug.md"))
          || !path.basename(item.path).startsWith(`TC-EBUG-${ownerCode}-`)
          || owner.coverageOrigin !== "ad_hoc_synthesized" || owner.targetBuild !== targetBuild
          || ownerInputs.spec_source !== specSource || ownerInputs.preflight_yaml !== preflightYaml
          || !ownerCases.some((candidate) => candidate.path === item.path && candidate.remoteScope === "exact")
          || !item.claimIds.every((id) => id.startsWith(`EBUG-${bugCode}-`))) {
          throw new Error("Shared ad-hoc coverage must match a sibling published eBug owner plan, build, source, route plan and independently scoped Claims");
        }
      }
    }
  }

  const collectionProfile = normalizeCollectionProfile(
    Object.keys(asRecord(config.collectionProfile)).length ? config.collectionProfile : contract.collectionProfile
  );
  const additionalEvidenceRequirements = [
    ...DEFAULT_REQUIREMENTS,
    ...stringArray(config.additionalEvidenceRequirements)
  ].filter((value, index, array) => array.indexOf(value) === index);
  const verificationId = safeSegment(
    stringValue(config.verificationId) || defaultVerificationId(),
    "verificationId"
  );
  const attemptDir = path.join(
    ebugDir,
    "verification",
    safeSegment(targetBuild, "targetBuild"),
    verificationId
  );
  const planPath = path.join(attemptDir, "verification-plan.json");
  if (fs.existsSync(planPath)) throw new Error(`Verification plan already exists: ${planPath}`);
  fs.mkdirSync(attemptDir, { recursive: true });

  const verificationContext: AnyRecord = {
    schema_version: "ebug_verification_context/v1",
    bug_code: bugCode,
    original_build: originalBuild,
    target_build: targetBuild,
    target_build_policy: {
      mode: "at_or_after",
      comparison: "same_release_lineage_eight_digit_deployment"
    },
    selected_test_cases: selectedCases.map((item) => ({
      test_case_yaml: item.path,
      claim_ids: item.claimIds,
      reason: item.reason
    })),
    additional_evidence_requirements: additionalEvidenceRequirements,
    scope_rule: "Strengthen Evidence only for listed Claims; do not add Claims or expand remote eBug scope."
  };
  const originalSymptoms = stringArray(config.originalSymptoms);
  if (originalSymptoms.length) verificationContext.original_symptoms = originalSymptoms;

  const evidenceBase = stringValue(config.evidenceBase)
    || path.join("evidence-runs", safeSegment(stringValue(manifest.featureName) || "ebug-verification", "featureName").toLowerCase());
  const controllerInputs: AnyRecord = {
    evidence_base: evidenceBase,
    spec_source: specSource,
    preflight_yaml: preflightYaml,
    test_cases: selectedCases.map((item) => item.path),
    collection_profile: collectionProfile,
    verification_context: verificationContext
  };
  if (Object.keys(asRecord(contract.executionProfile)).length) {
    controllerInputs.execution_profile = contract.executionProfile;
  }
  if (Object.keys(asRecord(config.executionProfile)).length) {
    controllerInputs.execution_profile = config.executionProfile;
  }
  if (Object.keys(asRecord(contract.actionAuthorizations)).length) {
    controllerInputs.action_authorizations = contract.actionAuthorizations;
  }
  if (Object.keys(asRecord(config.actionAuthorizations)).length) {
    controllerInputs.action_authorizations = config.actionAuthorizations;
  }

  const plan = {
    schemaVersion: "verify_ebug_plan/v1",
    verificationId,
    createdAt: new Date().toISOString(),
    ebugDir,
    bugCode,
    bugUrl: stringValue(ebug.bugUrl),
    coverageOrigin,
    originalBuild,
    targetBuild,
    selectedTestCases: selectedCases,
    excludedRelatedTestCases: contractCases.filter((item) => item.remoteScope === "related_only"),
    controllerInputs,
    resultRecordPath: path.join(attemptDir, "verification.json")
  };
  fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`, { encoding: "utf8", flag: "wx" });
  process.stdout.write(`${JSON.stringify({ planPath, attemptDir, controllerInputs }, null, 2)}\n`);
}

try {
  main();
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.stderr.write(`${usage()}\n`);
  process.exit(1);
}
