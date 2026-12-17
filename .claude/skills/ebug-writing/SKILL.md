---
name: ebug-writing
description: Use when writing, reviewing, or drafting any CyberLink MyEdit or MyEdit Biz eBug for this user. Apply the mandatory [AIAgent] (runner) or [AIFound] (exploratory) title source tag, evidence-based reproduce probability, Must Fix severity and RD-owned priority preservation, description, Figma-evidence, attachment-order, and draft-first rules.
---

# MyEdit eBug writing rules

## Required UI comparison image

Every UI eBug must include one combined image: highlighted actual UI on the
**left**, matching Figma/spec on the **right**, and a **green** highlight on the
corresponding spec element. Apply
[the UI comparison contract](../create-ebug/references/ui-comparison-image.md)
when drafting, updating authorized UI evidence or reviewing a creation draft.
Use real saved sources, retain originals and inspect both matched targets.
Use the combined file as highlight evidence; an isolated red-box image alone
does not satisfy this requirement. Never fabricate a missing comparison source.

## Authority and scope

This is the wording, field-value, evidence-order, and final-validation contract
for every MyEdit and MyEdit Biz eBug prepared for this user. Existing installed
copies of this skill must remain byte-identical. Use `create-ebug` for browser
mechanics, selectors, material preparation, and publication.

The user's latest correction and the live submitted eBug page are authoritative.
Do not replace them with an older sample, corpus convention, draft, Knowledge
summary, or remembered value.

## Non-negotiable workflow

