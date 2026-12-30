# Creations & Uploads: Preview Popup Info Revamp — requirements (web)
Spec: kc-creations-uploads-preview-popup-info-revamp-20261230-5d26295.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/creations-uploads-preview-popup-info-revamp.md`, PM Christine Lin, ready_for_rd, updated 2026-12-04,
Jira MB-498, KC version 5d262954d044c9ac644ac371cf2374ee60b71a25; read 2026-12-30 with get_document on
cl-knowledge-center-myedit-biz). Text spec only: its Figma links (B17 17.1 – 17.6, sample combinations, B00) were not read
in this run and are not owed by it. Board text: `specs/2026-12-30/extracted/boards/kc-spec.md`.

**The rows wait for the build.** RD started MB-498 on or after 2026-12-04 and the test site
(https://business-demo.myedit.online) has no build with this feature yet (KC board: planned for v2.1, 2027-01-28). Every
row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」; nothing here has been seen
on the site.

Tags: [KC] the spec (board `kc-spec`, one line per table row; the section number follows, e.g. [KC 17.3]); [KC:B04] /
[KC:B06] another approved Biz spec the spec defers to (`knowledge-center.md`); [Req: REQ-…] the request ledger;
[Rule n: …] the coverage rules.
Source order: there is no Design read for this draft (Biz Design status pending, owner Mini), so every row is from the PM
spec (Notes 「PM-only: no Design frame read」, coverage pass 7). Every on-screen text a row expects is quoted from the spec;
labels and layout are checked again when a Design is read (Q-10).
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo (en) unless a row says otherwise. Lists: the Creations page
(sidebar Cloud › Creations, Image and Video tabs, B04) and the Uploads page (sidebar Cloud › Uploads). MUI: not part of
this draft (REQ-001).

## Scope
- R-001 [KC Scope 1] The revamped info column shows in the preview of image and video creations on the Creations page and of image and video items on the Uploads page.
- R-002 [KC Scope 2] The B17 info rows and button order replace B06's: the info column is a labeled list, and Use Prompt is no longer a bottom button.
- R-003 [KC Diff 1; KC:B04] Desktop only: with the browser window 1200 px wide or less the small-screen mask shows, as today; at 1201 px it does not.
- R-004 [KC Diff 2] An audio item on the Uploads page opens no preview popup, as today.
- R-005 [KC Diff 3] The Style row only shows for AI Product Background results.
- R-006 [KC Diff 4] There is no Template row and no 「Use Template」: Image to Video Template and Product Video results show no template name.

## Desktop layout (17.2)
- R-007 [KC 17.2 #1] The popup is the same as today: media on the left with ‹ › arrows, info column on the right, close at the top right.
- R-008 [KC 17.2 #1] The close control at the top right closes the popup.
- R-009 [KC 17.2 #2; KC 17.3] The title is the file name without the extension, with no label; for creations it is the creation name (B04).
- R-010 [KC 17.2 #2; KC 17.6 #1] The title takes at most 2 lines, then 「…」; a name that fits shows whole, with no 「…」.
- R-011 [KC 17.2 #2; KC 17.6 #1] Hovering the title shows the full name in a tooltip.
- R-012 [KC 17.2 #3] The details list has one row per value, the label on the left and the value on the right.
- R-013 [KC 17.2 #3] The labels line up in one column that fits the longest label.
- R-014 [KC 17.2 #3; KC 17.6 #2] Values wrap inside the value column and are never cut (e.g. long model or style names).
- R-015 [KC 17.2 #4; KC 17.5] At the bottom: 「Open in Editor」 first, then 「Download」; Delete is a trash icon at the bottom right.

## Info rows (17.3)
- R-016 [KC 17.3] The order is fixed: Tool → Model → Style → Resolution or Duration → Created / Uploaded, then the Prompt block.
- R-017 [KC 17.3] A row shows only when the result has that value; a row without a value is hidden: no empty label, no 「—」, no 「None」.
- R-018 [KC 17.3] Tool (label 「Tool」) shows for creations only; the value is the tool name as in the tool tags (B04), e.g. 「AI Product Background」.
- R-019 [KC 17.3] For results made by the Agent, the Tool row shows the tool that was actually used and the Agent is not mentioned.
- R-020 [KC 17.3; KC 17.4] Items on the Uploads page show no Tool, Model, Style or Prompt rows.
- R-021 [KC 17.3] Model (label 「Model」) shows when the result was made with a model choice: AI Image Generator, AI Video Generator, Image to Video (Custom), Video Edit by Chat, Photo Edit by Chat; the value is the model name as in the tool's model list (e.g. 「GPT Image 2.5」, 「Kling 4.0」).
- R-022 [KC 17.3] Style (label 「Style」) shows when the result was made with an AI Product Background style; the value is the style name as in the tool: 「Auto Scene」, 「From Image」, 「From Text」 or a style from the list.
- R-023 [KC 17.3] Resolution (label 「Resolution」) shows for images; the value is the width × height of the original file, written like 「1024 × 1024」.
- R-024 [KC 17.3] Duration (label 「Duration」) shows for videos; the value is mm:ss in rounded seconds, written like 「00:05」.
- R-025 [KC 17.3] Creations show 「Created」 with YYYY/MM/DD HH:mm in local time, the time the result was saved.
- R-026 [KC 17.3] Items on the Uploads page show 「Uploaded」 with YYYY/MM/DD HH:mm in local time, the time the file was uploaded.
- R-027 [KC 17.3; KC 17.6 #3] The Prompt block (title 「Prompt」) shows when the result was made from a prompt that Use Prompt can bring back; the prompt takes at most 4 lines, then 「…」, and hovering shows the full prompt in a tooltip; 「Use Prompt ›」 sits under it.
- R-028 [KC 17.3] The Prompt block is hidden for results that have no Use Prompt today.
- R-029 [KC 17.3] Agent results show the Prompt block and Use Prompt only if they have them in today's library (Q-1).

## Row combinations (17.4)
- R-030 [KC 17.4] Rows are independent: a tool the table does not list still follows the rules of 17.3; creations always show Tool, Resolution or Duration and Created.
- R-031 [KC 17.4 #1] AI Try On, AI Virtual Model, Ghost Mannequin, AI Design Studio, Image to Video Template and Product Video results show Tool · Resolution or Duration · Created, with no reuse action.
- R-032 [KC 17.4 #2] Photo Edit by Chat and Video Edit by Chat results show Tool · Model · Resolution or Duration · Created, with no reuse action.
- R-033 [KC 17.4 #3] AI Image Generator, AI Video Generator and Image to Video (Custom) results show Tool · Model · Resolution or Duration · Created · Prompt, with 「Use Prompt ›」.
- R-034 [KC 17.4 #4] AI Product Background results show Tool · Style · Resolution · Created, with no reuse action.
- R-035 [KC 17.4 #5; KC 17.6 #5] Results whose model was not saved (e.g. older AI Video Generator results) show Tool · Resolution or Duration · Created · Prompt, with 「Use Prompt ›」 and no Model row.
- R-036 [KC 17.4 #6] Image items on the Uploads page show Resolution · Uploaded only.
- R-037 [KC 17.4 #7] Video items on the Uploads page show Duration · Uploaded only.
- R-038 [KC 17.4] Every image and video, in both lists, has 「Open in Editor」 and 「Download」 at the bottom.
- R-039 [KC 17.6 #5] Older AI Product Background results without a saved style show fewer rows (no Style row), with nothing empty in its place.

## Actions (17.5)
- R-040 [KC 17.5] 「Use Prompt ›」 is a text button under the prompt and shows whenever the Prompt block shows.
- R-041 [KC 17.5] 「Use Prompt ›」 opens the tool with the prompt (and model) filled in, always in a new tab, for every tool; the Creations tab stays.
- R-042 [KC 17.5] AI Video Generator and Image to Video, which open Use Prompt in the same tab today, now open it in a new tab.
- R-043 [KC 17.5; KC:B06] 「Open in Editor」 (bottom, first) shows for image and video items of both lists and follows B06: an image opens Photo Editor and a video opens Video Editor, in a new tab, in a new project holding the file; the Launcher tab stays where it was.
- R-044 [KC 17.5; KC:B06; KC:B04] 「Download」 (bottom, second) always shows and follows B06 (as today); a creation downloads with today's file name, 「myedit_business_」 followed by the creation name (B04 4.8).
- R-045 [KC 17.5] The trash icon at the bottom right always shows and opens today's delete dialog; confirming deletes the item.

## Long content and missing data (17.6)
- R-046 [KC 17.6 #1] File names run up to 128 characters; such a name stops at 2 lines with 「…」 and shows in full on hover.
- R-047 [KC 17.6 #4] The Resolution row appears once the original image has loaded.
- R-048 [KC 17.6 #4] If the image size can't be read, the Resolution row stays hidden (Q-7).

## Edge cases
- R-049 [KC Edge; KC:B04] Generating creations do not open the preview.
- R-050 [KC Edge; KC:B04] Failed creations do not open the preview.
- R-051 [KC Edge; KC:B04; KC:B06] Expiring creations (cloud storage full) do not open the preview.
- R-052 [KC Edge; KC:B04] Creations that need an upgrade do not open the preview; clicking one opens the B04 upgrade window 「Upgrade to use this creation」.
- R-053 [KC Edge; KC:B06] ‹ and › go through the current list: the same tag, search and sort.
- R-054 [KC Edge] After ‹ or ›, the info column shows the rows of the item now shown (image rows for an image, video rows for a video).
- R-055 [KC Edge] The popup only shows what is saved with each result; nothing new is calculated (Q-2).
- R-056 [KC Edge; KC:B04] Biz Pro gates, download limits and watermarks stay as today: a download from the popup is treated like a download of the same creation from its card.
- R-057 [KC Edge] No file format (e.g. 「JPG」, 「MP4」) is shown for items on the Uploads page.
- R-058 [KC Open Questions] Whether Agent results show a prompt and Use Prompt today is for RD to confirm (Q-1) — NOT TESTABLE: a pending RD confirmation, observed through R-029.

## Open questions
- Q-1 (the spec's own open question, for RD) Do Agent results (AI Design Studio and Photo Edit by Chat made through the Business Agent) show a prompt and Use Prompt in today's library? B17 keeps today's behavior, but 17.4 lists AI Design Studio (#1) and Photo Edit by Chat (#2) with no Prompt row. Assumption: no Prompt block and no 「Use Prompt ›」 for them, as 17.4 lists. R-019, R-029, R-031, R-032; TC-010, TC-019.
- Q-2 Duration: the spec says 「mm:ss, rounded seconds」 and 「nothing new is calculated」, while the Knowledge Center's code-derived note on today's site (unconfirmed) says the preview replaces the selected length with the loaded video's actual length rounded up (a 5.04 s video goes from 00:05 to 00:06 once loaded). Which value and which rounding does the Duration row use? Assumption: the saved length rounded to the nearest second, unchanged when the video loads. R-024, R-055; TC-033.
- Q-3 「Use Prompt ›」 on a result whose model was not saved (17.4 #5): the spec says the tool opens 「with the prompt (and model) filled in」 but there is no model to bring back. Which model does the tool open with? Assumption: the prompt is filled in; the model the tool shows is recorded, not judged. R-035, R-041; TC-046.
- Q-4 Tools the spec does not list in 17.4 but that save creations (B04): AI Extender, AI Removal, AI Replace, Flat Lay, Image Enhancer, Product Beautifier, Video Enhancer; also B04 names the video tool 「Text to Video」 where B17 says 「AI Video Generator」. Which rows does each show, and does any of them show a Prompt block? Assumption: Tool · Resolution or Duration · Created with no Model and no Style row; whether a Prompt block shows is recorded. R-030; TC-024 – TC-030.
- Q-5 What do ‹ and › do at the first and last item of the list (hidden, disabled, or wrap around)? The spec says only that they go through the current list. Assumption: none; the row records what each arrow does at both ends. R-053; TC-061.
- Q-6 After confirming Delete from the popup, does the popup close or show the next item? The spec says only 「Today's dialog」. Assumption: none beyond the item being deleted; the row records what the popup does. R-045; TC-054, TC-055.
- Q-7 How can a tester get an image whose size can't be read (R-048), and what does the info column show before the original image has loaded (R-047)? Assumption: before it loads there is no Resolution row and no empty label; TC-038 is parked until RD names a way to cause an unreadable size. R-047, R-048; TC-037, TC-038.
- Q-8 Other places that open a creation preview (the Knowledge Center's code-derived note on today's site mentions a Recent Creations row in My Library using the same preview; the Photo Editor and Video Editor Creations panels have an info card): does B17 change them too? Assumption: the spec scopes only the Creations and Uploads pages; the row records what any other preview the build shows looks like. R-001; TC-070.
- Q-9 「Download — Follows B06」, but B06 states no download rule. Assumption: download works as today; a creation's file name is 「myedit_business_」 + the creation name (B04 4.8); an Uploads item's file name is recorded. R-044; TC-051 – TC-053.
- Q-10 The B17 Figma (17.1 – 17.6) and the sample combinations board were not read for this draft, and the Biz Design status is pending: label spacing, the look of 「Use Prompt ›」, the tooltips and the trash icon come from the spec text only. Assumption: rows quote the spec; they are checked again when the Design is read, and the Design wins where newer (coverage pass 7). R-007, R-012 – R-015, R-040; TC-001, TC-002.
- Q-11 For Image to Video results the Tool row shows 「the tool name as in the tool tags (B04)」, but 17.3 and 17.4 name 「Image to Video (Custom)」, 「Image to Video Template」 and 「Product Video」 while B04 lists one 「Image to Video」 tool. What does the Tool row show for a custom and for a template result? Assumption: the same name as the card's tool tag; the value is recorded. R-018, R-031, R-033; TC-009, TC-020, TC-021.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. B04 (Launcher: 'Creations' UI Revamp, MB-478) and B06 (Add
'Open in Editor' to Creations & Uploads, MB-429) are approved Biz specs the B17 spec names, so they may set an expected
result; code-derived documents only point at what the spec leaves unsaid (Q-2, Q-8).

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
| REQ-001 | this draft (all requirements); Precondition line 1 of every row; MUI not added (update-plan › Not added) |

### Entry points
Coverage pass 12. The spec's two lists both get full rows; no other entry is drawn.

| Entry | Source | Platform | Section |
|---|---|---|---|
| Sidebar › Cloud › Creations › Image tab › click a card (primary) | KC Scope 1; KC:B04 4.1 | web | Popup layout; Info rows — Creations; Actions; Arrows; Results that do not open the preview |
| Sidebar › Cloud › Creations › Video tab › click a card | KC Scope 1; KC:B04 4.1 | web | Info rows — Creations; Actions |
| Sidebar › Cloud › Uploads › click an item | KC Scope 1 | web | Info rows — Uploads; Actions; Arrows |
| Other previews (My Library Recent Creations, editor Creations panels) | code-derived note only | web | Other preview places (Q-8) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Open the preview (original image loads) | TC-037 | TC-001, TC-007 | TC-038 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice) |
| Use Prompt (open the tool) | n/a (spec silent) | TC-043, TC-044, TC-045 | n/a (spec silent) | n/a (spec silent) | n/a (new tab; the Creations tab stays) | n/a (spec silent) | n/a (no notice) |
| Open in Editor | n/a (B06: checked on the Launcher page first, no state named) | TC-047, TC-048, TC-049, TC-050 | n/a (B06 error handling is B06's table) | n/a (spec silent) | n/a (new tab) | n/a (spec silent) | n/a (no notice) |
| Download | n/a (as today) | TC-051, TC-052, TC-053 | n/a (as today) | n/a (as today) | n/a (as today) | n/a (as today) | n/a (as today) |
| Delete | n/a (today's dialog) | TC-054, TC-055 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (instant) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes or classes; the one failure it states is an unreadable image size.

| Job | Unreadable size | Other errors |
|---|---|---|
| Open the preview (original image loads) | TC-038 | n/a (spec silent) |
| Use Prompt, Open in Editor, Download, Delete | n/a (no error class named) | n/a (spec silent; B06 owns Open in Editor errors) |

### Exit × stage
Coverage pass 8: every window the feature opens × every way out the spec draws.

| Stage | Close (top right) | Esc or click outside | Delete dialog answer |
|---|---|---|---|
| Preview popup | TC-003 | n/a (spec silent) | n/a (not a dialog) |
| Delete dialog (today's) | n/a (today's dialog, not drawn) | n/a (spec silent) | TC-054 |
| Upgrade window (B04) | n/a (B04's table) | n/a (B04's table) | n/a (not a delete) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | the Uploads page uses the same revamped popup | opening an image and a video item on the Uploads page | TC-039, TC-040 |
| R-004 | audio items open no popup at all | clicking an audio item and watching for any popup | TC-042 |
| R-016 | the order holds when a row is added late (Resolution after the image loads) | the row order before and after the original image loads | TC-007, TC-037 |
| R-019 | the Agent is not mentioned anywhere in the info | reading every label, value and the title of an Agent result | TC-010, TC-019 |
| R-020 | no creation data (tool, model, style, prompt) is shown for user files | the info rows of an image and a video item on the Uploads page | TC-039, TC-040 |
| R-023 | the size is the original file's, not the preview's | the downloaded or added file's pixel size (Windows file Properties › Details) against the row | TC-031, TC-039 |
| R-025 | local time, and the time the result was saved | the computer's clock when the result appeared, against the row | TC-032 |
| R-026 | local time, and the time the file was added | the computer's clock when the file was added, against the row | TC-041 |
| R-036 | only two rows for an image file | the rows of an image item on the Uploads page | TC-039 |
| R-037 | only two rows for a video file | the rows of a video item on the Uploads page | TC-040 |
| R-043 | the Launcher tab stays where it was | the Launcher tab after the new tab opens | TC-047, TC-048, TC-049, TC-050 |
| R-047 | the row waits for the original image | Chrome DevTools network throttling while the preview opens | TC-037 |
| R-055 | nothing is calculated when the media loads | the Duration value before and after the video loads in the popup | TC-033 |
| R-057 | no file format for user files | every text of the info column of a JPG and an MP4 item | TC-039, TC-040 |

### Variants
Coverage pass 10: one line per tool, style, file kind or list order the rule names.

| Requirement | Variant | Rows |
|---|---|---|
| R-021 | tool AI Image Generator | TC-007 |
| R-021 | tool AI Video Generator | TC-008 |
| R-021 | tool Image to Video (Custom) | TC-009 |
| R-021 | tool Photo Edit by Chat | TC-010 |
| R-021 | tool Video Edit by Chat | TC-011 |
| R-022 | style Auto Scene | TC-012 |
| R-022 | style From Image | TC-013 |
| R-022 | style From Text | TC-014 |
| R-022 | style from the list | TC-015 |
| R-031 | tool AI Try On | TC-016 |
| R-031 | tool AI Virtual Model | TC-017 |
| R-031 | tool Ghost Mannequin | TC-018 |
| R-031 | tool AI Design Studio | TC-019 |
| R-031 | tool Image to Video Template | TC-020 |
| R-031 | tool Product Video | TC-021 |
| R-030 | tool AI Extender | TC-024 |
| R-030 | tool AI Removal | TC-025 |
| R-030 | tool AI Replace | TC-026 |
| R-030 | tool Flat Lay | TC-027 |
| R-030 | tool Image Enhancer | TC-028 |
| R-030 | tool Product Beautifier | TC-029 |
| R-030 | tool Video Enhancer | TC-030 |
| R-041 | tool AI Image Generator | TC-043 |
| R-041 | tool AI Video Generator | TC-044 |
| R-041 | tool Image to Video (Custom) | TC-045 |
| R-041 | result without a saved model | TC-046 |
| R-043 | image creation | TC-047 |
| R-043 | video creation | TC-048 |
| R-043 | image on the Uploads page | TC-049 |
| R-043 | video on the Uploads page | TC-050 |
| R-053 | tag selected | TC-058 |
| R-053 | page search | TC-059 |
| R-053 | sort Alphabetical (A-Z) | TC-060 |
| R-053 | Uploads list | TC-062 |
