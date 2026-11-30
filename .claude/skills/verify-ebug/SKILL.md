---
name: verify-ebug
description: Find CyberLink bugs by TR and Creator, explicit BugCodes, or local records; import remote-only bugs and select or synthesize exact executable coverage for a published CyberLink eBug, including ad-hoc bugs that did not originate from a Test Case, run it through evidence-suite-controller, decide the local verification result, package the smallest decisive Evidence set beside the eBug, and prepare a human-selection handoff for remote publication. Use when the user asks to verify, retest, confirm a fix, or package post-verification evidence against a target build. Use publish-ebug-verification for remote updates.
---

# Verify eBug

Verify all eligible published local eBugs, or one explicitly selected eBug, against their target builds without expanding remote scope. Treat `create-ebug` output or a provenance-bearing imported published eBug as the source record, `evidence-suite-controller` as the collection/review pipeline, and this skill as the inventory, planning, coverage-resolution, final-decision, packaging, and publication-readiness layer.

## Request routing

Accept TR + Creator, a TR with explicitly requested all bugs, an explicit BugCode list, or the existing all-local mode. A complete TR + Creator request already defines the scope; do not ask again. Read [references/tr-intake-and-rechecks.md](references/tr-intake-and-rechecks.md) for remote discovery/import, MyEdit environment selection, optional independent rechecks, and QR preparation. An unqualified request to verify all retains the existing all-local default; a TR-scoped request never silently falls back to local-only discovery.

For remote intake, complete discovery and import first, then apply the existing three phases only to the selected records. Preserve the existing plan, Evidence Review, packaging, and publication gates. Spec and RD Solution help interpret the reproduction; a material conflict with published Expected behavior needs a human decision.

Use the available authorized browser capability supported by the selected collector and preflight. Resolve historical names such as `chrome:control-chrome` to that capability; do not assume a tool with that literal name is installed. Do not transplant Claude-specific profiles, CLI sessions, or headless settings into the Evidence lane.

## Three-phase invariant

For the default all-local workflow, complete these phases in order:

1. Refresh every published local eBug from remote, select current `TRCreated` records, and prepare exactly one verification plan for each eligible BugCode that still needs verification.
2. Assemble the prepared plans into the fewest compatible batch suites, execute each batch through one `evidence-suite-controller` run, and decide every local eBug result from the shared suite ledger.
3. Package decisive Evidence beside each local eBug and produce the local verification reports.

After Phase 3, produce a publication-readiness report and stop for human BugCode selection. A request to prepare a QR additionally authorizes the local draft described in the intake reference, but no remote mutation. Hand selected attempts to `publish-ebug-verification`; never write to the remote eBug in this skill.

Do not skip the all-local status refresh when the user requests the default complete workflow. A request naming one BugCode may use single-eBug mode and skip unrelated records.

## All-local Batch Liveness and Blocker Isolation

Treat the default all-local request as one live batch whose terminal condition is the completion of all safely executable work, not the first blocked eBug.

- A coverage ambiguity, missing external artifact, missing action authorization, unsupported collector, inaccessible remote page, precondition blocker, or other `needs_*` outcome blocks only that BugCode unless it prevents the shared status refresh or prevents creating every verification worker.
- Do not classify a safely bounded Generate, upload of a declared local fixture, retry explicitly published in the reproduction, browser download, or other non-purchase action as missing authorization when it is required by the published eBug scope. The user's request to verify the eBug batch authorizes those bounded actions under **Published-Scope Action Authorization** below.
- Record the blocked BugCode, the exact missing input or authority, and its current classification, then continue Phase 1, Phase 2, and Phase 3 for every other eligible BugCode.
- Execute every prepared plan before returning a final response. One plan's blocked, failed, interrupted, needs-input, or missing-output stage must not stop later prepared plans.
- Package and finalize every completed result before returning a final response. A result or package problem for one attempt must not stop packaging other completed attempts.
- Do not return `final`, ask the user to say “continue,” or present a partial publication-readiness handoff while any other prepared plan or safely finishable package remains.
- Ask for all unresolved BugCode-specific inputs together only after the runnable queue and package queue are drained. The final batch report must distinguish completed, blocked, and awaiting-input rows.
- Stop the whole batch early only for a true batch-wide blocker: the current refresh cannot produce a valid inventory at all, required thread-management tools are unavailable for every plan, or a shared preflight prerequisite prevents every remaining plan from starting.

