# Creations & Uploads: Preview Popup Info Revamp — requirements (web)
Spec: kc-creations-uploads-preview-popup-info-revamp-20261230-61dc199.md (the MyEdit Knowledge Center PM spec
`myedit/features/creations-uploads-preview-popup-info-revamp.md`, PM Christine Lin, `ready_for_rd`, updated 2026-12-18,
Jira ME-1869, version 61dc199, read 2026-12-30 with get_document on cl-knowledge-center-myedit). Text spec, no PDF.

**Every row waits for the build.** RD has only just started (2026-12-30): the test site https://demo.myedit.online has
no build with this feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed
by QA)」; nothing here can run until QA confirms that build.

Tags: [KC §<part>] the spec (its section and table row: 17.2 Desktop Layout, 17.3 Info Rows, 17.4 Combinations, 17.5
Actions, 17.6 Long Content and Missing Data, 17.7 Mobile, Scope, Edge); [KC: S06] the S06 spec
`myedit/features/add-open-in-editor-to-creations-uploads.md`, which S17 says Open in Editor, Download and the More menu
follow (`knowledge-center.md`); [KB: KP-…] product domain knowledge; [Req: REQ-…] the request ledger.
Source order: the spec text is the only source read. Its Figma boards (S17 node 6890-626 and the sample combinations
6876-875, Design 10980-12521) were not read in this run and are not owed by it; every on-screen string a row expects is
quoted from the spec text. Code-derived Knowledge Center documents (「未經人確認」) are context only: they word the
baseline rows (「as today」) and Q-2, never an Expected Result.
Platform: web, desktop Chrome at 1440 × 900 on demo, English UI, signed in with a QA test account (one Chrome profile per
account, `scripts/web-account.ts`; no account names here). Mobile (17.7) is not part of this desktop table (update-plan ›
Not added). MUI is not part of this draft.

### Fixtures needed (in the test account, before the run)
Creations: AI Image Generator image without a style (with a model and a prompt) and one with a style; AI Video Generator
video; Image to Video custom (prompt) and template videos; Text to Video video; Background Removal and Image Enhancer
images; AI Sound for Video and Video Restoration videos; Photo Edit by Chat image; Video Edit by Chat video; AI Avatar
image; Artistic Avatar image; AI Cinematic Shorts video; an AI Video Generator and an Image to Video result saved before the
model was stored; a MyEdit Agent result; a batch result (names ending -1, -2); an audio creation; a generating, a failed,
an expiring and a premium-locked creation (premium-locked: Free account). Uploads: a 1024 × 1024 PNG, a 1920 × 1080 JPG,
videos of 8.4 s, 8.5 s, 8.6 s, 59.6 s, 75 s and 61 min, an audio file. A file renamed to 128 characters. Baseline
screenshots of the Explore popup, the Delete dialog and a Free-plan Download taken on a build without this feature.

