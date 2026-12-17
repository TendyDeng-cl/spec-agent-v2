---
name: publish-ebug-verification
description: Convert human-selected completed Test Case Evidence Runs into an immutable eBug verification result when needed, then publish the result to CyberLink eBug by uploading decisive evidence, saving a tagged comment, creating the matching TR QA Report with OK, Fail, or NotVerified, refreshing the eBug, and synchronizing its authoritative remote state locally. Use when the user asks to pass, fail, update, report, finalize, or close a BugCode from completed Test Case evidence, or to publish an existing verify-ebug attempt.
---

# Publish eBug Verification

Publish one human-selected eBug verification result. Accept either an existing immutable `verify-ebug` attempt or completed Test Case Evidence Runs that can be converted into one during this workflow. Treat evidence upload, comment save, QA Report save, and any resulting workflow transition as distinct external side effects. Never infer publication authorization from a prior request to execute or verify Test Cases.

## Input modes

### Existing verification attempt

Use the existing `verification.json`, `verification.md`, and `evidence/evidence-package.json` without re-evaluating the result from scratch.

### Completed Test Case evidence

When the user identifies a `bug_code` and asks to publish a result from completed Test Cases, do not require them to run `verify-ebug` separately. Within the same request:

1. Read `verify-ebug/SKILL.md` and use its verification contract to map the selected completed Evidence Runs to the original eBug scope.
2. Require terminal Test Case artifacts and claim-level outcomes. Use review and triage artifacts when present. Reject active, partial, missing-output, or otherwise unfinished runs.
3. Match only claims that reproduce or disprove the original eBug symptom. Do not turn an overall Test Case pass/fail label into an eBug result without claim-level scope mapping.
4. Derive the result:
   - `verified` or `verified_with_follow_up` only when all original-scope claims are decisively fixed;
   - `failed` when decisive evidence reproduces any original-scope symptom on an eligible build;
   - `blocked` or `inconclusive` when the selected evidence cannot decide the original scope.
5. If the requested Passed/Failed outcome conflicts with the derived result, stop before remote side effects and report the mismatch. Never force evidence into the requested outcome.
6. Materialize the normal immutable verification artifacts and Evidence Package under the eBug verification directory. This conversion is an internal stage of this skill, not a separate user prerequisite.
7. Continue with the publication workflow below using only that materialized attempt.

A request such as “use these completed Test Cases to fail `<BugCode>`” explicitly authorizes publishing the derived `failed` result, including its evidence upload, comment save, and matching `Fail` QA Report. It does not authorize a different result. `NotVerified` always requires separate explicit confirmation.

## Required input

For both input modes require:

- one explicit human-selected `bug_code` and either a verification attempt or completed Test Case Evidence Runs;
- its `verification.json`, `verification.md`, and `evidence/evidence-package.json`;
- `manifest.json.ebug.bugUrl` and one current Testing Request `tr_code`;
- the target build, Test Case ids, exact local result, summary, and decisive observations.

For completed Test Case input, create the three verification artifacts before publication, then apply the same requirements. Accept `verified`, `verified_with_follow_up`, `failed`, `blocked`, and `inconclusive`. Reject an unfinished attempt, unfinished Test Case run, ambiguous original-scope mapping, or missing Evidence Package.

## Result mapping

| Local result | Comment tag | QA Test Result | Bug result |
| --- | --- | --- | --- |
| `verified`, `verified_with_follow_up` | `[Agent][Verification][Passed]` | `OK` | `OK` |
| `failed` | `[Agent][Verification][Failed]` | `Fail` | `Fail` |
| `blocked`, `inconclusive` | `[Agent][Verification][Failed]` | `NotVerified` | `NotVerified` |

Preserve the exact local result in the comment and QA details. Never describe `blocked` or `inconclusive` as a reproduced product failure. Require explicit human confirmation before saving a `NotVerified` QA Report.

## Workflow

### 1. Revalidate the selected attempt

1. If the input is completed Test Case evidence, finish the conversion above first. Read the resulting three required verification artifacts directly.
2. Require every ordered package attachment to exist in the adjacent `evidence/` directory and use only `attachments[].filename`. Do not scan the directory or upload package metadata, hashes, plans, duplicate images, or unrelated follow-up evidence.
3. Use `chrome:control-chrome` with the user's authenticated Chrome session. Open the exact `bugUrl`; confirm URL and visible BugCode match the selected record.
4. Read the current workflow state. If it no longer permits the intended publication, stop for human review.

### 2. Upload decisive evidence

1. Select `Upload/Delete Files`; never select an existing attachment's delete checkbox.
2. Populate one file input per ordered package attachment. Select the adjacent `+` until enough inputs exist.
3. Check `Upload file(s) total size is more than 5 MB?` only when the selected files actually exceed 5 MB. Keep `do not overwrite the original` enabled unless explicitly told otherwise.
4. Submit `Upload File(s) & Delete File(s)`, return to the eBug, and verify every exact server-displayed filename. Stop on a missing, renamed, or rejected file.