Each compatible all-local batch produces exactly one `review-issues-zh.yaml` after all of its Test Cases finish. Do not create one suite report per eBug. When incompatible plans require more than one batch suite, produce one report per compatibility group and then one conversation publication-readiness table after every group reaches a terminal condition.

## Required Context

Read `references/verification-contract.md` before selecting Test Cases or deciding a result.

For single-eBug mode, require:

- `ebug_dir`: one `.scratch/create-ebug/<bug-slug>/` directory containing `manifest.json`.
- `target_build`: the build that RD says contains the fix.

Prefer a published record with `manifest.json.ebug.bugCode`. If it is missing, stop and ask whether the user intends to verify a local draft rather than a published eBug.

For all-local mode, use `.scratch/create-ebug/` as `ebug_root` unless the user supplies another root. Derive each target build from the current remote `closedBuildNo`; do not use the original filed build as the fix target.

## Phase 1: Current Status and Plan Queue

1. Create one unique `sync_id` for the refresh pass.
2. Discover only direct child `.scratch/create-ebug/<bug-slug>/manifest.json` records.
3. For every record with `manifest.json.ebug.bugCode`, use `chrome:control-chrome` to open its exact `bugUrl` and read the current visible BugCode, workflow state, latest status log, complete visible status history, Closed Build No, and Testing Request rows. This is read-only remote access.
4. Require the visible BugCode to match the manifest, then call `scripts/update-local-ebug-state.ts` with `action: status_sync` and the same `syncId` for every successfully observed record. Store the current snapshot under `ebug.remoteStatus` and append it to `ebug.remoteStatusChecks`; do not overwrite publish-time evidence under `ebug.publishVerification`.
5. Give every published record an outcome. Record inaccessible, missing, or mismatched pages as refresh failures in the conversation and do not plan them from stale status.
6. Read the refreshed manifests directly and present one conversation inventory table. Only `ebug.remoteStatus.syncId` matching this pass counts as current; do not create a separate inventory artifact.
7. Classify each row:
   - `needs_plan`: current state is `TRCreated`, Closed Build No yields an eight-digit target build, and no fix verification exists for that build.
   - `verification_complete`: the target build already has a result and a valid Evidence Package.
   - `needs_replacement_attempt`: a result exists but its Evidence Package is missing or invalid. Never amend that immutable attempt; automatically prepare and execute a new attempt for the same target build under the current contract and result policy.
   - `plan_exists`: a result-less verification plan already exists for the current target build; execute or explicitly replace it rather than creating another.
   - `needs_target_build`: state is `TRCreated` but Closed Build No cannot yield the target build.
   - `needs_status_sync`: this refresh pass did not produce a valid matching snapshot.
   - `not_trcreated` or `not_published`: do not plan.
8. For every `needs_plan` and `needs_replacement_attempt` item, resolve exact coverage under the single-eBug Workflow below and run `scripts/prepare-verification-plan.ts`. Use a new verification id for a replacement attempt and keep the old attempt untouched. Keep the plan inside that eBug's versioned verification attempt directory. Do not create duplicate plans for `verification_complete` or an already active result-less attempt for the same target build.
9. Present the inventory, exact plan queue, and proposed compatibility-grouped batch suite queue before beginning Phase 2. If the user asked only to prepare plans, stop here. The tables are orchestration views, not new sources of truth.

## Workflow

Apply this workflow once per selected or Phase-1-eligible eBug.