## Scope (17.1)
- R-001 [KC §Scope #1] Clicking an image or a video result in Creations opens the preview with the revamped info column (a labeled list).
- R-002 [KC §Scope #1] Clicking an image or a video file in Uploads opens the preview with the revamped info column (a labeled list).
- R-003 [KC §Scope #1] Audio has no popup: clicking an audio card (Creations or Uploads) plays it on the card and opens no preview.
- R-004 [KC §Scope #2] The Explore popup stays as today: it does not get the labeled list.
- R-005 [KC §Scope #2; KC §Edge "Which results open the preview"] Which results open the preview doesn't change: generating, failed, expiring and premium-locked creations still don't open it.
- R-006 [KC §Scope #2; KC: S06] The card More menu doesn't change: for an image or video card it lists 「Rename」, 「Open in Editor」, 「Download」, 「Delete」 (S06).
- R-007 [KC §Scope #3] S17 replaces S06's preview info rows and button order: the bottom of the preview no longer holds Use Prompt or Use Template buttons (S06 order Use Prompt → Open in Editor → Download is gone).
- R-008 [KC §Scope #4; KC §17.6 #5] A feature that ships later and defines its own preview rows wins; example (PM confirmed 2026-12-18): Character Motion Swap old results show 「Model」 「Wan 2.2 Animate」.

## Desktop layout (17.2)
- R-009 [KC §17.2 #1] The popup is the same as today: media on the left with ‹ › arrows, info column on the right, close at the top right; only the info column changes.
- R-010 [KC §17.2 #1] The close control at the top right closes the preview.
- R-011 [KC §17.2 #1; KB: KP-034] ‹ and › move to the previous and the next file; the info column then names the file shown (title, rows and values of that file).
- R-012 [KC §Edge "Arrows and swipe"] The arrows go through the current list: the same tag, search and sort as the list the preview was opened from.
- R-013 [KC §17.2 #2; KC §17.3 File name] The title is the file name without the extension, with no label, on top of the info column, for Creations and Uploads; creation names follow S04.
- R-014 [KC §17.2 #2; KC §17.6 #1] The title shows at most 2 lines, then 「…」.
- R-015 [KC §17.2 #2; KC §17.6 #1] Hovering the title shows the full file name in a tooltip.
- R-016 [KC §17.6 #1] File names go up to 128 characters (batches end in -1, -2 …); such a name stops at 2 lines with 「…」, the full name on hover.
- R-017 [KC §17.2 #3] The details list has one row per value, the label on the left and the value on the right.
- R-018 [KC §17.2 #3] The labels line up in one column that fits the longest label (English: no label cut or wrapped; every value starts at the same x).
- R-019 [KC §17.2 #3; KC §17.6 #2; KB: KP-021] Values wrap inside the value column and are never cut (long model names, several styles).
- R-020 [KC §17.2 #4; KC §17.5] The bottom shows 「Open in Editor」 then 「Download」; Delete (trash icon) stays at the bottom right.

## Info rows (17.3)
- R-021 [KC §17.3] The order is fixed: file name, then Tool → Model → Style → Template → Resolution or Duration → Created / Uploaded, then the Prompt block.
- R-022 [KC §17.3] A row only shows when the result has that value; a row without a value is hidden: no empty label, no 「—」, no 「None」.
- R-023 [KC §17.3 Tool] Creations show a 「Tool」 row whose value is the tool name as in the tool tags (S04), e.g. 「AI Image Generator」.
- R-024 [KC §17.3 Tool] A result made by the Agent shows the tool that was actually used in 「Tool」; the Agent isn't mentioned.
- R-025 [KC §17.3 Model] A 「Model」 row shows when the result was made with a model choice; its value is the model name as in the tool's model list, e.g. 「GPT Image 2.5」.
- R-026 [KC §17.3 Style] A 「Style」 row shows when a style was picked (AI Image Generator styles, AI Avatar styles); several styles are joined with 「, 」 (e.g. 「Realistic, Christmas」).
- R-027 [KC §17.3 Template] A 「Template」 row shows when the result was made from a template that has Use Template (AI Cinematic Shorts): the template name with 「Use Template ›」 under it.
- R-028 [KC §17.3 Template; KC §17.4 note] Image to Video template results show no Template row and no 「Use Template ›」 (PM confirmed 2026-12-03).
- R-029 [KC §17.3 Resolution] Images (Creations and Uploads) show 「Resolution」: width × height of the original file, written like 「1024 × 1024」.
- R-030 [KC §17.3 Duration] Videos (Creations and Uploads) show 「Duration」: mm:ss, rounded seconds, e.g. 「00:08」.
- R-031 [KC §17.3 Duration; KB: KP-060] The Duration seconds stay 00–59: a length that rounds to 60 s reads 「01:00」, never 「00:60」.
- R-032 [KC §17.3 Created] Creations show 「Created」: YYYY/MM/DD HH:mm, local time, when the result was saved.
- R-033 [KC §17.3 Created / Uploaded] Uploads show 「Uploaded」: YYYY/MM/DD HH:mm, local time, when the file was uploaded.
- R-034 [KC §17.3 Created / Uploaded] The Created / Uploaded time is local time: with another time zone the time shown moves by the zone difference.
- R-035 [KC §17.3 Prompt] A Prompt block titled 「Prompt」 shows when the result was made from a prompt that Use Prompt can bring back, with 「Use Prompt ›」 under it.
- R-036 [KC §17.3 Prompt; KC §17.6 #3] The prompt shows at most 4 lines + 「…」; on desktop hovering shows the full prompt in a tooltip (as today).
- R-037 [KC §17.3 Prompt] The Prompt block is hidden for results that have no Use Prompt today: Photo Edit by Chat, Artistic Avatar and template results.
- R-038 [KC §17.3 Prompt] Results made by the Agent show the Prompt block and Use Prompt only if they have them today in My Library (Q-1).
- R-039 [KC §17.3; KC §17.4] Uploads show only Resolution or Duration and 「Uploaded」: no Tool, Model, Style, Template or Prompt.
- R-040 [KC §Edge "Uploads file format"] No file format is shown for uploads (e.g. JPG, MP4).

## Combinations (17.4)
- R-041 [KC §17.4 #1] Background Removal, Image Enhancer, AI Sound for Video, Video Restoration and Image to Video (template) results show Tool · Resolution or Duration · Created, with no reuse action.
- R-042 [KC §17.4 #2] Photo Edit by Chat and Video Edit by Chat results show Tool · Model · Resolution or Duration · Created, with no reuse action.
- R-043 [KC §17.4 #3] AI Image Generator (no style), AI Video Generator and Image to Video (custom) results show Tool · Model · Resolution or Duration · Created · Prompt, with 「Use Prompt ›」.
- R-044 [KC §17.4 #4] AI Image Generator results with a style show Tool · Model · Style · Resolution · Created · Prompt, with 「Use Prompt ›」.
- R-045 [KC §17.4 #5] AI Avatar results show Tool · Style · Resolution · Created, with no reuse action.
- R-046 [KC §17.4 #6] AI Cinematic Shorts results show Tool · Template · Resolution or Duration · Created, with 「Use Template ›」.
- R-047 [KC §17.4 #7] Older results saved before the model was stored (e.g. AI Video Generator, Image to Video) show Tool · Resolution or Duration · Created · Prompt, with 「Use Prompt ›」.
- R-048 [KC §17.4 #8] Image uploads show Resolution · Uploaded.
- R-049 [KC §17.4 #9] Video uploads show Duration · Uploaded.
- R-050 [KC §17.4 note] Every image and video also has 「Open in Editor」 (desktop) and 「Download」 at the bottom.

## Actions (17.5)
- R-051 [KC §17.5 Use Template] 「Use Template ›」 is a text button under the template name and replaces the Use Template button of the 1/E version; it shows when the Template row is shown.
- R-052 [KC §17.5 Use Template; KB: KP-044] 「Use Template ›」 opens the tool with the same template selected, in a new tab.
- R-053 [KC §17.5 Use Prompt; KB: KP-044] 「Use Prompt ›」 is a text button under the prompt, shown when the Prompt block is shown; it opens the tool with the prompt (and model) filled in, in a new tab.
- R-054 [KC §17.5 note] Use Prompt and Use Template always open in a new tab, for every tool, including Image to Video, Text to Video and other video long tasks, which open in the same tab today (PM confirmed 2026-12-03).
- R-055 [KC §17.5 Open in Editor; KC: S06; KB: KP-048] 「Open in Editor」 is first at the bottom for image and video Creations and Uploads (desktop only) and follows S06: an image opens the Photo Editor and a video the Video Editor, in a new tab.
- R-056 [KC §17.5 Download; KC: S06] 「Download」 is second at the bottom (always shown) and follows S06: it downloads the file.
- R-057 [KC §17.5 Delete] Delete is a trash icon at the bottom right (desktop) and opens today's dialog.

## Long content and missing data (17.6)
- R-058 [KC §17.6 #4] The Resolution row appears once the original image has loaded (as today).
- R-059 [KC §17.6 #4] If the size can't be read, the Resolution row stays hidden.
- R-060 [KC §17.6 #5] Results saved before the model, style or template was stored simply have fewer rows (no empty label, no 「None」), unless the tool's own Spec says what to show (R-008).
- R-061 [KC §Edge "Data shown"] The popup only shows what is saved with each result; nothing new is calculated (an old result does not gain a Model, Style or Template row from today's tool settings).
- R-062 [KC §Edge "Free plan"] On the Free plan, download gates and watermarks stay as today.
- R-063 [KB: KP-029] A video playing in the preview stops when ‹ › move to another file or the preview closes.
- R-064 [KB: KP-012] A file downloaded from the preview matches the preview (content, orientation, aspect ratio, duration).

## Mobile (17.7)
- R-065 [KC §17.7 #1] Mobile: same full-screen preview as today, Delete top left, close top right, media below with ‹ ›; swiping moves to the previous or next file. — NOT TESTABLE: this table is desktop Chrome (update-plan › Not added)
- R-066 [KC §17.7 #2; KC §17.7 #6] Mobile: under the media the file name, then the same rows, labels and order as desktop; values wrap; Uploads have no Tool row and show Uploaded. — NOT TESTABLE: this table is desktop Chrome
- R-067 [KC §17.7 #3] Mobile: the full file name shows (wraps, no 「…」). — NOT TESTABLE: this table is desktop Chrome
- R-068 [KC §17.7 #4] Mobile: the prompt shows 4 lines, then 「Show more」 (expands in place; 「Show less」 collapses); Use Prompt › and Use Template › are text buttons. — NOT TESTABLE: this table is desktop Chrome
- R-069 [KC §17.7 #5] Mobile: the bottom has only Download, fixed while the info scrolls; no Open in Editor. — NOT TESTABLE: this table is desktop Chrome
- R-070 [KC §Scope #3] Until S17 ships, S06 stays as written. — NOT TESTABLE: a release-order rule; this table runs only on a build with S17

## Entry › Recent Creations
- R-071 [KB: KP-037; KC §17.5 note] A result with a model shows the same model name in its preview from Recent Creations as from Creations (Q-2 for whether Recent Creations gets the revamped list).
- R-072 [KC §17.5 note] 「Use Prompt ›」 on an Image to Video or Text to Video result opened from Recent Creations opens a new tab (today it opens in the same tab; Q-2).

## Open questions
- Q-1 (RD; the spec's own Open Question, pending RD confirmation during development) Do MyEdit Agent results in My Library show a prompt and Use Prompt today? S17 keeps today's behaviour, but the spec does not say what today's behaviour is. Assumption: the Agent result's preview shows the Prompt block and 「Use Prompt ›」 exactly when the same result showed a prompt and Use Prompt on a build without this feature (baseline screenshot). R-038; TC-053.
- Q-2 (PM) The spec covers 「Creations previews」 and names Recent Creations only in the Use Prompt / Use Template new-tab rule. Does the Recent Creations preview on the Launcher get the same revamped info list and the new-tab rule? Assumption: yes; the Recent Creations rows record what it shows and any difference from Creations is recorded as Fail (question), not a defect. R-071, R-072; TC-100, TC-101.
- Q-3 (PM) Duration is 「mm:ss, rounded seconds」: the spec does not say how an exact half second rounds (8.5 s → 00:08 or 00:09) nor how a video of 60 minutes or longer is written (mm:ss has no hours; Uploads can hold long videos). Assumption: none; TC-044 and TC-045 record what the site shows and any outcome is a Fail (question) for PM. R-030; TC-044, TC-045.
- Q-4 (PM) Style says 「several styles joined with ", "」 (Realistic, Christmas), but no source names a tool where one result has several styles. Which tools produce such results? Assumption: QA finds one (AI Image Generator or AI Avatar); without one TC-037 is Blocked (test-data). R-026; TC-037.
- Q-5 (RD) 「If the size can't be read, the row stays hidden」: how can a tester make the original image's size unreadable? Assumption: TC-096 is parked until RD names a way. R-059; TC-096.
- Q-6 (PM) 「Use Prompt ›」 fills 「the prompt (and model)」; an older result saved before the model was stored (combination #7) has no model. Which model does the tool open with? Assumption: the prompt is filled and the model is recorded, not judged (any model is recorded as Fail (question)). R-053, R-047; TC-085.
- Q-7 (PM) The labels must fit the longest label in each language, but the spec gives only the English labels (Tool, Model, Style, Template, Resolution, Duration, Created, Uploaded, Prompt). The labels of other UI languages are not stated, and MUI is not part of this draft. Assumption: TC-030 checks English only. R-018; TC-030. No row for the other languages: MUI not part of this draft.
- Q-8 (PM) A batch name ends in -1, -2 (17.6 #1), but a long batch name is cut at 2 lines with 「…」, which hides the suffix that tells batch files apart in the title. Is that intended, with the hover tooltip as the only way to see it? Assumption: yes (the spec rule as written); TC-024 checks the suffix is in the tooltip. R-016; TC-024.
- Q-9 (PM / RD) Generating, failed, expiring and premium-locked creations don't open the preview, but the spec does not say whether ‹ › skip them or stop on them when they sit in the current list between two openable files. Assumption: none; TC-018 records what › does at such a card and any outcome other than skipping it is recorded as Fail (question). R-012, R-005; TC-018.

## Added 2026-12-30 — coverage passes and standing inputs

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| KP-001 Model change updates its limits | n/a (no model choice in the preview) |
| KP-002 Inputs over a limit are blocked | n/a (no inputs) |
| KP-003 Prompt length limit | n/a (the prompt is shown, not typed) |
| KP-004 Out-of-range numbers | n/a (no numeric fields) |
| KP-005 Steppers disable at bounds | n/a (no steppers) |
| KP-006 Rejected imports report | n/a (no import) |
| KP-007 Progress starts at 0 | n/a (no job runs in the preview; Open in Editor progress is S06, KP-048) |
| KP-008 Jobs end in a terminal state | n/a (no job runs in the preview) |
| KP-009 Cancelled job not failed | n/a (no job) |
| KP-010 Failure keeps the page | n/a (no job) |
| KP-011 Inputs in use protected | n/a (no job) |
| KP-012 Download matches the preview | R-064 |
| KP-013 Orientation metadata followed | n/a (the spec adds nothing to how media is shown; the media side is unchanged) |
| KP-014 File extension matches encoding | n/a (Download follows S06, unchanged here) |
| KP-015 Audio off means no audio track | n/a (no generation) |
| KP-016 Result duration matches | n/a (no generation) |
| KP-017 Repeated export keeps result playable | n/a (no export) |
| KP-018 Click selects the object hit | n/a (no overlapping objects) |
| KP-019 Selecting moves the playhead | n/a (no timeline) |
| KP-020 Every view shows the latest value | n/a (no editing) |
| KP-021 Long text wraps in its box | R-019 |
| KP-022 Generated project stays editable | n/a (Open in Editor project is S06) |
| KP-023 Timeline click jumps | n/a (no timeline) |
| KP-024 Going back keeps imports | n/a (no multi-step flow) |
| KP-025 Leaving with unsaved changes asks | n/a (nothing to save in the preview) |
| KP-026 Leave dialog does what was chosen | n/a (no leave dialog) |
| KP-027 No unsaved warning without changes | n/a (no leave dialog) |
| KP-028 Layout changes keep settings | n/a (no settings in the preview) |
| KP-029 Playback stops when the user moves on | R-063 |
| KP-030 Template replaces after confirming | n/a (Use Template opens a new tab; the tool page's own rule) |
| KP-031 Saved items survive a reload | n/a (nothing is saved by this feature) |
| KP-032 Library status is current | n/a (which cards open the preview is unchanged, R-005) |
| KP-033 Saving twice adds no duplicate | n/a (no save) |
| KP-034 Thumbnail and metadata name the same result | R-011 |
| KP-035 Reopened project loads its media | n/a (no project) |
| KP-036 Full storage: new images not saved | n/a (no generation) |
| KP-037 Model name in both library popups | R-071 |
| KP-039 No shortage dialog with enough credits | n/a (no credits used) |
| KP-040 Balance updates without reload | n/a (no credits used) |
| KP-041 Restricted actions blocked by account state | n/a (account gates stay as today, R-062) |
| KP-042 One-time trial per account | n/a (no trial) |
| KP-043 Shown credits equal the charge | n/a (no credits shown) |
| KP-044 Entries lead to the right flow | R-052, R-053 |
| KP-045 Same feature, same name in every menu | n/a (no menu entry added) |
| KP-046 Routes enforce access limits | n/a (no new route) |
| KP-047 Open submenus do not block | n/a (no submenu) |
| KP-048 Open in Editor shows progress in both tabs | R-055 |
| KP-049 Agent opens the tool asked for | n/a (no Agent skill) |
| KP-050 Control state matches its value | n/a (no stateful control) |
| KP-051 One menu of a group open | n/a (no menu group) |
| KP-052 Narrow windows stay usable | n/a (desktop table at 1440 × 900; mobile not part of it) |
| KP-053 Overlays do not hide needed controls | n/a (tooltips show on hover only; not stated by the spec) |
| KP-054 Light Mode everywhere | n/a (not a Light Mode tool page) |
| KP-055 Light Mode text legible | n/a (not a Light Mode tool page) |
| KP-056 Every control state has feedback | n/a (styles come from the Design, not read in this run) |
| KP-057 Light Mode keeps structural elements | n/a (not a Light Mode tool page) |
| KP-058 Dropdowns open beside their selector | n/a (no dropdown) |
| KP-059 Category chips scroll | n/a (the list's tags are S04) |
| KP-060 Timecodes carry at 60 seconds | R-031 |
| KP-061 Whole UI in the chosen language | n/a (MUI not part of this draft; Q-7) |
| KP-062 No raw keys | n/a (MUI not part of this draft) |
| KP-063 Longer translations stay readable | n/a (MUI not part of this draft; Q-7) |
| KP-064 Same behaviour in every browser | n/a (desktop Chrome table) |
| KP-066 Storage full: Project tools stop | n/a (no project tool) |
| KP-067 Storage-full preconditions | n/a (no storage-full row) |
| KP-068 Persistence checked after reload | n/a (nothing saved) |
| KP-069 Import orientation | n/a (no import) |
| KP-070 Download file name and extension | n/a (Download follows S06, unchanged here) |
| KP-071 New tool: three entry places | n/a (not a new tool) |
| KP-072 New tool entries judged one by one | n/a (not a new tool) |
| KP-073 New tool listed on Pricing | n/a (not a new tool) |
| KP-074 Tool browser tab title | n/a (not a new tool) |
| KP-075 Tool card thumbnail unique | n/a (not a new tool) |

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (all requirements); rows wait for the build; mobile and MUI under update-plan › Not added |

### Job states
Coverage pass 2: the preview runs no generation; its jobs are the hand-overs and reads it starts.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Use Prompt hand-over | n/a (spec silent) | TC-081, TC-082, TC-083 | n/a (spec silent) | n/a (spec silent) | n/a (opens a new tab; the preview tab stays) | n/a (spec silent) | n/a (no notice) |
| Use Template hand-over | n/a (spec silent) | TC-086 | n/a (spec silent) | n/a (spec silent) | n/a (opens a new tab) | n/a (spec silent) | n/a (no notice) |
| Open in Editor | n/a (S06; KP-048 checked in TC-087) | TC-087, TC-088 | n/a (S06's error handling, not this spec) | n/a (S06) | n/a (S06) | n/a (S06) | n/a (S06) |
| Download | n/a (as today) | TC-089 | n/a (as today) | n/a (as today) | n/a (as today) | n/a (as today) | n/a (as today) |
| Read image size (Resolution row) | TC-095 | TC-038 | TC-096 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice) |

### Error classes
Coverage pass 2: the spec names no error codes or failure classes for the preview.

| Job | Error codes |
|---|---|
| Use Prompt / Use Template hand-over | n/a (spec names none) |
| Open in Editor | n/a (S06's error handling, not this spec) |
| Read image size | n/a (one case only, R-059: TC-096) |

### Exit × stage
Coverage pass 8: every surface the preview opens × every way out the spec names.

| Stage | Close (top right) | Esc or click outside |
|---|---|---|
| Preview popup | TC-011 | n/a (spec silent; the popup is the same as today) |
| Delete dialog | n/a (today's dialog, not changed by this spec) | n/a (today's dialog) |
| Use Prompt / Use Template new tab | n/a (a browser tab) | n/a (a browser tab) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-003 | an audio upload opens no popup either | clicking an audio card in Uploads | TC-006 |
| R-021 | Uploads keep the same order with the 「Uploaded」 row in place of 「Created」 | an image and a video upload | TC-075, TC-076 |
| R-048 | an image upload has no tool data to show | a JPG upload | TC-075 |
| R-049 | a video upload has no tool data to show | an MP4 upload | TC-076 |
| R-002 | Uploads open the same revamped preview | clicking an image and a video file in Uploads | TC-003, TC-004 |
| R-013 | the extension is dropped for Uploads too | an upload named with its extension (photo.jpg) | TC-025 |
| R-029 | the size is the original file's, not the shown preview's | an upload of known size (1024 × 1024, 1920 × 1080) | TC-038, TC-039 |
| R-030 | Duration comes from the video file | uploads of known lengths | TC-040, TC-041, TC-042, TC-043 |
| R-033 | the time is when the file was uploaded | the clock time noted when the upload finished | TC-047 |
| R-039 | Uploads keep no tool data | an image and a video upload | TC-075, TC-076 |
| R-040 | no format is shown although the file has one | a JPG and an MP4 upload | TC-075, TC-076 |
| R-055 | Open in Editor works on uploads too | a video upload | TC-088 |
| R-061 | nothing new is calculated | an older result of a tool that has a model today shows no Model row | TC-073, TC-097 |
| R-034 | local time | Chrome DevTools › Sensors › time zone override | TC-048 |

### Variants
Coverage pass 10: one line per tool or result kind the spec names for a rule (no setting is chosen together with another, so no Combinations grid).

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Creations image | TC-001 |
| R-001 | Creations video | TC-002 |
| R-002 | Uploads image | TC-003 |
| R-002 | Uploads video | TC-004 |
| R-003 | Audio creation | TC-005 |
| R-003 | Audio upload | TC-006 |
| R-005 | Generating | TC-007 |
| R-005 | Failed | TC-008 |
| R-005 | Expiring | TC-009 |
| R-005 | Premium-locked | TC-010 |
| R-012 | Same tag | TC-013 |
| R-012 | Same search | TC-014 |
| R-012 | Same sort | TC-015 |
| R-037 | Photo Edit by Chat | TC-065 |
| R-037 | Artistic Avatar | TC-052 |
| R-037 | Template results (Image to Video template) | TC-064 |
| R-037 | Template results (AI Cinematic Shorts) | TC-072 |
| R-041 | Background Removal | TC-060 |
| R-041 | Image Enhancer | TC-061 |
| R-041 | AI Sound for Video | TC-062 |
| R-041 | Video Restoration | TC-063 |
| R-041 | Image to Video (template) | TC-064 |
| R-042 | Photo Edit by Chat | TC-065 |
| R-042 | Video Edit by Chat | TC-066 |
| R-043 | AI Image Generator (no style) | TC-067 |
| R-043 | AI Video Generator | TC-068 |
| R-043 | Image to Video (custom) | TC-069 |
| R-047 | Older AI Video Generator | TC-073 |
| R-047 | Older Image to Video | TC-074 |
| R-054 | AI Image Generator | TC-081 |
| R-054 | AI Video Generator | TC-082 |
| R-054 | Image to Video (custom) | TC-083 |
| R-054 | Text to Video | TC-084 |
| R-054 | AI Cinematic Shorts (Use Template) | TC-086 |
| R-055 | Image creation | TC-087 |
| R-055 | Video upload | TC-088 |
| R-018 | English | TC-030 |
| R-018 | Other UI languages | n/a (MUI not part of this draft; Q-7) |

### Entry points
Coverage pass 12 (`entry-points.ts` reads an editor toolbar sheet; this feature has no toolbar entry).
- Launcher › Creations › click an image or video card — primary (spec §17.1), sections up to Long content and missing data.
- Launcher › Uploads › click an image or video card — primary for Uploads (spec §17.1), same sections.
- Launcher › Recent Creations › click a card — knowledge (KP-037, derived-my-library) and the spec's §17.5 note; Section 「Entry › Recent Creations」 (Q-2).
- Explore popup — out of scope (spec §Scope #2): TC-017 only checks it is unchanged.
