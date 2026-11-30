---
name: create-ebug
description: Prepare, review, publish, or maintain CyberLink eBugs from screenshots, recordings, issue JSON, specs or test evidence. Use an editable HTML report, replay returned edits exactly, audit duplicates, and verify persisted records.
---

# Create eBug

This is the combined workspace's main eBug workflow. Default to one self-contained editable HTML review report, then exact replay of the returned filing bundle. Read [knowledge.md](./knowledge.md) for dated preferences. Current instructions and returned reviewed values take precedence over historical defaults.

Do not use `[Agent Filed]` in new titles. Preserve supplied and reviewed titles exactly; title-prefix examples below are suggestions, never enforced. This instruction overrides historical prefix requirements in references and knowledge. Flag a returned final that still contains the prohibited tag for correction rather than silently changing reviewed text.

Create a CyberLink eBug through the user's logged-in browser session, including the IF3 Testing Request (TR) workflow. Use repo scripts for local evidence preparation and local published records, but fill the eBug UI through browser controls.

## Knowledge Center expectation gate

For every MyEdit or MyEdit Biz issue, before preparing the eBug draft, load
[myedit-qa-knowledge](../myedit-qa-knowledge/SKILL.md) and perform its runtime
product routing/preflight and a fresh issue-specific `search_knowledge` call.
Compare the proposed Expect Result, including user-supplied behavior, with the
applicable Knowledge Center behavior. Read full documents with `get_document`
when excerpts do not settle conditions, revision, or applicability. Start with
the matching product connection and verify the returned project. If the Biz
source says the behavior follows MyEdit Agent, also check the MyEdit Knowledge
Center under the companion skill's
[inherited-behavior rule](../myedit-qa-knowledge/SKILL.md#biz-behavior-inherited-from-myedit-agent)
before concluding agreement, conflict, or missing documentation. Trace the Biz
inheritance and MyEdit rule separately, including any Biz-specific exception;
do not stop at the Biz source's reference to MyEdit Agent.

- If they agree, continue under the existing evidence and publication rules.
- If they differ, show the user the requested expectation, the Knowledge Center
  behavior and source link, and the relevant conditions. Explicitly ask whether
  to file using the requested expectation despite this discrepancy. Until the
  user explicitly confirms that specific override, keep preparation local and
  do not create a remote draft, save, or submit the eBug. A prior request to file,
  a user-supplied expectation, or general publish permission is not confirmation
  of a newly disclosed conflict. An existing explicit instruction acknowledging
  this same discrepancy and directing filing suffices; do not ask again.
- Missing access, no results, or unclear applicability is unresolved, not a
  match or a contradiction. Report the limitation and obtain explicit direction
  to file with that uncertainty before remote creation. Never invent support.

Record the query, returned project, source/revision, comparison, and any exact
user override with its scope in local `mcp-checkpoints.md` beside the draft or
source issue. Follow the companion skill's audit format. Do not add unsupported
fields to the manifest or alter Evidence. Immediately before submission, verify
the final Expect Result and issue scope still match the checked expectation and
override; repeat the check when either changes. Publish authorization alone
never bypasses this gate. Apply it to every issue in a batch and all creation
routes, including IF3, legacy ASP, and `create-to-pm`; other products retain their
existing workflows. Knowledge Center context does not replace reproduction
evidence or silently rewrite the user's requested behavior.

## Required comparison image for UI bugs

For every UI bug, attach one image with highlighted actual UI on the **left**
and matching Figma/spec on the **right**, with the corresponding spec element
highlighted in **green**. Follow [UI comparison image](references/ui-comparison-image.md)
for composition, provenance, the existing highlight group, individual review and
upload verification. This overrides older separate-image-only UI evidence rules;
non-UI rules are unchanged.

## Writing authority for MyEdit and MyEdit Biz

Before preparing materials, drafting, editing, or publishing, read ../ebug-writing/SKILL.md and its accompanying references. That skill governs wording, field values, current-version Parent TR, reproduce counts, attachment order, and validation. This skill governs browser mechanics and local material/record handling. User instructions take precedence; ebug-writing overrides conflicting legacy examples and script defaults below.

For MyEdit/MyEdit Biz: use the <Product> <Version> - <source tag><Tool(Subfeature)>:  title format, where the source tag is [AIFound] for exploratory testing and [AIAgent] for figma-runner or spec-runner bugs; Bug Source QA; evidence-backed reproduce counts 2–5 (including explicitly user-confirmed attempts, with provenance recorded locally); resolved unique Parent TR in visible pTRCode; Severity Must Fix by default; UX bugs belong to PM with Severity Better Fix. Priority(RD) belongs to RD: leave a new bug at N/A and preserve an existing value (capture it as `expected.priorityBefore` for validation) unless the user explicitly asks to change it. Never invent reproduce counts. Write only Repro Steps / Result / Expect Result unless the user explicitly requests additional content. Store suite environment details locally rather than adding prohibited description sections.

Read the public site /version.json directly through an HTTP GET or equivalent read-only tool; browser navigation is not required. Record URL, raw response, parsed version/build, and retrieval time. Failure of browser navigation alone is not a blocker. Match the observed build and check drift according to ebug-writing.

Prepare attachments in actual, spec, highlight, fixture order. Validate fresh live form values with scripts/validate-ebug-form-contract.ts before new draft handoff/publication. For an existing-ticket edit, validate the changed fields and actual persisted values; do not fake an unpublished draft snapshot. Record any retained historical attachment-order exception explicitly. Do not create a replacement ticket to repair an existing ticket.

The remaining historical examples are mechanical references, not authority for MyEdit/MyEdit Biz content or field values.

### Knowledge Center reporting source

For issues reported through CyberLink Knowledge Center, apply the mandatory
original-question link block in
[ebug-writing](../ebug-writing/SKILL.md#cyberlink-knowledge-center-reporting-source).
Verify it in Description/Suggestion when drafting, publishing, or editing an
existing ticket; a source link in a comment alone is insufficient.

### Side Effect field and Note exception

For MyEdit/MyEdit Biz `[Side Effect]` reports, when Demo fails and Production is unaffected, set **This bug happens on previous build** to `No` and include `Production: [OK]` under `Note:`. When the same issue occurs on both Demo and Production, set the field to `Yes` and use `Production: [NG]` instead. This overrides the legacy `Unknown` default and the ordinary three-section description rule. Use an observed or user-confirmed production result; do not invent the comparison or apply another product's result. Preserve existing Note content and avoid duplicate lines. The form validator checks this exception from the `[Side Effect]` title tag, without requiring `allowNote: true`. For published tickets, edit and verify the existing ticket and synchronize local records.

For MyEdit/MyEdit Biz wording, read the user's template as directed by
`ebug-writing` and apply its Description readability check before handoff.
Use concise actions, one factual Result sentence, and a direct Expect Result.
Do not copy test-report analysis, internal ids, or measurement logs into the
ticket. The MyEdit description rules also apply when using IF3; a route-specific
field map does not override the product's writing rules.

## Source tags and UI Designer review findings

### Source tag `[Manual]`

`[Manual]` marks a bug QA found during manual testing and filed manually; `[AIAgent]` marks figma-runner or spec-runner bugs and `[AIFound]` AI exploratory-testing bugs (see ebug-writing). `[Manual]` is the first source tag, not an additional content tag. Preserve applicable `[UI]`, `[UX]`, DPI and `[Mobile]` tags; do not replace `[UI]` or combine source tags. Example: `MyEdit 5.10.0 - [Manual][DPI>=150%][UI][Mobile]Tool(Subfeature): Issue sentence`. A pending-design Note does not by itself make a finding `[Manual]`. When editing or recording a manually filed ticket, keep its `[Manual]` tag. Do not silently retag already-published tickets outside the user's requested edit scope.

When the user supplies findings confirmed as bugs after discussion with a UI Designer or in a UI Review meeting, treat this as a review-origin filing workflow. Add `[UI]` to the visual/design defects, but classify each finding separately: functional failures in the same batch do not receive `[UI]`. A request to omit DPI tags on DPI-independent findings does not remove `[UI]`. Keep the finding's source tag first and put any source-supported DPI tag before `[UI]`.

For this workflow, include the user-specified meeting provenance in `Note`, for example `Raised by 10/14 UI Review meeting`. Use the meeting identifier supplied for the current batch; never reuse that example date as a default. Add `Figma: <corresponding tool/design node link>` when a matching design is found. Add `wait for new design` only when QA specifies it for that finding; if no matching design is found and QA has not specified it, report the missing link and ask QA instead of adding it. Keep the meeting provenance on functional findings too when the user applies it to the whole batch. Ordinary bug filing does not automatically receive these review-origin Note lines.

Before submission, check classification tags and review Note lines per finding against the user's batch rules and explicit exceptions. When correcting already-published tickets, modify and verify the existing titles and synchronize local records rather than creating replacement tickets.

Figma references must open the exact frame, component, layer, or annotation showing that finding's expected design. A file, page, chapter, or broad parent frame is insufficient merely because its URL contains `node-id`. Use the user's supplied issue node when available; otherwise select and verify the matching design element before copying its link. Do not reuse one broad tool link across distinct findings or invent a node ID.

For bugs confirmed with a UI Designer or at a UI Review meeting, omit the input images or videos used during testing unless the specific media or its characteristics are necessary to reproduce the bug. Preserve the exact inputs in local evidence. This exception applies to visual/design and functional findings in that review-origin batch and overrides all blanket fixture requirements below and in the SOP. Current UI screenshots and applicable design evidence remain required. For this non-media-dependent review-origin case, set the form validator snapshot expected.requiresFixture to false.

## Attachment content gate

Treat a wrong or unrelated evidence image as a filing blocker, including edits to existing tickets. For every image, use this sequence:

1. Bind capture to an explicit current tab and verified issue/design state. Pass the tab and output path explicitly to helpers; do not rely on reassigned outer variables or stale closures. Capture once, write those bytes, then reopen the exact absolute output file that will be selected in the upload chooser. A live preview of another tab is not inspection of the upload file.
2. Visually verify the saved file against this specific bug's Result or Expect Result: correct tool, control, state and design node, readable issue area, and enough context to identify it. Reject login/error/loading pages, unrelated controls, menus obscuring the evidence, or a view too distant to assess the finding. If the design contradicts the stated expectation, report the discrepancy; do not call it supporting evidence.
3. Record the BugCode or draft identifier, capture URL/node, absolute file path, file SHA-256, and the concrete UI detail visually checked in a local attachment review record. For a batch, inspect each final saved file individually; one representative image cannot approve the batch. Recheck the hash immediately before uploading; a changed file requires renewed visual inspection.
4. Upload only the reviewed path to its mapped ticket. Confirm the persisted attachment name separately from its content. Where accessible, open or download the remote attachment through the authorized browser and inspect the image itself. If remote content inspection is blocked, record that limitation and report only local image inspection plus remote attachment presence; never describe a filename check as remote image verification.
5. For a replacement, confirm the new attachment before removing the obsolete one, follow applicable deletion confirmation rules, and synchronize the local upload list. Keep attachment bookkeeping local unless the user requests it in the remote Note.

If a batch capture helper saves the wrong surface, stop using it and audit every file it produced before continuing uploads. Fix the capture binding, recapture and reopen the actual files; do not reuse previously approved live previews.

## Prepare and review

1. Resolve capture source, product/project/template, version, build, parent TR, owner, tags and relevant spec/fixtures from the current request. Ask once for necessary missing values. Preserve source issue text and assign stable case IDs. Local preparation can continue while remote target details are pending.
2. Capture or inspect affected UI evidence; review complete recordings when timing matters. Preserve originals and traceable spec/Claim/Test Case/Evidence references. Use the applicable evidence skill. Generated or materially changed Test Cases require testing-guidance-controller and test-case-reviewer before execution.
3. For Evidence Suite sources, read the recorded `suite-environment.json` and include its captured hardware/OS/display values in the initial draft without guessing missing values. Preserve the reviewed-final text exactly on replay. Prepare readable individual attachments with scripts/prepare-ebug-materials.ts and visually check highlights. The helper preserves supplied titles and description whitespace; enforceLegacyPrefix is an explicit legacy-only option. Keep full evidence locally. Apply the Upload attachment checklist above and the exact reviewed selection. Keep reproduction fixtures in the local bundle and state their location. For generated cases retain verificationContract with exact specSource, preflightYaml, ordered Test Case paths and Claim IDs; use remoteScope: exact for filed reproduction paths and related_only for unsynced follow-ups.
4. Build ebug-review/v1 JSON following [references/editable-report.md](./references/editable-report.md), then run:

   ```powershell
   node .codex/skills/create-ebug/scripts/render-editable-report.ts review.json report.html
   ```

   Inspect and deliver the report. It exposes per-case text, target metadata, severity, tags, ordered attachments, screenshot replacement, multiple highlight boxes and labels, and JSON/Markdown/ZIP export. Mark blocked observations explicitly. Initial drafts do not authorize publication.
5. On return, resolve cards by caseId and freeze a reviewed-final snapshot. Require missing export/assets only when the returned artifact cannot reproduce edits. Preserve returned text, whitespace, tags, target fields, screenshot bytes, annotations, filenames and attachment order exactly. Do not add sections or normalize reviewed content.

For an `/IF3/` TR or eBug URL, read [references/if3-tr-ebug.md](references/if3-tr-ebug.md) first. Its route, field, upload, draft, and success rules override legacy ASP instructions.

## Publish and verify

1. Audit exact and semantic duplicates in the selected parent TR and project, including closed records. Record candidates without rewriting reviewed content. Reuse exact duplicates; ask for direction on ambiguous matches.
2. File only the selected reviewed cases authorized by the user's request. Explicit final content or an instruction to bypass review can skip the handoff. Use the authorized route. A Claude/eCL MCP-specific request follows [references/myedit-legacy-workflow.md](./references/myedit-legacy-workflow.md): inspect authentication and actual write-tool schemas; stop at the concrete draft if unavailable. Read-only lookup is not write capability. For an authorized browser route use [references/ebug-creation-sop.md](./references/ebug-creation-sop.md) and available Chrome controls.
3. Check live MyEdit or Business version.json before filing. If its build conflicts with the reviewed build, retain the snapshot and resolve the discrepancy; never silently replace reviewed metadata. Verification/QR retain the selected fix target build.
4. Upload selected attachments individually within form limits. ZIP is a local handoff only. Inspect dynamic fields in the live form; flname0 is hardware information and evidence starts at flname1. Preserve selected severity. PowerDirector has its own QA severity/problem-type requirements in the SOP.
5. Verify persisted BugCode/link, exact text, parent TR, target fields, all intended attachment filenames and visible status. Look up uncertain writes before retry. Use scripts/record-published-ebug.ts for manifest.json.ebug and published-ebug.md; reconcile case IDs in the registry and keep tabs available for handoff.
6. Compare draft and reviewed-final records. Save reusable dated preferences in knowledge.md and issue-specific content in the registry. Report every published/reused/blocked case.

## Specialized actions

- JSON batches and historical reproduction lookup: [../../../.agents/skills/myedit-biz-json-ebugs/SKILL.md](../../../.agents/skills/myedit-biz-json-ebugs/SKILL.md).
- Local fix verification: [../verify-ebug/SKILL.md](../../../.codex/skills/verify-ebug/SKILL.md).
- Publishing verification or TR QA Reports: [../publish-ebug-verification/SKILL.md](../../../.codex/skills/publish-ebug-verification/SKILL.md). Verification alone does not authorize QR publication.
- RD reports assigned to PM: [../create-to-pm/SKILL.md](../../../.codex/skills/create-to-pm/SKILL.md).

For Evidence Suite sources, preserve suite-environment.json locally. MyEdit/MyEdit Biz descriptions include environment details only when explicitly requested; retain necessary reproduction conditions in Repro Steps. Other products follow their product SOP.

For a draft without a supplied title, suggest `${ebugTarget.product} - ${ebugTarget.version} ${featureName} :`. Preserve supplied and reviewed titles exactly. The scripts still derive and record `shortDescriptionPrefix` as `${ebugTarget.product} ${ebugTarget.version} - [AIAgent]${featureName}:` (for MyEdit/MyEdit Biz the source tag is `[AIAgent]` by default for runner bugs; a title that starts with `[AIFound]` for exploratory testing keeps `[AIFound]`), but enforce that prefix only when the config sets `enforceLegacyPrefix: true` or the title still contains the prohibited `[Agent Filed]` tag. See the `[Manual]` source-tag section below for the full tag set.

Use `examples/ebug-target.config.sample.json` as the sample for skill input.

## Core Model

Treat eBug work as a three-phase flow:

1. **Local Draft**: create or inspect `.scratch/create-ebug/<bug-slug>/` with `ebug-draft.md`, `manifest.json`, `expanded/`, ordered `uploadFiles`, `ebugTarget`, and the `verificationContract` when generated Test Cases produced the bug.
2. **Remote Publish**: use Chrome and the manual field map in `references/ebug-creation-sop.md` to draft or publish the remote eBug.
3. **Local Record**: after a successful publish, write the remote `BugCode` and verification signals back into the same local output directory.

When `publish: true` succeeds and a local output directory exists, do not treat the task as complete until `manifest.json` has an `ebug` block and `published-ebug.md` exists. Commit only when the user explicitly asks for a commit.

## Workflow

0. For MyEdit/MyEdit Biz, complete the Knowledge Center expectation gate above
   before drafting, and enforce its final check before any remote submission.
1. Confirm `ebugTarget` has `product`, `productId`, `project`, `templateId`, `version`, `buildNo`, and `releaseLabel`, and confirm `featureName` is set.
2. Confirm the evidence set has `spec`, `actual`, and `highlight`. `actual` and `highlight` must each have at least one image. `spec` should use an image when available; if no spec image exists, use the spec source text instead. If the reproduction uses test fixture files, also require a `fixture` group containing every input file referenced by the reproduction steps. When generated Test Cases produced the evidence, resolve their exact paths and failing Claim ids into `verificationContract` before preparing materials.
   - For Evidence Suite sources, locate and verify the suite-level `suite-environment.json`. For MyEdit/MyEdit Biz, preserve it locally; include only reproduction-critical conditions in Repro Steps. Other products follow their product SOP.
3. Prepare upload materials with `scripts/prepare-ebug-materials.ts` whenever the evidence comes from screenshots or needs human-readable labels. The script creates `expanded/`, an ordered `manifest.json.uploadFiles` list, `manifest.json`, and `ebug-draft.md`.
4. Confirm every upload file exists, has a human-readable filename, and is individually no larger than the 5 MB per-file limit. Do not reject a set merely because its combined size exceeds 5 MB.
5. Visually inspect every generated highlight image in `expanded/highlight/` before upload. Inspect files individually; if a batch viewer renders an image black, reopen that file alone or convert a temporary preview before deciding the source is bad. Confirm the red box targets the relevant UI/text, does not crop the target, and labels do not cover important evidence. Regenerate any highlight that is truly not human-readable.
6. Connect to Chrome with the Chrome skill and claim or create a tab only after materials are approved or the user asks to draft/publish in eBug.
7. Use the manual field map in `references/ebug-creation-sop.md`; do not look for or import a Chrome UI helper script.
8. Open a draft first unless the user has explicitly requested publish in the current turn.
9. Read the individual upload list from `manifest.json.uploadFiles` and verify every listed file exists and passes the per-file size limit.
10. Upload the listed files individually. For file index `N`, use `flnameN`. `flname1`-`flname3` exist initially. When `N > 3` and `flnameN` does not exist, count the visible `a[href="#bottom"][onclick="addFile()"]` controls and click the newest (last) one only after confirming that position from the count; then verify exactly one `flnameN` exists. Upload the file and verify its live value before continuing. Do not click `+` after the final file, and verify `flname{N+1}` is absent or remove the extra empty row with its `-` control. Never zip evidence for eBug upload.
11. Before publishing, inspect the selected product template and verify every visible required (`*`) field has a non-default valid value. Product-specific requirements in the SOP override the MyEdit-oriented dynamic-field examples below. For PowerDirector, explicitly verify `Severity(QA) = 2 Major` and `Problem Type(RD)` is selected; do not click `Create eBug` while either is `N/A` or empty.
12. If publishing, verify the `BugCode`, every intended attachment filename, visible status actions, `Upload File`, and `Status Log`.
13. If publishing, run `scripts/record-published-ebug.ts` against the same `.scratch/create-ebug/<bug-slug>/` output directory to write `manifest.json.ebug` and `published-ebug.md`. Pass the exact severity visible on the detail page; never rely on a product-inappropriate default.
14. Keep the created or draft eBug tab open for user review.

Short Description must start with the derived prefix `${ebugTarget.product} ${ebugTarget.version} - <[AIAgent] or [AIFound]>${featureName}:`, choosing the tag per ebug-writing; add it manually when drafting.

Write the Short Description subject after the prefix and the product-required description sections (Repro Steps / Result / Expect Result for MyEdit/MyEdit Biz) in the plain voice of `../_shared/report-voice.md`. The RD or PM reading the eBug has no access to this repo, so describe the screen and the action, not Claim mechanics or review vocabulary. Recorded values and quoted UI or Spec text stay verbatim when required in the ticket.

## Attachment Naming

Use filenames that explain the evidence without repo-only issue numbers. Prefer names like:

- `Spec_expected_feature_entry_route.jpg`
- `Spec_source_expected_feature_entry_route.txt`
- `Actual_feature_entry_returns_404.jpg`
- `Actual_feature_entry_route_comparison_01.jpg`
- `Highlight_feature_entry_returns_404.jpg`
- `Fixture_valid_night_street_2400x1350.webp`

Do not upload files named only by local evidence IDs such as `ISSUE-002-001-S5_O1.jpg` when a clearer copy can be made first. Do not publish an eBug unless it includes `spec`, `actual`, and `highlight` evidence plus every test fixture used by the reproduction. If spec has no image, create a readable `Spec_source_*.txt` attachment from the spec source text and also summarize it in the eBug description.

If one evidence group has multiple images, keep them as separate, clearly named files and upload them one by one. Use numeric or state-specific suffixes when needed. Do not create or upload zip archives.

## Material Preparation

Use `scripts/prepare-ebug-materials.ts` to create readable individual upload files before opening Chrome when a user asks to prepare materials, review evidence before upload, or file from multiple screenshots.

```bash
node .codex/skills/create-ebug/scripts/prepare-ebug-materials.ts config.json
```

The script also supports the RD Summary-first HTML delivery (`deliveryFormat: "html-v1"`, see [human delivery](references/human-delivery.md) and [its sample config](examples/human-delivery.config.sample.json)). It is opt-in: use it only when the user explicitly requests it or for a non-MyEdit product whose SOP requires it. MyEdit and MyEdit Biz eBugs keep the default individual-file delivery, the `[AIAgent]` title format and the description rules above; `html-v1` never overrides them.

The config defines the output folder, eBug draft text, actual screenshots, spec images/text, highlight boxes, and any test fixtures required for reproduction:

```json
{
  "outputDir": ".scratch/create-ebug/cinestory-entrance-routing-404",
  "ebugTarget": {
    "product": "MyEdit",
    "productId": "274",
    "project": "(23209)MyEdit 5.7.0 (2026 July)",
    "templateId": "23209",
    "version": "5.7.0",
    "buildNo": "07072225",
    "releaseLabel": "2026 July"
  },
  "featureName": "Cinematics Shorts",
  "verificationContract": {
    "specSource": "test-specs/features/ai-cinematic-shorts-cinestory/testable-contracts.yaml",
    "preflightYaml": "test-cases/generated/ai-cinematic-shorts-cinestory/ai-cinematic-shorts-cinestory-suite-preflight.yaml",
    "testCases": [
      {
        "path": "test-cases/generated/ai-cinematic-shorts-cinestory/TC-CINESTORY-ENTRANCE-002-seo-page.yaml",
        "claimIds": ["CINESTORY-S006-B001"],
        "remoteScope": "exact",
        "reason": "Produces the SEO entrance failure published in this eBug"
      }
    ],
    "collectionProfile": {
      "agent": "web-evidence-agent",
      "browser": "Chrome",
      "control": "chrome_plugin"
    }
  },
  "shortDescription": "MyEdit 5.7.0 - [AIAgent]Cinematics Shorts: Entrance links route to 404",
  "description": "Repro Steps:\n1. Open demo server > open the Cinematics Shorts SEO page.\n2. Click the editor entrance link.\n\nResult:\nThe editor entrance link opens a 404 page. (ref to attachment)\n\nExpect Result:\nThe link should open the editor.",
  "actual": [
    {
      "path": "evidence-runs/.../EV-001.png",
      "filename": "Actual_SEO_page_returns_404.jpg",
      "highlightFilename": "Highlight_SEO_page_returns_404.png",
      "boxes": [
        { "x": 780, "y": 115, "width": 370, "height": 260, "label": "SEO ENTRY RETURNS 404" }
      ]
    }
  ],
  "spec": [
    { "path": "test-specs/.../slide-006.jpg", "filename": "Spec_SEO_entry_expected.jpg" },
    { "text": "Expected SEO page entry opens the editor.", "filename": "Spec_source_SEO_entry.txt" }
  ],
  "fixture": [
    { "path": "test-cases/.../fixtures/input.webp", "filename": "Fixture_reproduction_input.webp" }
  ],
  "maxAttachmentBytes": 5242880
}
```

The script annotates screenshots with 2 px red issue boxes (#E04141), no focus tint, and compact white labels with 2 px orange rounded borders (#F59E0B) and red text (#C62828). Use antialiased Arial (Microsoft JhengHei/sans-serif fallback), 15 px by default, preserving the supplied text case. Place labels outside every issue box and keep them within the image; wrap long labels rather than clipping them. Legacy box.strokeWidth and labelScale overrides remain supported (labelScale 4 maps to 15 px). The renderer uses @napi-rs/canvas from the local installation or bundled Codex runtime; set ANNOTATION_NODE_MODULES to a node_modules directory when needed. It copies fixtures into `expanded/fixture/` with readable names and includes them in `manifest.json.uploadFiles`. It also handles evidence files whose extension does not match the actual image format by converting highlight sources to PNG through macOS `sips`. After running it, inspect `expanded/highlight/*.png` visually, then upload the files listed in `manifest.json.uploadFiles` one by one.

## Published Record

After a successful remote publish, record the remote eBug back into the local draft directory:

```bash
node .codex/skills/create-ebug/scripts/record-published-ebug.ts --config-json '{
  "outputDir": ".scratch/create-ebug/cinestory-entrance-routing-404",
  "ebugTarget": {
    "product": "MyEdit",
    "productId": "274",
    "project": "(23209)MyEdit 5.7.0 (2026 July)",
    "templateId": "23209",
    "version": "5.7.0",
    "buildNo": "07072225",
    "releaseLabel": "2026 July"
  },
  "featureName": "Cinematics Shorts",
  "bugCode": "MYE260707-0017",
  "publishedAt": "2026-07-08 21:30 Asia/Taipei",
  "publishedBy": "ISAAC_LIN",
  "severity": "Must Fix",
  "publishVerification": {
    "workflowState": "RD Fixing",
    "statusLog": "NewCreated - RD"
  }
}'
```

The script updates `manifest.json` with an `ebug` object and creates `published-ebug.md`. It records detail-page creation signals under `ebug.publishVerification`; this is not a fix-verification result. Use the actual `BugCode`, publish timestamp, visible eBug user, workflow state, and status log from the created detail page. If those fields are not visible, record only what was verified and mention the gap in the final response.

## Manual Chrome UI Entry

The Chrome UI helper script was removed because the eBug template has dynamic field names and a very large `OwnerID` select that makes generic form scanning brittle. Use `references/ebug-creation-sop.md` as the source of truth for UI operation.

Use `ebugTarget` for the target-dependent UI values:

- Entry URL: `https://ecl.cyberlink.com/ebug/Ebugform/AddEbugFormTask.asp?CategoryBy=Product`
- Product: `select[name="ProductID"]` value `ebugTarget.productId`, label `ebugTarget.product`
- Project: `select[name="TemplateID"]` value `ebugTarget.templateId`, label `ebugTarget.project`
- Version: `input[name="Version"]` value `ebugTarget.version`
- Build No: `input[name="BuildNo"]` value `ebugTarget.buildNo`
- Detail iframe: `iframe[name="QueryEbug"]`

Current template dynamic field map:

- Description/Suggestion: `textarea[name="t752787"]`
- Severity Must Fix: `input[name="f752796"][value="2"]`
- Priority(RD): `select[name="f752798"]`, label `N/A`
- Browse File 1-3: `flname1`, `flname2`, `flname3`; never use `flname0`. Added rows retain their own `+`, so the selector becomes non-unique. Count matching `+` controls and click the newest/last control only when the next required `flnameN` is absent.

If those dynamic names drift, inspect the form visually and by small scoped DOM reads: the Description field is the only textarea, Severity is the 1-5 radio group where value `2` is Must Fix, and Priority(RD) is the select containing `Fix Now`, `Must Fix`, `Better Fix`, `No matter`, and `N/A`. Do not enumerate the full `OwnerID` option list.

## Common Mistakes

- Do not click `Create eBug` in draft mode.
- Do not upload to `HW information file`; it is `flname0`. Browse File 1 starts at `flname1`.
- Do not zip multiple screenshots. Upload every evidence file individually and use `+` to add fields after Browse File 3.
- Do not assume the `+` selector remains unique after adding a row, and do not click `+` after the last intended attachment.
- Do not look for `scripts/chrome-ebug-create.js`; it was removed. Use the SOP manual field map.
- Do not leave opaque artifact filenames in eBug attachments when `prepare-ebug-materials.ts` can create readable copies.
- Do not publish with only one or two evidence groups; `spec`, `actual`, and `highlight` are all required.
- Do not omit a fixture named in the reproduction steps or test case. Attach the exact input file separately with a readable `Fixture_*` filename; do not substitute a screenshot of it.
- Do not upload highlight images without visually checking that the generated boxes and labels are useful for a human reviewer.
- Do not block only because the spec source has no screenshot; use spec source text instead.
- Do not treat submit as successful unless the detail page exposes a `BugCode`.
- Do not publish a PowerDirector eBug until `Severity(QA)` visibly reads `2 Major` and a `Problem Type(RD)` checkbox is selected.
- Do not let the local record report MyEdit's `Must Fix` severity for a PowerDirector eBug; record the exact detail-page severity.
- Do not treat multi-image submission as successful until the created page shows every intended attachment filename.
- Do not report a published eBug as fully handled while the local `.scratch/create-ebug/<bug-slug>/` directory still lacks `manifest.json.ebug` and `published-ebug.md`.
- Do not close the resulting tab; keep it as `handoff` for drafts and `deliverable` for created eBugs.
