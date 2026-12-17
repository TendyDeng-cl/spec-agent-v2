# eBug Verification Contract

## Contents

- Source contract
- Coverage origin
- Ad-hoc coverage synthesis
- Verification plan
- Test Case selection
- Controller handoff
- Final decision
- Local record

## Source contract

New `create-ebug` records should store this optional-but-expected block when the bug came from generated Test Cases:

```json
{
  "verificationContract": {
    "specSource": "test-specs/features/example/feature.yaml",
    "preflightYaml": "test-cases/generated/example/example-suite-preflight.yaml",
    "testCases": [
      {
        "path": "test-cases/generated/example/TC-EXAMPLE-001.yaml",
        "claimIds": ["EXAMPLE-CLAIM-001"],
        "remoteScope": "exact",
        "reason": "Produces the reproduction and evidence published in the eBug"
      }
    ],
    "collectionProfile": {
      "agent": "web-evidence-agent",
      "browser": "Chrome",
      "control": "chrome_plugin"
    }
  }
}
```

`remoteScope` accepts only:

- `exact`: part of the published eBug and included in the verification gate.
- `related_only`: related local coverage not verified as published remotely.

Keep Test Case paths repository-relative and ordered. Each `claimIds` entry must exist in that exact Test Case. Do not treat an id-only local note as an executable Test Case path.

## Coverage origin

Every generated verification plan records one origin:

- `manifest_contract`: exact coverage came from `manifest.json.verificationContract`.
- `legacy_resolved`: exact coverage was reconstructed from original Test Cases, Evidence Runs, and the published eBug.
- `ad_hoc_synthesized`: the published eBug did not originate from an executable Test Case, so reviewed verification-specific coverage was synthesized from its remote scope.

Pass `coverageOrigin` in the plan config for reconstructed or synthesized coverage. The preparation script defaults to `manifest_contract` only when it reads the contract from the manifest, and to `legacy_resolved` when a config supplies a contract.

## Ad-hoc coverage synthesis

Use this path only when the published eBug itself is an unambiguous executable contract. Require all of:

- route or starting state;
- required preconditions and safe inputs;
- ordered reproduction actions;
- published Actual behavior;
- published Expected behavior; and
- a visible, downloadable, URL, tab, DOM, or other reviewable decision point.

Create:

```text
test-specs/features/<feature-id>/verification/<bug-code>.yaml
.scratch/create-ebug/<bug-slug>/TC-EBUG-<bug-code>-001.yaml
```

The Spec Source must identify the BugCode and published record, preserve only the remote reproduction and Expected behavior, and declare every eBug-specific Claim used by the Test Case. The Test Case must be a direct child of its `.scratch/create-ebug/<bug-slug>/` directory. The controller validator accepts that narrowly scoped exception for `TC-EBUG-*.yaml` while continuing to reject other unrelated directories.

Run `test-case-reviewer` for every synthesized or materially changed Test Case and resolve `revise`. Then run the controller's `validate-suite-preflight.ts` over the exact ordered list. A generic scanner contract marked `deferred` may explain how an ad-hoc issue was discovered, but it is not executable coverage by itself; synthesize a feature-specific contract from the published eBug instead of changing the scanner's global status.

Do not synthesize when Expected behavior is absent or conflicts materially with the current product spec. Ask the user which contract governs verification. Do not add actions that need upload, generation, purchase, deletion, or other authorization without explicit bounded `action_authorizations`.

## Verification plan

Prepare a plan using:

```bash
node .codex/skills/verify-ebug/scripts/prepare-verification-plan.ts config.json
```

Config example:

```json
{
  "ebugDir": ".scratch/create-ebug/example-bug",
  "targetBuild": "07192000",
  "evidenceBase": "evidence-runs/example",
  "additionalEvidenceRequirements": [
    "Capture the visible state immediately before the original failing action",
    "Capture the decisive post-action state and final URL"
  ]
}
```

For a legacy manifest, include a fully resolved `verificationContract` in this config. The script validates exact files and Claim ids but does not guess semantic coverage.

For an ad-hoc eBug, supply its reviewed synthesized contract and provenance explicitly:

```json
{
  "ebugDir": ".scratch/create-ebug/ad-hoc-bug",
  "targetBuild": "07192000",
  "coverageOrigin": "ad_hoc_synthesized",
  "verificationContract": {
    "specSource": "test-specs/features/example/verification/MYE260700-0001.yaml",
    "preflightYaml": "test-cases/generated/example/example-suite-preflight.yaml",
    "testCases": [
      {
        "path": ".scratch/create-ebug/ad-hoc-bug/TC-EBUG-MYE260700-0001-001.yaml",
        "claimIds": ["EBUG-MYE260700-0001-EXPECTED-001"],
        "remoteScope": "exact",
        "reason": "Executable form of the Expected behavior published in MYE260700-0001"
      }
    ]
  }
}
```

