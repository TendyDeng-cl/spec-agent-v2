# Video Editor: Add 'Upload' UI on Editing Page Left Panel — requirements (web)
Spec: kc-video-editor-add-upload-ui-on-left-panel-20261229-a705083.md (the Knowledge Center spec
`myedit/features/video-editor-add-upload-ui-on-left-panel.md`, version a705083, updated 2026-12-18, PM Christine Lin,
`ready_for_rd`, Jira ME-881; read 2026-12-29 with get_document, exact text). Text spec only: the Figma links it names
were not read in this run (not owed); the Design is still pending (UJ, due 2027-01-05).

**The rows wait for the build.** RD has only just started: the test site https://demo.myedit.online has no build with
this feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」;
until QA confirms such a build, the rows are not run. The feature is planned for v6.1 (2027-01-28, product board).

Tags: [KC §<heading> <n>] the spec's heading and item number; [KC#<id>] a Knowledge Center question;
[KB: KP-…] product domain knowledge (standing input 6); [Req: REQ-…] the request ledger. Every row comes from this
spec; the Launcher Uploads spec (S05) is read only for the comparisons the spec itself makes with the Launcher page
(`knowledge-center.md`). Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. MUI is not part of
this draft.

## Entry and navigation
- R-001 [KC §Editor Navigation 1; Req: REQ-001] A Video Editor project opened from the Launcher opens in a new browser tab, and the Launcher tab stays open.
- R-002 [KC §Editor Navigation 1] The editor has no Back button.
- R-003 [KC §Editor Navigation 2; KB: KP-044] Clicking the MyEdit logo in the editor returns to the Launcher.
- R-004 [KC §Left Rail 3; KC intro] The editor opens on the Uploads panel with its Video tab selected.

## Left rail
- R-005 [KC §Left Rail 1] The rail lists, top to bottom: Uploads, Creations, Text, Subtitles, Stickers, Stock, Transitions; Projects is at the very bottom.
- R-006 [KC §Left Rail 2] The rail no longer has the Videos, Photos and Music panels.
- R-007 [KC §Left Rail 2] "My Projects" is renamed 「Projects」.

## Panel top and tabs
- R-008 [KC §Uploads Panel 1] The top of the panel holds 「Upload your media」, a search field with the placeholder 「Search uploads」 and a sort button.
- R-009 [KC §Uploads Panel 3] The tabs are 「Video」 | 「Image」 | 「Audio」, with Video first.
- R-010 [KC §Uploads Panel 4] The Audio tab has two tags, 「Uploads」 (default) and 「Recordings」 (Q-1).
- R-011 [KC §Uploads Panel 4] The Recordings tag lists the files recorded in Podcast Studio.

## Upload your media
- R-012 [KC §Uploads Panel 2] 「Upload your media」 accepts video, image and audio files; each file is saved to the account and listed first in the tab for its media type (position with pins or another sort: Q-7).
- R-013 [KC §Uploads Panel 2] A file that is still uploading shows today's processing UI.
- R-014 [KC §Uploads Panel 2a] After an upload the panel switches to the tab of the file's media type (a video from another tab → Video, an image → Image, an audio file → Audio).
- R-015 [KC §Uploads Panel 2a] When several media types are uploaded at once, the panel switches to the tab of the first file (which file is first: Q-6).
- R-016 [KC §Uploads Panel 2a] Unlike the Launcher page, the editor does not stay on the current tab after an upload; whether it also shows the Launcher's toast is not stated (Q-3).

