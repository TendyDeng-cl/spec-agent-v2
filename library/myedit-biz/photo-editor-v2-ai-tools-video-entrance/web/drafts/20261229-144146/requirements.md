# Photo Editor V2: Add Video Tools Entrance in AI Tools — requirements (web)
Spec: kc-photo-editor-v2-ai-tools-video-entrance-20261229-f4dae64.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/photo-editor-v2-ai-tools-video-entrance.md`, PM Erin Chiu, ready_for_rd, updated 2026-12-11, Jira
MB-500, moved from the MyEdit spec on 2026-12-04; version f4dae64e4f95bbff495468373d4c9236fc2d9434, read 2026-12-29 with
get_document on cl-knowledge-center-myedit-biz). Text spec set `specs/2026-12-29`, board `kc-spec`.

**The rows wait for the build.** RD has only just started (2026-12-29): the test site https://business-demo.myedit.online
has no build with this feature yet. Every row's Precondition starts with 「The test site runs a build with this feature
(confirmed by QA)」; nothing here has been run.

Tags: [KC] the KC spec (board `kc-spec`, one line per table row); [KC:rule <doc>] a product rule the spec cites
(standing input 7, `knowledge-center.md`; code-derived, so context only, never an expected value on its own);
[Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is no MyEdit Biz Design (Design answer #c835ce2165a2, 2026-12-11: RD may clone the MyEdit UI, styles
tuned later), so every row is PM-only (Notes 「PM-only: no Design frame yet」, coverage pass 7). The spec's three Figma
links are not read in this run and not owed (task brief): every on-screen string comes from the spec text.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo (https://business-demo.myedit.online), signed in with a
test account. MUI: not part of this draft (REQ-002).

## AI Tools panel
- R-001 [KC] In Photo Editor V2, with a photo selected, clicking 「AI Tools」 in the top toolbar opens the AI Tools panel on the left.
- R-002 [KC] The AI Tools panel is split into two categories, Image and Video (Q-1 for the heading text and style).
- R-003 [KC; KC:rule derived-photo-editor-ai-tools] The Image category holds Biz's existing AI Tools, with the list and display rules unchanged (Q-2: the list is known only from the code-derived rule).
- R-004 [KC] The Video category holds only 「Image to Video」.
- R-005 [KC] 「AI Cinematic Shorts」 and 「Character Motion Swap」 are not in the panel (they have no entrance in Biz).
- R-006 [KC; KC:rule derived-photo-editor-ai-tools] The Image category's display rules stay as they are: with the background image selected it shows only AI Replace and AI Removal (code-derived rule; Q-2), and what the Video category shows then is not stated (Q-3).
- R-007 [KC] When the selected photo has had its background removed (Cutout), the Image category tools are greyed out and cannot be clicked.
- R-008 [KC] When the selected photo has had its background removed (Cutout), 「Image to Video」 in the Video category can still be clicked.
- R-009 [KC] The Video category's thumbnail carries an 「open in new window」 icon (Q-1 for its look).
- R-010 [KC] Clicking a Video category tool always ends in a new browser tab (observed at the end of the Selected Photo and Entire Canvas flows).

## Selection dialog
- R-011 [KC] Clicking 「Image to Video」 opens the selection dialog titled 「Open in Image to Video」 (the spec's 「Open in {Feature}」 with this tool's name).
- R-012 [KC] The dialog's text reads 「Choose which image you’d like to use to create your video.」
- R-013 [KC] The dialog offers two CTAs, 「Selected Photo」 and 「Entire Canvas」.
- R-014 [KC] An X at the dialog's top right closes the dialog.
- R-015 [KC] Clicking outside the dialog closes it.
- R-016 [KC] Pressing Esc closes the dialog.
- R-017 [KC] The dialog's style and colours follow the UI spec — NOT TESTABLE: no Biz UI spec exists and the Figma links are not read in this run (Q-1, Q-11).

## Selected Photo
- R-018 [KC] 「Selected Photo」 brings the currently selected photo, with the edits made in the editor applied (the spec names Adjust, Crop and Mask), and only that photo.
- R-019 [KC] A photo with Cutout (background removed), a Mask or a rotation can be used with 「Selected Photo」 (as with Top Menu 「Use Photo」).
- R-020 [KC] Transparent areas of the selected photo become black in Image to Video.

## Entire Canvas
- R-021 [KC] 「Entire Canvas」 brings the content of the current Photo Editor project, the same image as the flattened image 「Download project」 gives.
- R-022 [KC] When the canvas has transparent parts, they become a black background in Image to Video.

## Processing
- R-023 [KC] After a CTA is chosen, Processing starts: a 「Processing...」 title appears above the canvas with a progress bar and a percentage.
- R-024 [KC] Processing offers no Cancel (Q-5 for Esc, click outside and X during Processing).
- R-025 [KC] Processing flattens the image and checks it against Image to Video's upload limits before any new tab opens (hidden clause, observed through the limit rows).
- R-026 [Rule 2: wait thresholds] Processing keeps showing progress: no stretch longer than 10 s with nothing moving.

## Into Image to Video
- R-027 [KC] When the check passes, a new tab opens Image to Video with the chosen image imported into its image field (Q-7 for the tab and settings it opens on).
- R-028 [KC] After the new tab opens, 「the original Photo Editor page's window closes」 (spec: 原 Photo Editor 頁面的視窗關閉; Q-4: which window is meant).
- R-029 [KC] In Image to Video the Crop dialog does not appear (as with continue editing): the crop is done with the closest ratio (Q-7 for the ratio list).
- R-030 [KC] In Image to Video the Notice dialog does not appear (as with continue editing) (Q-8).

## Error handling
- R-031 [KC; KC:rule derived-image-to-video] An image outside Image to Video's existing upload limits (too large, too small, file size) is stopped inside Photo Editor with a prompt, as a direct upload to Image to Video is, and is not downsized automatically; no new tab opens (Q-6, Q-10 for the values and the prompt).
- R-032 [KC] When the browser blocks the new tab as a pop-up, Biz's existing 「allow pop-ups」 prompt appears, the same as when a new tab opened from the editor's top menu is blocked (Q-9).
- R-033 [KC] MyEdit drops its Cutout restriction on 「Selected Photo」 at the same time — NOT TESTABLE here: it is MyEdit's behaviour, another product's table.

## Open questions
- Q-1 [Design] There is no MyEdit Biz Design: RD clones the MyEdit UI and Design tunes the category headings, the open-in-new-window icon and the thumbnails later (#c835ce2165a2, 2026-12-11). The heading text, icon and thumbnail are not fixed. Assumption: the rows check that the categories, the icon and the thumbnail are there, with the headings reading 「Image」 and 「Video」 (the spec's words); look and colour are recorded, not judged. R-002, R-009, R-017; TC-001, TC-005.
- Q-2 [PM] The spec keeps the Image category 「unchanged」 and points at `product-rules/derived-photo-editor-ai-tools.md`, which is written from the code and not confirmed by a person. As of 2026-12-29 it lists AI Replace, AI Removal, AI Extender, Product Shot List, Ghost Mannequin, Flat Lay, Ironing, Product Beautifier, Product Fixer, and only AI Replace and AI Removal when the background image is selected. Assumption: that list and that rule are the 「unchanged」 state; a difference is a question for PM, not a bug. R-003, R-006; TC-002, TC-004.
- Q-3 [PM] The spec does not say whether the Video category and 「Image to Video」 appear, and can be used, when the background image (not a photo) is selected. No assumption: TC-004 records what the panel shows and any outcome is recorded as a Fail (question) for PM. R-006; TC-004.
- Q-4 [PM] 「原 Photo Editor 頁面的視窗關閉」 (after the new tab opens, the original Photo Editor page's window closes) can mean the selection dialog / Processing window on that tab, or the Photo Editor tab itself. Assumption: the dialog and Processing close and the Photo Editor tab stays open with the project unchanged (as Top Menu 「Use Photo」 does); a closed tab is recorded as a Fail (question) for PM. R-028; TC-023.
- Q-5 [PM] The spec says only that Processing has no Cancel. Whether Esc, a click outside or an X stops or hides Processing, and what leaving or reloading the Photo Editor tab during Processing does, is not stated. No assumption: TC-031 records what each does, recorded as a Fail (question) for PM when Processing stops or the flow breaks. R-024; TC-031.
- Q-6 [PM] The prompt Photo Editor shows for an image outside the limits is not quoted; the spec says it is the same as for a direct upload to Image to Video and points at `product-rules/derived-image-to-video.md` (code-derived: short side at least 300 px, longest side at most 16384 px on desktop; no file-size limit written). Assumption: Photo Editor shows the same message Image to Video shows for the same image uploaded directly; the sizes are used only to build the fixtures. The file-size limit is unknown: TC-028 uses the largest flattened canvas the editor makes and compares it with a direct upload of the same file. R-031; TC-024, TC-025, TC-026, TC-027, TC-028.
- Q-7 [PM] 「Closest ratio」 does not say among which ratios (Image to Video's Template tab offers 16:9, 9:16, 1:1; the Custom tab depends on the model), nor which tab, model and settings Image to Video opens on after the handoff. Assumption: the image is not stretched and fills one of the ratios the opened tab offers; the tab and ratio are recorded. R-027, R-029; TC-013, TC-021.
- Q-8 [PM] Which Notice dialog Image to Video would show on a direct upload is not stated (the Knowledge Center lists none for Image to Video). Assumption: after the handoff no dialog covers the Image to Video page before the user acts. R-030; TC-022.
- Q-9 [PM] The 「allow pop-ups」 prompt is not quoted; the Top Menu dialog spec describes it as a 5-second error prompt asking to allow pop-ups. Assumption: the same prompt, text and duration as the Top Menu blocked-tab case, compared side by side in one session. R-032; TC-029.
- Q-10 [QA] How to make an image too large for Image to Video inside Photo Editor is not known (the Resize Design range and the size Selected Photo exports at are not in the spec). Assumption: a canvas made larger than the longest side the limit allows, if Resize Design accepts it; otherwise TC-027 is Blocked (test-data). R-031; TC-027.
- Q-11 [PM] The spec's Figma sections (Video Tool Popup Dialog, Image to Video flow with the blocked-tab toast, MyEdit UI) were not read in this run; strings come from the spec text only. Assumption: the KC text is complete for the rows; a later read of the Figma may add or change rows. R-017; No row: the Figma files are not part of this run's spec set.
- Q-12 [PM] The spec says nothing about plans: whether a Free account sees and can use the Video category and the handoff as a Pro account does. Assumption: no plan gate; TC-030 records what a Free account gets. R-004, R-027; TC-030.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-29)
See `knowledge-center.md` for each source and its authority. The two product rules the spec cites are code-derived
(「未經人確認」): they give the fixtures and the reference lists (Q-2, Q-6), never an expected value on their own.

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries) |

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | new draft from the KC spec without human review, rows wait for the build: this draft (all requirements; every Precondition) |
| REQ-002 | MUI not part of this draft: no MUI section, no mui.json (update-plan › Not added) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Processing and handoff, Selected Photo | TC-012 | TC-013 | TC-025, TC-029 | n/a (spec silent) | n/a (spec silent: Q-5, TC-031 records) | TC-012 | n/a (spec silent: the new tab is the outcome) |
| Processing and handoff, Entire Canvas | TC-019 | TC-019 | TC-024, TC-027, TC-028 | n/a (spec silent) | n/a (spec silent: Q-5) | TC-019 | n/a (spec silent: the new tab is the outcome) |

### Error classes
Coverage pass 2: the spec names no error codes; the columns are the failure causes it lists.

| Job | Too small | Too large | File size | Pop-up blocked |
|---|---|---|---|---|
| Processing and handoff, Selected Photo | TC-025 | n/a (one too-large fixture, built with Entire Canvas: Q-10) | n/a (the Selected Photo image cannot be saved for the direct-upload comparison; TC-028 uses Entire Canvas) | TC-029 |
| Processing and handoff, Entire Canvas | TC-024, TC-026 | TC-027 | TC-028 | n/a (the same new-tab handoff as Selected Photo; TC-029) |

### Exit × stage
Coverage pass 8: every dialog the feature opens × every way out the spec names.

| Stage | X | Click outside | Esc | Cancel |
|---|---|---|---|---|
| Selection dialog | TC-009 | TC-010 | TC-011 | n/a (the spec names no Cancel on the dialog) |
| Processing | TC-031 | TC-031 | TC-031 | TC-012 (no Cancel shown) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-018 | only the selected photo is sent, not the other canvas elements | a second photo and a text box on the canvas, absent from the image in Image to Video | TC-018 |
| R-021 | the image equals the flattened Download project image | the file 「Download project」 saves, compared side by side with the image in Image to Video | TC-019 |
| R-025 | the image is checked against the limits before any tab opens, and never downsized | no new tab and the same message as a direct upload of the same image | TC-024, TC-025 |
| R-031 | an image outside the limits is never downsized and passed on | no new tab opens for a too-large canvas, and the message matches a direct upload of the same file | TC-027 |
| R-029 | the crop is made without asking | no Crop dialog, the image framed at a ratio the tool offers | TC-021 |

### Variants
Coverage pass 10: one line per value of each variant the spec names.

| Requirement | Variant | Rows |
|---|---|---|
| R-018 | Edit=Adjust | TC-013 |
| R-018 | Edit=Crop | TC-014 |
| R-018 | Edit=Mask | TC-015 |
| R-019 | Edit=Cutout | TC-016 |
| R-019 | Edit=Mask | TC-015 |
| R-019 | Edit=Rotate | TC-017 |
| R-027 | Source=Selected Photo | TC-013 |
| R-027 | Source=Entire Canvas | TC-019 |
| R-031 | Limit=Too small | TC-024, TC-025 |
| R-031 | Limit=Too large | TC-027 |
| R-031 | Limit=File size | TC-028 |
| R-006 | Selection=Photo | TC-002 |
| R-006 | Selection=Background | TC-004 |

### Combinations
- Not combined: edit, limit, selection (the edits are stated for Selected Photo only, each limit is its own failure case, and the selection is where the panel rule holds; only Source is chosen in the flow)

### Entry points
Coverage pass 12.
- Photo Editor V2 › select a photo › top toolbar 「AI Tools」 › Video › 「Image to Video」 — the spec (kc-spec, User Flow) — web — Sections 「AI Tools panel」 to 「Error handling」 — primary.
- No other entry: the spec adds the entrance only to the AI Tools panel. The editor's top menu path to Image to Video belongs to the Top Menu dialog feature (`photo-editor-v2-top-menu-dialog`), used here only as the reference for R-032.