1. Read `manifest.json`, `ebug-draft.md`, and `published-ebug.md` when present. Read only the original Evidence Runs, reviews, Test Cases, and spec sources needed to resolve exact remote eBug coverage.
2. Resolve the smallest complete ordered executable coverage that covers every reproduction path and Expected behavior actually published in the eBug, in this order:
   - Prefer `manifest.json.verificationContract.testCases` entries with `remoteScope: exact`.
   - Exclude `related_only` and unsynced local follow-ups from the verification gate.
   - For a legacy Test Case-derived record without `verificationContract`, trace Test Case ids and Claim ids from the published description and original Evidence Runs to exact YAML paths.
   - When no original executable Test Case exists, reuse an existing Test Case only if its reproduction path and Expected behavior are semantically exact; do not substitute a later broader regression case.
   - For an ad-hoc eBug with no exact executable coverage, follow **Ad-hoc Coverage Synthesis** below.
   - Do not use a glob or directory as controller input.
   - If two materially different candidate sets remain plausible, ask the user instead of guessing.
3. If coverage requires a materially modified or newly generated Test Case, run `test-case-reviewer` and resolve a `revise` result before preparing or executing a plan. Do not modify a Test Case merely to request stronger screenshots or metadata.
4. Validate the exact selected Test Case list with the chosen Suite Preflight Plan using `evidence-suite-controller/scripts/validate-suite-preflight.ts`. Resolve validation failures before handoff.
5. Preserve the selected order and write a verification plan with `scripts/prepare-verification-plan.ts`. Supply a resolved `verificationContract` in the plan config for legacy and ad-hoc records, and set the appropriate `coverageOrigin`.
6. In single-eBug mode, use `evidence-suite-controller` with that plan's exact `controllerInputs`. In all-local mode, do not invoke the controller once per plan; assemble compatible plans under **All-local Batch Suite Assembly** and invoke it once per compatibility group.
7. The controller must use user-visible Codex worker threads and complete one shared preflight, the complete de-duplicated primary Test Case list, review, gap triage, any granted single supplement round, stalled recovery, and exactly one Chinese suite report for that compatibility group.
8. Keep this turn alive until every batch controller reaches its terminal completion invariant or reports a permitted group-wide blocker. Do not decide from a partial Evidence Run or an intermediate worker message. Afterward inspect the final reviewed Evidence and final gap-triage result for every selected in-scope Claim, using shared Test Case outcomes for every mapped BugCode.
9. Decide exactly one eBug result using the contract reference:
   - `verified`
   - `failed`
   - `blocked`
   - `inconclusive`
   - `verified_with_follow_up`
10. Finalize the result and immutable Evidence Package together with `scripts/finalize-verification.ts`. One successful call must create `verification.json`, `verification.md`, the complete `evidence/` package, and the manifest summary; never leave a new result without its package.
11. After all selected local verifications finish, inspect the latest verification result, Evidence Package, and optional `remote-update.json` directly and present one conversation readiness table. Use `awaiting_human_publication_selection`, `already_published`, or `not_ready`; do not create a separate readiness artifact.
12. Stop after the table. A broad request to verify all authorizes only these three phases. Pass only explicitly human-selected BugCodes or verification attempts to `publish-ebug-verification` for remote evidence upload, comment, QA Report, and final status synchronization.

For all-local mode, apply coverage resolution and planning independently to every queued BugCode, execute controller work by compatibility group, then apply result decision and finalization independently to every BugCode. When one BugCode cannot advance or finalize, record its terminal local blocker and continue the shared suite and remaining BugCodes. Apply steps 11–12 only after every prepared plan and safely finishable Evidence Package has a terminal outcome.

## All-local Batch Suite Assembly

After every eligible plan exists, construct the controller queue across plans rather than inside each plan:

1. Group plans by compatible `preflight_yaml`, `collection_profile`, `execution_profile`, authenticated environment, and route/test-data acquisition contract. Target builds and BugCodes do not split a group when the same observed build can be evaluated independently against every mapped `target_build_policy`.
2. If the union of a group's Test Cases does not validate against one checked-in Preflight Plan, or its profiles or acquisition contracts conflict, split only at that incompatibility boundary. Never fall back to one suite per eBug merely because BugCodes differ.
3. Preserve first appearance order across the plan queue and de-duplicate exact Test Case YAML paths. Execute a shared Test Case once when its YAML identity, collection profile, execution profile, action authorization, and suite inputs are identical.
4. Build a Test Case job map containing the exact `test_case_yaml`, its `spec_source`, bounded action authorization, and every eBug `verification_context` that selects it. Conflicting action ceilings or specs make those jobs incompatible; do not silently merge them.
5. Pass the group to one controller using `test_case_jobs` and `verification_contexts`. A worker receives only the contexts mapped to its current Test Case. It must evaluate every mapped BugCode/Claim scope without adding Claims or allowing one eBug's scope to leak into another.
6. Run exactly one Suite Preflight Worker before the group's Test Case workers and exactly one Suite Report Worker after all group Test Case stages and retries. The report covers every BugCode represented in the group.
7. After the shared suite is terminal, project its ledger back onto each immutable verification plan. A shared Evidence Run may support multiple eBug attempts, but each `finalize-verification.ts` call must still select and copy only that eBug's decisive attachments into its own package.

The preferred all-local shape is therefore `all plans -> one compatible batch preflight -> all de-duplicated Test Cases -> one batch suite report -> per-eBug finalization`. Multiple preflights and reports are allowed only when the declared compatibility keys require separate groups.

## Replacement Attempts for Legacy Results

Treat a legacy result without a valid `evidence/evidence-package.json`, `verification-evidence.md`, `SHA256SUMS`, and packaged attachments as an incomplete historical attempt, not as completed verification.

- Never backfill, patch, delete, or reinterpret the old attempt.
- Automatically create a new verification attempt for the same current Closed Build target and execute it through the complete controller workflow.
- Apply the current `target_build_policy.mode: at_or_after`. A later deployment in the same unambiguous release lineage is eligible and must not be blocked merely because an older attempt required byte-equal build identity.
- Finalize the replacement result and Evidence Package atomically. Retain the legacy attempt as history.
- Do not ask the user whether to retry when the published scope remains executable under the current contract.

## Published-Scope Action Authorization

A request to verify one eBug or the default all-local batch authorizes the minimum non-purchase actions explicitly required to reproduce the published remote scope in the declared test environment. Carry this authorization into synthesized coverage and `controllerInputs.action_authorizations`.

This bounded authorization includes:

- uploading only fixtures already declared by the selected or synthesized Test Case;
- one Generate submission per distinct published reproduction path;
- one additional retry only when the published reproduction explicitly includes that retry;
- opening the generated result, browser download, and other non-destructive downstream actions explicitly required by the published Expected behavior;
- deletion only when an existing reviewed Test Case restricts it to a disposable result created inside that same execution.

Minimize consumption: merge paths only when doing so preserves exact published semantics, never submit speculative extra generations, and record the maximum authorized submissions per Test Case. Do not purchase credits, start checkout, change subscriptions, delete pre-existing user data, or expand beyond the published reproduction. Stop only when the site requires a purchase, the declared fixture is unavailable, the required target cannot be isolated safely, or an action falls outside this bounded policy.

## Evidence Packaging Gate

Package the smallest decisive set of files in the same finalization that records `verification.json`, before any remote update. Copy files; never move, rename, delete, or modify files in an Evidence Run.

1. Resolve the final effective Evidence per in-scope Claim. Use the round-1 supplement run only for Claims supplemented there; retain primary-run Evidence for unaffected Claims. Never replace decisive primary Evidence merely because a supplement run exists.
2. Select only files needed to support the exact local result:
   - `verified`: decisive Expected-behavior evidence, with before/after context when required to understand the state transition.
   - `failed`: the decisive reproduction plus any necessary pre-action context.
   - `blocked`: the visible or recorded blocking precondition.
   - `inconclusive`: the executed state and the conflicting or insufficient observation.
   - `verified_with_follow_up`: original-scope verification evidence only; keep follow-up evidence separate unless the user requests it.
