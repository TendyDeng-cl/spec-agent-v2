# TR intake, environment selection, rechecks, and QR handoff

## Scope and discovery

Examples: `驗證 TR260623-005，Creator Jack，preview` selects that Creator's TRCreated bugs; `驗證 TR260623-005 全部` selects all TRCreated bugs on that TR. An explicit BugCode list selects only those codes and reports their current states without silently replacing them. With only a TR and no Creator/all/list, ask which scope is intended while doing independent read-only setup. A bare version such as `5.7` is ambiguous. For `MyEdit v5.7`, search Retail TRs and require a unique exact Short Description match; ask if zero or multiple matches exist.

Use an available authorized eCL query connector when supported. Discover its actual tool/schema before use; legacy service/query names are hints, not guaranteed tools. Submit Creator, Status=TRCreated, ParentTRCode when supplied, and the selected ProductName together in the first combined bug query. Never fetch an entire TR and then filter Creator locally. Read all pages of the filtered response, compare unique BugCodes with the returned total, and preserve source ordering. If server-side filtering is unavailable, use the equivalent eCL search UI; if neither route supports the requested filter, report that limitation instead of broadening the query.

Fetch details only for the selected bugs: published reproduction, Actual/Expected, Note/spec/Figma references, original attachments, RD RootCause/Solution, original reported build, Closed Build No, current state/history, and Testing Requests. Reuse matching local BugCode records. An unavailable record blocks that code; continue others. A failed/incomplete search must be reported as incomplete, never as zero bugs or a complete inventory.

## Environment and build

MyEdit is the default product; biz/business/B2B/企業版 selects MyEdit Biz. Demo/test is the default stage; preview and production/正式站 override only the stage. Explicit user URLs take precedence and must be reconciled with the selected product before execution.

| Product | demo/test | preview | production |
| --- | --- | --- | --- |
| MyEdit | https://demo.myedit.online/en | https://preview.myedit.online/en | https://myedit.online/en |
| MyEdit Biz | https://business-demo.myedit.online/en/home | https://business-preview.myedit.online/en/home | https://business.myedit.online/en/home |

ProductName filtering follows product, not stage. Confirm the actual authenticated host/route and observed build during preflight; use version.json when available and valid for that deployment, otherwise the collector's supported build observation. Closed Build is the minimum fix target, never proof of the live deployment. Apply the existing at_or_after lineage policy. If a reviewed Test Case/preflight points to a different environment, prepare and review compatible inputs rather than silently overriding its URL. Never mutate already recorded Evidence to change the environment.

Check session validity on a protected tool route. Wait for visible account/credit state to settle after login; if resource status appears inconsistent, refresh once and observe again before classifying a blocker. A resource message alone does not prove the original bug failed. Keep credentials in the existing authenticated browser or user login flow; never copy profiles or credentials from the Claude skill.

## Import published bugs without creating new remote bugs

Import is local-only. Search direct child manifests by exact `ebug.bugCode`; if multiple records match, resolve the duplication before writing. Reuse existing records without replacing original publication material. For a new code, create `.scratch/create-ebug/<lowercase-bugcode>/` exclusively; a pre-existing conflicting directory requires another safe destination, never overwrite.

Write `published-ebug.md` as a faithful snapshot of the current published content, with source URL, BugCode, observation timestamp, reported build, state, Closed Build, TR rows, full reproduction and Actual/Expected, Notes, RD Solution, and attachment references. Distinguish unavailable fields from empty fields. Preserve remote wording; do not invent missing observations or claim an imported bug was filed by this workflow. Download only needed accessible source attachments and record provenance; absent fixtures block only dependent coverage.

Create a minimal manifest compatible with the existing scripts using observed values:

```json
{
  "featureName": "<resolved feature name>",
  "ebug": {
    "bugCode": "<observed BugCode>",
    "bugUrl": "<observed exact eBug URL>",
    "buildNo": "<original reported build>"
  }
}
```

These are existing manifest fields, not a new schema. Do not populate publishVerification or publication-success fields to pretend the import performed publication. Record intake provenance, query scope and selected environment in published-ebug.md. If the original build is unavailable, retain the snapshot and report the missing input; never substitute Closed Build to satisfy the planner. Use update-local-ebug-state.ts with a current visible matching BugCode and the refresh pass syncId before eligibility classification. For an imported record with no original Test Case, use reviewed ad-hoc coverage synthesis and supply its verificationContract explicitly to prepare-verification-plan.ts.

Run the normal current-status and planning phases on exactly the imported/reused selection, excluding unrelated local records. Later all-local requests can discover these manifests normally. Do not rerun create-ebug remote submission for imported bugs.

## Scheduling and optional independent rechecks

Keep the controller's existing worker lifecycle and supported concurrency policy. Do not force five parallel workers. Account-global settings, credit balances, storage, and relative selectors such as latest item can conflict even with separate browser profiles; isolate resources or serialize affected work. Record exact start/end timestamps and elapsed time from run telemetry in the conversation report; use Asia/Taipei for displayed times and never estimate missing telemetry.

Default verification uses reviewed Evidence without mandatory repetition. Offer or apply three independent rechecks only when the user requests them, or when an already authorized flaky-behavior investigation requires repetition within its action ceiling. Each recheck uses a fresh controller execution and independent observation against the same published contract; do not disclose earlier verdicts to its collector. Preserve every run/review, the order, and their Claim outcomes. Do not use a supplement round as an independent reproduction run.

Rechecks require an explicit total action budget. The default one Generate per published path does not authorize three additional generations; obtain the additional bounded authorization before such runs. Never multiply purchases, deletes, or retries implicitly. All three decisive same-scope failures confirm a repeated failure. A pass or inconclusive recheck prevents a claim of consistently reproduced failure: report the mixed observations, retain decisive failures, and classify under the existing Result Gate. Never convert a demonstrated failure into verified by majority vote. A deterministic DOM measurement may support a decisive failure without repetition, but it still needs screenshot/context and normal review.

When rechecking, finalize a separate immutable attempt for each execution rather than overwriting its package. Summarize the complete series in the readiness conversation and any local QR draft, linking all attempts; never cherry-pick a passed attempt for publication while hiding contradictory results.

## Local QR preparation and publication

If asked to prepare/fill a QR, after terminal verification create a local `qr-draft.md` beside each selected attempt with TR, BugCode, environment, observed build, target build, exact verdict, English reason, decisive attachment filenames and attempt links. Read publish-ebug-verification's current result mapping and format contract rather than inventing another mapping. Include elapsed times only when measured. Group the conversation handoff by TR/environment/observed build; this grouping does not authorize a new multi-bug remote QR implementation.

Preparing a QR authorizes this local draft. Opening/filling a remote form and uploading/commenting/saving are handled by publish-ebug-verification under its own authorization rules. After showing concrete outcomes and drafts, request only the missing selection or publication authorization. If the user already explicitly selected the BugCodes, TR and derived results for publication, hand off within the same task without asking for redundant permission; preserve the publisher's explicit NotVerified confirmation gate. A broad verify-all or prepare-QR request alone never authorizes Save. Verify persisted QR identity and fields through the publisher before reporting success.
