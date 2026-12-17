# Combined workflow precedence — 2026-10-06

The main SKILL.md owns the default editable HTML review loop. Current instructions and exact returned reviewed fields override historical examples below. Keep full evidence locally; upload the reviewed selection. Do not change reviewed build metadata automatically when checking a live build. MCP-specific requests preserve their requested route and capability checks; ordinary local review does not require Claude or Rocket Fuel. The 9/9 batch tags and Note wording apply only to that batch.

# create-ebug knowledge.md — MyEdit Business Description/Suggestion format

Last verified: 2026-09-10 (Asia/Taipei)
## Session entry — 2026-09-23 (Codex → Claude → eCL workflow)

- For a create-eBug, create-QR, or verify-eBug request, Codex first asks Claude to inspect the exact TR and relevant eBug state through eCL MCP. Codex checks the product's live `/version.json`, prepares or verifies the local eBug, verification, or QR draft using the relevant skills, and hands the complete packet and exact instructions to Claude for remote construction.
- Refresh `/version.json` immediately before each new eBug and use its build token for that filing. For verification and QR, record the live build but preserve the fix target build from the TR/eBug or selected verification attempt.
- Claude may publish through eCL MCP only after the connected server exposes the required write-tool schema and the current request authorizes that action. Check persisted BugCode or QR Code, linkage, status, result, and attachments after a write; look up an uncertain result before retrying.
- The user reports an `ECL MCP` connector in Claude's Connectors list. On 2026-09-23, this machine's Claude Code CLI separately reported no MCP servers and `claude -p` reported `Not logged in`; those CLI observations do not disprove the app connector. Inspect the active Claude connector's tools and permissions. The local `ecl-mcp` skill documents read-only tools; if the active connector exposes no applicable write tool, stop at the completed local draft and report that exact blocker. Do not present MCP creation or verification publication as completed, and do not silently switch to Chrome or REST for an MCP-specific request.
- Use `verify-ebug` for evidence-based local fix verification and `publish-ebug-verification` for the selected remote verification update and TR QA Report (QR). A verify request alone does not authorize QR publication. Run Rocket Fuel's bounded Same Page Meeting on the draft and handoff before remote construction; it does not change the eCL action gates.
## Latest user-approved batch-review rules (2026-09-09)

For MyEdit Business UI-review batches, apply these rules unless the user provides a newer instruction:

- Short Description starts with `MyEdit Biz <version> - [UI]`; never add `[Agent Filed]`.
- Use the user's supplied product, project, version, build number, owner/creator, and parent TR values for the batch.
- Description/Suggestion headings use `Repro Steps:`, `Result:`, `Expect Result:`, and `Note:`.
- Keep the reproduction steps numbered and do not add a separate Build line.
- For the 9/9 UI Review batch, Note is:
  ```text
  Note:
  1. Raised in 9/9 UI Review
  2. Figma =
  <GPT Reviewed>
  ```
- Keep `<GPT Reviewed>` on the final Note line. Number every Note item when there is more than one.
- Leave `Figma =` blank when no link was supplied; preserve a supplied Figma URL exactly.
- Expand the shorthand `TTI` to `AI Image Generator` when it appears as the tool title in a Short Description (for example, `MyEdit Biz 1.9.0 - [UI] AI Image Generator: Opening Reference Images does not auto-scroll...`). Keep `TTI` in reproduction steps only when useful as an alias. (User feedback, 2026-09-10.)
- Terminology (user feedback, 2026-09-10): interpret `asterisk` as `* mark`; preserve or render that wording as `* mark` in future issue text.
- Evidence-upload preference (user feedback, 2026-09-10): for future eBug filings, upload only the highlighted UI screenshot by default. Omit `.txt` source/spec attachments and the unhighlighted actual screenshot unless the user specifically requests them for that filing.
- When the full evidence set is requested, attach the highlighted live-UI screenshot, the actual live-UI screenshot, and the supporting spec/source text (or spec screenshot) separately; otherwise follow the newer highlighted-screenshot-only preference above. Never use a screenshot of the source document as the main UI evidence.
- Tag Input (user feedback, 2026-09-10): add the tag `ROCK` to every eBug in the current 14-bug 9/9 UI Review batch. Future editable reports must expose a per-bug Tag Input field so the user can add, remove, or change tags before export and replay them exactly.
- Severity (user feedback, 2026-09-10): future editable reports must expose a per-bug Severity dropdown with `Fix Now`, `Must Fix`, `Better Fix`, `No matter`, and `N/A`; preserve the selected value in revised JSON/Markdown/ZIP exports and use it during filing.
- Use the editable batch review report generated beside the eBug bundles as the review source. User edits to that report are authoritative for the next filing pass.
- When the report's `Download filing bundle (ZIP)` export is used, treat that single ZIP as the filing handoff: it contains the revised JSON/Markdown, each revised eBug draft, annotation JSON, full-resolution revised highlight PNG, and the original actual/highlight/spec attachments together. Do not require the user to download screenshots separately.
- The report's screenshot editor lets the reviewer replace the actual UI screenshot with a local image, add one or more square highlight boxes, draw a new box directly on blank canvas space, edit the label text on-canvas or in the field, delete a selected highlight, and reset that card. Replacement-image metadata is preserved in the revised JSON/annotation exports, and the ZIP includes the replacement actual screenshot plus its revised highlighted PNG beside the matching draft.

