# Video Editor: Add 'Upload' UI on Editing Page Left Panel — requirements (web)
Spec: kc-video-editor-add-upload-ui-on-left-panel-20261230-db4a3f6.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/video-editor-add-upload-ui-on-left-panel.md`, PM Christine Lin, ready_for_rd, updated 2026-12-28,
Jira MB-492, version db4a3f627b885752f355b5eeb4c57a2c06e7be67; read 2026-12-30). Text spec set `specs/2026-12-30`, no PDF.
Its Figma links (B15 7416-116342, index B00 7416-104349) are not read in this run and are not owed (Q-1).

**These rows wait for the build.** RD has only just started (2026-12-30); the test site
(https://business-demo.myedit.online) has no build with this feature yet. Every row's Precondition begins
「The test site runs a build with this feature (confirmed by QA)」, and no row runs before QA confirms such a build.

Tags: [KC] the KC spec (board `kc-spec`, one line per numbered item, `extracted/boards/kc-spec.md`); [KC:B05] the
related approved spec `launcher-uploads-ui-revamp` the spec says is shared (pins, sorting, delete confirmation, empty
strings), used only where this spec points at it (standing input 7, `knowledge-center.md`); [Req: REQ-…] the request
ledger; [Rule n: …] the coverage rules.
Source order: the Design is not done (KC board: Design pending, UI Owner UJ), so every row is PM-only (Notes 「PM-only:
no Design frame yet」, coverage pass 7). On-screen strings are quoted only where the spec quotes them; where the spec
says "today's" (processing UI, error dialog, storage-full dialog, small-screen mask, aspect ratio prompt) the row
checks that the existing UI appears, without quoting text the spec does not give.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. Accounts and files:
`web/fixtures.md` (roles only, no addresses). MUI: not part of this draft (REQ-001).

## Left rail and opening
- R-001 [KC: Left Rail 1; Different from MyEdit 1] The left rail lists, top to bottom: 「Uploads」, 「Creations」, 「Text」, 「Subtitles」, 「Brand Kit」, 「Stickers」, 「Stock」, 「Transitions」, with 「Projects」 at the very bottom (Brand Kit right after Subtitles).
- R-002 [KC: Intro; Left Rail 2] The rail no longer has the Videos, Photos or Music panels (replaced by Uploads, Creations and Stock).
- R-003 [KC: Left Rail 2; Different from MyEdit 3] The Photos panel's "My Uploads" row is gone: no My Uploads row is shown anywhere in the left panel.
- R-004 [KC: Intro; Left Rail 3] The editor opens on Uploads › Video: the Uploads panel is open with the Video tab selected.

## Editor navigation
- R-005 [KC: Editor Navigation 1] The editor has no Back button.
- R-006 [KC: Editor Navigation 1] A project opened from the Launcher opens in a new browser tab, and the Launcher tab stays open.
- R-007 [KC: Editor Navigation 2] Clicking the logo returns to the Launcher (Q-15).

## Uploads panel: top, tabs and items
- R-008 [KC: Top and Tabs 1] The top of the panel holds 「Upload your media」, a search field with the placeholder "Search uploads" and a sort button.
- R-009 [KC: Top and Tabs 4] The tabs read 「Video」 | 「Image」 | 「Audio」, in that order, Video first.
- R-029 [KC: Thumbnails 1] The Video tab shows 16:9 thumbnails with the duration.
- R-030 [KC: Thumbnails 1] The Image tab shows square thumbnails in three columns.
- R-031 [KC: Thumbnails 1] The Audio tab shows rows with the name and duration, a Play button and an Add (+) button; Play plays the audio.
- R-032 [KC: Thumbnails 5] File names are not shown under video or image thumbnails.
- R-033 [KC: Different from MyEdit 2] The Audio tab has no Uploads / Recordings tags.

## Upload your media
- R-010 [KC: Top and Tabs 2] 「Upload your media」 accepts video, image and audio files, and each file is saved to the account's Uploads (it is also listed on the Launcher Uploads page).
- R-011 [KC: Top and Tabs 2] A new file is listed first in the tab for its media type (Q-17).
- R-012 [KC: Top and Tabs 2] A file that is still uploading shows today's processing UI (Q-18).
- R-013 [KC: Top and Tabs 3] After an upload, the panel switches to the tab of the file's media type (video → Video, image → Image, audio → Audio).
- R-014 [KC: Top and Tabs 3] When several media types are uploaded at once, the panel switches to the tab of the first file (Q-2).
- R-015 [KC: Intro; Adding to the Timeline intro; Drag-and-Drop 2] Uploading through 「Upload your media」 adds nothing to the timeline or the viewer by itself.

## Drag-and-drop upload
- R-016 [KC: Drag-and-Drop 1] While one or more files from the computer are dragged over the left panel area, the Uploads panel shows an overlay reading "Drop files here to upload" (Q-14).
- R-017 [KC: Drag-and-Drop 1] When another panel is open (for example Text or Brand Kit), the left panel switches to Uploads when files are dragged over it.
- R-018 [KC: Drag-and-Drop 2] Files dropped on the left panel are saved to Uploads, and the panel switches to the tab of the first file's media type (Q-2).
- R-019 [KC: Drag-and-Drop 2] Nothing is added to the timeline automatically after a drop.
- R-020 [KC: Drag-and-Drop 1] Files dropped on the viewer, on the timeline or anywhere else outside the left panel are not uploaded.

## Limits and errors (both ways of adding files)
- R-021 [KC: Drag-and-Drop 3] Up to 20 files can be added at a time, through 「Upload your media」 and by drag-and-drop (Q-3 for 21 or more).
- R-022 [KC: Drag-and-Drop 3; Edge Cases 2] Unsupported files are skipped and today's error dialog appears; the other files of the same batch continue.
- R-023 [KC: Drag-and-Drop 3; Edge Cases 2] When the account's storage is full, today's storage-full dialog appears and the file is not added.
- R-024 [KC: Drag-and-Drop 3; Edge Cases 2] Size limits are the same as today's Video Editor uploads: a file over today's limit is refused with today's error (Q-4).

## Sorting
- R-025 [KC: Sorting 1] The sort button offers, in this order: 「Uploaded (New-Old)」, 「Uploaded (Old-New)」, 「Alphabetical (A-Z)」, 「Alphabetical (Z-A)」.
- R-026 [KC: Sorting 1] The default sort is 「Uploaded (New-Old)」.
- R-027 [KC: Sorting 1] Each sort option orders the current tab as its name says (newest first, oldest first, A to Z by name, Z to A by name) (Q-8).
- R-028 [KC: Sorting 2] The chosen sort is remembered in the browser: it is still chosen after a reload and in another project opened in the same browser (Q-8).

## Pins
- R-034 [KC: Thumbnails 3] Hovering over a video or image thumbnail or an audio row shows More and Pin, with More to the left of Pin.
- R-035 [KC: Thumbnails 2] Pinned files come first in their own row(s), then a thin divider, and the other files start on a new row (Q-9 for unpinning).
- R-036 [KC: Thumbnails 2] Pins are shared with the Launcher Uploads page: a file pinned in one place shows as pinned in the other.

## More info card
- R-037 [KC: Thumbnails 4] More opens an info card with the file name, the upload date and time, the resolution (video and image) or the duration (video and audio), and 「Download」 and 「Delete」 buttons (Q-10 for closing it).
- R-038 [KC: Thumbnails 4] 「Download」 on the info card downloads the file.
- R-039 [KC: Thumbnails 4; KC:B05 Card Actions 4] 「Delete」 shows the same confirmation as the Launcher Uploads page (B05); confirming removes the file from the tab (Q-11).
- R-040 [KC: Thumbnails 4] Leaving the delete confirmation without confirming keeps the file.

## Search and empty states
- R-041 [KC: Search 1] Search filters the current tab by file name; files of other tabs are not listed (Q-12).
- R-042 [KC: Search 2] When nothing matches, the panel shows "No results found." with the hint "Please try a different search.", and the search text is not repeated in the message.
- R-043 [KC: Search 3] A tab with no files shows only one line of text and no button: Video "You don't have any video uploads yet", Image "You don't have any image uploads yet", Audio "You don't have any audio uploads yet".

## Adding to the timeline or viewer (unchanged behavior)
- R-044 [KC: Adding 1] Dragging a video thumbnail to the timeline adds it as a main clip.
- R-045 [KC: Adding 1] Clicking a video thumbnail adds nothing and only shows the hint "Drag a video to the timeline to add it." (Q-5).
- R-046 [KC: Adding 2] Dragging an image thumbnail to the timeline adds it as a main clip.
- R-047 [KC: Adding 2] Dragging an image thumbnail to the viewer adds it as an overlay photo.
- R-048 [KC: Adding 2] Clicking an image thumbnail keeps today's behavior (Q-6).
- R-049 [KC: Adding 3] The Add (+) button of an audio row adds the audio to the timeline by the existing Video Editor rules (Q-16).
- R-050 [KC: Adding 3] An audio row cannot be dragged to the timeline: dropping it there adds nothing.
- R-051 [KC: Adding 4] The first main clip added to a project (video or image) triggers the aspect ratio prompt, as today.
- R-052 [KC: Edge Cases 1] A file in Uploads the Video Editor can't use (for example, an unsupported codec) shows the editor's existing error when added.

## Small screens
- R-053 [KC: Scope; Different from MyEdit 4] Desktop only: with the browser window below 1200 px wide, and on phones and tablets, today's small-screen mask is shown; at 1200 px wide it is not (Q-7).

## Open questions
- Q-1 There is no Design for this feature yet (Design pending, UI Owner UJ), and the spec's Figma boards (B15) are not read in this run. Assumption: rows follow the KC spec text only (PM-only); layout details the spec does not state (icons, exact placement) are not judged, and every row is checked again when the Design arrives. All rows; e.g. TC-002, TC-003.
- Q-2 With several files of different media types uploaded or dropped at once, the spec says the panel switches to the tab of 「the first file」 but not what decides which file is first (the order picked, the order the browser lists them, by name), nor whether a toast shows (the Launcher Uploads page shows "Your files have been uploaded."; the spec only says the editor differs by switching tabs). Assumption: the first file is the first one in the order the picker or the drag lists them; the toast is recorded, not judged. R-014, R-018; TC-018, TC-030.
- Q-3 What happens when 21 or more files are added at once (all refused, the first 20 kept, a message)? The spec gives only 「up to 20 files at a time」; B05's own Q1 on the limit still waits for RD. Assumption: none; the row records what the panel does and any outcome is a Fail (question) for PM. R-021; TC-022, TC-035.
- Q-4 The spec says size limits are 「the same as today's Video Editor uploads」 but gives no number or error text. Assumption: the row is parked until RD gives today's size limit for each media type; then a file just over it must be refused with today's error. R-024; TC-025.
- Q-5 The spec quotes today's video click hint as "Drag a video to the timeline to add it.", while the Knowledge Center's code-derived page (not confirmed by a person) records the current site's hint as "Drag the video onto the timeline to add it.". Assumption: the spec's wording is expected; a different wording is a Fail (question) for PM, not a defect. R-045; TC-073.
- Q-6 Clicking an image thumbnail 「keeps today's behavior」, which the spec does not describe (the code-derived page says a hint appears). Assumption: nothing is added to the timeline or the viewer; any hint shown is recorded word for word for PM. R-048; TC-076.
- Q-7 The spec masks windows 「below 1200 px wide」, while this repo's other MyEdit Biz table (video-editor-share-url, its small-screen requirement from the Knowledge Center's code-derived small-screen rule) records the mask at 1200 px or less. Assumption: this spec wins: 1199 px shows the mask, 1200 px does not. R-053; TC-084, TC-085.
- Q-8 Sorting: the spec says the choice is remembered in the browser 「the same as the Launcher Uploads page」 but not whether the editor and the Launcher share one choice, whether one choice holds for all three tabs, or how pinned files are sorted (B05: pinned and unpinned files are sorted separately). Assumption: one choice holds for every tab of the panel and pinned files stay first, sorted among themselves; whether the Launcher Uploads page follows the editor's choice is recorded, not judged. R-027, R-028, R-035; TC-045, TC-046.
- Q-9 The spec says how files are pinned but not how a pin is removed. Assumption: clicking Pin again on a pinned file unpins it, the file goes back to its sorted place, and the divider goes when no file is pinned. R-035; TC-053.
- Q-10 The spec does not say how the info card closes (no close button is named). Assumption: clicking outside the card closes it; what Esc does is recorded. R-037; TC-064.
- Q-11 The spec does not say what happens to a clip on the open project's timeline when its file is deleted from the panel (B05's video warning says the video 「will be deleted from all projects where it's used」). Assumption: none; the row records what the timeline and viewer show and any outcome is a Fail (question) for PM. R-039; TC-065.
- Q-12 The spec does not say what clearing the search does, or whether the search text stays when the tab changes. Assumption: clearing the search shows the whole tab again; what happens to the search on a tab change is recorded. R-041; TC-068.
- Q-13 The spec does not say what happens when the user leaves the editor (the logo) while files are still uploading; the Launcher Uploads page (B05) asks 「Leave this page?」 there. Assumption: none; the row records what happens and whether the unfinished file is saved, and any outcome is a Fail (question) for PM. R-007, R-012; TC-083.
- Q-14 The spec does not say what happens when dragged files leave the left panel without being dropped (does the overlay go, does the panel switch back to the panel that was open). Assumption: the overlay goes, nothing is uploaded and the panel stays on Uploads. R-016, R-017; TC-038.
- Q-15 「Clicking the logo returns to the Launcher」 does not say in which tab, while the Launcher tab is still open from R-006. Assumption: the Launcher is shown (in the editor's tab or by moving to the Launcher tab); which one is recorded. R-007; TC-006.
- Q-16 The audio Add (+) button 「follows the existing Video Editor rules」 (answer #0cb6eab69c92, which this run could not open in the Knowledge Center): the spec does not restate where the clip starts or which dialogs appear when it meets existing audio. Assumption: the clip is added to the timeline's audio track; its start position and any add-or-replace dialog are recorded and compared with the existing rules by QA; a difference is a question for PM. R-049; TC-077, TC-079.
- Q-17 「Listed first in the tab」 does not say how a new file sits against pinned files (which 「come first」) or against a sort other than Uploaded (New-Old). Assumption: with the default sort and no pins, the new file is the first item; with pins it is the first unpinned item; with another sort its place is recorded. R-011; TC-014.
- Q-18 「Today's processing UI」 for a file still uploading is not described. Assumption: an item with a visible processing or progress state appears in the tab and turns into a normal thumbnail when done; the wait shows movement (Rule 2). R-012; TC-015.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. B05 is an approved spec and is used only where this spec
says it is shared; code-derived pages (「未經人確認」) only point at what the spec leaves unsaid (Q-5, Q-6, Q-7, Q-16).

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries exist) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | new table from the KC spec: this draft (R-001 – R-053); rows wait for the build (Precondition prefix); MUI not added (update-plan › Not added) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|
| Upload your media | TC-015 | TC-014, TC-016, TC-017 | TC-023, TC-024, TC-025 | TC-083 | TC-015 | TC-018 |
| Drag-and-drop upload | TC-026 | TC-029, TC-030 | TC-036, TC-037 | n/a (spec silent; leaving during an upload is checked once in TC-083) | n/a (same upload as TC-015) | TC-030 |
| Download from the info card | n/a (browser download, nothing in the panel) | TC-059 | n/a (spec silent) | n/a (instant) | n/a (instant) | n/a (browser's own download) |
| Delete from the info card | TC-060 | TC-060, TC-061, TC-062 | n/a (spec silent) | n/a (instant) | n/a (instant) | n/a (spec silent) |
| Add to timeline or viewer | n/a (unchanged behavior) | TC-072, TC-074, TC-075, TC-077 | TC-082 | n/a (instant) | n/a (instant) | n/a (no notice) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure causes it lists.

| Job | Unsupported file | Storage full | Over today's size limit | More than 20 files | File the editor can't use |
|---|---|---|---|---|---|
| Upload your media | TC-023 | TC-024 | TC-025 | TC-022 | n/a (checked when added, TC-082) |
| Drag-and-drop upload | TC-036 | TC-037 | n/a (same check as TC-025) | TC-035 | n/a (checked when added, TC-082) |
| Add to timeline or viewer | n/a (unsupported files never reach Uploads) | n/a (adding stores nothing) | n/a (never reaches Uploads) | n/a (one item at a time) | TC-082 |

### Exit × stage
Coverage pass 8: every popup or state the panel opens × every way out.

| Stage | Confirm or choose | Dismiss | Click outside or Esc |
|---|---|---|---|
| Info card | n/a (no confirm) | n/a (no close button stated: Q-10) | TC-064 |
| Delete confirmation | TC-060 | TC-063 | n/a (spec silent) |
| Sort menu | TC-040 | n/a (spec silent) | n/a (spec silent) |
| Drop overlay | TC-029 | TC-038 | n/a (spec silent) |

### Hidden clauses
Coverage pass 9. Many requirements carry the word "upload" only as the panel's or a string's name; they are listed
with no hidden clause.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | none ("Uploads" is the rail item's name) | n/a | n/a (no hidden clause) |
| R-002 | none (panel names) | n/a | n/a (no hidden clause) |
| R-003 | none (a row's name) | n/a | n/a (no hidden clause) |
| R-004 | none (panel name) | n/a | n/a (no hidden clause) |
| R-008 | none (button and placeholder names) | n/a | n/a (no hidden clause) |
| R-010 | each file is saved to the account's Uploads library, not only shown in the panel | the Launcher Uploads page lists the file in its tab, after a reload of the editor too | TC-019 |
| R-011 | none (visible order) | n/a | n/a (no hidden clause) |
| R-012 | none (visible state) | n/a | n/a (no hidden clause) |
| R-013 | none (visible tab change) | n/a | n/a (no hidden clause) |
| R-014 | which file counts as first | the picker's selection order written down before the upload | TC-018 |
| R-015 | uploading adds nothing to the timeline or viewer | the timeline and the viewer before and after the upload | TC-020 |
| R-016 | none (visible overlay) | n/a | n/a (no hidden clause) |
| R-017 | none (visible panel change) | n/a | n/a (no hidden clause) |
| R-018 | dropped files are saved to Uploads | the dropped file in its tab and on the Launcher Uploads page | TC-029 |
| R-019 | nothing is added to the timeline after a drop | the timeline before and after the drop | TC-029 |
| R-020 | a drop outside the left panel is not uploaded | the Launcher Uploads page and the panel's tab show no new file | TC-031, TC-032, TC-033 |
| R-021 | all 20 files of one batch are saved | the count of new items in the tab and on the Launcher Uploads page | TC-021, TC-034 |
| R-022 | the valid files of a batch with an unsupported file are still saved | the valid files appear in their tab after the error dialog | TC-023, TC-036 |
| R-023 | no file is added when storage is full | the tab shows no new item after the dialog | TC-024, TC-037 |
| R-024 | the oversize file is not saved | the tab shows no new item after the error | TC-025 |
| R-025 | none (option names) | n/a | n/a (no hidden clause) |
| R-026 | none (option name) | n/a | n/a (no hidden clause) |
| R-027 | none (visible order) | n/a | n/a (no hidden clause) |
| R-028 | the choice is kept in the browser | reload the editor and open another project in the same browser profile | TC-044 |
| R-033 | none (tag names) | n/a | n/a (no hidden clause) |
| R-036 | pins are stored for the account, shared with the Launcher | the Launcher Uploads page after pinning in the editor, and the editor after pinning on the Launcher | TC-054, TC-055 |
| R-037 | none (card fields) | n/a | n/a (no hidden clause) |
| R-039 | the file is deleted from Uploads, not only hidden in the panel | the Launcher Uploads page after the delete | TC-060 |
| R-043 | none (string names) | n/a | n/a (no hidden clause) |
| R-052 | none (visible error) | n/a | n/a (no hidden clause) |

### Variants
Coverage pass 10: one line per media type, panel, drop target, way of adding files, sort option and screen size the
rules name.

| Requirement | Variant | Rows |
|---|---|---|
| R-013 | video file | TC-014 |
| R-013 | image file | TC-016 |
| R-013 | audio file | TC-017 |
| R-017 | Text panel open | TC-027 |
| R-017 | Brand Kit panel open | TC-028 |
| R-020 | dropped on the viewer | TC-031 |
| R-020 | dropped on the timeline | TC-032 |
| R-020 | dropped elsewhere (the editor's top bar) | TC-033 |
| R-021 | 20 files through Upload your media | TC-021 |
| R-021 | 20 files by drag-and-drop | TC-034 |
| R-022 | through Upload your media | TC-023 |
| R-022 | by drag-and-drop | TC-036 |
| R-023 | through Upload your media | TC-024 |
| R-023 | by drag-and-drop | TC-037 |
| R-027 | Uploaded (Old-New) | TC-040 |
| R-027 | Alphabetical (A-Z) | TC-041 |
| R-027 | Alphabetical (Z-A) | TC-042 |
| R-027 | Uploaded (New-Old) | TC-043 |
| R-032 | video thumbnails | TC-010 |
| R-032 | image thumbnails | TC-011 |
| R-034 | video thumbnail | TC-047 |
| R-034 | image thumbnail | TC-048 |
| R-034 | audio row | TC-049 |
| R-035 | video | TC-050 |
| R-035 | image (more pins than one row) | TC-051 |
| R-035 | audio | TC-052 |
| R-037 | video | TC-056 |
| R-037 | image | TC-057 |
| R-037 | audio | TC-058 |
| R-039 | image | TC-060 |
| R-039 | video | TC-061 |
| R-039 | audio | TC-062 |
| R-043 | Video tab | TC-069 |
| R-043 | Image tab | TC-070 |
| R-043 | Audio tab | TC-071 |
| R-051 | first clip a video | TC-080 |
| R-051 | first clip an image | TC-081 |
| R-053 | window 1199 px wide | TC-084 |
| R-053 | window 1200 px wide | TC-085 |
| R-053 | phone | TC-086 |
| R-053 | tablet | TC-087 |

### Combinations
No two settings the user chooses together change what the panel shows beyond what the Variants rows check: the sort
choice and the tab are the only choices, and Q-8 asks whether one sort choice holds for every tab (TC-045 records it).
