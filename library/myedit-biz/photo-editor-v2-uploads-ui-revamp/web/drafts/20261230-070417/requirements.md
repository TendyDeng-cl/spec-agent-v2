# Photo Editor V2: 'Uploads' UI Revamp — requirements (web)
Spec: kc-photo-editor-v2-uploads-ui-revamp-20261230-6782ed4.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/photo-editor-v2-uploads-ui-revamp.md`, PM Christine Lin, ready_for_rd, updated 2026-12-28, Jira MB-481,
version 6782ed4726fafd1f913e83e50a8c9c1015edf3bf; read 2026-12-30 with get_document on cl-knowledge-center-myedit-biz).
Text spec only, spec set `specs/2026-12-30`, board `kc-spec`.

**The rows wait for the build.** RD has only just started this feature (2026-12-30), so the test site
https://business-demo.myedit.online has no build with it yet (the KC board plans v2.1 on 2027-01-28). Every row's
Precondition begins "The test site runs a build with this feature (confirmed by QA)"; until QA confirms such a build,
no row can run.

Tags: [KC] the KC spec (board `kc-spec`, one line per spec line); [KC:B05] the Launcher Uploads spec the KC spec names
(`myedit-biz/features/launcher-uploads-ui-revamp.md`, standing input 7, `knowledge-center.md`); [Req: REQ-…] the request
ledger; [Rule n: …] the coverage rules.
Source order: there is no MyEdit Biz Design yet (pending, UI Owner Mini) and the spec's Figma links (B08, B00) were not
read in this run, so every row is PM-only (Notes 「PM-only: no Design frame yet」, coverage pass 7). Where the spec says
"today's" or "as today" without stating it, the row compares with the same build's existing behaviour (Upload your
photo, the Launcher Uploads page) instead of quoting a string the spec does not give.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise.
Fixtures (no account names here; the run maps them in `web/fixtures.md`):
- Account U: a signed-in Biz account with at least 8 image uploads whose file names start with different letters,
  uploaded at different times, plus at least one video and one audio upload.
- Account E: a signed-in Biz account with no image uploads and at least one video upload.
- Account S: a signed-in Biz account whose cloud storage is full.
- Files on the computer: JPG and PNG images with known names, 20 and 21 images in one folder, a high-resolution image
  (for example 6000 × 4000), a PDF and an MP4.
MUI: not part of this draft (REQ-001).

## Rail (8.1)
- R-001 [KC] The Photo Editor rail lists, top to bottom: Uploads, Creations, AI Generate, Text, Brand Kit, Elements, Stock, Background, with Projects at the bottom.
- R-002 [KC] The rail item that was "Photo Stock" reads "Stock"; no item reads "Photo Stock".
- R-003 [KC] The rail item that was "My Projects" reads "Projects"; no item reads "My Projects".
- R-004 [KC] The editor opens on the Uploads panel (Uploads selected in the rail and its panel open) (Q-15).

## Editor Navigation (8.1)
- R-005 [KC] The editor has no Back button.
- R-006 [KC] Projects open in a new tab, so the Launcher tab stays open (Q-1).
- R-007 [KC] Clicking the MyEdit Business logo shows "Do you want to leave the room?" first (today's Business leave confirmation, PM confirmed 2026-12-02) (Q-2).
- R-008 [KC] 「Leave」 in that dialog returns to the Launcher in the same tab.

## Uploads Panel (8.2)
- R-009 [KC] The top of the Uploads panel holds 「Upload your photo」, a search field with the placeholder "Search uploads", and a sort button.
- R-010 [KC] The panel is for images only: it lists the account's image uploads and no video or audio uploads.
- R-011 [KC] A file uploaded with 「Upload your photo」 is saved to Uploads: it appears in the panel and on the Launcher Uploads page.
- R-012 [KC] A file uploaded with 「Upload your photo」 is also added to the canvas.
- R-013 [KC] Up to 20 files can be uploaded at a time, with 「Upload your photo」 and by drag and drop (stated in Drag-and-Drop › Limits as "the same as Upload your photo"); range 1 – 20, its ends 1 and 20 and the first value over it, 21 (Q-10).
- R-014 [KC] Files that aren't images are skipped and today's error dialog appears; the other files continue (Drag-and-Drop › Limits, the same as Upload your photo) (Q-11).
- R-015 [KC] A dropped file goes through today's format, size and storage checks, the same as with 「Upload your photo」 (Q-11).
- R-016 [KC] The sort button offers, in this order: "Uploaded (New-Old)", "Uploaded (Old-New)", "Alphabetical (A-Z)", "Alphabetical (Z-A)".
- R-017 [KC] "Uploaded (New-Old)" is the default.
- R-018 [KC] Each sort option orders the thumbnails as its name says (upload time newest or oldest first, file name A to Z or Z to A).
- R-019 [KC] The chosen sort is remembered per browser: it is kept after a reload and in another project in the same browser, and a different browser starts from the default.
- R-020 [KC] Pinned uploads come first in their own row or rows, then a thin divider; other files start on a new row (Q-5, Q-6).
- R-021 [KC] Pins are shared with the Launcher Uploads page: a file pinned in one place is pinned in the other.
- R-022 [KC] Hovering a thumbnail shows More and the pin, with More to the left of the pin.
- R-023 [KC] More opens an info card with the file name, upload date and time, and resolution, plus 「Download」 and 「Delete」 (Q-8).
- R-024 [KC] In the info card the file name and upload time show right away; the resolution shows once the original image has loaded (PM confirmed 2026-12-28).
- R-025 [KC; KC:B05] 「Delete」 uses the same confirmation as the Launcher Uploads page (B05: today's confirmation, once for an image) (Q-14).
- R-026 [KC] Confirming the deletion deletes the file: it is gone from the panel and from the Launcher Uploads page (Q-9).
- R-027 [KC] 「Download」 in the info card downloads the file (Q-8).
- R-028 [KC] No names appear under thumbnails.
- R-029 [KC] Search filters the thumbnails by file name (Q-7).
- R-030 [KC] When nothing matches, the panel shows "No results found." with the hint "Please try a different search."; the search text isn't repeated.
- R-031 [KC] With no image uploads the panel shows one line of text, "You don't have any image uploads yet", with no button, while 「Upload your photo」 stays at the top.
- R-032 [KC] The Figma empty state ("No uploads yet" with a button) is not shown (replaced, PM confirmed 2026-12-02).
- R-033 [KC] Clicking a thumbnail adds it to the canvas.
- R-034 [KC] Dragging a thumbnail onto the canvas adds it to the canvas.
- R-035 [KC] Files that are still uploading show today's processing UI (Q-11).

## Drag-and-Drop Upload
- R-036 [KC] While one or more files from the computer are dragged over the left panel area, the Uploads panel shows an overlay with "Drop files here to upload" (Q-13).
- R-037 [KC] If another panel is open (for example Text or Brand Kit), the left panel switches to Uploads when files are dragged over it (Q-13).
- R-038 [KC] Dropping files on the canvas or anywhere else outside the left panel area doesn't upload them.
- R-039 [KC] After a drop on the left panel, each image is saved to Uploads and added to the canvas, the same as with 「Upload your photo」.

## Scope
- R-040 [KC] Desktop only: below 1200 px wide the editor shows the small-screen mask (Q-12).

## Rule-derived
- R-041 [Rule 2: wait thresholds] While a batch of images is uploading, the panel keeps showing progress: no stretch longer than 5 s with nothing moving, or 10 s with only an animation, before each file is in the panel.

## Open questions
- Q-1 The spec says "Projects open in a new tab, so the Launcher tab stays open" but not from which places (the Launcher's Projects page, a new design from the Launcher home, the rail's Projects item inside the editor). Assumption: opening a Photo Editor project from the Launcher's Projects page opens the editor in a new tab and the Launcher tab stays; the other places are recorded. R-006; TC-005.
- Q-2 The spec keeps today's logo dialog but states only 「Leave」. Assumption: the dialog's Cancel (or close) shuts it and leaves the editor and the project as they were. R-007; TC-007.
- Q-3 There is no MyEdit Biz Design yet (pending, icons pending) and the Figma B08 and B00 boards were not read in this run, so every row quotes the KC spec text and no layout, icon or size is checked. Assumption: rows are checked again when the Design is read; the Design wins where newer (coverage pass 7). All rows, for example TC-001.
- Q-4 The spec says the design follows MyEdit S08 apart from the listed differences, but S08 is in the MyEdit knowledge base, which this connection cannot read; any S08 rule the Biz spec does not restate is not in this table. Assumption: the Biz spec lists every rule that matters. No row: the S08 text was not available to this analysis.
- Q-5 The spec names the pin but not how a file is unpinned, whether a pinned thumbnail shows its pin without hovering, or how pinned files are ordered under each sort (the Launcher Uploads spec sorts pinned and unpinned files separately). Assumption: clicking the pin of a pinned file unpins it, and pinned files stay first under every sort, each group in the chosen order. R-020; TC-035, TC-036.
- Q-6 The spec does not say whether the thin divider shows when nothing is pinned. Assumption: no divider when no file is pinned. R-020; TC-035.
- Q-7 Search "filters by file name" without saying whether part of a name matches, whether case or the file extension count, whether files not loaded yet are searched (the Launcher spec says they are), or what clearing the field does. Assumption: any part of the name matches, and clearing the field brings back the full list; case handling is recorded. R-029; TC-050, TC-052, TC-053.
- Q-8 The info card's closing (X, click outside, Esc), its date and time format and what 「Download」 saves (original file, its name and format) are not stated. Assumption: clicking outside the card closes it, and 「Download」 saves the original file under its file name; the format and name are recorded. R-023, R-027; TC-043, TC-046.
- Q-9 The spec does not say what happens to a copy on the canvas when its upload is deleted. Assumption: the canvas copy is recorded, not judged. R-026; TC-047.
- Q-10 The spec allows up to 20 files at a time but not what happens with 21 or more (all refused, the first 20 taken, which message). Assumption: recorded, not judged, for the picker and for drag and drop alike. R-013; TC-014, TC-095.
- Q-11 "Today's processing UI", "today's error dialog" and "today's format, size and storage checks" are not described in the spec, and "Images only" does not say whether the file picker lets a non-image be chosen at all. Assumption: drag and drop behaves exactly as 「Upload your photo」 does with the same files on the same build, and the processing UI is the one an upload shows today. R-014, R-015, R-035; TC-015, TC-072, TC-096, TC-098, TC-099.
- Q-12 The spec masks the editor "below 1200 px", while today's mask (a code-derived KC document, not confirmed) shows at 1200 px and below. Assumption: 1199 px is masked and 1201 px is not; 1200 px is recorded. R-040; TC-102.
- Q-13 "If another panel is open (for example Text or Brand Kit)" does not list every panel (is Projects a panel?), and the spec does not say which panel shows when files are dragged in and away again without a drop. Assumption: every other rail panel switches to Uploads; after a drag that leaves without a drop the overlay goes away and the panel shown is recorded. R-036, R-037; TC-082, TC-085, TC-086, TC-087, TC-088, TC-089.
- Q-14 Neither this spec nor the Launcher Uploads spec gives the delete confirmation's text or button names (B05: "Today's confirmations stay: once for image"). Assumption: the panel shows the same dialog as the Launcher Uploads page does for an image, once, with a confirming and a cancelling button. R-025; TC-044, TC-045.
- Q-15 "The editor opens on the Uploads panel" does not say whether this holds for every way into the editor (a new design, an existing project, a file sent from another tool). Assumption: it holds for a new design and for an existing project opened from the Launcher. R-004; TC-002, TC-003.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Approved specs set expected results; code-derived documents
(「未經人確認」) only word the questions (Q-2, Q-11, Q-12).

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
| REQ-001 | this draft (all requirements); build note at the top, Precondition prefix on every row, no MUI section |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Upload with Upload your photo | TC-072 | TC-012, TC-013 | TC-014, TC-015 | n/a (spec silent) | n/a (spec silent: no leave rule for the editor while uploading) | TC-013 | n/a (spec silent for the panel) |
| Drag-and-drop upload | TC-080 | TC-092, TC-093, TC-094 | TC-095, TC-096, TC-097, TC-098, TC-099 | n/a (spec silent) | n/a (spec silent) | TC-094 | n/a (spec silent for the panel) |
| Info card resolution | TC-042 | TC-041, TC-042 | n/a (spec silent) | n/a (spec silent) | n/a (instant card, nothing runs on) | TC-042 | n/a (no notice) |
| Delete | n/a (spec silent) | TC-044 | n/a (spec silent) | n/a (spec silent) | n/a (instant) | n/a (instant) | n/a (spec silent) |
| Search | n/a (spec silent) | TC-050 | TC-051 | n/a (no retry) | n/a (spec silent) | n/a (spec silent) | n/a (no notice) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure causes it lists.

| Job | Not an image | Over 20 files | Format or size check | Storage full |
|---|---|---|---|---|
| Upload with Upload your photo | TC-015 | TC-014 | n/a (spec silent for the picker: today's checks) | n/a (spec silent for the picker: today's checks) |
| Drag-and-drop upload | TC-096, TC-097 | TC-095 | TC-099 | TC-098 |

### Exit × stage
Coverage pass 8: every dialog or overlay the feature opens × every way out the spec states.

| Stage | Confirm | Cancel | Esc or click outside |
|---|---|---|---|
| Leave-the-room dialog (logo) | TC-006 | TC-007 | n/a (spec silent, Q-2) |
| Sort menu | TC-021 | n/a (not stated) | n/a (spec silent) |
| Info card | TC-044 | n/a (not stated) | TC-046 |
| Delete confirmation | TC-044 | TC-045 | n/a (spec silent, Q-14) |
| Drag overlay | TC-092 | n/a (no control) | TC-082 |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | Uploads is first: the rail order is the whole list, not only its first item | the rail read top to bottom | TC-001 |
| R-004 | the editor opens on Uploads with no click | the rail selection and panel on first load | TC-002, TC-003 |
| R-009 | the panel's top controls are shown before anything is uploaded | the panel on first load | TC-010 |
| R-010 | video and audio uploads of the account are left out | the Launcher Uploads page's Video and Audio tabs hold files the panel does not show | TC-011, TC-060 |
| R-011 | the file is saved to the account's Uploads, not only to the project | the Launcher Uploads page in the other tab | TC-012 |
| R-012 | the same upload also lands on the canvas | the canvas after the upload | TC-012 |
| R-013 | the 20-file limit applies to both ways in | the picker and a drop with 20 and 21 files | TC-013, TC-014, TC-094, TC-095 |
| R-014 | skipped files are not saved while the others are | the panel and the Launcher Uploads page after a mixed batch | TC-015, TC-096, TC-097 |
| R-015 | a drop runs the same checks as the picker | the same file through both ways on the same account | TC-098, TC-099 |
| R-016 | the two "Uploaded" options sort by upload time, which the thumbnails do not show | the upload time in each info card | TC-020 |
| R-017 | the default holds only in a browser with no saved choice | a Chrome profile where the sort was never changed | TC-020, TC-025 |
| R-018 | upload time and file name, the sort keys, are not shown on the thumbnails | the upload time and file name in each info card | TC-020, TC-021, TC-022, TC-023 |
| R-019 | the sort is stored in the browser, not in the account | a reload, another project, then another browser profile | TC-024, TC-025 |
| R-020 | unpinned files start on a new row even when the pinned row has room | the row positions after one pin | TC-031 |
| R-021 | pins are stored for the account and shared with the Launcher page | the Launcher Uploads page after pinning in the panel, and the other way | TC-033, TC-034 |
| R-022 | More and the pin show on hover | the thumbnail with and without the pointer over it | TC-030 |
| R-023 | the file name, upload date and time and resolution are shown only in the card, not on the thumbnail | the thumbnail before and after More is clicked | TC-040, TC-041 |
| R-024 | the resolution waits for the original image while the name and time do not | screen recording from the click on More | TC-042 |
| R-025 | the panel reuses the Launcher page's confirmation | the Launcher Uploads page's delete confirmation seen first | TC-044 |
| R-026 | the file is deleted from the account's Uploads | the Launcher Uploads page after the deletion | TC-044 |
| R-028 | uploads have names that the thumbnails do not show | the info card shows the name the thumbnail does not | TC-040 |
| R-029 | the filter uses the file name, which no thumbnail shows | the info card of each result | TC-050 |
| R-031 | an account with video uploads but no image uploads counts as empty | Account E | TC-060 |
| R-032 | the older Figma empty state ("No uploads yet" with a button) is left out | the empty panel of Account E | TC-060 |
| R-035 | the file is still uploading while its thumbnail shows | screen recording during a large upload | TC-072 |
| R-036 | the overlay shows during the drag, before any drop | screen recording of the whole drag | TC-080, TC-081, TC-082 |
| R-037 | the panel switch happens on drag-over, before any drop | screen recording of the whole drag | TC-083, TC-084, TC-085, TC-086, TC-087, TC-088, TC-089 |
| R-038 | nothing is uploaded from a drop outside the panel | the panel and the Launcher Uploads page after the drop | TC-090, TC-091 |
| R-039 | each dropped image is saved to the account's Uploads | the Launcher Uploads page after the drop | TC-092, TC-093, TC-094 |
| R-041 | no stall without progress during a batch | screen recording of the 20-file upload | TC-013, TC-094 |

### Variants
Coverage pass 10.

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Entry=new design | TC-002 |
| R-004 | Entry=existing project | TC-003 |
| R-013 | Way=Upload your photo | TC-013, TC-014 |
| R-013 | Way=drag and drop | TC-094, TC-095 |
| R-014 | Way=Upload your photo | TC-015 |
| R-014 | Way=drag and drop, PDF | TC-096 |
| R-014 | Way=drag and drop, MP4 | TC-097 |
| R-018 | Sort=Uploaded (New-Old) | TC-020 |
| R-018 | Sort=Uploaded (Old-New) | TC-021 |
| R-018 | Sort=Alphabetical (A-Z) | TC-022 |
| R-018 | Sort=Alphabetical (Z-A) | TC-023 |
| R-020 | Pinned=one file | TC-031 |
| R-020 | Pinned=more than one row | TC-032 |
| R-021 | Direction=panel to Launcher | TC-033 |
| R-021 | Direction=Launcher to panel | TC-034 |
| R-036 | Files=one | TC-080 |
| R-036 | Files=several | TC-081 |
| R-037 | Panel=Text | TC-083 |
| R-037 | Panel=Brand Kit | TC-084 |
| R-037 | Panel=Creations | TC-085 |
| R-037 | Panel=AI Generate | TC-086 |
| R-037 | Panel=Elements | TC-087 |
| R-037 | Panel=Stock | TC-088 |
| R-037 | Panel=Background | TC-089 |
| R-038 | Drop target=canvas | TC-090 |
| R-038 | Drop target=elsewhere | TC-091 |
| R-039 | Files=one | TC-092 |
| R-039 | Files=several | TC-093 |
| R-040 | Width=1199 px | TC-100 |
| R-040 | Width=1201 px | TC-101 |
| R-040 | Width=1200 px | TC-102 |

### Combinations
- Not combined: Entry, Way, Sort, Pinned, Direction, Files, Panel, Drop target, Width (each is the value one rule is checked at, not settings a user chooses together to change one result)

### Entry points
Coverage pass 12: the full table runs from a new design opened from the Launcher (TC-002); the existing-project entry
gets its landing checked (TC-003, TC-005). Other ways into the editor (a file sent from another tool, Open in Editor) are
not named by this spec: Q-15.