### 3. Save the verification comment

1. Compose the report using the contract below and the exact uploaded filenames.
2. Fill Comment input. Stop for inspection unless the current request explicitly authorizes comment save.
3. Select `Save Comments` only when authorized.
4. Verify the saved comment in visible history with the expected tag, body, user, and timestamp.
5. Run `scripts/record-remote-verification.ts` with the verification path, exact filenames, tag, timestamp, visible user, and `commentVisible: true`. This creates immutable `remote-update.json`; never record success from the click alone.

### 4. Create and save the QA Report

1. Open:

   ```text
   https://ecl.cyberlink.com/TR/TRHandle/HandleMainTR.asp?IsFromMail=true&TRCode=<TR_CODE>
   ```

2. Confirm the URL and visible TR Code. Find the `Create QA Report` row and select its `Create` control with the default Standard Report (`QRtmpid=21146`), unless explicitly told otherwise.
3. Fill Short Description, Test Result, and Test Result Details using the format contract. Locate the exact BugCode by hidden input value; derive its `BugResultN` and `BugReasonN` controls from that row. Leave unrelated rows unchanged.
4. Apply the result mapping. Read back all filled fields.
5. Stop as an unsubmitted draft unless the current request explicitly authorizes `Save` for this TR, BugCode, and result. For `NotVerified`, require explicit confirmation even when earlier actions were authorized.
6. Select the unique visible `input[type="submit"][value="Save"]` once.
7. Confirm persisted state: the TR lists a new QR Code and its QA Report detail shows the expected TR Code, Short Description, Test Result, BugCode, Bug result, and Reason. Record QR Code, QRID, URL, creator, and creation time.

### 5. Refresh remote state and synchronize local state

1. Return to the exact eBug URL and reload it. Confirm the visible BugCode.
2. Read the latest Status Log, complete visible status history, Closed Build No, and Testing Request rows. Require the expected TR and QR relationship with the published QA state.
3. Update `manifest.json` and `published-ebug.md` from this refreshed page, not from an assumed transition:
   - record the remote comment publication and QA Report reference;
   - store the latest generic publication summary under `ebug.verificationPublication`; do not use a close-only field name because Fail and NotVerified use the same workflow;
   - update current workflow state, latest status log, Testing Request row, sync time, and status history;
   - set local `closed` only when the refreshed eBug visibly reports `Close`;
   - otherwise retain the exact observed state, including failed or NotVerified outcomes.
4. Return the published tag, QR Code, QA result, observed workflow state, and local files updated.

## Comment contract

Use `[Agent][Verification][Passed]` for `verified` or `verified_with_follow_up`; otherwise use `[Agent][Verification][Failed]`. Include the observed build, exact local result, Test Case ids, numbered decisive observations with filenames, plain-language verdict, and final attachment list.

```text
<tag>

Verification <passed-or-did-not-pass> on build <observed-build>.
Local result: <exact-local-result>
Test Case: <ids>

<Verified-or-Observed> results:
1. <decisive observation>
   Evidence: <exact-uploaded-filename>

Result: <fixed, reproduced, blocked, or inconclusive conclusion>.

Attached evidence:
- <exact-uploaded-filename>
```

Write each decisive observation, the `Result:` line, the QA Report `<verification summary>`, and `<Decisive observations>` in the plain voice of `../_shared/report-voice.md`: what the tester did and what the screen showed. Tags, the local result value, Test Case ids, builds, and filenames stay exact.

For `verified_with_follow_up`, state that the original eBug is fixed and identify the separately recorded follow-up without including follow-up evidence in the original gate.

## QA Report format

Use this Short Description shape, including the literal tag:

```text
<product> - <version> [Agent Filed] <feature> : <verification summary> (build <target-build>)
```

Use this Test Result Details shape:

```text
Build <target-build>: <BugCode> <verified-or-failed-or-not-verified> with <Test Case ids>. <Decisive observations>. <State whether the original symptom was reproduced or why no decision was possible.>
```

Use this Bug Reason shape:

```text
<Verified-or-failed-or-not-verified> on build <target-build> with <Test Case ids>. <Claim-level outcome>. <Exact conclusion.>
```

Observed Standard Report controls:

- Short Description: `input[name="ShortDescription"]`
- Test Result: `input[name="t685722"]`
- Test Result Details: `textarea[name="t685723"]`
- Bug result: `input[name="BugResultN"]` with `OK`, `Fail`, and `NotVerified`
- Bug reason: `textarea[name="BugReasonN"]`

Treat dynamic numeric names as hints and re-inspect the row if the template changes.