## Drag-and-drop upload
- R-017 [KC §Drag-and-Drop 1] While one or more files from the computer are dragged over the left panel area, the panel shows an overlay with 「Drop files here to upload」.
- R-018 [KC §Drag-and-Drop 1] When another panel is open (for example Text), the left panel switches to Uploads when files are dragged over it.
- R-019 [KC §Drag-and-Drop 1; KC#dc9d027a6031] Files dropped on the viewer, the timeline or anywhere else outside the left panel are not uploaded (timeline and viewer: Q-2).
- R-020 [KC §Drag-and-Drop 2] Dropped video, image and audio files are saved to the account the same way as with 「Upload your media」, and the panel switches to the tab of the first file's media type.
- R-021 [KC §Drag-and-Drop 2] Dropped files are not added to the timeline automatically.
- R-022 [KC §Drag-and-Drop 3; KB: KP-002] One upload, by 「Upload your media」 or by dropping, takes up to 20 files: 1 and 20 files are taken, 21 are not all taken (what happens to the 21st and the message: Q-4).
- R-023 [KC §Drag-and-Drop 3; KC §Edge Cases 2; KB: KP-006] Unsupported files are skipped and today's error dialog appears; the other files of the same batch continue.
- R-024 [KC §Edge Cases 2; KB: KP-067] When the account's cloud storage is full, today's storage-full dialog appears.

## Thumbnails and audio rows
- R-025 [KC §Thumbnails 1] The Video tab shows 16:9 thumbnails with the duration.
- R-026 [KC §Thumbnails 1] The Image tab shows square thumbnails in three columns.
- R-027 [KC §Thumbnails 1] The Audio tab shows rows with the name and duration, and Play and Add (+) buttons.
- R-028 [KC §Thumbnails 5] File names are not shown under thumbnails.
- R-029 [KC §Thumbnails 3] Hovering over a thumbnail or row shows More and Pin, with More to the left of Pin.

## Pins
- R-030 [KC §Thumbnails 2] Pinned files come first in their own row(s), then a thin divider, and the other files start on a new row (removing a pin: Q-8).
- R-031 [KC §Thumbnails 2] Pins are shared with the Launcher Uploads page, both ways.

## More info card
- R-032 [KC §Thumbnails 4] More opens an info card with the file name, the date and time the file was added, the resolution (video and image) or the duration (video and audio), and Download and Delete buttons.
- R-033 [KC §Thumbnails 4] Download in the info card downloads the file.
- R-034 [KC §Thumbnails 4] Delete opens the same confirmation dialog as the Launcher Uploads page; confirming removes the file, cancelling keeps it.

## Sorting
- R-035 [KC §Sorting 1] The sort button offers, in order: 「Uploaded (New-Old)」 (default), 「Uploaded (Old-New)」, 「Alphabetical (A-Z)」, 「Alphabetical (Z-A)」.
- R-036 [KC §Sorting 1] Each sort option orders the current tab's files as its name says.
- R-037 [KC §Sorting 2] The sort choice is remembered in the browser: it is still chosen after a reload (whether it is shared with the other tabs and with the Launcher page: Q-5).

## Search
- R-038 [KC §Search 1] Search filters the current tab by file name.
- R-039 [KC §Search 2] When nothing matches, the panel shows 「No results found.」 with the hint 「Please try a different search.」, and the search text is not repeated in the message.

## Empty states
- R-040 [KC §Search 3] An empty Video tab shows only the line 「You don't have any video uploads yet」, with no button and no 「No uploads yet」.
- R-041 [KC §Search 3] An empty Image tab shows only the line 「You don't have any image uploads yet」, with no button.
- R-042 [KC §Search 3] An empty Audio tab shows only the line 「You don't have any audio uploads yet」, with no button.
- R-043 [KC §Search 3] An empty Recordings tag shows only the line 「You don't have any recordings yet」, with no button.

## Adding to the timeline or viewer (unchanged behaviour, stated by the spec)
- R-044 [KC §Adding 1] Clicking a video adds nothing and only shows the hint 「Drag a video to the timeline to add it.」
- R-045 [KC §Adding 1] Dragging a video to the timeline adds it as a main clip.
- R-046 [KC §Adding 2] Clicking an image adds it as a PiP at the playhead.
- R-047 [KC §Adding 2] Dragging an image to the timeline adds it as a main clip.
- R-048 [KC §Adding 2] Dragging an image to the viewer adds it as a photo PiP.
- R-049 [KC §Adding 3; KC#6cd73123de0e] An audio file is added with + only; + adds it at the playhead.
- R-050 [KC §Adding 3] When the playhead is on a music clip and the new audio fits after it, + offers Add or Replace.
- R-051 [KC §Adding 3] Otherwise (the playhead on a music clip and the new audio does not fit after it), + replaces the overlapping music after a confirmation.
- R-052 [KC §Adding 3; KC#6cd73123de0e] An audio row cannot be dragged to the timeline.
- R-053 [KC §Adding 4] The first main clip of a project triggers the aspect ratio prompt.
- R-054 [KC §Edge Cases 1] A file the Video Editor can't use (for example an unsupported codec) shows the editor's existing error when it is added.

## Product rules (domain knowledge, standing input 6)
They apply where the spec is silent; a value always comes from the spec. Applicability per rule: *Domain rules* below.
- R-055 [KB: KP-007, KP-008, KP-032] The processing state of a file being added never goes back and always ends, as a normal thumbnail or row (or the error dialog); it never stays processing.
- R-056 [KB: KP-031, KP-068] Files added by 「Upload your media」 and by dropping are still listed after the editor is reloaded, and the Launcher Uploads page lists them in the matching tab.
- R-057 [KB: KP-013, KP-069] A portrait phone video (rotation metadata) and a photo with EXIF orientation show upright thumbnails.
- R-058 [KB: KP-034] The info card's name, duration and resolution belong to the file whose More was clicked.
- R-059 [KB: KP-012, KP-014] The file downloaded from the info card is the original file: same content, orientation and duration, with an extension that matches its format.
- R-060 [KB: KP-029] Audio played from an Audio row stops when the user switches to another tab.
- R-061 [KB: KP-060] Durations on video thumbnails, audio rows and the info card never show xx:60; 60 seconds carry to the minute.
- R-062 [KB: KP-050, KP-056] The selected tab, the selected Audio tag, the chosen sort option and a pinned file each look clearly different from their unselected state.
- R-063 [KB: KP-051, KP-058] The sort menu opens beside the sort button without covering it and shows all four options; opening a file's info card while the sort menu is open leaves only one of them open.
- R-064 [KB: KP-028] Resizing the browser window keeps the current tab, the sort choice and the search text.
- R-065 [KB: KP-052, KP-053] In a 1280 × 720 window the panel top, the tabs and the thumbnails stay reachable (by scrolling if needed), and the info card does not hide them with no way to close it.

## Open questions
- Q-1 [R-010; KC#fa3df926b34f, open, PM] The spec gives the Audio tab two tags, 「Uploads」 (default) and 「Recordings」, "the same as the Launcher Uploads page", but the Launcher spec was changed afterwards to three tags (「All」 default, 「Uploads」, 「Recordings」). RD keeps two tags until PM answers. Assumption: two tags, Uploads selected (TC-009; TC-013 checks the Uploads tag after an audio upload).
- Q-2 [R-019; KC#dc9d027a6031, open, PM] Files dragged from the computer onto the timeline or the viewer: the spec says they are not uploaded, but also that every add-to-timeline and add-to-viewer behaviour stays as today, and today such a drop adds a main clip and saves the file to the user's uploads. Nothing can be assumed: TC-029 and TC-030 record what happens, and any outcome is a Fail (question) for PM until answered.
- Q-3 [R-016] The spec says the Launcher page stays on its tab and shows a toast, while the editor switches tab; it does not say whether the editor also shows a toast after an upload. Assumption: none is required; TC-016 records whether one appears and its text (a toast is recorded as a Fail (question), not a defect).
- Q-4 [R-022] "Up to 20 files at a time" is stated, but not what happens when 21 or more are chosen or dropped, nor the message. The Launcher spec uploads the first 20, skips the rest and shows 「You can upload up to 20 files at a time」; this spec only says the limit is the same. Assumption: no more than 20 files are added and a dialog names the limit; TC-018 and TC-032 record which files were added and the dialog's text.
- Q-5 [R-037] The sort is "remembered in the browser, the same as the Launcher Uploads page", but the spec does not say whether the choice is shared by the three tabs or with the Launcher page itself (the Launcher spec shares it across its three tabs). Assumption: one choice for the three tabs of the editor (TC-062); whether the Launcher page shows the editor's choice is recorded only (TC-063).
- Q-6 [R-015] "The tab of the first file" is not defined when files are chosen in a file picker (selection order or the picker's order), nor when the first file is unsupported and skipped. Assumption: the first file as listed in the picker; TC-020 records the tab when the first file is unsupported.
- Q-7 [R-012] A new file is "listed first in the tab", but pinned files "come first" and the sort may be Old-New or alphabetical. Assumption: with the default sort the new file is the first unpinned file (TC-021); under 「Alphabetical (A-Z)」 TC-022 records where it is listed.
- Q-8 [R-030] The spec has a Pin button but does not say how a pin is removed. Assumption: clicking Pin again on a pinned file unpins it and it returns to the unpinned files (TC-047).
- Q-9 [Design not read] The Figma links (S15 node 6507-26000, S00 node 6385-17793) were not read in this run and the Design is still pending (due 2027-01-05): icons, positions and any string the Design changes are not in the rows. No row: nothing in the app can show what an unread Figma page says; the rows are checked again when the Design is read.

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-065 (this draft) |

### Job states

| Job | Uploading | Done | Unsupported file | Over 20 files | Storage full | Leave while uploading |
|---|---|---|---|---|---|---|
| Upload your media | TC-011 | TC-011 | TC-019 | TC-018 | TC-023 | n/a (spec silent; this UI-only spec leaves the editor's leave behaviour as today) |
| Drag-and-drop | TC-025 | TC-025 | TC-033 | TC-032 | n/a (the same storage check as Upload your media, TC-023; no second full account) | n/a (spec silent; as above) |

### Error classes

| Class | Upload your media | Drag-and-drop | Adding to the timeline |
|---|---|---|---|
| Unsupported file | TC-019 | TC-033 | n/a (a skipped file is never listed, so it cannot be added) |
| Over 20 files | TC-018 | TC-032 | n/a (not an add action) |
| Storage full | TC-023 | n/a (same check, TC-023) | n/a (adding uses no storage) |
| File the editor can't use | n/a (the error shows when added, R-054) | n/a (as before) | TC-083 |

### Exit × stage

| Stage | MyEdit logo | Back button |
|---|---|---|
| Panel idle | TC-004 | n/a (there is no Back button, TC-003) |
| Files uploading | n/a (spec silent; the editor's leave behaviour is unchanged) | n/a (no Back button) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-004 | The panel opened first is the account's own saved files | The Video tab lists the same videos as the Launcher Uploads page's Video tab | TC-002 |
| R-005 | The rail order holds on arrival, before any panel is opened | The rail read as the editor opens | TC-005 |
| R-008 | The search placeholder is the field's own text, gone once typed | The field read before typing | TC-007 |
| R-009 | Each tab lists only its own media type | The Image tab read after clicking it (images only) | TC-008 |
| R-010 | Only two tags exist, none hidden or scrolled | The tag row read in full (Q-1) | TC-009 |
| R-011 | Recordings come from Podcast Studio, not from uploads | An uploaded audio file is absent from Recordings while a recording is listed | TC-010 |
| R-012 | The file is saved to the account, not only shown | The file still listed after a reload and on the Launcher page | TC-011, TC-084 |
| R-013 | The processing UI is today's, not a new one | Compared with the processing state of the current editor's panels | TC-011 |
| R-014 | The tab switch follows the file's media type, not the tab used to upload | Uploading from a different tab each time | TC-012, TC-013, TC-014 |
| R-015 | "First file" follows an order the screen does not show | The picker / file manager order recorded with the tab shown (Q-6) | TC-015, TC-020, TC-027 |
| R-016 | No Launcher-style toast is required | Whether a toast appears, recorded | TC-016 |
| R-017 | The overlay shows during the drag, before any drop | Screenshot taken while the files are held over the panel | TC-024 |
| R-018 | The switch happens on drag-over, without a drop | The panel read while files are held over it with Text open | TC-028 |
| R-019 | Files dropped outside the panel are not saved | The Uploads tabs after a reload and the Launcher page | TC-029, TC-030, TC-031 |
| R-020 | Dropped files are saved to the account | The file still listed after a reload | TC-025, TC-084 |
| R-021 | Dropping adds nothing to the timeline | The timeline read before and after the drop | TC-025 |
| R-022 | The 21st file is not saved | The tab count after a reload | TC-018, TC-032 |
| R-023 | The valid files of the batch are still saved | The valid files listed after a reload | TC-019, TC-033 |
| R-031 | Pins are stored on the account, not in the tab | The Launcher page read after pinning in the editor, and the reverse | TC-045, TC-046 |
| R-033 | The downloaded file is the stored original | The downloaded file compared with the original (R-059) | TC-051 |
| R-034 | A deleted file is removed from the account | The Launcher page after a reload | TC-054 |
| R-035 | The default applies only where no choice is stored yet | The menu read in a Chrome profile where the sort was never changed | TC-056 |
| R-037 | The choice is stored in the browser | The sort read after a reload | TC-061 |
| R-040 | The tab is empty because the account has no videos, not because loading failed | A test account with no videos, the tab read after it has loaded | TC-069 |
| R-041 | As R-040, for images | A test account with no images | TC-070 |
| R-042 | As R-040, for audio under the Uploads tag | A test account with no audio | TC-071 |
| R-055 | The processing state never goes back and never hangs | A screen recording of the file from adding to done | TC-011 |
| R-056 | Saved files persist | Reload and the Launcher page | TC-084 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-014 | Image uploaded from the Video tab | TC-012 |
| R-014 | Audio file uploaded from the Image tab | TC-013 |
| R-014 | Video uploaded from the Audio tab | TC-014 |
| R-020 | Video dropped | TC-025 |
| R-020 | Image dropped from the Audio tab | TC-026 |
| R-020 | Several types dropped, audio first | TC-027 |
| R-022 | 1 file (lowest) | TC-011 |
| R-022 | 20 files (the limit) | TC-017 |
| R-022 | 21 files by the picker | TC-018 |
| R-022 | 21 files dropped | TC-032 |
| R-029 | Video thumbnail | TC-038 |
| R-029 | Image thumbnail | TC-039 |
| R-029 | Audio row | TC-040 |
| R-030 | One pinned row (video) | TC-043 |
| R-030 | Pins filling two rows (four images, three columns) | TC-044 |
| R-032 | Video card | TC-048 |
| R-032 | Image card | TC-049 |
| R-032 | Audio card | TC-050 |
| R-036 | Uploaded (New-Old) | TC-057 |
| R-036 | Uploaded (Old-New) | TC-058 |
| R-036 | Alphabetical (A-Z) | TC-059 |
| R-036 | Alphabetical (Z-A) | TC-060 |
| R-053 | First main clip is a video | TC-074 |
| R-053 | First main clip is an image | TC-078 |
| R-057 | Portrait phone video | TC-041 |
| R-057 | Photo with EXIF orientation | TC-042 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-002 | R-022 |
| KP-006 | R-023 |
| KP-007, KP-008, KP-032 | R-055 |
| KP-012, KP-014 | R-059 |
| KP-013, KP-069 | R-057 |
| KP-028 | R-064 |
| KP-029 | R-060 |
| KP-031, KP-068 | R-056 |
| KP-034 | R-058 |
| KP-044 | R-003 |
| KP-050, KP-056 | R-062 |
| KP-051, KP-058 | R-063 |
| KP-052, KP-053 | R-065 |
| KP-060 | R-061 |
| KP-067 | R-024 |
| KP-001, KP-003, KP-004, KP-005 | n/a (no model, prompt, numeric field or stepper in the panel) |
| KP-009, KP-010, KP-011 | n/a (the spec adds no cancel, no job failure and no rule for deleting a file a project uses; those stay as today) |
| KP-015, KP-016, KP-017 | n/a (no generation or export in this UI-only spec) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 | n/a (timeline, canvas and playback behaviour unchanged by this spec) |
| KP-024, KP-025, KP-026, KP-027 | n/a (one panel, no multi-step flow; the spec changes no leave behaviour) |
| KP-030 | n/a (no templates) |
| KP-033, KP-035, KP-036, KP-037 | n/a (no generated result or library save; full storage for uploads is R-024) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (adding uploads costs no credits and is not limited by account state in the spec) |
| KP-045, KP-046, KP-047, KP-048, KP-049 | n/a (no new menu entry, route limit, nested submenu, Open in Editor or Agent skill) |
| KP-054, KP-055, KP-057 | n/a (the spec does not say the editor is a Light Mode page; Design not read, Q-9) |
| KP-059 | n/a (the Audio tags filter the list; they are not scroll chips) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (the table runs in desktop Chrome only) |
| KP-066 | n/a (no project-producing send action) |
| KP-070 | n/a (the download returns the user's own file; no tool naming format applies) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: a panel inside the existing Video Editor) |