Apply the [Knowledge Center expectation gate](../create-ebug/SKILL.md#knowledge-center-expectation-gate)
before drafting or creating any MyEdit/MyEdit Biz eBug. User-supplied behavior
does not bypass the check: disclose a mismatch and obtain explicit confirmation
to file despite that specific mismatch before remote creation. The authority
rule above preserves an informed user override; it does not waive this gate.

1. Prepare every eBug in draft mode first.
2. Never click `Create eBug` or another submit/publish action unless the user
   explicitly asks for publication in the current turn.
3. Keep the completed draft page open for review.
4. Prepare and hand off one eBug page at a time unless the user explicitly asks
   for multiple pages.
5. Reopen and read live form values before declaring a draft correct.
6. When reviewing a submitted ticket, inspect the actual detail page. Status
   such as `BugReviewed` or `NewCreated` is not proof that its content is
   correct.
7. Resume an interrupted batch only from issue ids that were not verified. Do
   not create duplicate tabs or tickets.

## Required runtime context

Resolve these values for the current task instead of carrying them from an old
batch:

- Current product and live version/build.
- Current project/template and the unique current-version Parent TR.
- Evidence-backed reproduce counts.
- Whether a matching node-specific Figma design exists.

Before drafting, read `version.json` from the exact site under test and record
its URL, returned version/build, and retrieval time in the working evidence:

- MyEdit: `https://demo.myedit.online/version.json`
- MyEdit Biz: `https://business-demo.myedit.online/version.json`

### Query the public version endpoint

Use a direct read-only HTTP GET for this public endpoint; browser automation is
not required. In Windows PowerShell, choose the exact site under test and run:

```powershell
$versionUri = 'https://business-demo.myedit.online/version.json' # MyEdit Biz
# For MyEdit, use 'https://demo.myedit.online/version.json' instead.
$versionResponse = Invoke-WebRequest -Uri $versionUri -UseBasicParsing -TimeoutSec 30 -ErrorAction Stop
$versionRetrievedAt = [DateTimeOffset]::Now.ToString('o')
$versionRawResponse = [string]$versionResponse.Content
$versionValue = [string](ConvertFrom-Json -InputObject $versionRawResponse -ErrorAction Stop).version
$versionSegments = $versionValue.Trim() -split '-'
if ($versionSegments.Count -lt 2) { throw 'Unexpected version.json format; preserve the response and do not guess.' }
$observedVersion = $versionSegments[-2]
$observedBuildNo = $versionSegments[-1]
if ($observedVersion -notmatch '^\d+\.\d+\.\d+$' -or $observedBuildNo -notmatch '^\d+$') {
    throw 'Unexpected version/build format; preserve the response and do not guess.'
}
[ordered]@{
    url = $versionUri
    capturedAt = $versionRetrievedAt
    statusCode = [int]$versionResponse.StatusCode
    rawResponse = $versionRawResponse
    raw = $versionValue
    version = $observedVersion
    buildNo = $observedBuildNo
} | ConvertTo-Json -Depth 4
```

Save the JSON output as `build-info.json` in the working evidence folder. Keep
the raw response and Build No as strings, including any leading zeroes. Both
`MyEdit-<version>-<build>` and `<version>-<build>` are supported: the last
dash-separated segment is Build No and the penultimate segment is Version.
Never reuse one product's response for the other product.

If browser navigation times out, reports `ERR_BLOCKED_BY_CLIENT`, or cannot see
the user's tab, report that as a browser-tool failure rather than proof that
the endpoint is unavailable. Try the direct public GET before asking the user
to supply JSON. This does not authorize bypassing security warnings, disabling
protections, or changing browser settings. If direct GET also fails or returns
an unexpected format, preserve the failure/raw response and report the missing
version evidence before draft handoff or publication.

Capture this evidence before testing. A fresh query made at filing time proves
the current deployment only; it does not establish the build of older
screenshots. Preserve the original observed build separately. If it was not
captured, record it as unknown and obtain verified historical evidence or
reproduce the issue on a newly captured current build within the authorized
test scope. Never silently relabel old evidence with today's build. Follow the
current Description rules; this distinction alone does not authorize an extra
Build or Note section in the submitted description.

Read any accompanying prompt snippets or SOP files in the active skill package
before using the eBug form. Do not infer the build from an eBug project, Parent
TR, old ticket, or memory. If the endpoint cannot be read, stop before draft
handoff or publication and report the missing evidence. Before publication,
verify that the live Version and Build No fields match the recorded response.

A historical batch may be used only as a review reference. For example, the
reviewed 0908 MyEdit Agent batch used MyEdit 5.9.0, Parent TR
`TR260818-005`, build `09072046`, and reproduce probability `5/5`; those
release-bound values are not defaults for another batch.

## Mandatory form-value contract

Before handing off a draft and again immediately before an authorized publish,
read the live form values and enforce all of these rules:

- Bug Source is `QA`.
- Bug belongs to is `RD` for functional UI text or processing/status labels
  that do not match the feature specification. Visible text alone does not
  make a defect a localization issue. For example, `MYE261001-0043`, where
  Text Lift shows `Carving out text` instead of the specified `Extracting text`,
  belongs to `RD`, not `PC-Doc`.
- Bug belongs to is `PC-Doc` for actual translation, untranslated text,
  grammar, and language-specific terminology defects. Classify by the cause
  and governing requirement, not merely by whether the finding concerns text.
- Bug belongs to is `RD` for non-localization, non-UX defects unless the user's latest
  instruction or the live ticket provides a different owner.
- For UX bugs, Bug belongs to is `PM` and Severity is `Better Fix`. This exception overrides the default RD / Must Fix rules. Use `[UX]` for usability or interaction-design issues; a visual `[UI]` defect alone does not make a bug UX.
- For other bugs, Severity is `Must Fix`. Priority (RD) belongs to RD. Never select or overwrite it during ordinary filing or editing; leave a new bug at `N/A` and preserve an existing value. Only an explicit user request authorizes changing Priority (RD). For draft validation, capture an existing value as expected.priorityBefore; new drafts default to N/A.
- `ReproduceOut` and `ReproduceTimes` are evidence-backed integers from 2
  through 5, and `ReproduceOut` does not exceed `ReproduceTimes`.
- `1 out of 1 times` is prohibited. Do not place `1` in either reproduce
  field. If the evidence does not establish valid counts from 2 through 5,
  stop and ask the user; never invent `5/5` or fall back to `1/1`.
- The visible `input[name="pTRCode"]` equals the unique Parent TR resolved for
  the current product version. A hidden `ParentTRCode` input is not proof.
- The live build is stored only in the separate Build No field unless the user
  explicitly requests a Build sentence in Description/Suggestion.
- For `[Side Effect]` bugs, **This bug happens on previous build** is `No` when Demo fails and Production is unaffected; use `Yes` when the same issue occurs on both Demo and Production.
  For other bugs, keep `Unknown` unless the current task provides verified contrary evidence.

Run the deterministic form-contract validator described in the final gate.
Failure blocks draft handoff and publication.

## Side Effect reports

When the finding is classified as a Side Effect, keep the source tag first and
place `[Side Effect]` before the feature name. Set **This bug happens on previous
build** to `No`, and include this exact block after Expect Result:

```text
Note:
Production: [OK]
```

This is an explicit exception to the default three-section description and
`Unknown` previous-build rules. When the same issue occurs on both Demo and Production, set **This bug happens on previous build** to `Yes` and replace the Note line with `Production: [NG]`. The Production result must come from an
actual comparison or the user's confirmation; do not invent a production check
or infer that another affected product also has the same production result.
Preserve existing Note content and include exactly one matching `Production: [OK]` or `Production: [NG]` line. When
correcting a published ticket, edit the existing ticket, verify both persisted
fields, and synchronize local records. Do not recreate the ticket.

## Short Description

Use exactly one English Short Description:

```text
<Product> <Version> - <source tag>[<optional tags>]<Tool or Area(Subfeature)>: <complete issue sentence without a trailing period>
```

`<source tag>` is exactly one of `[AIAgent]`, `[AIFound]` or `[Manual]`.

Rules:

- Do not end Short Description with a period or Chinese full stop (`.` or `。`).
  This rule applies to the title only; it does not remove punctuation from
  Description/Suggestion or quoted UI text.
- Choose the first source tag for MyEdit and MyEdit Biz by how the bug was
  found:
  - `[AIAgent]`: bugs from the figma-runner or spec-runner (generated Test
    Cases and Claims).
  - `[AIFound]`: bugs found by AI exploratory testing.
  - `[Manual]`: bugs QA found during manual testing and filed manually.
  Use exactly one source tag; never combine them. When the origin is unclear,
  ask instead of guessing. Keep the tag of an already filed ticket unless the
  user asks to change it; synchronize local titles when editing an authorized
  existing ticket. `[Manual]` is a source tag, not a content tag: preserve
  applicable `[UI]`, `[UX]`, DPI and `[Mobile]` tags and never replace `[UI]`
  with it. Never use `[Agent Filed]`.
- Use established content tags only when they apply: `[UI]`, `[UX]`,
  `[Quality]`, `[Performance]`, `[Side Effect]`, `[8 Langs]`,
  `[Strapi]`, `[SEO]`, and `[Spec Update]`.
- For a localization defect, add only the language tag or tags supported by
  the evidence. If exactly one language is affected, use only that language's
  tag (for example, `[ITA]` or `[JPN]`); do not add `[8 Langs]`, `ALL`, or tags
  for unaffected languages.
- Translation, untranslated text, wording, grammar, and inconsistent
  terminology are localization defects, not UI defects. Do not add `[UI]`
  merely because the bad text is visible in the interface. Add `[UI]` only
  when the same bug also has a separately evidenced visual or layout defect.
- Use `[Mobile]` when the issue is specifically mobile behavior, after its
  content tag.
- For DPI conditions, use exactly one source-supported `[DPI>=N%]` or
  `[DPI=N%]` tag immediately after the source tag (`[AIAgent]`, `[AIFound]`
  or `[Manual]`), before `[UI]` or
  `[UX]`. Do not normalize the threshold or write `(150% DPI)`.
- Concatenate tags without spaces.
- When the defect is in a named function inside a named tool, the feature area
  must be `Tool(Subfeature)` with no space before the parentheses. For example,
  Text lift inside Photo editor is `Photo editor(Text lift)`, never
  `Photo Editor Text Lift` or `Text lift` alone. Use the tool and subfeature
  names and capitalization established by the user or product UI.
- If the issue concerns the whole tool rather than a specific function, use
  the tool name alone. Apply the same parent-child format to other nested
  feature areas when the subfeature is identified.
- Follow the feature area with a colon and one space.
- Do not add Build, Impact, Evidence, Severity, internal test ids, or
  `<GPT Reviewed>`.

Examples:

```text
MyEdit 5.9.0 - [AIAgent][UI]MyEdit Agent: Mode and Model dropdown selected option background is too dark
MyEdit 5.9.0 - [AIAgent][DPI>=150%][UI]MyEdit Agent: Agent chat box is not limited to three lines and overflows vertically
MyEdit 5.9.0 - [AIAgent][UX][Mobile]MyEdit Agent(Inspiration): A card replaces protected input without confirmation
MyEdit 5.10.0 - [AIAgent]Photo editor(Text lift): Floating menu disappears while the image remains selected after Text Lift
MyEdit Biz 1.8.0 - [AIFound]AI Try On(Multiple Garments): Clothing photo field is missing info icon and tooltip
```

The last example is an exploratory-testing finding; the others come from
runner Test Cases.

## RD team title tag from the tool Kanban

For every new MyEdit or MyEdit Biz bug, look up the affected tool/subfeature in the current product's Kanban before completing the Short Description:

- MyEdit: [MyEdit Web Kanban](https://docs.google.com/spreadsheets/d/125YKSjlJHrdyP2rj_IJR3wzLOf0V6psiG8jwLnxZ_nQ/edit?gid=0#gid=0).
- MyEdit Biz: [MyEdit Biz Kanban](https://docs.google.com/spreadsheets/d/125YKSjlJHrdyP2rj_IJR3wzLOf0V6psiG8jwLnxZ_nQ/edit?gid=1900952683#gid=1900952683).

Match the bug's tool and, when available, its specific subfeature/task in the relevant release. Read column E on that row for the responsible RD team (the current header is `FCS`); do not use the `Owner` column or copy another product's assignment. Map `Jenny` / `JT` to `[JT]`, `Rock` / `RT` to `[RT]`, `Carrey` / `CT` to `[CT]`, and `Kevin` / `KT` to `[KT]`. These are the currently supported team tags; do not invent additional mappings.

Add exactly one resolved RD team tag after the other applicable tags and immediately before the tool name, without spaces between tags. Preserve the first source tag (`[AIAgent]`, `[AIFound]` or `[Manual]`), DPI/content/mobile tags, and existing Bug belongs to rules; a team tag does not change that field. Example with a confirmed Carrey assignment: `MyEdit Biz <Version> - [AIAgent][UI][CT]Video Editor: <issue sentence>`.

Keep the lookup provenance locally: sheet URL/gid, matched row and tool/task, column E value, resolved tag, and lookup time. Recheck the live title before draft handoff/publication. If the sheet is unavailable, no matching assignment exists, E is blank/unknown, or relevant rows conflict, report the unresolved assignment and ask for clarification rather than guessing a tag. This rule applies to new reports; do not retag existing published tickets unless the user includes them in the edit scope. Synchronize the title in local drafts/records for authorized edits.

## Description

### Apply the user's template before writing

Read `ebug-format-template.md`
for the user's concise writing style. The current rules in this SKILL.md
override historical tags, mandatory Note / `<GPT Reviewed>`, release values,
and other conflicting instructions in that template or package examples.
Those files are style references, not permission to restore superseded rules.

An eBug is a short work ticket, not a test report. Write so an RD or PM who
did not perform the test can understand the action and visible problem on
the first read. Name the affected control and say what happens to it. Avoid
stacked clauses, abstract descriptions, test methodology, and speculative causes.
For example, write `The menu disappears after clicking Text Lift`, rather than
`The post-processing selection state fails to retain contextual action visibility`.
Keep only conditions needed to reproduce or distinguish this defect. Leave
measurement logs, comparison matrices, Claim/Evidence ids, attachment bookkeeping,
and investigation details in local records and attachments. Do not move them
into Note just to shorten Result.

Use this style example; its model and aspect ratio are example conditions,
not defaults for another bug:

```text
Repro Steps:
1. Open demo server > enter AI Video Generator.
2. Enter a prompt > select Veo 3.1 > choose 9:16.
3. Generate a video > download the result.

Result:
Veo 3.1 adds black bars to the top and bottom of 9:16 videos. (ref to attachment)

Expect Result:
The video should fill the 9:16 frame without black bars.
```

Before handoff or publication, reread the title and description separately
from the test report: can the reader identify the control, triggering action,
visible defect, and expected behavior without knowing this test run? Rewrite
unclear wording before running the form validator; passing field validation
does not establish readable prose. Preserve necessary conditions and every
source-supported acceptable fix when shortening.

Write the Description/Suggestion in English with this exact order and blank-line
separation:

```text
Repro Steps:
1. <open the exact site and navigate to the feature>
2. <import/upload an image, video, or audio file and set the required UI state>
3. <perform the action that triggers the issue>
4. <optional repeat action needed to reproduce>

Result:
<one factual sentence describing the visible defect> (ref to attachment)

Expect Result:
<specific expected behavior from the design or confirmed requirement>
```

Add this optional block only when the user explicitly supplies a UI-bug file
that requires these administrative lines, or explicitly asks to include them:

The user's statement that the supplied bugs were confirmed after discussion with a UI Designer or at a UI Review meeting establishes this review-origin workflow. Include the current user-provided meeting provenance and the matching `Figma: <tool/design node link>`. Add `wait for new design` only when QA specifies it for that finding; if no matching link is found and QA has not specified it, report the missing link and ask QA instead of adding it. Do not carry the example meeting date into future batches or add review provenance to ordinary findings. Classify each finding separately: visual/design bugs receive `[UI]`, functional bugs in the same review batch do not. Omitting an inapplicable DPI tag does not mean omitting `[UI]`; applicable DPI tags precede `[UI]`. Batch-wide meeting Note instructions still apply to functional findings unless the user excludes them.

```text

Note:
1. Raised by <user-provided meeting identifier> UI Review meeting
2. Wait for new design
```

### CyberLink Knowledge Center reporting source

For every MyEdit or MyEdit Biz issue reported through CyberLink Knowledge
Center, include the original question's verified page URL in
Description/Suggestion, under this exact block after Expect Result:

```text
Note:
Issue reporting source:
https://rdccwebengine.clt.gocyberlink.com/questions/<original-question-id>
```

Use the question URL supplied by the user or verified in the matching product's
Knowledge Center. Preserve it through drafting, publication, and later edits.
If the source question cannot be identified, obtain its link before handoff or
publication; never invent a question id. Merge the block into an existing Note,
retaining its other content and including each original question link once.
A comment or attachment alone does not satisfy this requirement.

This required provenance is an exception to the ordinary three-section
description rule and needs no separate request to add Note. Set the existing
validator option `expected.allowNote: true`; check the exact original question
URL under `Note:` > `Issue reporting source:` in the live draft and persisted
detail page, and synchronize the local description record.

Description rules:

- In Repro Steps, use generic media actions such as `Import an image`,
  `Upload an image`, `Upload a video`, or `Import an audio file`. Do not write
  full input-media filenames or local paths in the numbered steps. Retain
  essential media characteristics and settings when needed to reproduce the
  issue (for example, an image containing two faces or a portrait aspect ratio).
  Keep exact fixture filenames and paths in attachments and local evidence
  records so the source media remains traceable.
- Apply generic wording to both text input and file import/upload: write
  `Enter some text`, `Enter a prompt`, or `Upload an image/video/audio file`.
  Do not identify the actual test text, marker words, filename, or local path
  in the report unless that specific input is necessary to reproduce the bug.
  Include only the triggering content or file characteristics when needed,
  such as a particular character, format, size, or subject. Apply this rule
  to Repro Steps, Result, and Expect Result. Keep exact inputs, filenames,
  and paths in attachments and local evidence for traceability.
- Repro Steps must exercise every interaction and state claimed by the title and
  Result, including hover, click, mobile, DPI, overlap, or replacement state.
- Keep Repro Steps concise: group up to three related sequential actions in
  one numbered step when the order is clear. Do not split every action into its
  own numbered step by default. A single-action step is fine when it makes the
  sequence clearer.
- Join sequential actions within one step with ` > `, not commas or `and`.
  For example, write `Click Text Lift > confirm the introduction > wait for
  extraction to finish.` Do not use a comma-separated action list in one step.
- Keep Repro Steps as actions the reader can perform in order. Put the observed
  failure only in Result and the measured reproduction count only in the eBug
  reproduce-probability fields. Use as many numbered steps as needed; do not
  combine a second fixture and its outcome into a single step.
- Result is one concise factual sentence and means the same thing as the Short
  Description. Do not add analysis or unverified scope.
- Expect Result must preserve every distinct acceptable fix or behavior from
  the source finding.
- When supplementary testing is included in `Note`, summarize it in one or
  two concise sentences: state the additional condition and observed outcome,
  retaining only settings or measurements needed to distinguish the finding.
  Do not paste another full Repro Steps / Result / Expect Result block into
  Note. Keep detailed steps and evidence in the local record and attachments.
  Apply this rule when moving an existing supplementary comment into Note;
  preserve any existing Note content and unrelated comments.
- Except for the required Side Effect and CyberLink Knowledge Center reporting-source blocks above, do not infer or automatically append a `Note` section. Include `Raised by...`
  and `Wait for new design` only from an explicitly supplied UI-bug file or
  an explicit user instruction.
- Do not add `Build No`, `Impact`, `Evidence`, `Severity`,
  `Source: ...`, or `<GPT Reviewed>`.
- Prefer plain language. Do not use internal-only test ids or unnecessary
  jargon.
- Treat these corpus p90 values as editing warnings, not hard truncation:
  Short Description 148 characters, Repro Steps 200, Result 120, Expect Result
  101, and Note 203. Result over 150 characters must be shortened.

## Figma and attachment evidence

- Verify the exact node-specific Figma URL; a generic file URL is insufficient.
- Upload current UI evidence first.
- Upload matching Figma/spec evidence second when it exists.
- Upload a generated highlight after current and design evidence when a
  highlight materially helps the reviewer.
- Upload reproduction fixtures after the visual evidence.
- For bugs confirmed with a UI Designer or at a UI Review meeting, do not require or upload the input image or video used during testing unless that specific media or its characteristics are necessary to reproduce the bug. Keep the exact input traceable in local evidence. This exception applies to both visual/design and functional findings in that review-origin batch; current UI screenshots and applicable design evidence remain required. It overrides the blanket fixture-attachment requirements in create-ebug and its SOP. For a non-media-dependent review-origin bug, set the form validator snapshot expected.requiresFixture to false.
- When no design exists, the current UI evidence remains required; do not
  fabricate a spec attachment.
- A video does not replace the required current UI screenshot.
- Use readable names such as `eBug_UI-05.png`, `Figma_UI-05.png`, and
  `Highlight_UI-05.png`.
- Inspect every attachment and generated highlight before upload.

## Final deterministic gate

Before draft handoff and again immediately before an authorized publish:

1. Read current live values rather than initial HTML `value` attributes.
2. Verify the title, description, Parent TR, Bug Source, Bug belongs to,
   reproduce counts, Severity, Priority, and attachment order.
3. Run:

   ```powershell
   node --experimental-strip-types .codex/skills/create-ebug/scripts/validate-ebug-form-contract.ts --config-json '<live form snapshot JSON>'
   ```

   Validate against the owner resolved above. Functional specification text
   mismatches use `RD`; genuine localization defects use `PC-Doc`. Never
   change the resolved owner merely to satisfy an outdated validator. Verify
   that Short Description has no trailing period before draft handoff or publish.

4. Stop on any validator error. Do not click `Create eBug`.
5. Verify that a draft still shows the `Create eBug` button and has no
   generated Bug Code.
