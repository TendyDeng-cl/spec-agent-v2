---
name: create-ebug
description: Use when creating, drafting, publishing, recording, maintaining, or automating a CyberLink eBug/MyEdit bug report from a UI run screenshot, especially when the user mentions eBug, BugCode, Create eBug, MyEdit eBug, local eBug records, or asks to file a bug from test evidence.
---

# Create eBug

Create a MyEdit eBug through the user's logged-in Chrome session. Use repo scripts for local evidence preparation and local published records, but fill the eBug UI manually through Chrome.

## Required Context

Read `references/ebug-creation-sop.md` before operating. It defines the fixed field values, file input mapping, review checkpoint, publish behavior, evidence-material preparation, and success signals.

Use `chrome:control-chrome` for browser automation. Do not use a pure HTTP post for this workflow unless the user explicitly asks for a separate reverse-engineering task.

## Skill Input

Before preparing materials or opening the eBug UI, obtain the eBug target values from the user or the current task context. Treat these as required input, not skill defaults:

```json
{
  "ebugTarget": {
    "product": "MyEdit",
    "productId": "274",
    "project": "(23209)MyEdit 5.7.0 (2026 July)",
    "templateId": "23209",
    "version": "5.7.0",
    "buildNo": "07072225",
    "releaseLabel": "2026 July"
  },
  "featureName": "Cinematics Shorts"
}
```

If any of these values are missing, ask for them or inspect the eBug Product/Project selectors before drafting or publishing. Store `ebugTarget` and `featureName` in the material-preparation config so they are written to `manifest.json`; `record-published-ebug.ts` uses the same values for the local published record.

When the bug comes from generated Test Cases, also store a `verificationContract` with the exact `specSource`, `preflightYaml`, ordered Test Case paths, in-scope Claim ids, remote coverage classification, and selection reason. Use `remoteScope: exact` only for reproduction paths actually included in the remote eBug; use `related_only` for unsynced local follow-ups. This contract lets `verify-ebug` select the fix-verification suite without guessing.

When the evidence belongs to an Evidence Suite, read the same Evidence Root's `suite-environment.json`. Add an `Environment` block to `Description/Suggestion` inside `Note:`, immediately after its Build entry. Include every available captured value: CPU model/core/logical-processor counts, GPU model/driver/dedicated VRAM, system RAM, Windows edition/display version/build/architecture, primary-display resolution/scale, and DirectX version. Preserve recorded values exactly; a clearly equivalent human-readable unit may be added. Never guess missing values. Use `Not captured` only when an unavailable field matters to the report. Keep this information in the description; do not use `HW information file` unless the user explicitly requests it.

The Short Description prefix is derived, not supplied directly: `${ebugTarget.product} ${ebugTarget.version} - [AIAgent]${featureName}:`. Do not add `[Agent Filed]`; preserve supplied titles exactly.

Use `examples/ebug-target.config.sample.json` as the sample for skill input.

## Core Model

Treat eBug work as a three-phase flow:

1. **Local Draft**: create or inspect `.scratch/create-ebug/<bug-slug>/` with `ebug-draft.md`, `manifest.json`, `expanded/`, ordered `uploadFiles`, `ebugTarget`, and the `verificationContract` when generated Test Cases produced the bug.
2. **Remote Publish**: use Chrome and the manual field map in `references/ebug-creation-sop.md` to draft or publish the remote eBug.
3. **Local Record**: after a successful publish, write the remote `BugCode` and verification signals back into the same local output directory.

When `publish: true` succeeds and a local output directory exists, do not treat the task as complete until `manifest.json` has an `ebug` block and `published-ebug.md` exists. Commit only when the user explicitly asks for a commit.

## Workflow

1. Confirm `ebugTarget` has `product`, `productId`, `project`, `templateId`, `version`, `buildNo`, and `releaseLabel`, and confirm `featureName` is set.
2. Confirm the evidence set has `spec`, `actual`, and `highlight`. `actual` and `highlight` must each have at least one image. `spec` should use an image when available; if no spec image exists, use the spec source text instead. If the reproduction uses test fixture files, also require a `fixture` group containing every input file referenced by the reproduction steps. When generated Test Cases produced the evidence, resolve their exact paths and failing Claim ids into `verificationContract` before preparing materials.
   - For Evidence Suite sources, locate and verify the suite-level `suite-environment.json`, then compose the required `Environment` description block before preparing materials.
