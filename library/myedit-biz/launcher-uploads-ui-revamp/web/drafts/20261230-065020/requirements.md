# Launcher: 'Uploads' UI Revamp — requirements (web)
Spec: kc-launcher-uploads-ui-revamp-20261230-b91f0d0.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/launcher-uploads-ui-revamp.md`, PM Christine Lin, ready_for_rd, updated 2026-12-08, Jira MB-479,
version b91f0d0, read 2026-12-30 with get_document on cl-knowledge-center-myedit-biz). Text-only spec set `specs/2026-12-30`.

**The rows wait for the build (REQ-002).** RD has only just started: the test site https://business-demo.myedit.online has
no build with this feature yet (the KC lists it as not live, planned for v2.1 on 2027-01-28). Every row's Precondition
starts with 「The test site runs a build with this feature (confirmed by QA)」; until QA confirms such a build, every row is
recorded Not run.

Tags: [KC 5.x#n] a numbered row of the spec's section 5.1 Entry and Browsing, 5.2 Card Actions and Preview or 5.3 Adding
Files; [KC Diff n] an item of 「Different from MyEdit」; [KC Scope] the Scope table; [KC Q1] the spec's own Open Questions
(all on board `kc-spec`); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is no Design yet (front matter: design pending, icon pending, UJ) and the spec's Figma links were not
read (REQ-004): every row is PM-only (Notes 「PM-only: no Design frame yet」, coverage pass 7) and quotes only strings
the spec gives. Where the spec says 「today's」 dialog (delete confirmations, error dialog, storage-full dialog, small-screen
mask) without quoting it, rows check that the dialog appears, never its words.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. MUI: not part of this draft
(REQ-003).

Test data the rows name (set up by QA on the test site; no account names or addresses are kept here):
- **Account U**: signed in, with uploads in all three tabs: in each tab more files than the first load shows, file names
  that differ in their first letter, files uploaded on different days, and at least one video used in a Video Editor project.
- **Account E**: signed in, no uploads in any tab.
- **Account F**: signed in, cloud storage full.
- **Account V**: signed in, with audio files marked favourite in the My Uploads dialog before the build with this feature.
- **Files**: JPG / PNG images, an MP4 video (one large enough that its upload takes over 10 s), an MP3 audio file; a
  .txt and a .zip file as files of a format no tab takes.

## Entry and tabs
- R-001 [KC 5.1#1; KC Diff 1] Clicking 「Uploads」 in the Launcher sidebar opens the Uploads page, a full page that replaces the My Uploads dialog.
- R-002 [KC 5.1#1] The page has the tabs 「Image」 | 「Video」 | 「Audio」, in that order.
- R-003 [KC 5.1#1] The default tab is 「Image」.
- R-004 [KC 5.1#9] Each tab has today's Business Uploads URL: …/uploads/image, …/uploads/video, …/uploads/audio.
- R-005 [KC 5.1#9] Opening a tab's URL directly opens the Uploads page on that tab.
- R-006 [KC 5.1#9] The language part of the URL follows the site language.
- R-007 [KC 5.1#9] No old URLs need redirecting (PM confirmed 2026-12-02). — NOT TESTABLE: it states there is no redirect to build; R-005 checks the kept URLs.
- R-008 [KC 5.1#7; KC Diff 3] The 「Audio」 tab has no Uploads / Recordings tags.

## Cards
- R-009 [KC 5.1#2] Image cards are square thumbnails.
- R-010 [KC 5.1#2] Video cards are 16:9 thumbnails with the video's duration.
- R-011 [KC 5.1#2] Audio cards show the name, the date, play and Download.
- R-012 [KC 5.1#2] Names show the file name without the extension (Q-3).
- R-013 [KC 5.1#2] More files load as the user scrolls, with a loading indicator at the bottom of the list.

## Pinning
- R-014 [KC 5.1#3; KC 5.2#1] Clicking a card's pin pins the upload: pinned uploads get their own row at the top, with a thin divider before the other files, and no 「Pinned」 label.
- R-015 [KC 5.1#3] When the pinned uploads fill more than one row, they take their own rows at the top, and the other files follow the divider.
- R-016 [KC 5.1#3] Clicking the pin of a pinned upload unpins it, and it goes back among the other files (Q-4).
- R-017 [KC 5.1#3] Pins are kept: after a reload the pinned uploads are still pinned (Q-4).
- R-018 [KC 5.1#3] Audio files that were favourites before this feature are pinned uploads on the 「Audio」 tab.

## Sorting
- R-019 [KC 5.1#4] The sort menu offers 「Uploaded (New-Old)」, 「Uploaded (Old-New)」, 「Alphabetical (A-Z)」, 「Alphabetical (Z-A)」.
- R-020 [KC 5.1#4] 「Uploaded (New-Old)」 is the default.
- R-021 [KC 5.1#4] Each option orders the cards: 「Uploaded (New-Old)」 newest upload first, 「Uploaded (Old-New)」 oldest first, 「Alphabetical (A-Z)」 by name A to Z, 「Alphabetical (Z-A)」 by name Z to A.
- R-022 [KC 5.1#4] Pinned and unpinned files are sorted separately: the pinned files stay at the top, each group in the chosen order.
- R-023 [KC 5.1#4] The sort choice is remembered per browser (Q-8).

## Page search
- R-024 [KC 5.1#5] A search icon sits next to 「Upload」; the search field it opens has the placeholder "Search uploads".
- R-025 [KC 5.1#5] Search filters the current tab by file name: only files of the current tab whose name matches are shown (Q-10).
- R-026 [KC 5.1#5] With no match the page shows "No results found." with the hint "Please try a different search.", and the search text is not repeated in the message.
- R-027 [KC 5.1#5] Search covers every file in the tab, including files not loaded by scrolling yet.
- R-028 [KC 5.1#5] A loading state shows until the search results arrive.
- R-029 [KC 5.1#5] More search results still load while scrolling.
- R-030 [KC 5.1#5] Uploads have no tool tags.

## Empty tabs
- R-031 [KC 5.1#6] An empty 「Image」 tab shows one line of text only, "You don't have any image uploads yet", and no button.
- R-032 [KC 5.1#6] An empty 「Video」 tab shows one line of text only, "You don't have any video uploads yet", and no button.
- R-033 [KC 5.1#6] An empty 「Audio」 tab shows one line of text only, "You don't have any audio uploads yet", and no button.
- R-034 [KC 5.1#6] On an empty tab, 「Upload」 is still at the top of the page.

## Card hover and More
- R-035 [KC 5.2#1] Hovering a card shows its checkbox at the top left, and More and the pin at the top right, More to the left of the pin.
- R-036 [KC 5.2#1] The checkbox shown on hover can be ticked (what a ticked card is for is not stated: Q-5).
- R-037 [KC 5.2#2] More on an image or a video card lists 「Rename」, 「Open in Editor」, 「Download」 and 「Delete」.
- R-038 [KC 5.2#2] More on an audio card lists 「Rename」 and 「Delete」 only, with no 「Download」.
- R-039 [KC 5.1#2; KC 5.2#2] 「Download」 on the audio card downloads the audio file.
- R-040 [KC 5.2#2; KC Diff 2] Image uploads can be renamed: after 「Rename」 the card shows the new name (Q-14).
- R-041 [KC 5.2#2] Video and audio uploads can be renamed, as today (Q-14).
- R-042 [KC 5.2#2] 「Open in Editor」 (B06) opens the upload in an editor (Q-6).
- R-043 [KC 5.2#2] 「Download」 in More downloads the file.

## Preview
- R-044 [KC 5.2#3] Clicking an image or video card opens the preview with the file name, the resolution or duration, the date and time, and 「Download」 and 「Delete」 (Q-7).
- R-045 [KC 5.2#2; KC Diff 2] Image uploads can be previewed.
- R-046 [KC 5.2#3] 「Download」 in the preview downloads the file.
- R-047 [KC 5.2#3; KC 5.2#4] 「Delete」 in the preview deletes the file after today's confirmations (once for an image, twice for a video).
- R-048 [KC 5.2#3] An audio file plays on its card; no preview opens for it (Q-7).

## Delete
- R-049 [KC 5.2#4] Deleting an image asks for confirmation once; confirming removes the card, cancelling keeps it.
- R-050 [KC 5.2#4] Deleting an audio file asks for confirmation once; confirming removes the card, cancelling keeps it.
- R-051 [KC 5.2#4] Deleting a video asks twice; the first warning says "The video will be deleted from all projects where it's used."; only the second confirmation deletes it, and cancelling either keeps it (Q-12).
- R-052 [KC 5.2#4] A deleted video is deleted from all projects where it is used.

## Upload
- R-053 [KC 5.3#1] 「Upload」 opens the system file picker, where several files can be picked.
- R-054 [KC 5.3#1] Each uploaded file is saved to the tab of its media type.
- R-055 [KC 5.3#1] The page stays on the current tab during and after the upload.
- R-056 [KC 5.3#1] When a batch finishes uploading, one general toast shows: "Your files have been uploaded." (Q-17).
- R-057 [KC 5.3#1] The toast does not say which tab the files went to.
- R-058 [KC 5.3#1] If every file in the batch fails, no toast shows, and the failed files show the error dialog of 5.3 row 4.
- R-059 [KC 5.3#3] Files being uploaded appear right after the pinned files with a progress indicator, then turn into normal cards (Q-15).
- R-060 [Rule 2: wait thresholds] While a file uploads, its progress indicator keeps moving: no stretch longer than 10 s with nothing moving.

## Drag & drop
- R-061 [KC 5.3#2] Dragging files anywhere over the page shows the overlay "Drop files here to upload".
- R-062 [KC 5.3#1; KC 5.3#2] Dropping files uploads them as 「Upload」 does: each to its media type's tab, the page stays on the current tab, one toast per batch, no toast when every file fails.

## Limits and storage
- R-063 [KC 5.3#4] Uploads use the same formats, size limits and storage checks as today's My Uploads: invalid files are skipped and the rest continue (Q-9).
- R-064 [KC 5.3#4] Only one error dialog shows for a batch, with the first error.
- R-065 [KC 5.3#4] When storage is full, today's storage-full dialog appears.
- R-066 [KC 5.3#4] The storage meter updates after every upload and every delete (Q-9).

## Leaving while uploading
- R-067 [KC 5.3#5] Leaving through the sidebar, the menus or any link inside MyEdit Business while files are uploading shows "Leave this page?" / "Files are still uploading. If you leave now, files that haven't finished uploading won't be saved." with 「Cancel」 and 「Leave」 (Q-11).
- R-068 [KC 5.3#5] 「Cancel」 stays on the page and the upload goes on.
- R-069 [KC 5.3#5] 「Leave」 leaves and cancels the unfinished files: they are not saved, while files that finished before are kept.
- R-070 [KC 5.3#5] With no upload running, leaving shows no such dialog.
- R-071 [KC 5.3#6] Closing the tab or the browser while uploading shows no dialog, and the unfinished files are not saved.

## Which files are saved here
- R-072 [KC 5.1#8] Files uploaded inside a Photo Editor project are saved to Uploads, as today.
- R-073 [KC 5.1#8] Files uploaded inside a Video Editor project are saved to Uploads, as today.
- R-074 [KC 5.1#8; KC Diff 4] A result opened with 「Open in Editor」 is not copied to Uploads; only the new project uses it.
- R-075 [KC 5.1#8] AI Marketing Advisor product photos and AI Marketing Video media keep today's behaviour; this spec does not change where they are saved. — NOT TESTABLE: the spec states no change and does not say where they are saved today.

## Small screens
- R-076 [KC Scope] On a desktop window below 1200 px wide, today's small-screen mask is shown over the Uploads page; at 1440 px no mask is shown (Q-13).
- R-077 [KC Scope; KC Diff 5] On phones and tablets today's small-screen mask is shown: there is no mobile version.

## Open questions
- Q-1 [Req: REQ-004] The spec's Figma boards (B05 7416-112159, B00 7416-104349) were not read, and the Design is still pending (UJ, icon pending): layout, icons and any string the Figma adds are unchecked; rows quote the KC text only. Assumption: the KC text is complete for behaviour; every row is re-checked when the Design is read. No row: no row can observe an unread board.
- Q-2 [KC Q1] Maximum number of files per upload (picker and drag & drop) is not decided: the spec waits for the MyEdit RD answer (#6eec00eab535). Assumption: none; no batch row goes past 3 files. No row: without the number no batch size can reach the limit.
- Q-3 Cards: the spec says 「Names show the file name without the extension」 right after the audio card, but does not say whether image and video cards show a name at all (the Uploads panels of other v2.1 specs show no names under thumbnails). Assumption: the audio card's name has no extension; whether image and video cards show a name, and with or without the extension, is recorded. R-009, R-010, R-012; TC-006, TC-007, TC-009.
- Q-4 Pinning: the spec does not say how a file is unpinned or whether pins are kept. Assumption: clicking the pin of a pinned upload unpins it, and pins are kept after a reload and on another sign-in. R-016, R-017; TC-017, TC-018.
- Q-5 The hover checkbox (top left) is drawn, but the spec does not say what ticking it does (multi-select and batch download are another v2.1 spec, 「Creations, Uploads: Enable Multi-select and Batch Download」). Assumption: the checkbox can be ticked; what the page does then is recorded, not judged. R-036; TC-046.
- Q-6 「Open in Editor」 (B06) on an upload: the spec does not say which editor opens for an image and for a video, nor whether the file is copied anywhere. Assumption: an editor opens with the file in it; which editor is recorded. R-042; TC-055, TC-056.
- Q-7 Preview: 「resolution or duration」 does not say which one an image and a video show (or both for a video), how the preview is closed, nor what shows after 「Delete」 in the preview; for audio, 「plays on the card」 does not say how it is paused. Assumption: an image shows its resolution, a video its duration; closing and pausing are recorded. R-044, R-047, R-048; TC-059, TC-060, TC-062, TC-063, TC-064.
- Q-8 Sorting: 「remembered per browser」 does not say whether one choice applies to all three tabs or each tab keeps its own. Assumption: the choice is kept after a reload in the same browser; whether it carries to the other tabs is recorded. R-023; TC-026, TC-028.
- Q-9 Limits and storage: the spec keeps 「today's My Uploads」 formats, size limits and storage checks, but today's Uploads page has no upload of its own (KC code-derived page doc), so the formats and size limits for each tab are not stated anywhere a tester can check; nor is which file's error counts as 「the first」, nor where the 「storage meter」 is. Assumption: a .txt or .zip file is invalid for every tab; the first error is the first invalid file in the batch; the meter is the Launcher sidebar's storage meter; the size-limit row waits for the numbers. R-063, R-064, R-066; TC-085, TC-089, TC-073, TC-080.
- Q-10 Search: the spec does not say whether part of a name or a different letter case matches, what clearing the search does, or whether the search text stays when switching tabs. Assumption: the full file name matches; part of a name, letter case and clearing are recorded. R-025; TC-030, TC-037.
- Q-11 Leaving while uploading: the spec names the sidebar, the menus and links inside MyEdit Business, and closing the tab or browser, but not switching between the Image / Video / Audio tabs, the browser's Back button or a reload. Assumption: switching tabs inside the page is not leaving (no dialog, the upload goes on); Back and reload are recorded. R-067; TC-097, TC-098.
- Q-12 Delete: the spec says today's confirmations stay, twice for a video with the warning "The video will be deleted from all projects where it's used.". The KC code-derived page doc (未經人確認) says today's Uploads page confirms a single video delete once with no such warning; that warning was only in the old My Uploads dialog. Assumption: the spec wins: two confirmations with the warning first. R-051; TC-069, TC-070, TC-071.
- Q-13 Small screens: the spec says the mask shows 「below 1200 px wide」, while the KC code-derived mask rule says 1200 px or less. Assumption: 1199 px shows the mask and 1440 px does not; 1200 px exactly is recorded. R-076; TC-103, TC-104, TC-105.
- Q-14 Rename: the spec does not say how a new name is entered and confirmed (inline or in a dialog), whether the extension is kept, or what an empty, very long or duplicate name does. Assumption: the new name shows on the card and in the preview; the rest is recorded. R-040, R-041; TC-051, TC-052, TC-053, TC-054.
- Q-15 Uploading cards: the spec says they appear right after the pinned files, but not where a file going to another tab shows its progress, nor where the finished card goes when the sort is not 「Uploaded (New-Old)」. Assumption: uploading cards show at the start of the unpinned files of the current tab; the other tabs are recorded. R-059; TC-078, TC-079.
- Q-16 Rows that need a file over today's size limit (TC-089) wait for the numbers of Q-9. No row of its own: TC-089 names it.
- Q-17 A batch where some files fail and others upload: the spec says one error dialog shows and no toast only when every file fails; it does not say whether the toast also shows for the files that uploaded. Assumption: both show: the error dialog with the first error and the toast "Your files have been uploaded.". R-056, R-064; TC-085.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Only the approved spec sets Expected Results; the
code-derived documents (「未經人確認」) only point at what the spec leaves unsaid (Q-9, Q-12, Q-13).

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
| REQ-001 | this draft (all requirements); Open questions for every gap |
| REQ-002 | header note; every row's Precondition |
| REQ-003 | MUI not part of the draft: no MUI section (update-plan › Not added) |
| REQ-004 | Q-1 (Figma not read) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Upload (picker) | TC-078 | TC-075, TC-076 | TC-085, TC-087, TC-088 | n/a (spec silent) | TC-092, TC-096 | TC-078 | TC-075 |
| Upload (drag & drop) | TC-083 | TC-083 | TC-084 | n/a (spec silent) | n/a (spec: same as the picker, checked in TC-092) | n/a (same progress cards as the picker, TC-078) | TC-083 |
| Load more on scroll | TC-010 | TC-010, TC-011, TC-012 | n/a (spec silent) | n/a (spec silent) | n/a (nothing runs on) | n/a (spec silent) | n/a (no notice) |
| Search | TC-034 | TC-030, TC-033 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-034 | n/a (no notice) |
| Delete | n/a (spec silent) | TC-065, TC-067, TC-069 | n/a (spec silent) | n/a (spec silent) | n/a (instant) | n/a (spec silent) | n/a (spec silent) |
| Rename | n/a (spec silent) | TC-051, TC-052, TC-053 | n/a (spec silent: Q-14) | n/a (spec silent) | n/a (instant) | n/a (spec silent) | n/a (spec silent) |
| Download | n/a (spec silent) | TC-050, TC-057, TC-058, TC-061 | n/a (spec silent) | n/a (spec silent) | n/a (browser download) | n/a (spec silent) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure causes it lists.

| Job | Invalid format | Over the size limit | Storage full | Every file fails |
|---|---|---|---|---|
| Upload (picker) | TC-085 | TC-089 | TC-088 | TC-087 |
| Upload (drag & drop) | TC-084 | n/a (spec: same checks as the picker, TC-089) | n/a (spec: same checks as the picker, TC-088) | TC-084 |

### Exit × stage
Coverage pass 8: every way out the spec names × whether files are uploading.

| Stage | Sidebar | Top menu | Other link in MyEdit Business | Close tab or browser | Switch Image / Video / Audio tab | Browser Back or reload |
|---|---|---|---|---|---|---|
| Files uploading | TC-090, TC-091, TC-092 | TC-093 | TC-094 | TC-096 | TC-097 | TC-098 |
| No upload running | TC-095 | n/a (same rule as TC-095: no dialog without an upload) | n/a (same rule as TC-095) | n/a (spec silent) | TC-002 | n/a (spec silent) |

Dialog answers (pass 8, each answer of each dialog the page opens): Leave dialog 「Cancel」 TC-091, 「Leave」 TC-092; image
delete confirm TC-065, cancel TC-066; audio confirm TC-067, cancel TC-068; video first and second confirm TC-069, cancel
at the first TC-070, at the second TC-071; error dialog and storage-full dialog: how they close is today's behaviour,
recorded in TC-085 and TC-088; preview close: Q-7, TC-059.

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | the page replaces the dialog | no dialog over the Launcher, the URL changes to …/uploads/image | TC-001 |
| R-004 | each tab keeps today's Business URL | the address bar on each tab | TC-002 |
| R-005 | the URL alone picks the tab | a fresh browser tab opened with only the URL | TC-003 |
| R-008 | no recordings list is reachable | no Recordings tag on 「Audio」 | TC-005 |
| R-014 | the pin is stored for the upload | the order after the click and after a reload | TC-013, TC-014, TC-015, TC-018 |
| R-015 | pinned files keep rows of their own | where the rows break around the divider | TC-016 |
| R-016 | an unpinned file goes back to its sorted place | the file's position among the others | TC-017 |
| R-017 | pins are stored, not only on screen | the tabs after a reload | TC-018 |
| R-019 | the same four options on every tab | the sort menu on each tab | TC-020, TC-028 |
| R-020 | the default holds when no choice is stored | a Chrome profile that never chose | TC-020, TC-027 |
| R-021 | 「Uploaded」 orders by upload time | files uploaded on different days | TC-021, TC-022 |
| R-024 | the search is for this page's uploads | the placeholder | TC-029 |
| R-030 | uploads carry no tool data | no tool tags on any tab | TC-036 |
| R-031 | the empty text depends on having no image uploads | Account E | TC-040 |
| R-032 | the empty text depends on having no video uploads | Account E | TC-041 |
| R-033 | the empty text depends on having no audio uploads | Account E | TC-042 |
| R-034 | 「Upload」 stays reachable with nothing listed | 「Upload」 at the top of each empty tab | TC-040, TC-041, TC-042 |
| R-040 | the new image name is stored | the name after a reload | TC-051 |
| R-041 | the new video or audio name is stored | the name after a reload | TC-052, TC-053 |
| R-042 | the editor gets the uploaded file itself | the file shown in the editor | TC-055, TC-056 |
| R-045 | image previews are new (today images can only be deleted) | the preview opening for an image | TC-059 |
| R-053 | several files go in one batch | selecting several files in the picker | TC-074, TC-075 |
| R-054 | the media type, not the current tab, picks where a file goes | the other tabs after a mixed batch | TC-076, TC-077, TC-107 |
| R-056 | one toast per batch, not per file | the number of toasts for a batch of two or three files | TC-075, TC-076 |
| R-059 | the progress follows the real upload | the card turning normal when the upload ends | TC-078 |
| R-060 | the upload never looks stalled | screen recording of the whole upload | TC-078 |
| R-061 | the overlay shows wherever the files are dragged | several places on the page | TC-081 |
| R-062 | dropped files are routed like picked ones | the other tabs after the drop | TC-083, TC-084 |
| R-063 | invalid files are skipped and the rest still upload | the valid file's card | TC-085, TC-089 |
| R-066 | the meter follows the stored total | the meter before and after, without a reload | TC-073, TC-080 |
| R-068 | the dialog does not stop the upload | the finished card after 「Cancel」 | TC-091 |
| R-070 | the dialog depends on an upload running | leaving after every upload finished | TC-095 |
| R-072 | Photo Editor uploads are stored in the account's Uploads | 「Image」 after the editor upload | TC-099 |
| R-073 | Video Editor uploads are stored in the account's Uploads | 「Video」 and 「Audio」 after the editor uploads | TC-100, TC-101 |
| R-076 | the mask depends on the window width on a desktop | resizing the desktop window | TC-103, TC-104, TC-105 |
| R-018 | favourites set in the old dialog are carried over as pins | Account V's Audio tab on the first visit | TC-019 |
| R-022 | the pinned group is never mixed into the sorted unpinned files | pinned files whose names would sort among the others | TC-025 |
| R-023 | 「per browser」: another browser profile keeps its own choice | a second Chrome profile signed in to the same account | TC-027 |
| R-025 | only the current tab is searched | a name that exists only on another tab | TC-031 |
| R-027 | the search reaches files not loaded yet | the oldest file's name searched before scrolling | TC-033 |
| R-052 | the video leaves every project that used it | the Video Editor project reopened after the delete | TC-072 |
| R-055 | an upload going to another tab does not switch the tab | the URL and the selected tab after the batch | TC-076, TC-077, TC-107 |
| R-057 | the toast names no tab | the toast's whole text | TC-076 |
| R-069 | files that finished before 「Leave」 are kept | the tabs' contents after leaving | TC-092 |
| R-074 | an opened result is not copied to Uploads | the Uploads tabs' counts before and after | TC-102 |

### Variants
Coverage pass 10: one line per tab, sort option, exit or entry the rule names. Tab is the room a rule holds in, not a
setting chosen with the sort (see Combinations).

| Requirement | Variant | Rows |
|---|---|---|
| R-013 | Tab=Image | TC-010 |
| R-013 | Tab=Video | TC-011 |
| R-013 | Tab=Audio | TC-012 |
| R-014 | Tab=Image | TC-013 |
| R-014 | Tab=Video | TC-014 |
| R-014 | Tab=Audio | TC-015 |
| R-021 | Sort=Uploaded (New-Old) | TC-021 |
| R-021 | Sort=Uploaded (Old-New) | TC-022 |
| R-021 | Sort=Alphabetical (A-Z) | TC-023 |
| R-021 | Sort=Alphabetical (Z-A) | TC-024 |
| R-025 | Tab=Image | TC-030 |
| R-025 | Tab=Video | TC-038 |
| R-025 | Tab=Audio | TC-039 |
| R-035 | Tab=Image | TC-043 |
| R-035 | Tab=Video | TC-044 |
| R-035 | Tab=Audio | TC-045 |
| R-037 | Tab=Image | TC-047 |
| R-037 | Tab=Video | TC-048 |
| R-041 | Tab=Video | TC-052 |
| R-041 | Tab=Audio | TC-053 |
| R-042 | Tab=Image | TC-055 |
| R-042 | Tab=Video | TC-056 |
| R-043 | Tab=Image | TC-057 |
| R-043 | Tab=Video | TC-058 |
| R-044 | Tab=Image | TC-059 |
| R-044 | Tab=Video | TC-060 |
| R-047 | Tab=Image | TC-062 |
| R-047 | Tab=Video | TC-063 |
| R-055 | Tab=Image | TC-076 |
| R-055 | Tab=Audio | TC-077 |
| R-055 | Tab=Video | TC-107 |
| R-067 | Exit=Sidebar | TC-090 |
| R-067 | Exit=Top menu | TC-093 |
| R-067 | Exit=Other link | TC-094 |
| R-073 | Media=Video | TC-100 |
| R-073 | Media=Audio | TC-101 |
| R-076 | Width=1199 px | TC-103 |
| R-076 | Width=1440 px | TC-104 |
| R-076 | Width=1200 px | TC-105 |

### Combinations
Sort is the only setting the user chooses; its four values are the Variants rows TC-021 – TC-024, so there is no cross product.
- Not combined: Tab, Exit, Media, Width (the room a rule holds in, the way out, the media type and the window: none is a setting chosen with the sort)

### Entry points
Coverage pass 12. The primary entry is the sidebar's 「Uploads」 (TC-001); the full table runs from it. The tab URLs
opened directly are the only other entry the spec names: TC-003 lands on each tab and reads it; every control there is
the same page, pressed by the rows above. Entries other v2.1 specs add (global search's Uploads group, the editors'
Uploads panels, the Choose from Cloud popup) belong to those features' tables.