The plan contains:

- eBug identity and original build;
- target build;
- exact ordered selected Test Cases and in-scope Claims;
- selection reasons;
- `controllerInputs` for `evidence-suite-controller`;
- bounded per-eBug `verification_context`, later mapped into a batch Test Case job when applicable;
- the eventual result-record path.

When a historical result lacks its immutable Evidence Package, create a new plan with a new verification id. Never amend the historical attempt. Apply the current `at_or_after` build policy to the replacement attempt.

For published reproduction paths that require declared-fixture upload, Generate, an explicitly published retry, or browser download, record the minimum bounded authorization in `actionAuthorizations`. A verification request authorizes one Generate per distinct published reproduction path plus only the retries explicitly present in the published reproduction. It never authorizes credit purchase, checkout, subscription changes, deletion of pre-existing data, or speculative extra submissions.

The script refuses to overwrite an existing plan. Use a new `verificationId` for another attempt.

## Test Case selection

Apply this order of authority:

1. Exact `verificationContract` entries captured when the eBug was created.
2. Exact Test Case and Claim paths referenced by the original Evidence Run included in published attachments or description.
3. An existing Test Case whose reproduction and Expected behavior are semantically exact.
4. A reviewed ad-hoc synthesized Spec Source and Test Case when no original executable coverage exists.
5. Human-confirmed mapping for any remaining ambiguity or spec conflict.

Choose the smallest set whose union covers every published reproduction path and failing Claim. Do not select a later, broader regression case merely because it has a similar title.

If an original executable case is missing or no longer semantically exact but the published route, fixtures, ordered actions, Actual behavior, Expected behavior, and decision point are unambiguous, synthesize one or more eBug-local Test Cases automatically. Split materially different published paths instead of weakening them into one substitute flow. Apply the bounded published-scope action authorization rather than stopping merely because Generate or fixture upload is required.

## Controller handoff

For single-eBug mode, pass the plan's exact values:

```yaml
evidence_base: <controllerInputs.evidence_base>
spec_source: <controllerInputs.spec_source>
preflight_yaml: <controllerInputs.preflight_yaml>
test_cases: <controllerInputs.test_cases>
collection_profile: <controllerInputs.collection_profile>
verification_context: <controllerInputs.verification_context>
```

Also pass `execution_profile` and Test Case-keyed `action_authorizations` when present. The controller remains content-blind and passes `verification_context` unchanged to the relevant workers.

For all-local mode, do not call the controller once per plan. Group compatible plans as specified by `verify-ebug`, de-duplicate exact Test Case paths, and construct ordered `test_case_jobs`. Each job carries its exact `spec_source`, effective action authorization, and the unchanged `verification_contexts` for every BugCode selecting that Test Case. Invoke one controller per compatibility group, producing one preflight and one `review-issues-zh.yaml` for the whole group. Afterward project the shared ledger back onto each plan and finalize each eBug independently.

Treat `verification_context.target_build` as the minimum build containing the fix. Under `target_build_policy.mode: at_or_after`, accept an exact match or a chronologically later eight-digit deployment in the same unambiguous product release lineage. Block affected Claims when the observed build is earlier, is from another or ambiguous lineage, cannot be established, or crosses a calendar boundary whose order cannot be proved. Never treat an eligible later deployment as a mismatch merely because it is not byte-equal to Closed Build.

## Final decision

Use the final reviewed run for each Test Case. When a supplement exists, use its review and round-1 triage for Claims covered by the supplement and retain unaffected final outcomes from the primary run.

The controller's completion and Chinese issue report are workflow outputs, not an eBug verdict. Decide only after matching every selected `claimId` to decisive reviewed Evidence and its final triage disposition.

Scope rules:

- A same-scope failure makes the eBug `failed`.
- A related-only new issue does not fail the original gate; use `verified_with_follow_up` only if every exact Claim passed.
- `blocked`, `inconclusive`, missing review output, and unresolved evidence gaps cannot be converted to `verified`.
- A supplement can resolve an evidence gap but cannot change the Expected behavior or add a second supplement round.

## Local record

Record a terminal result using:

```bash
node .codex/skills/verify-ebug/scripts/finalize-verification.ts result-config.json
```

Require one outcome for every selected Test Case and every selected in-scope Claim, plus an explicit ordered attachment list covering every in-scope Claim. Record Evidence Run, review, and triage paths. The script enforces result consistency and Evidence Root containment, then writes `verification.json`, `verification.md`, the immutable Evidence Package, and the summary in `manifest.json.ebug.fixVerifications` as one finalization.

Use `remoteUpdate: "not_requested"` throughout this skill. After human selection, hand the immutable attempt to `publish-ebug-verification`; that skill records the remote publication without rewriting original evidence or the verification verdict.