3. Assign every file a plain ordered filename, one or more in-scope Claim ids, a role, and a concise summary. Allowed roles are `precondition`, `decisive_result`, `blocker`, `inconclusive_state`, and `context`.
   Write that summary, the top-level `summary`, and every Test Case and Claim outcome `summary` in the plain voice of `../_shared/report-voice.md`; they become `verification.md`, `verification-evidence.md`, and the eBug comment.
4. Pass the explicit ordered `attachments` list with the verdict and Test Case outcomes to `scripts/finalize-verification.ts`. Do not use a glob or directory as input.
5. Require every source file to be beneath the supplied `evidenceRoot`, every in-scope Claim to have at least one packaged file, and every output filename to be unique. Record that same root in `verification.json`.
6. Treat an existing `<verification-attempt>/evidence/` directory as immutable. Create a new verification attempt instead of replacing or amending an existing package.
7. Require finalization to produce the result, reports, `evidence-package.json`, `verification-evidence.md`, `SHA256SUMS`, and copied attachments together. If any gate fails, the attempt is not finalized and remote update is forbidden.

Use this config shape:

```json
{
  "planPath": "<ebug_dir>/verification/<target-build>/<verification-id>/verification-plan.json",
  "result": "verified",
  "summary": "The published behavior now matches Expected behavior.",
  "evidenceRoot": "<controller-evidence-root>",
  "testCaseOutcomes": [
    {
      "testCase": "<exact-test-case-path>",
      "status": "passed",
      "summary": "<reviewed outcome>",
      "claimOutcomes": [
        {
          "claimId": "CLAIM-001",
          "status": "passed",
          "summary": "<decisive reviewed result>"
        }
      ]
    }
  ],
  "attachments": [
    {
      "sourcePath": "<evidence-root>/<run>/<source-file>",
      "filename": "01-decisive-state.jpg",
      "claimIds": ["CLAIM-001"],
      "role": "decisive_result",
      "summary": "The expected state is visible after the original failing action."
    }
  ]
}
```

Treat `evidence-package.json` as the machine-readable source of truth for the next remote-update stage. Treat `verification-evidence.md` as its human-readable explanation and `SHA256SUMS` as the integrity record.

## Ad-hoc Coverage Synthesis

Synthesize verification coverage only when the published eBug unambiguously provides the route or starting state, prerequisites, reproduction actions, Actual behavior, Expected behavior, and an observable decision point. Convert that published contract into executable YAML; do not invent product requirements.

- Create a verification-specific YAML Spec Source under `test-specs/features/<feature-id>/verification/<bug-code>.yaml` containing only the published remote scope and provenance back to `published-ebug.md`.
- Create one or more Test Cases directly beside the eBug record as `<ebug_dir>/TC-EBUG-<bug-code>-NNN.yaml` when distinct published reproduction paths cannot be preserved in one executable Journey. Verification-only coverage belongs to that eBug and must not be added to generated feature regression cases.
- Use stable eBug-specific Claim ids and include only assertions needed to decide the published Expected behavior.
- Reuse safe existing route aliases and fixtures. When the published reproduction requires generation, declared-fixture upload, an explicit retry, or browser download, synthesize the smallest exact coverage and apply **Published-Scope Action Authorization** automatically. Purchase and unsafe deletion remain forbidden.
- Run `test-case-reviewer` and resolve `revise`, then run the Suite Preflight validator before creating the verification plan.
- Pass the synthesized Spec Source and Test Case through a config-supplied `verificationContract` with `coverageOrigin: ad_hoc_synthesized`.

