# Creations, Uploads: Enable Multi-select and Batch Download — requirements (web)
Spec: kc-creations-uploads-multi-select-batch-download-20261229-c3d2e88.md (the Knowledge Center spec
`myedit/features/creations-uploads-multi-select-batch-download.md`, version token c3d2e882d142a33f4581373f5257ac5b86e78bab,
PM Christine Lin, ready_for_rd, updated 2026-12-02 with answers to 2026-12-28, Jira ME-438, MyEdit Cloud P2 S12),
read 2026-12-29 through cl-knowledge-center-myedit (read-only).

**Rows wait for the build.** RD started development on 2026-12-29; the test site https://demo.myedit.online has no
build with this feature yet (KC: not live, planned for v6.1 on 2027-01-28, Alpha 2027-01-12). No row can run until QA
confirms a build with it; every row's Precondition starts with "The test site runs a build with this feature
(confirmed by QA)" (its item 1, then the numbered items 2, 3 …).

Text spec: the spec is a Markdown document, not a PDF or Figma export. Its clauses are kept one per line in
`specs/2026-12-29/extracted/boards/kc-*.md` and traced in `annotation-trace.json`. Figma links (S12 node 6507-21154,
the Design file node 11451-210486, S00 index) were not read in this run and are not owed by it; on-screen texts come
word for word from the spec. Layout, look and any text the spec does not quote are not asserted.