## Review-first eBug filing loop (2026-09-10)

For new eBug requests, use this sequence unless the user explicitly supplies final filing content or asks to bypass review:

1. Ask for the capture source, product name, product version, parent TR code, build number, and Figma/spec link, plus any missing Product ID/project/template, owner, tags, and test-material paths.
2. Freeze those values and preserve each issue statement as source text.
3. Dispatch one preparation subagent to observe the live UI, capture actual and highlighted screenshots, prepare spec/fixture evidence, and compile local drafts plus one editable report. The worker must not publish remote eBugs.
4. Give the user the report and wait for the returned edited report or exported review bundle.
5. Freeze the returned export by stable case ID and replay its fields, screenshot replacements, annotations, labels, filenames, and attachment order exactly. Do not add or remove tags, rewrite wording, normalize Notes, or repair grammar after the user's edits.
6. Duplicate-audit the exact Parent TR without changing the reviewed content, publish clear items, verify BugCodes/links/attachments, and update the local registry.
7. Compare generated and reviewed-final records. Promote repeatable user preferences to this knowledge file with a date/example; keep issue-specific BugCodes and evidence in the registry. Apply the updated rules to the next batch.

## User-approved format

For MyEdit Business eBugs, use the format currently saved in these three user-edited records:

- [MYB260903-0003](https://ecl.cyberlink.com/Ebug/eBugHandle/HandleMainEbug2.asp?BugCode=MYB260903-0003)
- [MYB260903-0004](https://ecl.cyberlink.com/Ebug/eBugHandle/HandleMainEbug2.asp?BugCode=MYB260903-0004)
- [MYB260903-0005](https://ecl.cyberlink.com/Ebug/eBugHandle/HandleMainEbug2.asp?BugCode=MYB260903-0005)

The canonical `Description/Suggestion` shape is:

```text
Repro steps:
1. <open the product surface>
2. <perform the user action>
3. <inspect the affected result>

Result:
- <concise observed result>

Expect result:
<exact approved product wording or behavior>

Note:
- Spec source: <repo markdown path> and <repo render path> (source deck slide <N>).
- Source-only materials folder: <shared source-material link>

Evidence:
- Test case: <repo test-case path>
- Claim: <claim id>
- Evidence run: <repo evidence-run path>
- Actual UI screenshot: <repo screenshot path> (<filename>).
- Highlight screenshot: <repo highlight path>.  [Include when one is attached.]

```

## Exact formatting rules

1. For current MyEdit Business review batches, use the headings `Repro Steps:`, `Result:`, `Expect Result:`, and `Note:` in that order. Use `Expect Result:` (not `Expected Result:`) and `Result:` (not `Actual Result:`). Older remote examples may use different capitalization; preserve the existing capitalization when making a narrow correction to those records.
2. Use a numbered reproduction list. Keep the result to one short paragraph or one bullet; keep the expected text exact and user-facing. `MYB260903-0005` currently has no dash before its Result paragraph, while `0003` and `0004` use one; preserve that local choice when making a narrow edit.
3. Put the spec-source line and source-only materials link under `Note:` before the evidence list. Preserve the relevant source slide number for each issue.
4. Put test-case, Claim, evidence-run, and actual-screenshot references under `Evidence:`. Add the highlight reference when it is attached to the eBug.
5. Keep blank lines between sections and a final newline. Repository paths are relative paths, not absolute local paths.
6. Do not reintroduce the previous generated sections (`Build:`, `Environment:`, `Issue:`, `Steps to reproduce:`, `Actual result:`, `Expected result:`, or `Impact:`) unless the user explicitly requests them.
7. Before editing an existing eBug, read its current `Description/Suggestion`; the user's current remote text is authoritative. Preserve the user's wording and structure unless the requested change requires otherwise. Do not run a formatter that replaces this layout without approval.

## Observed examples to preserve

- `MYB260903-0004` uses the minimum-resolution Claim `BIZAIR-20260902-S0033-B003-L002`, source slide 33, and the exact expected copy `Minimum image size: 300 × 300 pixels. Try choosing a different photo.`
- `MYB260903-0005` uses the maximum-resolution Claim `BIZAIR-20260902-S0034-B003-L002`, source slide 34, and the exact expected copy `Maximum image size: 16384 × 16384 pixels. Try choosing a different photo.`
- `MYB260903-0003` uses the file-size Claim `BIZAIR-20260902-S0035-B003-L002`, source slide 35, and the exact expected copy `The selected photo file exceeds the 10 MB file size limit. Try choosing a smaller photo file.`
- The three examples share the same reproduction flow and source-material link. Their per-bug spec slide, Claim, screenshot, and (when present) highlight path remain issue-specific.

## Maintenance note

This knowledge entry records the user's approved remote format and takes precedence over the generic create-ebug example when maintaining MyEdit Business eBugs. It is a format rule, not permission to create a new eBug or change an existing eBug's workflow, attachments, or BugCode.

## Feedback capture protocol

Treat every user edit or correction made in an editable eBug report as reusable feedback, not as a one-off change. Before the next filing pass:

1. Compare the edited draft/report with the generated draft and identify changes to Short Description, section headings, numbering, Note order, tags, evidence/attachment rules, screenshot annotations, or publication workflow.
2. Record each stable, user-approved rule in this file under the most specific applicable section, with the date and a short example when useful. Newer dated rules override older rules; do not delete older rules that may still apply to earlier batches.
3. Preserve issue-specific wording and BugCodes in the local registry, not as global formatting rules. Only promote a change to this knowledge file when it is a repeatable preference or workflow instruction.
4. Apply the updated knowledge to all subsequent eBug drafts and editable reports, and mention any material rule learned in the handoff. Do not wait for another explicit reminder.

Current standing feedback rule (2026-09-10): the editable report is the review source of truth. If the user replaces a screenshot, adds/moves/resizes/deletes a square highlighter, or edits a highlight label/text, preserve those changes in the revised JSON/Markdown and the combined filing-bundle ZIP, and use the resulting evidence for the next filing pass.

## Session knowledge protocol

Apply this protocol to every eBug filing or maintenance session:

1. At session start, read this knowledge file and the current eBug registry before preparing drafts or changing remote records.
2. Carry forward the newest dated user-approved rules, while preserving older rules that still apply to older batches.
3. During the session, treat every user correction, report edit, tag/severity choice, attachment preference, screenshot annotation change, and publication instruction as candidate reusable knowledge.
4. At session close, record stable preferences in this file with the date and a concise example; keep BugCodes, issue wording, and evidence paths in the registry instead of promoting them to global rules.
5. Regenerate or update the editable report so the next session starts with the recorded fields and defaults, and verify that the next filing pass uses the newest rules.

Session entry — 2026-09-10:

- The 14-bug MyEdit Biz 1.9.0 9/9 UI Review batch uses `ROCK` in Tag Input for every eBug.
- The review report exposes editable per-bug Tag Input and Severity controls, and exports those values for replay.
- A new 28-case AI Replace exploratory issue list was received as tab-delimited source text for MyEdit Biz 1.9.0 build 09042215 under TR260818-006. The draft report preserves the source Chinese wording and marks live actual/highlight screenshots as pending; no remote eBugs are created from source text alone.

Session entry — 2026-09-15:

- Editable eBug reports must expose a per-card `Delete this draft (not an eBug)` control. It is local-only, requires confirmation, excludes the removed card from revised JSON/Markdown/ZIP exports, and must never attempt to delete a remote eBug record. Provide a restore path for accidental removals and guard any card that already has a remote BugCode.

Session entry — 2026-09-15 (AI Replace revised export):

- If the filing-bundle ZIP cannot be used and the user supplies a revised JSON plus combined Markdown, treat those two files as the authoritative reviewed source. Preserve the seven surviving AI Replace issue records and their exact Description/Suggestion text; use the newest build read from `business-demo.myedit.online/version.json` even when the reviewed source carries an older build number.
- For this filing path, upload only the supplied highlighted live-UI screenshot for each issue. Do not add the source `.txt`/spec file or an unhighlighted actual screenshot unless the user explicitly requests them, and do not add `[Agent Filed]` or extra Build text to the reviewed description.
- Before any future submission, audit the exact parent TR for duplicates. If an issue matches an existing closed eBug, keep a stable local `DRAFT-*` record and hold it for user direction rather than creating a second remote eBug; the AI Replace consent-copy typo matched `MYB260807-0004` in this session.

Session entry — 2026-09-21 (MyEdit 274 / template 23308 live-form mechanics):

- **The direct form URL does not select the product — it reuses the previous session's target.** `AddEbugFormBasp.asp?CategoryBy=Product` alone loaded MyEdit Biz (ProductID 285, TemplateID 23309) with a different field set (`t755770`/`f755779`/`f755781`). The form renders normally, so nothing signals the mistake; filing there sends the eBug to the wrong product. Always pin it: `AddEbugFormBasp.asp?CategoryBy=Product&ProductID=274&TemplateID=23308`. That loads MyEdit 5.9.0 top-level with no Start click and no iframe promotion. Confirm the field codes match the expected template before typing.
- **`formChecker` is a one-shot guard, not a flaky click.** It sets `form.submited = true` on its first successful run and then silently returns false on every later call with no alert. Earlier advice to "just click Create eBug again" is wrong as a general rule — once consumed, no further click will ever submit. Recovery is `document.forms['query'].submited = false;` then submit. Any call that reaches `formChecker`, including a diagnostic probe, consumes the guard. Before retrying, confirm no duplicate: `read_network_requests` filtered on `AddEbugSave` (did a submit actually leave?) plus an intact, still-populated form with attachments listed.
- Field codes for MyEdit 5.9.0 / template 23308 as of build 09181811: description `t755756`, severity radios `f755765` (Must Fix = "2"), priority `f755767`, language `f755766` (ENU), attachments `flname1`..`flname9`. `flname0` is HW info and must never be used. Parent TR goes in the VISIBLE `input[name="pTRCode"]`; leave the hidden `ParentTRCode` untouched. Detect all of these structurally anyway — they have drifted between sessions.
- **This template's success criteria differ from the SOP's.** It creates into workflow state `BugNeedReview`, and the status actions are Save Comments / Edit / Cancel Ebug / Save As... / Upload-Delete Files / Print / Send Mail... / Set Reviewer / Edit Due Date / Edit Linked Ebug / Previous / Create. The SOP's expected `Assign` / `Need More Info` / `Close` buttons and `NewCreated - RD` log entry describe a different template and will not appear — their absence is not a failed filing. `scripts/record-published-ebug.ts` hardcodes that wrong action list; ignore its output and record what the page actually shows.
- `file_upload` rejects paths under `MyEdit_Agent\.scratch` and under the session scratchpad. Stage attachments into the session working directory first, then delete the copies.
- Filed this session under parent TR260818-005: **MYE260918-0027** (AI Photo Slideshow, Vibrant_long-visual-effects-01 renders 51% of the exported video as solid black at every aspect ratio, Must Fix, build 09181811, 9 attachments). Registry rebuild pending.

Session entry — 2026-09-22 (mandatory live build refresh):

- Immediately before creating every individual eBug, obtain the newest build from the product-specific live endpoint: MyEdit uses `https://demo.myedit.online/version.json`; MyEdit Business uses `https://business-demo.myedit.online/version.json`.
- Parse the JSON `version` string and use its final hyphen-delimited token as the Build No, preserving leading zeroes. This live value overrides reviewed reports, manifests, user-supplied targets, cached values, and the preceding item in a batch.
- Refresh separately for every bug in a batch. If the endpoint cannot be read or parsed, stop before remote creation rather than guessing or reusing a stale build.

Session entry — 2026-09-23 (MYE260922-0014, preview build, Chrome UI route):

- The active eCL MCP connector's `tsr` service exposes query models only (`bpms: []`), so there is no create-eBug write tool. The user explicitly approved the Chrome eBug UI route for this filing after being told; keep asking per filing rather than assuming.
- User-supplied Short Description is used verbatim. `prepare-ebug-materials.ts` enforces the generic `[Agent Filed]` prefix unless the config sets `shortDescriptionPrefix`; set it to the leading part of the user's title (here `MyEdit 5.9.0 - [Preview][AIAgent]Photo Slideshow:`).
- Preview-only bugs: `preview.myedit.online/version.json` returns `MyEdit-5.9.0-<build>-preview`; the build token to file is the numeric one (`09222013`), which matched demo on this day. Put `[Preview]` in the title and name the preview build in Note.
- Template 23308 has only `flname1`..`flname9` (9 attachments). With 2 highlights + spec + fixtures, drop the redundant unhighlighted actual rather than a fixture. Tag each added input with a unique `aria-label` before `find()` so refs cannot point at the wrong row.
- Severity: the user chose `Fix Now` for a generation blocker that charges credits with no output (changed from the Must Fix default mid-filing).
- Filed: **MYE260922-0014** under TR260818-005 — AI Photo Slideshow generation stuck at 95% on MyEdit-5.9.0-09222013-preview, Fix Now, 5/5, 9 attachments, state `BugNeedReview`.

Session entry — 2026-09-24 (MYE260923-0006, Chrome UI route):

- eCL MCP still exposes no eBug write tool (`tsr`/`tr` have `bpms: []`; no `ebug` service). The user approved the Chrome UI route again for this filing.
- When the user asks to file "the issue that is reproducible" from a bug report they were shown, use that report's title and Repro/Result/Expect/Note text verbatim as the reviewed source.
- `prepare-ebug-materials.ts` draws each label above its box at the box's x, so long labels overlap neighbouring boxes and run off the right edge. Keep labels to 1-2 short words (e.g. `FAILED`, `COUNT 5`, `DISABLED`) and re-inspect the highlight before upload.
- On the 23308 form, the first `left_click` on the `Create eBug` ref did nothing: no `AddEbugSave` request, and `form.submited` stayed undefined. That combination proves the guard was never consumed, so one more click is safe. The coordinate click submitted it. Check both signals before any retry.
- The live build on demo and preview moved to 09232056 during the session. This bug was reproduced on 09232056, so that build was filed.
- Filed: **MYE260923-0006** under TR260818-005 — AI Photo Slideshow first imported photo intermittently "Upload failed" (storage PUT 403 before /api/cloud/sign), Must Fix, 5/14, 8 attachments, `BugNeedReview`.

## Persistent eBug registry

The repository maintains a generated local lookup index at:

- `.scratch/ebug-registry.json` — machine-readable source for lookup and verification.
- `.scratch/ebug-registry.md` — human-readable table and per-bug repro/evidence summary.
- `scripts/build-ebug-registry.ts` — rebuilds the index from the local filing manifests and the current 9/9 review drafts.
- `scripts/find-ebug.ts` — searches by BugCode, registry ID, case ID, title, or any stored field.

Each record preserves the remote `BugCode` and URL when one exists, the exact Short Description and Description/Suggestion, structured Repro Steps/Result/Expect Result/Note, target/version/build/owner/parent TR metadata, evidence attachment paths and existence, remote workflow status, and the source manifest. Duplicate local manifests for one remote BugCode are coalesced, with their paths retained under `source.relatedManifests`.

Records that have not been published receive a stable `DRAFT-*` registry ID and keep `bugCode: null`; never fabricate a CyberLink BugCode. The latest 9/9 Text Lift DPI case is marked `blocked-auth` until the user signs in and a decisive live reproduction can be collected. When a real BugCode is returned, rebuild the registry so that code becomes the primary lookup ID. Future verification should search this registry first and reuse the stored repro steps and evidence paths.

Session feedback — 2026-10-05 (MyEdit video trimming QA):

- The user requests English reports, H.264 video and a widely used audio codec (AAC-LC was used for the qualified materials).
- Preserve exact selected versus encoded duration discrepancies as issues; the user rejected a frame/AAC tolerance for this QA scope.
- Confirmed true-issue cases are execution complete failed. Keep inaccessible downstream checks explicitly not executed, continue independent scope, and do not restart the same failed branch solely to obtain an output.
- Retry ambiguous valid submissions at most three times; repeated observations of one request are not independent retries. Preserve intermittent successful controls and unknown backend state.
- A shared Video Editor/popup failure can pass the bounded consistency comparison while remaining a [Specific Video] issue candidate.
- Restore ranges within each tool maximum. The user corrected the earlier beyond-cap expectation. Cinematic Shorts has no required video trimmer popup; Video Merger is expected to expose one.
- Oversized exact originals may use the authorized shared-folder delivery method. State locally verified size/hash separately from untested remote-client access.

Issue-specific codes and evidence remain in the local QA publication registry; these notes do not confer permission to change unrelated remote records.

Session feedback — 2026-10-05 (MyEdit QA format maintenance):

- The user explicitly requests session-filed MyEdit eBugs to follow this skill's report format. Apply the common Description/Suggestion layout to these MyEdit QA reports: Repro Steps, Result, Expect Result, Note, then Evidence, with blank lines and a final newline.
- Keep reproduction steps numbered. When Note has multiple items, number them and place the spec-source reference before the evidence list. Preserve exact shared-source references and scope limitations.
- For maintenance, read current remote wording first and preserve reproduction, observed result and expected behavior. An uncertain reproduction precondition belongs in Note rather than above the required sections.
- Exploratory QA without formal Test Cases must not invent Test Case paths, Claim IDs or fix-verification contracts. Reference the actual evidence package and attached materials.
- This format request does not automatically apply MyEdit Business-only UI/Figma/GPT-reviewed tags or change existing workflow, build, creator, severity, attachments or related older eBugs.

The28-report correction ledger and before/after evidence remain in the session QA repository under .scratch/video-trimmer-20261001/format-correction-20261005/.

User-approved Short Description format — 2026-10-05 (MyEdit QA):

- Use `MyEdit <version> - [AIAgent] [other existing tags] <Feature name> : <issue summary>` for these MyEdit QA reports.
- This user-provided prefix overrides the generic `MyEdit - <version> [Agent Filed]` prefix for this workflow. Replace Agent Filed with AIAgent; preserve other classification tags such as Specific Video and place them before the feature name.
- Preserve the feature and issue summary during maintenance. Keep the current remote Description/Suggestion authoritative and unchanged when only the title is requested.
- Explicitly set the resolved Short Description prefix in future preparation/maintenance records so the generic prefix is not reintroduced.

Session feedback — 2026-10-06 (existing eBug description maintenance):

- User requested a creator-filtered format review of existing bugs under two exact parent TRs and explicitly selected Chrome to review and fix. This authorizes description-format corrections for that selected scope, without changing workflow or other fields.
- Follow the common Repro Steps / Result / Expect Result / Note layout for existing MyEdit and MyEdit Business reports; retain numbered steps, blank section separation, and numbered multi-item Notes. Move alternate Build/Environment/Issue/Reproduction/Actual/Expected layouts into the common sections while preserving recorded facts, expected wording, evidence provenance, and limitations.
- Session-specific codes, before/after text and remote reread verification are stored under .scratch/ebug-format-review-20261006/.


Session feedback — 2026-10-07 (MyEdit Biz title/description refinement, TR260917-040):

- User asked to refine their own 10/07 eBugs under one parent TR to the skill format; this authorized Short Description and Description/Suggestion edits only, via Chrome Edit → Modify on template 23361 (description textarea `t757486`).
- MyEdit Biz titles follow the same AIAgent rule: `MyEdit Biz <version> - [AIAgent] <Feature> : <summary>` (corrected from `MyEdit Biz - <version> [AIAgent] ...`).
- Old Build/Environment/Parent TR/Reporter/Issue/Steps/Actual/Expected/Reproduction/Source-status layouts map to Repro Steps / Result / Expect Result / Note / Evidence. Build, environment and repro rate go into Note item 1; source status and provisional Figma spec items (with exact URLs) follow as numbered Note items; Evidence lists the actually attached files. Parent TR/Reporter lines are dropped because the form fields already hold them. Expected wording is kept verbatim.
- `EbugEditBasp.asp?BugCode=<code>` opens the edit form directly; confirm the hidden `BugCode` inputs match before submitting. Stub `alert`/`confirm` and run `formChecker` once (then reset `form.submited=false`) before clicking Modify, so a validation dialog cannot freeze the extension.
- Before/after text: rdqe-spec-contract-agent-web_app_agent_runner/.scratch/ebug-format-review-20261007/.
