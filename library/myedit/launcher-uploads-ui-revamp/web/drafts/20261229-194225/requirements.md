# Launcher: 'Uploads' UI Revamp — requirements (web)
Spec: kc-launcher-uploads-ui-revamp-20261229-1764276.md, the Knowledge Center spec
`myedit/features/launcher-uploads-ui-revamp.md` (version 17642763420cc8e277621d6046f2852bc8ae4bef, PM Christine Lin,
`ready_for_rd`, updated 2026-12-08, Jira ME-1839), with its four answered questions.

**The rows wait for the build.** RD has only just started (2026-12-29). The test site https://demo.myedit.online has
no build with this feature yet, so no row can run until QA confirms that it does: every row's Precondition starts
「The test site runs a build with this feature (confirmed by QA)」. The KC plans the release for v6.1 (2027-01-28).

Tags: [KC: <section> #<row>] a row of the spec's tables (sections Entry and browsing 「入口與瀏覽」, Card actions
「卡片操作」, Adding files 「加檔」, URL 「網址」; boards `kc-1` – `kc-4` in `extracted/boards/`); [KC#<id>] one of
its answered questions; [KC: Creations …] the Creations spec the URL section points to; [KB: KP-…] product domain
knowledge (`knowledge.md`); [Req: REQ-…] the request ledger.
Figma: the spec's Figma links (Design jOfKmgHkh9D7P2YEkhQhN5 node 12002-61080; PM Cloud P2 nodes 6470-50068 and
6385-17793) were not read in this analysis and are not owed for it. Every on-screen text a row expects is quoted word
for word from the spec. Where the spec says 「as today」, the row compares with today's production site
(https://myedit.online), which keeps the old My Library until the release.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. The spec's mobile rules are out of this
table (R-049 – R-052). MUI is not part of this draft [Req: REQ-001].
Fixtures: a signed-in test account on demo; small test files of each media type named so that their names sort
plainly (letters only). Accounts and passwords are never written into the table.

## Entry and tabs
- R-001 [KC: Entry and browsing #1] The sidebar item 「Uploads」 opens the Uploads page with the tabs Image | Video | Audio, holding the same files as today's Uploaded Images / Videos / Audio folders of My Library.
- R-002 [KC: Entry and browsing #1] The page opens on the Image tab by default; opened from the Video Tools page it opens on the Video tab, and from the Audio Tools page on the Audio tab.
- R-003 [KC: URL #1] The tabs' addresses are …/cloud/uploads/image, …/cloud/uploads/video and …/cloud/uploads/audio, with the language segment following the site language.
- R-004 [KC: URL #2; KC: Creations 網址與連結 #2] Today's My Uploads links (bookmarks, old links: the Uploaded Images, Uploaded Videos, Uploaded Audio and Podcast Recordings folders) go to the matching Uploads tab (marked proposed in Figma; PM confirmed in the Creations spec, 2026-12-01).

## Cards
- R-005 [KC: Entry and browsing #2] Image cards have square thumbnails.
- R-006 [KC: Entry and browsing #2] Video cards have 16:9 thumbnails with the video's length.
- R-007 [KC: Entry and browsing #2] Audio cards show the name, the date, Play and Download.
- R-008 [KC: Entry and browsing #2] A card's name is the file name without its extension, and cards carry no format tag (Q-1).
- R-009 [KC: Entry and browsing #2] Scrolling loads more cards, with a loading indicator at the bottom of the list.

## Card actions (desktop)
- R-034 [KC: Card actions #1] Hovering a card shows a checkbox at its top left and More and pin at its top right, with More to the left of pin (Q-2).
- R-035 [KC: Card actions #1] The More menu holds the same items as today (production My Library, the same media folder).

## Pins
- R-010 [KC: Entry and browsing #3] Pinned files sit at the top in their own row (or rows), separated from the other files by a thin divider, with no 「Pinned」 text.
- R-011 [KC: Entry and browsing #3] Today's audio Favorite becomes a pin (Q-8).
- R-012 [KC: Entry and browsing #3] The Podcast Studio My Cloud Library panel uses pins too, and they are the same pins as this page (PM 2026-12-01; the panel's details are in another spec).

## Sort
- R-013 [KC: Entry and browsing #4] Sort offers, in this order, 「Uploaded (New-Old)」 (the default), 「Uploaded (Old-New)」, 「Alphabetical (A-Z)」 and 「Alphabetical (Z-A)」.
- R-014 [KC: Entry and browsing #4] Pinned and unpinned files are sorted separately, each by the chosen order.
- R-015 [KC: Entry and browsing #4] The chosen sort is remembered in the browser and shared by the three tabs.

## Search
- R-016 [KC: Entry and browsing #5] A search icon sits beside the Upload button; its field shows the placeholder 「Search uploads」.
- R-017 [KC: Entry and browsing #5] Typing filters the current tab by file name as the user types (Q-11).
- R-018 [KC: Entry and browsing #5] With no match the page shows 「No results found.」 and 「Please try a different search.」 (existing strings) and does not repeat the search text.
- R-019 [KC: Entry and browsing #5] The page has no tool tags (on the cards or as filters).
- R-020 [KC: Entry and browsing #5; KC#7d471a2f70ff] The search covers every file of the tab, including files not yet loaded by scrolling; a loading indicator shows until the results arrive, and the results load more on scroll, as in Creations.

## Empty tabs
- R-021 [KC: Entry and browsing #6] An empty Image tab shows only the line 「You don’t have any image uploads yet」, with no button (replacing Figma's 「No uploads yet」 with an Upload button; PM 2026-12-01).
- R-022 [KC: Entry and browsing #6] An empty Video tab shows only the line 「You don’t have any video uploads yet」, with no button.
- R-023 [KC: Entry and browsing #6] An empty Audio tab shows only the line 「You don’t have any audio uploads yet」, with no button (Q-3).

## Audio tags
- R-024 [KC: Entry and browsing #7] The Audio tab has the tags 「All」 (the default), 「Uploads」 and 「Recordings」; All lists both the user's own audio files and the recordings.
- R-025 [KC: Entry and browsing #7] No tag shows a count (All neither), and all three tags are always shown, also when a tag has no files.
- R-026 [KC: Entry and browsing #7] Recordings holds the files recorded in Podcast Studio (today's Podcast Recordings folder).
- R-027 [KC: Entry and browsing #8] An empty Recordings tag shows only the line 「You don’t have any recordings yet」, with no button.
- R-028 [KC: Entry and browsing #9] The recording browser limit stays as today: Podcast Studio supports desktop Chrome and Edge only. — NOT TESTABLE: an unchanged rule, and this table runs in desktop Chrome only (run-web.md).
- R-029 [KC: Entry and browsing #7] The designer may give recordings and other audio different cover icons. — NOT TESTABLE: a design option, not a rule the page must follow.

## What is saved to the page
- R-030 [KC: Entry and browsing #10] Files uploaded inside a project of Photo Editor, Video Editor, Podcast Studio or AI Video Storytelling are saved to Uploads, in their media type's tab.
- R-031 [KC: Entry and browsing #10] Files uploaded in any other tool are not saved to Uploads.
- R-032 [KC: Entry and browsing #10] The other rules for project files stay as today (for example what happens to a project after a file it uses is deleted). — NOT TESTABLE: states no change and gives no expected result.
- R-033 [KC: Entry and browsing #10; KC#c08274bc29f8] Music uploaded in the Podcast Studio music panel (its Uploads tab) is saved to Uploads, under the Audio tab's 「Uploads」 tag, and is also listed under All.

## Adding files: Upload button
- R-036 [KC: Adding files #1] Upload opens the system file picker, in which several files can be chosen.
- R-037 [KC: Adding files #1] Each uploaded file is saved to its media type's tab, and the current tab does not change.
- R-038 [KC: Adding files #1; KC#146eb55d24f0] Each batch shows the toast 「Your files have been uploaded.」 once when it completes, whatever tabs its files went to, without naming them; when the whole batch fails no toast shows (the failed files show the error dialog). Drag and drop behaves the same.
- R-040 [KC: Adding files #3] A file being uploaded sits after the pinned row and shows its progress; when done it becomes a normal card, newest first (Q-7).

## Adding files: drag and drop
- R-039 [KC: Adding files #2; KC#e69c50f8e6d3] Dragging one or more files anywhere on the page shows the mask 「Drop files here to upload」, and dropping them uploads them.

## Upload limits
- R-041 [KC: Adding files #4] The format, size and cloud-storage checks are the same as today's My Library upload (production).
- R-042 [KC: Adding files #4] Files that fail a check are skipped and the others go on; one dialog shows the first error only.
- R-043 [KC: Adding files #4] With the cloud storage full, today's storage-full dialog shows.
- R-044 [KC: Adding files #4; KC: Creations 入口與分頁 #1] The storage shown in the sidebar is updated after every upload and every delete, without a reload.
- R-045 [KC: Adding files #5; KC#6eec00eab535] One upload (picker or drag and drop, the same limit) takes at most 20 files; with more, only the first 20 are uploaded, the rest are skipped, and the existing error dialog shows 「You can upload up to 20 files at a time」 (Q-4).

## Leaving during an upload
- R-046 [KC: Adding files #6] Leaving while files are uploading, by the sidebar, the header or any MyEdit link, shows a dialog titled 「Leave this page?」 with the text 「Files are still uploading. If you leave now, files that haven’t finished uploading won’t be saved.」 and the buttons 「Cancel」 and 「Leave」 (Q-5, Q-6).
- R-047 [KC: Adding files #6; KB: KP-025, KP-026] 「Cancel」 keeps the page and its uploads as they were; 「Leave」 goes where the user clicked and cancels the files not yet uploaded, while files already finished stay saved.
- R-048 [KC: Adding files #7] Closing the tab or the browser during an upload shows no dialog of the page, and files not finished are not saved.

## Mobile web (out of this table)
- R-049 [KC: Entry and browsing #11] Mobile: Cloud › Uploads opens the page; the header holds Search, Upload (an icon) and Sort in the desktop order; Audio shows the three tags with no counts; audio cards are the desktop cards, smaller; the Recordings mobile limit stays. — NOT TESTABLE: this table is desktop Chrome (Q-12).
- R-050 [KC: Card actions #2] Mobile: checkbox, ⋯ and pin always show, in the desktop order; ⋯ opens a bottom sheet with today's content. — NOT TESTABLE: this table is desktop Chrome (Q-12).
- R-051 [KC: Adding files #8] Mobile: the Upload icon opens the phone's picker (photos or files), several files at once; no drag and drop; files in progress sit after the pins with a progress bar; formats, limits and errors as on desktop. — NOT TESTABLE: this table is desktop Chrome (Q-12).
- R-052 [KC: URL #1] Mobile uses the same addresses. — NOT TESTABLE: this table is desktop Chrome (Q-12).

## Product rules (domain knowledge, standing input 6)
From `library/myedit/knowledge/` (`knowledge.md` of this draft). They apply where the spec is silent; a value always
comes from the spec.
- R-053 [KB: KP-007, KP-008, KP-032] A file's progress starts at 0, never goes back and ends as a normal card (or an error); a card never shows as done before its file is.
- R-054 [KB: KP-009] Files cancelled by 「Leave」 are not reported as failed (no error dialog or failed card for them).
- R-055 [KB: KP-002, KP-006, KP-010] A rejected file gets its error dialog at once and never stays in progress; the page does not reload and the files already on it stay.
- R-056 [KB: KP-013, KP-069] An image whose EXIF orientation differs from its stored pixels shows upright on its card.
- R-057 [KB: KP-012, KP-014] An audio file downloaded with the card's Download plays the same audio as the card's Play, and its extension matches its format.
- R-058 [KB: KP-027] With no file uploading (none yet, or all finished), leaving by the sidebar or the header shows no leave dialog.
- R-059 [KB: KP-028, KP-052] At a 1280 × 720 window and at 150 % browser zoom the tabs, search, sort and Upload stay reachable (by scrolling if needed), and the chosen tab, sort and search text are kept.
- R-060 [KB: KP-029] Audio playing from a card stops when the user switches to another tab of the page.
- R-061 [KB: KP-031, KP-034, KP-068] After a reload, uploaded files are still on their tab, and each card's thumbnail, name and length belong to its file.
- R-062 [KB: KP-041] A signed-out visitor opening an Uploads address sees no account's files and is asked to sign in, or is sent where signed-out visitors go today (the S00 Guest decision, 「維持現狀」, was not read; Q-10).
- R-063 [KB: KP-044, KP-045] Every entry lands on the Uploads page of the same site (demo stays demo), and the sidebar item and page carry the same name, 「Uploads」.
- R-064 [KB: KP-050, KP-056] The pin control's look matches whether the file is pinned, the sort menu marks the chosen option, and hovered controls look different from normal.
- R-065 [KB: KP-051, KP-058] Opening the sort menu closes an open More menu and the reverse; the sort menu opens beside its button without covering it, with all four options visible.
- R-066 [KB: KP-053] Dragging files over the page and out again without dropping removes the mask, and nothing is uploaded.
- R-067 [KB: KP-060] A video length on a card never shows xx:60; 60 seconds carry to the minute.
- R-068 [KB: KP-074] The browser tab title on the three Uploads addresses is readable, never a string key, 「undefined」 or another page's title (the exact title is not specified).
- R-069 [KB: KP-067] The storage-full row records the plan and the used / total storage first; without a full account it is Blocked, never made by filling the account or deleting data.

### Domain rules
- Cited above: KP-002, KP-006, KP-010 (R-055); KP-007, KP-008, KP-032 (R-053); KP-009 (R-054); KP-012, KP-014 (R-057); KP-013, KP-069 (R-056); KP-025, KP-026 (R-047); KP-027 (R-058); KP-028, KP-052 (R-059); KP-029 (R-060); KP-031, KP-034, KP-068 (R-061); KP-041 (R-062); KP-044, KP-045 (R-063); KP-050, KP-056 (R-064); KP-051, KP-058 (R-065); KP-053 (R-066); KP-060 (R-067); KP-067 (R-069); KP-074 (R-068).
- KP-025 also names reloading and closing: the spec rules closing (R-048, no dialog) and is silent on reload (Q-5).
- n/a: KP-001 (no model choice); KP-003 (no prompt); KP-004, KP-005 (no numeric field or stepper); KP-011 (no job runs on a file of this page); KP-015, KP-016, KP-017 (no generated result); KP-018, KP-019, KP-020, KP-021 (no canvas or timeline); KP-022, KP-035, KP-066 (the page makes no project); KP-023 (no timeline or trim range); KP-024 (one page, no steps); KP-030 (no templates); KP-033 (nothing is saved twice: each upload is a new file); KP-036 (about generated images; full storage here is R-043); KP-037 (no model names); KP-039, KP-040, KP-043 (the page charges no credits); KP-042 (no trial); KP-046 (no route limited by device or browser on desktop Chrome; the recording limit is R-028); KP-047 (the spec names no nested submenu); KP-048 (Open in Editor is another spec, S06); KP-049 (not a MyEdit Agent skill); KP-054, KP-055, KP-057 (the spec does not say the page is a Light Mode page, and the Design was not read); KP-059 (the Audio tags filter, they do not scroll to a category); KP-061, KP-062, KP-063 (MUI is not part of this draft, REQ-001); KP-064 (this table runs in Chrome only); KP-070 (Download is today's behaviour, More menu unchanged; this spec defines no file name); KP-071, KP-072, KP-073, KP-075 (the page is not a tool and has no tool card).

## Open questions
- Q-1 [R-008] The spec says a card's 「name」 is the file name without its extension, listed after the Audio card; it does not say whether Image and Video cards show a name at all. Assumption: Image and Video cards show no name, and if one shows it has no extension and no format tag. TC-005 records what the cards show. Ask: PM.
- Q-2 [R-034] Hovering shows a checkbox, but the spec does not say what ticking one or more checkboxes offers (Select All, batch delete or download, a selection bar). Assumption: ticking selects the card and nothing else is checked. TC-015 records what a ticked checkbox shows; any batch action is recorded as Fail (question). Ask: PM.
- Q-3 [R-023, R-027] On the Audio tab the spec gives one line for an empty tab (「You don’t have any audio uploads yet」) and one for an empty Recordings tag, but not which line the All tag and the Uploads tag show when only one kind of audio exists. Assumption: All with no audio at all and the Uploads tag with no own audio show 「You don’t have any audio uploads yet」. TC-041, TC-042. Ask: PM.
- Q-4 [R-045] 「Only the first 20 are uploaded」: the spec does not say what 「first」 means (the order chosen in the picker, the name order the picker shows, or the drop order), nor whether files that fail a check count toward the 20. Assumption: the first 20 in the order the files are listed in the picker or dropped. TC-062, TC-063 record which file was skipped. Ask: RD.
- Q-5 [R-046] The leave dialog is ruled for the sidebar, the header and any MyEdit link, and closing the tab shows none; the spec is silent on the browser's Back button and on reloading the page during an upload (the team rule KP-025 asks first on reload). Assumption: Back shows the same dialog; reload shows no dialog of the page and acts like closing the tab (R-048). TC-070, TC-071 record what happens. Ask: PM.
- Q-6 [R-037, R-046] Switching between the Image, Video and Audio tabs changes the address (R-003); the spec does not say whether doing so during an upload counts as leaving. Assumption: no dialog, and the upload goes on. TC-072. Ask: PM.
- Q-7 [R-040] Files being uploaded 「sit after the pinned row」 and finished ones are 「newest first」; the spec does not say where they sit when the sort is Uploaded (Old-New) or alphabetical. Assumption: in progress right after the pinned row, and once done placed by the chosen sort. TC-054. Ask: PM.
- Q-8 [R-011] 「Today's audio Favorite becomes a pin」: the spec does not say whether audio files already marked Favorite before the release show as pinned afterwards. Assumption: they do. TC-021 (needs a Favorite set before the build reaches the site). Ask: PM.
- Q-9 [R-004] The old links that redirect are not listed by address, and for the Podcast Recordings folder link the spec does not say which Audio tag opens. Assumption: each folder's production address goes to its tab, and the Podcast Recordings link opens the Audio tab on 「Recordings」. TC-074 – TC-077. Ask: PM (RD for the addresses).
- Q-10 [R-062] What a signed-out visitor sees on an Uploads address is the S00 Guest decision (「維持現狀」), which was not part of this spec text. Assumption: as R-062. TC-081 records it. Ask: PM.
- Q-11 [R-017] The spec does not say whether a search on the Audio tab searches the selected tag only or the whole tab, nor whether the search text stays when the user switches tabs, nor whether matching ignores letter case. Assumption: the search filters what the selected tag shows, ignores case, and is cleared on a tab switch. TC-034 records each. Ask: PM.
- Q-12 [R-049 – R-052] The spec has mobile-web rules (Cloud › Uploads, always-visible card controls, the phone picker); this table is desktop Chrome, so they have no rows. Does QA want a mobile-web pass? No row: out of this desktop-Chrome table until QA asks for it. Ask: QA.

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 (this draft: desktop Chrome, rows wait for the build, no MUI) | R-001 – R-069 |

### Entry points
- primary: Sidebar › Uploads (Section 「Entry and tabs」; the full table). Source: KC Entry and browsing #1.
- Video Tools page › Sidebar › Uploads → Video tab (Section 「Entry › Video Tools page」, TC-078). Source: KC Entry and browsing #1.
- Audio Tools page › Sidebar › Uploads → Audio tab (Section 「Entry › Audio Tools page」, TC-079). Source: KC Entry and browsing #1.
- Address typed or bookmarked: …/cloud/uploads/<tab> (Section 「Entry › Address」, TC-080). Source: KC URL #1.
- Old My Uploads links (Section 「Old links」, TC-074 – TC-077). Source: KC URL #2, Creations 網址與連結 #2.
- Mobile Cloud › Uploads: out of this table (R-049, Q-12).
- Not entries of this page: the Video Editor and Photo Editor Uploads panels and the tools' 「Choose from MyEdit」 popup show the same files but are other specs' features (update-plan.md › Not added).

### Job states

| Job | Start / in progress | Success | Failure | Partial success | Cancel (Leave) | Leave and return | Done notice |
|---|---|---|---|---|---|---|---|
| Upload by picker | TC-051 | TC-049, TC-050 | TC-058, TC-059 | TC-060, TC-062 | TC-067 | TC-067 | TC-049 |
| Upload by drag and drop | TC-055 | TC-055, TC-056 | n/a (the spec states one rule for both ways, R-038, R-041; failures run from the picker) | TC-063 | n/a (the leave dialog is the same for any upload, R-046; checked on a picker upload) | n/a (as Cancel) | TC-055 |
| Search | TC-031 | TC-030 | n/a (the spec names no search error; no match is TC-032) | n/a (a search has no partial result) | n/a (no cancel control) | TC-034 | n/a (no notice) |
| Loading more on scroll | TC-010 | TC-010, TC-033 | n/a (spec silent) | n/a (spec silent) | n/a (no cancel control) | n/a (spec silent) | n/a (no notice) |

### Error classes

| Job | Format | Size | Storage full | Over 20 files | Several invalid |
|---|---|---|---|---|---|
| Upload by picker | TC-058 | TC-059 | TC-064 | TC-062 | TC-060 |
| Upload by drag and drop | n/a (same check as the picker, R-041) | n/a (same check as the picker, R-041) | n/a (same check as the picker, R-041) | TC-063 | n/a (same rule as the picker, R-042) |

### Exit × stage

| Stage | Sidebar | Header | Browser Back | Reload | Close tab | Switch Image / Video / Audio |
|---|---|---|---|---|---|---|
| No file uploading yet | TC-073 | TC-073 | n/a (no upload; nothing to lose, KP-027) | n/a (no upload; nothing to lose, KP-027) | n/a (no upload; nothing to lose) | TC-002 |
| Files uploading | TC-065, TC-066, TC-067 | TC-068 | TC-070 | TC-071 | TC-069 | TC-072 |
| All files finished | TC-073 | TC-073 | n/a (nothing uploading; same as the sidebar, KP-027) | TC-052 | n/a (nothing uploading) | TC-050 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | The tabs hold the same files as today's Uploaded folders | Files placed in the Uploaded folders on production before the build are found on the new tabs | TC-001 |
| R-003 | The language segment follows the site language | The address read after the site language is changed | TC-003 |
| R-004 | Old folder links redirect, not only the new addresses work | The production folder address opened on demo and the address it ends at | TC-074, TC-075, TC-076, TC-077 |
| R-013 | 「Uploaded (New-Old)」 is the default with no choice made | A Chrome profile that has never opened the page | TC-022 |
| R-016 | The placeholder shows only while the field is empty | The field read before anything is typed | TC-029 |
| R-015 | The sort is kept in the browser, not the account | Reload, a new window of the same Chrome profile, and another Chrome profile signed in to the same account | TC-026, TC-027 |
| R-020 | Files not loaded by scrolling are searched too | A search for the oldest file before scrolling | TC-031 |
| R-021 | No button in the empty state | The empty tab's content read in full | TC-039 |
| R-022 | No button in the empty state | The empty tab's content read in full | TC-040 |
| R-023 | No button in the empty state | The empty tab's content read in full | TC-041, TC-042 |
| R-024 | All lists both kinds of audio | All compared with the Uploads and Recordings tags | TC-036 |
| R-030 | The four projects save their files to the page | The file found on the page after the upload in each project | TC-043, TC-044, TC-045, TC-046 |
| R-031 | Other tools do not save | The page and its count of files before and after the upload in another tool | TC-048 |
| R-033 | Music-panel files go to the Uploads tag | The Audio tab's tags after the music-panel upload | TC-047 |
| R-036 | The picker takes several files | Several files chosen at once in the picker | TC-049 |
| R-037 | Each file goes to its own tab while the tab stays | The current tab after the batch, then each tab's new cards | TC-050, TC-056 |
| R-038 | One toast per batch, none for an all-failed batch | The toasts counted during the batch; a batch of only invalid files | TC-049, TC-058 |
| R-039 | The dropped files are really saved | The cards after the drop, then a reload | TC-055 |
| R-040 | In-progress cards sit after the pins | The card's place with a pinned file present | TC-051, TC-054 |
| R-041 | The checks are today's | The same file tried on production My Library first | TC-058, TC-059 |
| R-042 | Skipped files are not saved and the rest are | Each file looked for on its tab after the batch | TC-060 |
| R-043 | Nothing is saved when storage is full | The tab after closing the dialog | TC-064 |
| R-044 | The storage figure changes without a reload | The sidebar storage read before and after, no reload | TC-014, TC-053 |
| R-045 | Only 20 of 21 are saved | The tab's new cards counted and the skipped file looked for | TC-062, TC-063 |
| R-046 | The dialog appears only while files upload | The same exits taken with no file uploading | TC-065, TC-068, TC-073 |
| R-047 | Leave cancels unfinished files and keeps finished ones | The page reopened after Leave, its cards counted | TC-067 |
| R-048 | Unfinished files are not saved after closing | The page reopened in a new tab | TC-069 |
| R-053 | Progress never goes back | A screen recording of the in-progress card | TC-051 |
| R-054 | Cancelled files are not reported as failed | The page after Leave and return: no error dialog or failed card | TC-067 |
| R-055 | The page does not reload and other cards stay | The address and the cards after the error dialog | TC-058 |
| R-058 | No dialog when nothing is uploading, before or after an upload | The sidebar and header exits taken in both states | TC-073 |
| R-059 | Tab, sort and search text survive a resize and zoom | The three read after each change | TC-082 |
| R-061 | The files are saved, not only shown | A reload | TC-052 |
| R-062 | No account's files show signed out | The page content signed out | TC-081 |
| R-063 | The entry stays on demo | The address after each entry | TC-001, TC-078, TC-079 |
| R-068 | Every address has its own readable title | The title read on each of the three tabs | TC-004 |
| R-066 | Nothing is uploaded when the drag leaves | The tab's cards after the drag leaves | TC-057 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-002 | Opened from the sidebar elsewhere: Image tab | TC-001 |
| R-002 | Opened from the Video Tools page: Video tab | TC-078 |
| R-002 | Opened from the Audio Tools page: Audio tab | TC-079 |
| R-003 | Image address | TC-001 |
| R-003 | Video and Audio addresses | TC-002, TC-080 |
| R-003 | Another site language: its language segment | TC-003 |
| R-004 | Uploaded Images link | TC-074 |
| R-004 | Uploaded Videos link | TC-075 |
| R-004 | Uploaded Audio link | TC-076 |
| R-004 | Podcast Recordings link | TC-077 |
| R-010 | Image tab | TC-016, TC-018, TC-019 |
| R-010 | Video tab | TC-017 |
| R-010 | Audio tab | TC-020 |
| R-013 | Sort=Uploaded (New-Old) | TC-022 |
| R-013 | Sort=Uploaded (Old-New) | TC-023 |
| R-013 | Sort=Alphabetical (A-Z) | TC-024 |
| R-013 | Sort=Alphabetical (Z-A) | TC-025 |
| R-030 | Photo Editor project | TC-043 |
| R-030 | Video Editor project | TC-044 |
| R-030 | Podcast Studio project | TC-045 |
| R-030 | AI Video Storytelling project | TC-046 |
| R-045 | Picker | TC-062 |
| R-045 | Drag and drop | TC-063 |
| R-046 | Sidebar | TC-065 |
| R-046 | Header | TC-068 |