Tags: [KC 12.1-n] / [KC BD-n] / [KC 12.2-n] the spec clause (board lines in `extracted/boards/`); [KC#<id>] an answered
Knowledge Center question; [KC:S13] `myedit/features/project-support-batch-delete.md` (the S13 rules the spec points
to; used only where the spec says "follow S13"); [KB: KP-…] product knowledge; [Rule n] the coverage rules.
Platform: web, desktop Chrome at 1440 × 900 on demo, signed in. "Phone-width window" (Mobile section) means Chrome's
device-metrics override at 375 × 812, as the product's earlier web table did; mobile is in the spec, the table's
platform is desktop Chrome, so those rows are P3.

## Select mode (12.1)
- R-001 [KC 12.1-1a] On the Creations page, hovering a card shows its checkbox at the card's top left.
- R-002 [KC 12.1-1b] Checking any card's checkbox starts select mode; every card then shows its checkbox.
- R-003 [KC 12.1-2] In select mode the bottom bar shows "{n} Selected", Select All, Download (primary), Delete and × (leave select mode).
- R-004 [KC 12.1-2] In "{n} Selected", {n} is the number of items currently checked.
- R-005 [KC 12.1-3a] Selection applies only to the current tab; switching tabs clears it.
- R-006 [KC 12.1-3b; KC#b785eb72ec3e] Generating items can't be selected.
- R-007 [KC 12.1-3c; KC#b785eb72ec3e] Failed items can be selected (so they can be deleted in bulk).
- R-008 [KC 12.1-3d; KC#dcb1720871de] Creations that need an upgrade (premium icon) can be selected like other cards, also by Select All and Ctrl/⌘+A.
- R-009 [KC 12.1-4; KC:S13 #3] Select All, and Ctrl+A (Windows) or ⌘+A (macOS), select every selectable item of the current tab.
- R-010 [KC 12.1-4a] If the list hasn't finished loading, Select All still selects the whole tab, including items not yet loaded, and "{n} Selected" shows the real count.
- R-011 [KC 12.1-4a] After Select All on a list still loading, Download is enabled once the remaining items have loaded in the background (Q-1).
- R-012 [KC 12.1-4b] Pressing Ctrl/⌘+A again clears the selection.
- R-013 [KC 12.1-4c] With the cursor in the page's search field, Ctrl/⌘+A selects the text in the field, not files.
- R-014 [KC 12.1-4d] Only × leaves select mode.
- R-015 [KC 12.1-4d] Unchecking everything keeps the page in select mode (Q-2).
- R-016 [KC 12.1-4e] With search text entered, Select All and Ctrl+A select only the filtered results.
- R-017 [KC 12.1-4e] Changing the search text clears the selection.
- R-018 [KC 12.1-4f] On Creations, with a tool tag filter on, Select All and Ctrl+A select only the filtered items.
- R-019 [KC 12.1-4f] On Creations, changing the tool tag clears the selection.
- R-020 [KC#3ab59356899e (PM Christine Lin, 2026-12-08: "on any page")] With the cursor in the header's Global Search, Ctrl/⌘+A selects the text in Global Search, not files.

## Mobile (12.1-5)
- R-021 [KC 12.1-5] Mobile: checkboxes always show on cards (no hover needed).
- R-022 [KC 12.1-5] Mobile: tapping a checkbox starts select mode, and the bottom navigation is replaced by a bar showing "{n} Selected", Select All, Download and Delete (Q-3).

## Bulk delete
- R-023 [KC BD-1] Delete in the bottom bar shows exactly one confirmation dialog (not the two My Library shows today).
- R-024 [KC BD-2a] The dialog title is "Permanently Delete".
- R-025 [KC BD-2b] The dialog body is "After clicking 'Delete', you will permanently delete these files and they can't be retrieved anymore."
- R-026 [KC BD-2c] The dialog buttons are Cancel and Delete.
- R-027 [KC BD-2c] The dialog does not show how many files are selected.
- R-028 [KC BD-2c; formats: every confirmation has its cancel branch] Cancel closes the dialog and deletes nothing.
- R-029 [KC BD-2c; KB: KP-068, KP-031] Delete in the dialog permanently deletes the selected files: they leave the list and are still gone after a reload (Q-5).
- R-030 [KC BD-3; KB: KP-007, KP-008] The deleting progress is the same as today's multi-select delete in My Library (Q-4).
- R-031 [KC BD-3] Delete error handling is the same as today's multi-select delete in My Library (Q-4).
- R-032 [KC BD-4; KC 12.1-3c] A bulk delete can include creations that need an upgrade and failed items.

## Batch download (12.2)
- R-033 [KC 12.2-1a] With 1 file selected, Download downloads it the same way as that card's single download.
- R-034 [KC 12.2-1b] On Creations, with 2 or more selected, Download downloads one ZIP named MyEdit_Creations_YYMMDD_HHMM.zip (Q-6).
- R-035 [KC 12.2-1b] On the Uploads page, with 2 or more selected, Download downloads one ZIP named MyEdit_Uploads_YYMMDD_HHMM.zip (Q-6).
- R-036 [KC 12.2-1c; KC#db66220f3442] Each ZIP holds up to 50 files; a larger selection is split into several ZIPs that download one after another, named with _1, _2 and so on (MyEdit_Creations_YYMMDD_HHMM_1.zip). Values: 2, 50, 51 files.
- R-037 [KC 12.2-1c, 12.2-1d; KC#db66220f3442] Each ZIP holds about 1 GB; when the current ZIP reaches the size limit a new ZIP starts, named with _1, _2 (Q-7).
- R-038 [KC 12.2-2; KB: KP-014, KP-070] Files inside the ZIP keep their names and extensions.
- R-039 [KC 12.2-2] Files with duplicate names get (1), (2) and so on inside the ZIP (Q-8).
- R-040 [KC 12.2-3] The selection stays after the download starts, and Delete still deletes those files.

## Creations that need an upgrade (12.2-4)
- R-041 [KC 12.2-4a; KC#dcb1720871de] When some selected files need an upgrade, Download opens a dialog titled "Your selection includes premium content" with the text "{n} of the selected creations need an upgrade to download without a watermark. Upgrade to download them all, or continue to download the rest without them.", {n} being how many need an upgrade.
- R-042 [KC 12.2-4b] That dialog has the buttons Upgrade now (primary) and Continue download (secondary) (Q-16).
- R-043 [KC 12.2-4b; KB: KP-041] Upgrade now opens the subscription window as today.
- R-044 [KC 12.2-4b] Continue download skips the files that need an upgrade and downloads the rest as usual (Q-9).
- R-045 [KC 12.2-4c] After upgrading, the selection stays and nothing downloads automatically; pressing Download again downloads.
- R-046 [KC 12.2-4d; KB: KP-041] When all selected files (2 or more) need an upgrade, Download opens a dialog titled "Upgrade to download these creations" with the text "The selected creations have a watermark on your current plan. Upgrade to download them without a watermark and unlock all premium features." and the button Upgrade now only; nothing downloads (Q-16).
- R-047 [KC 12.2-4e] With only one file selected and it needs an upgrade, Download opens S04's existing "Upgrade to use this creation" dialog instead.
- R-048 [KC 12.2-4f] A selection of only upgrade-needed and failed items counts as all needing an upgrade (Q-10).
- R-049 [KC 12.2-4g; KC#dcb1720871de] For an account without Creator Pro / Studio Pro, when the remaining Image Enhancer (Classic) free downloads cover every selected Classic result, no dialog opens and each Classic file uses one free download; only files actually put in the ZIP count (Q-11).
- R-050 [KC 12.2-4h; KC#dcb1720871de] When the remaining free downloads do not cover every selected Classic result, all selected Classic results count as needing an upgrade for this download (R-041 / R-046 apply) and no free downloads are used (Q-11).
- R-060 [KC#dcb1720871de point 3] For an account without Creator Pro / Studio Pro, an Image Enhancer (Classic) result with no free downloads left counts on Creations as a creation that needs an upgrade (premium icon), so a batch download of such results follows R-041 / R-046.
- R-051 [KC 12.2-4a'; KC#dcb1720871de; KB: KP-067] If any selected file is locked because storage is full, the whole download is blocked: today's prompt appears and nothing downloads.

## Failures and per-file rules (12.2-5 – 12.2-7)
- R-052 [KC 12.2-5a] If some files fail to download, the ZIP contains the rest, and a toast says how many couldn't be downloaded (Q-12).
- R-053 [KC 12.2-5b; KC#b785eb72ec3e] Failed items (failed generations) in the selection are skipped when downloading; only the other files download.
- R-054 [KC 12.2-5b; KC#b785eb72ec3e; KB: KP-050, KP-056] If only failed items are selected, Download is disabled.
- R-055 [KC 12.2-6; KB: KP-012] Watermarks follow the single-download rules for each file: each file in the ZIP has a watermark exactly when its single download does.
- R-056 [KC 12.2-6] The video download limit follows the single-download rules for each file (Q-13).
- R-057 [KC 12.2-7] Downloading from Creations and from the Uploads page at the same time runs as two separate jobs: each page's download completes with its own files.

## Waits
- R-058 [Rule 2: wait thresholds] After Download is pressed for a ZIP, no wait with no other useful action lasts over 5 s with no animation or 10 s with an animation before the download starts or progress shows (Q-15).
- R-059 [Rule 2: wait thresholds] After Delete is confirmed, no wait with no other useful action lasts over 5 s with no animation or 10 s with an animation.

## Open questions
- Q-1 Select All on a list still loading (R-010, R-011): the spec says Download "is enabled once the remaining items have loaded" but not what the bar shows meanwhile; S13 and My Library show 「Selecting... {count} items」, which this spec does not quote. Assumption: Download is not enabled until loading ends; the progress text is recorded, not asserted. Row: TC-013. Ask: PM.
- Q-2 Zero selected while still in select mode (R-015): the spec does not say whether Download and Delete can be pressed at "0 Selected" (S13 makes Delete unpressable; this spec does not adopt that line). Row TC-016 records both buttons; any outcome is recorded as Fail (question) for PM until answered. Ask: PM.
- Q-3 Mobile select mode (R-022): the mobile bar lists no ×, and "only × leaves select mode" is a desktop rule; the spec does not say how a mobile user leaves select mode. Row TC-067 records it; any outcome is a Fail (question). Ask: PM.
- Q-4 Deleting progress and errors "the same as My Library today" (R-030, R-031): the only description in the Knowledge Center is a code-derived document (`derived-my-library.md`, 「未經人確認」: a "Deleting..." progress, a general error dialog and the items stay in the list). Rows TC-026 and TC-028 compare with My Library's own multi-select delete on the same account and record the texts. Ask: PM.
- Q-5 After a successful bulk delete (R-029, R-014): does the page leave select mode (S13 and My Library do), or stay in it because "only × leaves select mode"? Row TC-026 records it; any outcome is a Fail (question). Ask: PM.
- Q-6 ZIP name time (R-034, R-035): YYMMDD_HHMM is not tied to a clock. Assumption: the computer's local date and time when Download is pressed (to the minute). Rows TC-030, TC-063. Ask: RD.
- Q-7 "About 1 GB" per ZIP (R-037): the exact limit, whether a single file larger than 1 GB gets a ZIP of its own, and whether a size split also uses _1, _2. Assumption: a selection over 1 GB under 50 files comes as several ZIPs named _1, _2, none much over 1 GB; sizes are recorded. Row TC-033. Ask: RD.
- Q-8 Duplicate-name form (R-039): where "(1)" goes (before the extension, with or without a space) is not stated. Assumption: the extension stays last; the exact form is recorded. Row TC-034. Ask: PM.
- Q-9 Continue download leaving exactly one file (R-044): "downloads the rest as usual" reads as 12.2-1, so one remaining file would download as a single file, not a ZIP. Assumption: single-file download. Row TC-045. Ask: PM.
- Q-10 One upgrade-needed creation plus failed items (R-047, R-048): it counts as "all needing an upgrade", but only one file needs one; the spec does not say whether S04's "Upgrade to use this creation" or "Upgrade to download these creations" opens. Row TC-052 records it; any outcome is a Fail (question). Ask: PM.
- Q-11 Image Enhancer (Classic) free downloads (R-049, R-050): the spec does not say where the remaining count is shown or how many there are (S04 says 3). Rows TC-053 – TC-055 read the count wherever the site shows it before and after; if nowhere, the rows record Blocked (observability). Ask: PM.
- Q-12 Partly failed batch download (R-052): the toast's wording is not given, and RD's open Q3 (ZIP built on the server or in the browser) decides whether QA can make a file fail. Row TC-040 records the toast text; the count must match. Ask: PM (text), RD (fixture).
- Q-13 Video download limit (R-056): the spec does not say which limit (the code-derived Knowledge Center page knows only a Free-plan 5-minute limit for Video Merger / Video Editor projects). Row TC-037 compares the batch download with the single download of the same video. Ask: PM.
- Q-14 Uploads page items still uploading or processing (R-006): the spec names only generating Creations items as unselectable. Row TC-066 records whether such an item can be checked; any outcome is a Fail (question). Ask: PM.
- Q-15 Feedback while a ZIP is being prepared (R-058): the spec defines no progress or state between pressing Download and the browser download (RD's Q3 is still open). Row TC-042 records what shows and how long; only the wait rule is asserted. Ask: PM / RD.
- Q-16 Closing the upgrade dialogs (R-042, R-046): the spec lists only Upgrade now / Continue download; whether a × or Esc closes them, and whether the selection stays after closing, is not stated. Rows TC-043 and TC-049 record it. Ask: PM.

## Added 2026-12-29 — coverage passes and standing inputs

### Job states
Rows = the jobs the feature runs, columns = their states (pass 2).

| Job | Start / loading | Success | Failure | Partial success | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Batch download (ZIP) | TC-042 | TC-030, TC-032 | n/a (spec silent: only a partial failure is stated, Q-12) | TC-040 | n/a (spec silent) | TC-042 | n/a (spec silent: the browser download is the result; toast only on partial failure, TC-040) |
| Single-file download from select mode | TC-029 | TC-029 | n/a (follows the single download, S04) | n/a (one file) | n/a (spec silent) | TC-029 | n/a (follows the single download) |
| Bulk delete | TC-026 | TC-026 | TC-028 | n/a (spec silent: My Library behaviour, Q-4) | n/a (spec silent) | TC-026 | n/a (spec silent) |
| Select All on a list still loading | TC-013 | TC-013 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-013 | n/a (spec silent, Q-1) |

### Error classes
The spec names no error codes or classes; the only failures it states are a partly failed download (R-052) and the delete errors of My Library (R-031).

| Job | Error classes |
|---|---|
| Batch download (ZIP) | n/a (spec names no classes; partial failure TC-040) |
| Bulk delete | n/a (spec names no classes; My Library errors TC-028) |

### Exit × stage
Rows = select-mode stages, columns = the ways the spec clears or leaves a selection (pass 8).

| Stage | × | Switch tab | Change search text | Change tool tag |
|---|---|---|---|---|
| Select mode, items checked | TC-017 | TC-004 | TC-020 | TC-023 |
| Select mode, nothing checked | TC-016 | n/a (nothing to clear) | n/a (nothing to clear) | n/a (nothing to clear) |
| Select All, list still loading | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Delete dialog open | n/a (dialog covers the bar; Cancel is its exit, TC-025) | n/a (dialog open) | n/a (dialog open) | n/a (dialog open) |

### Hidden clauses
Requirements whose text names something the screen may not show (pass 9).

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-035 | none beyond the page name "Uploads" (the matched word); the ZIP name is on screen | Chrome's downloads list and the saved file name | TC-063 |
| R-037 | the total size is only known during the download; a new ZIP starts at the limit | the sizes and file counts of the saved ZIPs | TC-033 |
| R-049 | only files actually put in the ZIP use a free download | the remaining Classic free downloads before and after, against the files in the ZIP | TC-053 |
| R-050 | no free downloads are used when they do not cover the selection | the remaining Classic free downloads before and after | TC-054, TC-055 |
| R-057 | the two pages' downloads run as separate jobs | both pages' saved files and their contents | TC-041 |
| R-054 | none beyond "only failed items" (the matched words); Download's state is on screen | the Download button's state as each failed item is checked | TC-039 |

### Variants
One line per variant (pass 10): the pages, the keys and the counts a rule is checked with.

| Requirement | Variant | Rows |
|---|---|---|
| R-009 | Select All button, Creations | TC-009 |
| R-009 | Ctrl+A on Windows, Creations | TC-010 |
| R-009 | ⌘+A on macOS, Creations | TC-011 |
| R-009 | Uploads page | TC-058 |
| R-016 | Select All with search text | TC-018 |
| R-016 | Ctrl+A with search text | TC-019 |
| R-016 | Uploads page | TC-059 |
| R-018 | Select All with a tag filter | TC-021 |
| R-018 | Ctrl+A with a tag filter | TC-022 |
| R-036 | 2 files, one ZIP | TC-030 |
| R-036 | 50 files, one ZIP | TC-031 |
| R-036 | 51 files, two ZIPs | TC-032, TC-064 |
| R-001 | Creations page | TC-001 |
| R-001 | Uploads page | TC-057 |
| R-023 | Creations page | TC-024 |
| R-023 | Uploads page | TC-061 |
| R-033 | Creations page | TC-029 |
| R-033 | Uploads page | TC-062 |
| R-047 | one upgrade-needed creation alone | TC-050 |
| R-047 | one upgrade-needed creation plus failed items | TC-052 |

### Controls named by the spec (pass 11, no Figma inventory)
Card checkbox (TC-001, TC-002, TC-057, TC-067), Select All (TC-009), Download (TC-029 – TC-042), Delete (TC-024),
× (TC-017), dialog Cancel (TC-025), dialog Delete (TC-026), Upgrade now in "Your selection includes premium content"
(TC-046), Continue download (TC-044), Upgrade now in "Upgrade to download these creations" (TC-049), page search field
(TC-014, TC-018), tool tag filter (TC-021), tabs (TC-004), header Global Search (TC-015), Ctrl/⌘+A (TC-010 – TC-012).
No `inventory.json`: the Figma boards were not read in this run.

### Entry points (pass 12)
The spec changes two pages, not an entry: the full table runs on Creations (the page with every rule), and the
Uploads page gets its own UI pass (Section 「Uploads page」: every control once, the main actions once, ×). The
pages' own entries (Launcher navigation, S04 / S05) are outside this spec. `entry-points.ts` (toolbar sheet) does not
apply to a website.

### Domain rules
Every applicable product rule of `knowledge.md` (Standing inputs 6).

| Entry | Requirements |
|---|---|
| KP-001 | n/a (no model choice) |
| KP-002 | n/a (no input limit: over 50 files or 1 GB splits the ZIP, R-036, R-037) |
| KP-003 | n/a (no prompt) |
| KP-004 | n/a (no numeric field) |
| KP-005 | n/a (no stepper) |
| KP-006 | n/a (no import) |
| KP-007 | R-030 |
| KP-008 | R-030 |
| KP-009 | n/a (no cancel of a running job in the spec) |
| KP-010 | n/a (no job inputs to keep; delete errors follow My Library, R-031) |
| KP-011 | n/a (spec silent on a running download's files) |
| KP-012 | R-055 |
| KP-013 | n/a (no orientation handling) |
| KP-014 | R-038 |
| KP-015 | n/a (no audio setting) |
| KP-016 | n/a (no duration choice) |
| KP-017 | n/a (no export) |
| KP-018 | n/a (no overlapping objects) |
| KP-019 | n/a (no playhead) |
| KP-020 | n/a (one view per item) |
| KP-021 | n/a (no text editing) |
| KP-022 | n/a (no project hand-over) |
| KP-023 | n/a (no timeline) |
| KP-024 | n/a (no multi-step flow) |
| KP-025 | n/a (no unsaved changes) |
| KP-026 | n/a (no leave dialog) |
| KP-027 | n/a (no leave dialog) |
| KP-028 | n/a (no settings; the mobile rows use a set window size) |
| KP-029 | n/a (no playback) |
| KP-030 | n/a (no templates) |
| KP-031 | R-029 |
| KP-032 | R-006, R-007 |
| KP-033 | n/a (nothing saved) |
| KP-034 | n/a (no new items) |
| KP-035 | n/a (no project reopen) |
| KP-036 | n/a (no generation) |
| KP-037 | n/a (no model name) |
| KP-039 | n/a (no credits) |
| KP-040 | n/a (no credits) |
| KP-041 | R-043, R-046 |
| KP-042 | n/a (no trial) |
| KP-043 | n/a (no credits) |
| KP-044 | n/a (no new entry) |
| KP-045 | n/a (no menu entry) |
| KP-046 | n/a (no route limit) |
| KP-047 | n/a (no submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | n/a (not an Agent skill) |
| KP-050 | R-054, R-011 |
| KP-051 | n/a (no menu group) |
| KP-052 | R-021, R-022 |
| KP-053 | n/a (the bottom bar covering cards is not stated; observed in TC-002) |
| KP-054 | n/a (Launcher page, no Light Mode tool design stated) |
| KP-055 | n/a (as KP-054) |
| KP-056 | R-054 |
| KP-057 | n/a (as KP-054) |
| KP-058 | n/a (no dropdown in the spec) |
| KP-059 | n/a (tags filter, not scroll chips) |
| KP-060 | n/a (no timecode) |
| KP-061 | n/a (MUI not part of this draft) |
| KP-062 | n/a (MUI not part of this draft) |
| KP-063 | n/a (MUI not part of this draft) |
| KP-064 | n/a (table is desktop Chrome only) |
| KP-066 | n/a (no project tool) |
| KP-067 | R-051 |
| KP-068 | R-029 |
| KP-069 | n/a (no import) |
| KP-070 | R-038, R-034, R-035 |
| KP-071 | n/a (not a new tool) |
| KP-072 | n/a (not a new tool) |
| KP-073 | n/a (not a new tool) |
| KP-074 | n/a (no new route) |
| KP-075 | n/a (no tool card) |

### Request ledger coverage
Every open table entry of `requests.md` for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-060 (new web table draft from the KC spec; rows wait for the build) |