When the published eBug omits a decisive Expected behavior, two reproduction interpretations remain plausible, the current product spec materially conflicts with the published Expected behavior, or execution requires purchase or an action outside **Published-Scope Action Authorization**, stop planning or executing that BugCode and record the exact required decision or authorization. In single-eBug mode, ask the user immediately. In all-local mode, continue every other runnable BugCode and ask for all unresolved inputs together only after the runnable and package queues are drained. Do not silently choose the current spec over the remote eBug or vice versa.

## Verification Context

Each plan owns one bounded `verification_context`. In a batch suite, the controller passes the complete list of contexts mapped to the current Test Case unchanged through collection, review, triage, and supplement stages. Use each context to strengthen observation of only its listed Claims, for example:

- capture the visible state immediately before the original failing action;
- capture the decisive post-action state;
- record the final URL and tab behavior;
- record visible DOM identifying the successful destination;
- verify the observed build against the `target_build_policy`; treat Closed Build as the minimum build containing the fix, so an equal or later deployment in the same unambiguous release lineage is eligible;
- bind the exact fixture and input identity;
- compare the observed result with the original symptom.

Additional evidence requirements must not add Claims, change Expected behavior, authorize undeclared actions, or turn related-only coverage into an eBug verification gate.

## Selection Rules

- Select one Test Case only when it covers the complete published eBug scope.
- Select every original Test Case when the eBug combines multiple reproduction paths.
- Prefer the Test Case and Claims that produced the published actual/highlight evidence over a later similar Test Case.
- Treat an ad-hoc synthesized Test Case as exact only because its reviewed Spec Source is bounded to the published eBug; do not promote it into broader feature coverage implicitly.
- Treat an unsynced local follow-up as `related_only` unless the remote eBug was verified to include it.
- Record a reason and the exact in-scope Claim ids for every selected Test Case.
- Preserve explicit action authorizations. For actions covered by **Published-Scope Action Authorization**, derive a fresh bounded authorization from the current verification request rather than from the previous Evidence Run.

## Result Gate

Do not report `verified` merely because the original screenshot is absent or the controller workflow completed.

Apply `target_build_policy.mode: at_or_after` to fix verification. Accept the exact target build or a chronologically later deployment in the same unambiguous product release lineage. For eight-digit deployment suffixes within the same release/year lineage, compare them numerically. Do not block merely because the live deployment is later than Closed Build. Block only when the observed build is earlier, belongs to a different or ambiguous lineage, cannot be established, or crosses a calendar boundary whose ordering cannot be proved from available metadata.

- `verified`: every selected in-scope Claim has decisive reviewed evidence of Expected behavior, and no selected Claim remains failed, blocked, inconclusive, supplementable, precondition-blocked, or unresolved.
- `failed`: at least one selected in-scope Claim reproduces the original symptom or another issue directly prevents the same Expected behavior.
- `blocked`: an external precondition prevents at least one required in-scope Claim from being executed or observed.
- `inconclusive`: execution occurred but at least one required in-scope Claim lacks decisive or internally consistent evidence.
- `verified_with_follow_up`: the `verified` gate passes and a new issue outside the original remote scope was observed. Record it separately; do not silently add it to the eBug gate.

If selected Claims have mixed terminal outcomes, use `failed` when any original-scope failure is decisive; otherwise use `blocked` or `inconclusive` according to the unresolved gate. Explain the mixture in the record.

## Local Outputs

Store immutable attempts beneath:

```text
<ebug_dir>/verification/<target-build>/<verification-id>/
├── verification-plan.json
├── verification.json
├── verification.md
├── remote-update.json              # written later by publish-ebug-verification
└── evidence/
    ├── evidence-package.json
    ├── verification-evidence.md
    ├── SHA256SUMS
    └── <ordered decisive attachments>
```

Append only a concise summary to `manifest.json.ebug.fixVerifications`. Keep publish-success signals under `manifest.json.ebug.publishVerification`; legacy `manifest.json.ebug.verification` is publish verification, not fix verification.
