# Video Tools: Auto-resize reference images — requirements (web)
Spec: kc-video-tools-auto-resize-reference-images-20261230-19f3145.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/video-tools-auto-resize-reference-images.md`, PM Erin Chiu, ready_for_rd, updated 2026-12-22, Jira
MB-514, Design 「不用設計」, KC version 19f314566cb67470d9ee762e941d31f20e477c40, read 2026-12-30). Text spec only: no PDF,
no Figma read in this run (none owed), no Design.

**The rows wait for the build.** RD has only just started MB-514 and the test site (https://business-demo.myedit.online)
has no build with this feature yet (KC: not released, planned for v2.1 on 2027-01-28). Every row's Precondition starts
「The test site runs a build with this feature (confirmed by QA)」; until QA confirms such a build, no row is run.

Tags: [KC] the KC spec (board `kc-spec`, one line per table row); [KC:link <doc>] a document the spec cites for each
model's existing limits (`extracted/links.json`, `kc-linked-docs.md`; code-derived, not PM-confirmed: Q-1);
[Req: REQ-…] the request ledger. AIVG = AI Video Generator, VEbC = Video Edit by Chat.
Source order: one PM source (the KC spec, with the RD and PM answers printed under it, which the spec cites by #id). The
derived documents set only the per-model numbers the spec delegates to them (「各模型的上限以現有規則為準」); their other
statements are context, and a row resting on them names the Open question.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo, signed in to a MyEdit Biz test account that has
already agreed to the upload privacy consent. Image and video fixtures: `web/fixtures.md` (F1 – F18).
Evidence for sizes: the feature shows nothing on screen when it shrinks an image (R-008), so the format and pixel size
of what the site sends are read in Chrome DevTools › Network (Q-13).
MUI: not part of this draft (REQ-001); the feature adds no text of its own.

## AI Video Generator — ways in
- R-001 [KC] In AIVG, a reference image whose long edge is over the selected model's long-edge limit, chosen by clicking the reference area's drop zone, is accepted (it appears in the reference area; it is not blocked).
- R-002 [KC] The same holds for an image dragged and dropped onto the reference area's drop zone.
- R-003 [KC] The same holds for an image added with the reference area's add button.
- R-004 [KC] The same holds for an image added in the View All window.
- R-005 [KC] The same holds for an image added with the file cell of the description's @ menu (上傳格).
- R-034 [KC:link derived-ai-video-generator-settings] An image put in with Replace on a reference thumbnail, and one added with the file cell of the @ menu in the enlarged description editor, are shrunk the same way (the spec's scope does not name these two ways in: Q-2).

## Shrinking (both tools)
- R-006 [KC] The image is shrunk proportionally: nothing is cropped and the width : height ratio stays that of the original (to the whole pixel, Q-5).
- R-007 [KC; KC:link derived-ai-video-generator-settings] In AIVG the shrunk image's long edge equals the selected model's long-edge limit (the model's existing rule, Q-1, Q-3; see Variants).
- R-008 [KC] In AIVG no message of any kind (dialog, toast, banner, text under the area) appears when an image is shrunk.
- R-009 [KC] In AIVG the image that is sent to generation is the shrunk image converted to JPG.
- R-010 [KC] The shrinking and the JPG conversion happen when the file is chosen (選檔當下), before Generate.
- R-011 [KC] An image whose long edge is not over the selected model's limit (equal to it or less) is not shrunk and not converted: it keeps its original format and pixel size.
- R-012 [KC; KC:link derived-ai-video-generator-settings; KC:link derived-video-edit-by-chat] A model with no side limit does not shrink: AIVG FLUX 3.1 Video and Kling 4.0 Professional, VEbC FLUX 3.1 Video keep the original image (Q-1).

## Acceptance cap, short edge and aspect (both tools)
- R-013 [KC] An image whose long edge is up to 16384 px (16384 included) is accepted and shrunk (#5cbce1a4525d).
- R-014 [KC] An image whose long edge is over 16384 px is blocked and not shrunk: it is not added (#5cbce1a4525d; which message: Q-4).
- R-015 [KC] The short-edge minimum is judged on the shrunk size: an image whose short edge after shrinking is below the selected model's minimum is blocked with the existing resolution error (Q-6).
- R-016 [KC] Shrinking does not change the aspect ratio: an image outside the selected model's aspect range is still blocked (the existing aspect error); one at the edge of the range is accepted and shrunk.

## File size (both tools)
- R-017 [KC] For an image that will be shrunk, the size limit is compared with the shrunk JPG file, not the original: an original over the limit whose shrunk JPG is under it is accepted (#b86bd0ff5212).
- R-018 [KC] An image whose shrunk JPG is still over the size limit is blocked with the existing 「檔案太大」 (file too large) error (#b86bd0ff5212).
- R-019 [KC] An image that is not shrunk is judged on its original file: over the size limit it is blocked as before (#b86bd0ff5212).

## AI Video Generator — model switch
- R-020 [KC] After a switch to a model with a smaller long-edge limit, an image already placed is shrunk again to the new limit before Generate submits the job (#fe4f9a31d651).
- R-021 [KC] An image that will be shrunk again for the new model is judged on the re-shrunk file: the switch shows no error from the original file's size, and Generate stays available (#b86bd0ff5212).
- R-022 [KC] An image that will not be shrunk again and is over the new model's size limit shows an error, and Generate cannot be clicked (#b86bd0ff5212).

## Not included (both tools)
- R-023 [KC] AIVG reference videos are not shrunk: they are checked as before this feature.
- R-024 [KC] The VEbC source video is not shrunk: it is checked as before this feature.
- R-025 [KC] Media brought in by an Inspiration example are not affected: as before, their resolution is not checked, so applying the example shows no resolution error.

## Video Edit by Chat
- R-026 [KC] In VEbC, a reference image whose long edge is over the selected model's limit, chosen by clicking or dragging onto the reference image strip, is accepted.
- R-027 [KC] The same holds for an image added with the file cell of the prompt's @ menu.
- R-028 [KC; KC:link derived-video-edit-by-chat] In VEbC the shrunk image's long edge equals the selected model's long-edge limit (Q-1; see Variants).
- R-029 [KC] In VEbC no message of any kind appears when an image is shrunk.
- R-030 [KC] In VEbC the image that is sent to generation is the shrunk image converted to JPG.
- R-031 [KC] In VEbC the reference image size limit is 10 MB on every model, and a model switch does not change how file size is judged (#b86bd0ff5212; Q-7, Q-8).
- R-032 [KC] The spec states the re-shrink after a model switch for AIVG only; in VEbC an image placed under a larger limit is not stated to be shrunk again after a switch to a smaller limit (Q-9).

## Open questions
- Q-1 (PM) The spec takes each model's long-edge limit from 「現有規則」, the two `derived-` documents, which are written from the code and not confirmed by PM. The rows use their values: AIVG 6000 px for most models, MiniMax H3 5760, HappyWan 8000, Kling 4.0 Flash 6000, Kling 4.0 Professional and FLUX 3.1 Video no limit; VEbC 4000 px for most models, HappyWan 8000, FLUX 3.1 Video no limit. Assumption: these are the limits the shrink targets. R-007, R-012, R-028; TC-001, TC-012 – TC-028, TC-045, TC-051 – TC-060.
- Q-2 (PM) The spec's scope lists the AIVG drop zone, add button, View All and the description's @ menu, but two more ways put an image in: Replace on a thumbnail and the @ menu of the enlarged description editor. Assumption: both shrink like the others. R-034; TC-006, TC-007.
- Q-3 (PM) For AIVG Gemini Omni 1.2 and PixVerse V7 the existing rules state a file size (20 MB) and, for PixVerse V7, an aspect range, but no side limit. Assumption: the general 6000 px limit applies, so a larger image is shrunk to 6000 px. R-007; TC-015, TC-018.
- Q-4 (PM) An image over 16384 px is 「擋下、不縮」, but the spec does not say which message the user sees. Assumption: it is not added and the existing resolution error appears (no new text); the text shown is recorded. R-014; TC-030, TC-062.
- Q-5 (RD) Proportional shrinking can give a fractional short edge (6001 × 4501 → 6000 × 4500.25). The spec does not say how it is rounded. Assumption: to a whole pixel, within 1 px of the exact value. R-006; TC-011, TC-050.
- Q-6 (PM) With today's aspect ranges (1:2.5 – 2.5:1, HappyWan 1:8 – 8:1) an image inside the range never falls below a short-edge minimum after shrinking, so the short-edge rule can only meet images the aspect rule already blocks. The spec does not say which error such an image gets. Assumption: it is blocked and not added, with one of the existing errors (resolution or aspect); the one shown is recorded. R-015; TC-033.
- Q-7 (PM) The spec says every VEbC model has a 10 MB limit, while the derived VEbC rules give FLUX 3.1 Video 20 MB. Assumption: the spec's 10 MB holds, so a 15 MB image FLUX 3.1 Video does not shrink is blocked. R-031; TC-066.
- Q-8 (PM, KC #92ef1fd115d8, open) RD asked whether the reference image size limits can rise to what each model's API takes (for example 10 → 30 MB for Seedance). Assumption: today's limits hold (AIVG 10 MB on most models, HappyWan 20 MB; VEbC 10 MB). R-017, R-018, R-019, R-022, R-031; TC-034 – TC-036, TC-040, TC-041, TC-064 – TC-066.
- Q-9 (PM) The spec gives the re-shrink after a model switch for AIVG only. In VEbC, an image placed under HappyWan (8000 px) and then a switch to a 4000 px model: shrunk again or an error? Assumption: as before the feature, a warning shows under the input and Generate cannot be clicked. R-032; TC-068.
- Q-10 (PM, KC #2506af4dfd5a, open) A shrunk image becomes JPG, but an image that is not shrunk keeps its format, so a 3000 px WebP placed under Seedance 2.5 fails on Kling 4.0 Flash (JPG / PNG only) while an 8000 px WebP works. Assumption: the spec as written, no conversion of images that are not shrunk, so the format error stays. R-011, R-019; TC-042.
- Q-11 (PM, KC #f2a1a04d5a18, open) Whether Image to Video should accept photos over 6000 px. No row: the spec's scope names only AIVG and VEbC reference images; Image to Video is not part of this table.
- Q-12 (PM, KC #61b51920cabb, open) Whether AI Agent also shrinks reference images in v2.1. No row: AI Agent is outside the spec's scope.
- Q-13 (RD) The feature shows nothing on screen when it shrinks, so QA reads the result in Chrome DevTools › Network. Assumption: the image file the site sends when it is chosen (or at Generate) can be found there with its format and pixel size; if it cannot, RD names a log or debug view. R-007, R-009, R-010, R-011, R-028, R-030; TC-001, TC-009, TC-045, TC-048.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority, and `mcp-checkpoints.md` for the calls.

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries apply) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (R-001 – R-034); Precondition line on every row; no MUI |

### Entry points
Pass 12: every way an image enters the feature. Each tool's primary entry runs the full set of checks; the others get
their own rows (landing, the shrink, no message).

| Entry | Source | Platforms | Section |
|---|---|---|---|
| AIVG › reference area drop zone (click) — primary | KC spec scope | web | AI Video Generator › Ways in |
| AIVG › drag and drop onto the drop zone | KC spec 上傳參考圖 | web | AI Video Generator › Ways in |
| AIVG › reference area add button | KC spec scope | web | AI Video Generator › Ways in |
| AIVG › View All | KC spec scope | web | AI Video Generator › Ways in |
| AIVG › description @ menu file cell | KC spec scope | web | AI Video Generator › Ways in |
| AIVG › enlarged editor @ menu file cell | derived document (Q-2) | web | AI Video Generator › Ways in |
| AIVG › Replace on a thumbnail | derived document (Q-2) | web | AI Video Generator › Ways in |
| VEbC › reference image strip (click) — primary | KC spec scope | web | Video Edit by Chat › Ways in |
| VEbC › drag and drop onto the strip | KC spec 上傳參考圖 | web | Video Edit by Chat › Ways in |
| VEbC › prompt @ menu file cell | KC spec scope | web | Video Edit by Chat › Ways in |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Shrink on add (AIVG) | n/a (spec silent; the spec shows no message) | TC-001 | TC-030, TC-032, TC-035 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-001 (no notice by design, R-008) |
| Shrink on add (VEbC) | n/a (spec silent; the spec shows no message) | TC-045 | TC-062, TC-063 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-045 (no notice by design, R-029) |
| Re-shrink before Generate (AIVG) | n/a (spec silent) | TC-038, TC-039 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice stated) |
| Generation with a shrunk image (AIVG) | n/a (generation flow unchanged by this feature) | TC-009 | n/a (generation flow unchanged) | n/a (unchanged) | n/a (unchanged) | n/a (unchanged) | n/a (unchanged) |
| Generation with a shrunk image (VEbC) | n/a (generation flow unchanged by this feature) | TC-048 | n/a (generation flow unchanged) | n/a (unchanged) | n/a (unchanged) | n/a (unchanged) | n/a (unchanged) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the checks that can still block an image.

| Job | Over 16384 px | Short edge | Aspect | File size | Format |
|---|---|---|---|---|---|
| Shrink on add (AIVG) | TC-030 | TC-033 | TC-032 | TC-035, TC-036 | n/a (spec adds no format rule; Q-10) |
| Shrink on add (VEbC) | TC-062 | n/a (spec silent beyond R-015; Q-6) | TC-063 | TC-065, TC-066 | n/a (spec adds no format rule) |
| Model switch (AIVG) | n/a (already accepted) | n/a (spec silent) | n/a (spec silent) | TC-040, TC-041 | TC-042 |

### Exit × stage
Coverage pass 8: the feature adds no screen, dialog or wait.

| Stage | Leave the tool page |
|---|---|
| Image being shrunk on add | n/a (no stage of its own: the spec shows nothing while shrinking) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | generation receives the shrunk JPG | DevTools › Network: the image request at Generate (format, pixel size) | TC-009 |
| R-010 | shrink and JPG conversion happen when the file is chosen | DevTools › Network right after choosing the file, before Generate | TC-001, TC-045 |
| R-011 | an image not over the limit is not converted | DevTools › Network: the file keeps its PNG format and pixel size | TC-010, TC-049 |
| R-017 | the size limit is compared with the shrunk file | an original over 10 MB is accepted with no file-too-large error | TC-034, TC-064 |
| R-020 | the re-shrink happens before Generate submits | DevTools › Network: the image request at Generate after the switch | TC-038, TC-039 |
| R-021 | no size error from the original at the switch | the reference area right after the switch, Generate state | TC-040 |
| R-025 | Inspiration media are not resolution-checked | applying the example shows no error and Generate is available | TC-044, TC-070 |
| R-030 | generation receives the shrunk JPG | DevTools › Network: the image request at Generate | TC-048 |
| R-031 | a switch does not change the size judgement | the reference strip and Generate after each switch | TC-067 |

### Variants
Coverage pass 10: one line per model the limit rule names (R-007, R-028; models from `links.json`), and one line per
tool for the rules the spec states for both tools.

| Requirement | Variant | Rows |
|---|---|---|
| R-007 | Model=Seedance 2.6 (Flash, default) | TC-001 |
| R-007 | Model=Seedance 2.6 (Pro) | TC-024 |
| R-007 | Model=HappyWan | TC-012 |
| R-007 | Model=Kling O3 | TC-013 |
| R-007 | Model=Vidu Q3 (Turbo) | TC-014 |
| R-007 | Model=PixVerse V7 | TC-015 |
| R-007 | Model=PixVerse V6 | TC-016 |
| R-007 | Model=Happy Horse 1.1 | TC-017 |
| R-007 | Model=Gemini Omni 1.2 | TC-018 |
| R-007 | Model=Vidu Q4 | TC-019 |
| R-007 | Model=Kling 4.0 (Flash) | TC-020 |
| R-007 | Model=Kling 4.0 (Professional) | TC-021 |
| R-007 | Model=Seedance 2.0 | TC-022 |
| R-007 | Model=MiniMax H3 | TC-023 |
| R-007 | Model=FLUX 3.1 Video | TC-025 |
| R-007 | Model=Seedance 2.5 | TC-026 |
| R-007 | Model=Wan 2.7 | TC-027 |
| R-007 | Model=Wan 3.0 | TC-028 |
| R-007 | Model=Kling 4.5 Preview, Kling 3.0, Kling 2.6, Kling 2.5 Turbo, Vidu Q2, Veo 3.1, Veo 3.1 Lite, FLUX 3 | n/a (these models take no reference images) |
| R-028 | Model=HappyWan (default) | TC-045 |
| R-028 | Model=Gemini Omni 1.1 | TC-051 |
| R-028 | Model=Wan 3.0 | TC-052 |
| R-028 | Model=Seedance 2.6 | TC-053 |
| R-028 | Model=Seedance 2.5 | TC-054 |
| R-028 | Model=Seedance 2.0 | TC-055 |
| R-028 | Model=FLUX 3.1 Video | TC-056 |
| R-028 | Model=HappyHorse 1.0 | TC-057 |
| R-028 | Model=Kling O3 | TC-058 |
| R-028 | Model=Wan 2.7 | TC-059 |
| R-028 | Model=PixVerse V6 | TC-060 |
| R-031 | Model=Wan 3.0 | TC-065 |
| R-031 | Model=FLUX 3.1 Video | TC-066 |
| R-031 | Model=Seedance 2.6 | TC-067 |
| R-006 | Tool=AI Video Generator | TC-008 |
| R-006 | Tool=Video Edit by Chat | TC-045 |
| R-011 | Tool=AI Video Generator | TC-010 |
| R-011 | Tool=Video Edit by Chat | TC-049 |
| R-012 | Tool=AI Video Generator | TC-021, TC-025 |
| R-012 | Tool=Video Edit by Chat | TC-056 |
| R-013 | Tool=AI Video Generator | TC-029 |
| R-013 | Tool=Video Edit by Chat | TC-061 |
| R-014 | Tool=AI Video Generator | TC-030 |
| R-014 | Tool=Video Edit by Chat | TC-062 |
| R-016 | Tool=AI Video Generator | TC-031, TC-032 |
| R-016 | Tool=Video Edit by Chat | TC-063 |
| R-017 | Tool=AI Video Generator | TC-034 |
| R-017 | Tool=Video Edit by Chat | TC-064 |
| R-019 | Tool=AI Video Generator | TC-036 |
| R-019 | Tool=Video Edit by Chat | TC-065 |
| R-025 | Tool=AI Video Generator | TC-044 |
| R-025 | Tool=Video Edit by Chat | TC-070 |

### Combinations
- Not combined: model, tool (each tool has its own model list, so a model is always chosen inside one tool; the rules hold per model and per tool, not per pair of choices)