3. Prepare upload materials with `scripts/prepare-ebug-materials.ts` whenever the evidence comes from screenshots or needs human-readable labels. The script creates `expanded/`, an ordered `manifest.json.uploadFiles` list, `manifest.json`, and `ebug-draft.md`.
4. Confirm every upload file exists, has a human-readable filename, and is individually no larger than the 5 MB per-file limit. Do not reject a set merely because its combined size exceeds 5 MB.
5. Visually inspect every generated highlight image in `expanded/highlight/` before upload. Inspect files individually; if a batch viewer renders an image black, reopen that file alone or convert a temporary preview before deciding the source is bad. Confirm the red box targets the relevant UI/text, does not crop the target, and black/yellow labels do not cover important evidence. Regenerate any highlight that is truly not human-readable.
6. Connect to Chrome with the Chrome skill and claim or create a tab only after materials are approved or the user asks to draft/publish in eBug.
7. Use the manual field map in `references/ebug-creation-sop.md`; do not look for or import a Chrome UI helper script.
8. Open a draft first unless the user has explicitly requested publish in the current turn.
9. Read the individual upload list from `manifest.json.uploadFiles` and verify every listed file exists and passes the per-file size limit.
10. Upload the listed files individually. For file index `N`, use `flnameN`. `flname1`-`flname3` exist initially. When `N > 3` and `flnameN` does not exist, count the visible `a[href="#bottom"][onclick="addFile()"]` controls and click the newest (last) one only after confirming that position from the count; then verify exactly one `flnameN` exists. Upload the file and verify its live value before continuing. Do not click `+` after the final file, and verify `flname{N+1}` is absent or remove the extra empty row with its `-` control. Never zip evidence for eBug upload.
11. Before publishing, inspect the selected product template and verify every visible required (`*`) field has a non-default valid value. Product-specific requirements in the SOP override the MyEdit-oriented dynamic-field examples below. For PowerDirector, explicitly verify `Severity(QA) = 2 Major` and `Problem Type(RD)` is selected; do not click `Create eBug` while either is `N/A` or empty.
12. If publishing, verify the `BugCode`, every intended attachment filename, visible status actions, `Upload File`, and `Status Log`.
13. If publishing, run `scripts/record-published-ebug.ts` against the same `.scratch/create-ebug/<bug-slug>/` output directory to write `manifest.json.ebug` and `published-ebug.md`. Pass the exact severity visible on the detail page; never rely on a product-inappropriate default.
14. Keep the created or draft eBug tab open for user review.

For a new MyEdit-family draft, the required title pattern is `${ebugTarget.product} ${ebugTarget.version} - [AIAgent]${featureName}:`; preserve supplied and reviewed titles exactly.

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
    "specSource": "test-specs/features/ai-cinematic-shorts-cinestory-local/testable-contracts.yaml",
    "preflightYaml": "test-cases/generated/ai-cinematic-shorts-cinestory-local/ai-cinematic-shorts-cinestory-suite-preflight.yaml",
    "testCases": [
      {
        "path": "test-cases/generated/ai-cinematic-shorts-cinestory-local/TC-CINESTORY-ENTRANCE-002-seo-page.yaml",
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
  "shortDescription": "MyEdit 5.7.0 - [AIAgent]Cinematics Shorts (SEO entry): Entrance links route to 404",
  "description": "Repro Steps:\n1. Open the SEO page > select the feature entry.\n\nResult:\nThe entry opens a 404 page.\n\nExpect Result:\nThe entry opens the editor.\n\nNote:\nBuild: ${ebugTarget.product} ${ebugTarget.version} build ${ebugTarget.buildNo}\nEnvironment:\n- CPU: Example CPU (8 cores / 16 logical processors)\n- GPU: Example GPU\n- GPU driver: 1.2.3\n- Dedicated VRAM: 8 GB\n- System RAM: 32 GB\n- OS: Windows 11 Pro, version 24H2, build 26100, x64\n- Primary display: 1920 x 1080, 125% scale\n- DirectX: DirectX 12",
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

The script annotates screenshots locally with red boxes, pale yellow focus fills, and black labels with yellow borders. It copies fixtures into `expanded/fixture/` with readable names and includes them in `manifest.json.uploadFiles`. It also handles evidence files whose extension does not match the actual image format by converting highlight sources to PNG through macOS `sips`. After running it, inspect `expanded/highlight/*.png` visually, then upload the files listed in `manifest.json.uploadFiles` one by one.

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
