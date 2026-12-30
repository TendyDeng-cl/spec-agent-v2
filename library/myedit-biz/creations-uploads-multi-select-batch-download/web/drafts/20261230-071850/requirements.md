# Creations, Uploads: Enable Multi-select and Batch Download — requirements (web)
Spec: kc-creations-uploads-multi-select-batch-download-20261230-c25fa4d.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/creations-uploads-multi-select-batch-download.md`, PM Christine Lin, ready_for_rd, updated
2026-12-28, Jira MB-484, version token c25fa4d68bd1c62bc7131d2bc50c966e75eed1fa; read 2026-12-30 on
cl-knowledge-center-myedit-biz). Text-only spec set `specs/2026-12-30`, board `kc-spec`; no PDF, Figma not read.

**The rows wait for the build.** RD has only just started this feature (2026-12-30): the test site
https://business-demo.myedit.online has no build with it yet, and the Creations and Uploads pages it extends (B04, B05)
are not live either (Knowledge Center: planned with v2.1, 2027-01-28). Every row's Precondition starts with 「The test
site runs a build with this feature (confirmed by QA)」; no row can run before QA confirms that build.

Tags: [KC] the spec (board `kc-spec`; § = its section); [KC:rule <doc>] another approved Knowledge Center spec the
spec cites (standing input 7, `knowledge-center.md`); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: the spec is PM-only (Design pending, Figma B12 not read in this run), so every row is PM-only (Notes
「PM-only: no Design frame read」, coverage pass 7).
Platform: web, desktop Chrome, window 1440 × 900, MyEdit Biz demo (https://business-demo.myedit.online), English UI,
unless a row says otherwise. Accounts are named by role only (Free, Pro, storage-full); `web/fixtures.md` is written
before the first run. "Upgrade-needed creation" = a creation with the premium icon (B04: watermarked on the user's
current plan). MUI is not part of this draft (REQ-001).

## Pages and scope
- R-001 [KC §Different from MyEdit 1] Multi-select works on the Creations page, which has only the Image and Video tabs.
- R-002 [KC §Different from MyEdit 1] Multi-select works on the Uploads page, on its Image, Video and Audio tabs.
- R-003 [KC §Different from MyEdit 3] With the browser window below 1200 px wide, today's small-screen mask covers the Creations and Uploads pages (desktop only).
- R-004 [KC §Different from MyEdit 3] With the window 1200 px wide, no mask is shown and multi-select can be used (Q-1).
- R-005 [KC §Different from MyEdit 3] On a phone or tablet, today's small-screen mask is shown: there is no mobile version.

## Select mode (12.1)
- R-006 [KC §Multi-select 1] Hovering a card shows its checkbox at the card's top left; before select mode, cards that are not hovered show no checkbox.
- R-007 [KC §Multi-select 1] Checking any checkbox starts select mode, and then every card shows its checkbox.
- R-008 [KC §Multi-select 2] In select mode the bottom bar shows 「{n} Selected」, 「Select All」, 「Download」 (primary), 「Delete」 and 「×」; Download sits next to Delete.
- R-009 [KC §Multi-select 2] 「{n} Selected」 shows the number of checked cards and follows each check and uncheck.
- R-010 [KC §Multi-select 2, 4] 「×」 leaves select mode.
- R-011 [KC §Multi-select 4] Only 「×」 leaves select mode: unchecking every card keeps the page in select mode (Q-2).
- R-012 [KC §Multi-select 3] The selection applies only to the current tab: switching tabs clears it.
- R-013 [KC §Multi-select 3] Generating items cannot be selected.
- R-014 [KC §Multi-select 3] Failed items can be selected.
- R-015 [KC §Multi-select 3] Creations that need an upgrade (premium icon) can be selected like other cards (replaces the 2026-12-11 rule that they could not).
- R-016 [KC §Multi-select 3] Select All and Ctrl/⌘+A also select the creations that need an upgrade.

## Select All and Ctrl/⌘+A
- R-017 [KC §Multi-select 4] Select All selects the whole current tab, including items not loaded yet; 「{n} Selected」 then shows the real count of the tab.
- R-018 [KC §Multi-select 4] While the rest of the list is still loading after Select All, the bar shows 「Selecting… {n} items」 (as today).
- R-019 [KC §Multi-select 4] Download is enabled only once the remaining items have loaded in the background (Q-13).
- R-020 [KC §Multi-select 4] Ctrl+A (Windows) and ⌘+A (macOS) select the whole current tab, the same as Select All.
- R-021 [KC §Multi-select 4] Pressing Ctrl/⌘+A again clears the selection.
- R-022 [KC §Multi-select 4] With the cursor in the search field, Ctrl/⌘+A selects the text in the field, not files.
- R-023 [KC §Multi-select 4] With search text entered, Select All and Ctrl/⌘+A select only the filtered results.
- R-024 [KC §Multi-select 4] Changing the search text clears the selection.
- R-025 [KC §Multi-select 4] On Creations, with a tool tag filter on, Select All and Ctrl/⌘+A select only the filtered items.
- R-026 [KC §Multi-select 4] Changing the tool tag clears the selection.

## Bulk Delete
- R-027 [KC §Bulk Delete 1] 「Delete」 shows one confirmation dialog, instead of today's two (Permanent Delete → Delete permanently).
- R-028 [KC §Bulk Delete 2] The dialog's title is 「Permanently Delete」, its body 「After clicking 'Delete', you will permanently delete these files and they can't be retrieved anymore.」, and its buttons 「Cancel」 and 「Delete」.
- R-029 [KC §Bulk Delete 2] The dialog does not show how many files are selected.
- R-030 [KC §Bulk Delete 2] 「Cancel」 closes the dialog and deletes nothing.
- R-031 [KC §Bulk Delete 1, 2] 「Delete」 in the dialog permanently deletes every selected file: they are gone from the tab (Q-3).
- R-032 [KC §Bulk Delete 3] The deleting progress is the same as today's multi-select delete in My Library.
- R-033 [KC §Bulk Delete 3] Error handling of a failed delete is the same as today's multi-select delete in My Library.
- R-034 [KC §Bulk Delete 4; §Multi-select 3] A bulk delete can include creations that need an upgrade, and deletes them.
- R-035 [KC §Multi-select 3] Failed items can be deleted in bulk.

## Batch Download (12.2)
- R-036 [KC §Batch Download 1] With 1 file selected, Download downloads the file the same way as a single download (one file, not a ZIP).
- R-037 [KC §Batch Download 1; §Different from MyEdit 2] With 2 or more files selected on Creations, they download as one ZIP named myedit_business_creations_YYMMDD_HHMM.zip (Q-4).
- R-038 [KC §Batch Download 1; §Different from MyEdit 2] With 2 or more files selected on Uploads, they download as one ZIP named myedit_business_uploads_YYMMDD_HHMM.zip (Q-4).
- R-039 [KC §Batch Download 1; §Open Questions Q1] A ZIP holds up to 50 files: 50 selected files download as one ZIP.
- R-040 [KC §Batch Download 1] More than 50 files are split into several ZIPs that download one after another, named with _1, _2 and so on (myedit_business_creations_YYMMDD_HHMM_1.zip): 51 files give _1 with 50 files and _2 with 1.
- R-041 [KC §Batch Download 1; §Open Questions Q1] A ZIP holds about 1 GB: when the current ZIP reaches the size limit, a new ZIP starts (_1, _2 …) (Q-5).
- R-042 [KC §Batch Download 2; §Different from MyEdit 2] Files inside the ZIP use today's single-download names (myedit_business_ + name).
- R-043 [KC §Batch Download 2] Duplicate names inside a ZIP get (1), (2) and so on (Q-6).
- R-044 [KC §Batch Download 3] The selection stays after the download starts, so the user can still delete those files.
- R-060 [KC §Batch Download 7] Downloading from Creations and from Uploads at the same time runs as two separate jobs (Q-8).
- R-061 [Rule 2: wait thresholds] While a batch download is prepared, or Select All loads the rest of a tab, the page shows that it is working: no stretch longer than 5 s with nothing moving, or 10 s with only an animation (Q-8).

## Creations that need an upgrade (download)
- R-045 [KC §Batch Download 4] When some of the selected files need an upgrade, Download opens a dialog titled 「Your selection includes premium content」 with the text 「{n} of the selected creations need an upgrade to download without a watermark. Upgrade to download them all, or continue to download the rest without them.」 and the buttons 「Upgrade now」 (primary) and 「Continue download」 (secondary) (Q-9).
- R-046 [KC §Batch Download 4] {n} in that text is the number of selected files that need an upgrade.
- R-047 [KC §Batch Download 4] 「Upgrade now」 in either new dialog opens the subscription window, as today.
- R-048 [KC §Batch Download 4] 「Continue download」 skips the files that need an upgrade and downloads the rest as usual (Q-12).
- R-049 [KC §Batch Download 4] After upgrading, the selection stays and nothing downloads by itself; the user presses Download again.
- R-050 [KC §Batch Download 4] When every selected file (2 or more) needs an upgrade, Download opens a dialog titled 「Upgrade to download these creations」 with the text 「The selected creations have a watermark on your current plan. Upgrade to download them without a watermark and unlock all premium features.」 and only the button 「Upgrade now」; nothing downloads (Q-9).
- R-051 [KC §Batch Download 4; KC:rule launcher-creations-ui-revamp] With only one file selected and it needs an upgrade, B04's existing 「Upgrade to use this creation」 dialog opens instead of the new dialogs.
- R-052 [KC §Batch Download 4] A selection of only upgrade-needed and failed items counts as all needing an upgrade (the 「Upgrade to download these creations」 dialog).
- R-053 [KC §Batch Download 4] Image Enhancer (Classic) creations that need an upgrade have no free download on Business: they count as needing an upgrade like any other.

## Locked, failed and per-file rules
- R-054 [KC §Batch Download 4a] If any selected file is locked because storage is full, the whole download is blocked: today's prompt appears and nothing downloads (Q-10).
- R-055 [KC §Batch Download 5] If some files fail to download, the ZIP contains the rest, and a toast says how many could not be downloaded (Q-7).
- R-056 [KC §Batch Download 5] Failed items (failed generations) in the selection are skipped when downloading; only the other files download.
- R-057 [KC §Batch Download 5] If only failed items are selected, Download is disabled.
- R-058 [KC §Batch Download 6] Watermarks follow the single-download rule for each file: a file in the ZIP has a watermark exactly when its single download has one.
- R-059 [KC §Batch Download 6] The video download limit follows the single-download rule for each file (Q-11).

## Open questions
- Q-1 The spec says the mask shows 「below 1200 px wide」, so at exactly 1200 px there should be no mask; the spec does not state the boundary pixel. Assumption: 1199 px is masked, 1200 px is not. R-003, R-004; TC-063, TC-064.
- Q-2 After every card is unchecked the page stays in select mode, but the spec does not say what the bar shows then (「0 Selected」?) or whether Download and Delete can be pressed with nothing selected. Assumption: the bar stays, and Download and Delete do nothing with no file selected; the count shown is recorded. R-011; TC-004.
- Q-3 The spec does not say whether the page stays in select mode after a bulk delete succeeds. Assumption: none; the row records the state after the delete, and any outcome is recorded as a Fail (question) for PM until answered. R-031; TC-030.
- Q-4 The ZIP name's YYMMDD_HHMM: the spec does not say which clock (the computer's local time or the server's, e.g. UTC) and which moment (pressing Download or the ZIP being ready). Assumption: the computer's local date and time when Download is pressed, within one minute. R-037, R-038; TC-011 – TC-014, TC-036.
- Q-5 「About 1 GB」 per ZIP: the exact limit (1,000 MB or 1,024 MiB) and what happens to a single file larger than the limit are not stated. Assumption: rows stay well clear of the limit (a selection of about 1.5 GB splits into two ZIPs, the first under about 1 GB); no row uses one file over 1 GB. R-041; TC-040.
- Q-6 Duplicate names get 「(1), (2)」, but the spec does not say where the number goes (before the extension, with or without a space). Assumption: the files are told apart by (1), (2) in their names and none is lost or overwritten; the exact form is recorded. R-043; TC-037.
- Q-7 The toast's wording for files that could not be downloaded is not given, nor what happens when every file fails. Assumption: the toast states the number of files that were not downloaded; the all-fail case is not tested. R-055; TC-060.
- Q-8 The spec does not say what the page shows while a ZIP is being prepared and downloaded (progress, the number of ZIPs), whether the user can cancel it, or what happens when the user leaves or reloads the page during it; the spec's own Q3 (ZIP built on the server or in the browser) is still open with RD. Assumption: some progress is visible and the wait thresholds of Rule 2 hold; leaving during a download is not tested. R-060, R-061; TC-041, TC-043.
- Q-9 The two new upgrade dialogs: the spec does not say how they close without choosing (an X, Esc, clicking outside), nor what happens to the selection then. 「Upgrade to download these creations」 has only 「Upgrade now」. Assumption: each dialog can be closed, nothing downloads and the selection stays; how it closes is recorded. R-045, R-050; TC-051.
- Q-10 The spec does not say which rule wins when one selection holds both a storage-locked file and a creation that needs an upgrade. Assumption: the lock blocks the whole download first (today's prompt), and no upgrade dialog opens. R-054; TC-059.
- Q-11 「The video download limit」 is not described in this spec (which limit, how many, per what period), so a row cannot set it up or check it. Assumption: the row is parked until PM or RD names the limit and a way to reach it; then a batch must hit it exactly where single downloads of the same videos would. R-059; TC-057.
- Q-12 When 「Continue download」 leaves exactly one file, the spec says only 「downloads the rest as usual」. Assumption: as usual = the 1-file rule, a single download (not a ZIP). R-048; TC-046.
- Q-13 After Select All on a tab that is still loading, Download is enabled only once loading finishes; the spec does not say whether Delete can be pressed meanwhile. Assumption: none; the row records whether Delete can be pressed during 「Selecting… {n} items」. R-019; TC-015.
- Q-14 The spec does not say whether the selection survives a page reload or leaving the page (another sidebar item) and coming back. Assumption: none; the row records it, and any outcome is recorded as a Fail (question) for PM until answered. R-012; TC-007.
- Q-15 Sources this draft did not read: the spec's Figma B12 (node 7416-107333) and index B00 (7416-104349), whose notes the spec partly replaces (「This replaces Figma note 4」), and the MyEdit S12 spec it follows (another Knowledge Center connection). The Design is still pending. Layout, checkbox look, the bar's position and any string the spec does not quote come from them; every row is PM-only until they are read. No row: not read in this run (Figma not owed for this draft).

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Only approved specs set an Expected Result here (B04 for
the 「Upgrade to use this creation」 title); code-derived documents (「未經人確認」) only pointed at gaps (Q-2, Q-13).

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
| REQ-001 | this draft (all requirements); waits for the build (every Precondition); MUI not part (update-plan › Not added) |

### Entry points
Coverage pass 12.

- Launcher sidebar › Creations (B04, KC) — primary for Creations; web; Sections Select mode, Tabs, Select All and Ctrl/⌘+A, Bulk Delete, Batch Download, Creations that need an upgrade, Locked and failed files, Small screens.
- Launcher sidebar › Uploads (B05, KC) — primary for Uploads; web; Section Tabs (TC-012 – TC-014) and the Uploads rows of the other Sections (TC-016, TC-020, TC-022, TC-035, TC-043, TC-058, TC-063).
- Launcher global search › a Creation or Upload result (launcher-add-global-search, KC) — lands on the same page with that file's preview open; not an entry to select mode (update-plan › Not added).

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Select All on a partly loaded tab | TC-015 | TC-015 | n/a (spec silent) | n/a (spec silent) | TC-007 | TC-015 | n/a (no notice: the bar changes to 「{n} Selected」, TC-015) |
| Bulk delete | TC-030 | TC-030 | TC-031 | n/a (spec silent) | n/a (spec silent) | TC-030 | n/a (spec silent) |
| Batch download (ZIP) | TC-041 | TC-036, TC-039 | TC-060 | n/a (spec silent) | n/a (spec silent: Q-8) | TC-041 | TC-060 |
| Single-file download | n/a (same as today's single download) | TC-034, TC-035 | n/a (same as today's single download) | n/a (same as today's single download) | n/a (same as today's single download) | n/a (one file) | n/a (same as today's single download) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure causes it lists.

| Job | Network failure | Some files fail | All files fail |
|---|---|---|---|
| Bulk delete | TC-031 | n/a (spec silent) | n/a (spec silent) |
| Batch download (ZIP) | n/a (spec silent) | TC-060 | n/a (spec silent: Q-7) |

### Exit × stage
Coverage pass 8: every state the feature opens × every way out.

| Stage | × (bar) | Cancel | Close or Esc | Switch tab | Reload or leave |
|---|---|---|---|---|---|
| Select mode | TC-005 | n/a (no Cancel in select mode) | n/a (spec silent) | TC-006 | TC-007 |
| Delete confirmation | n/a (the bar is behind the dialog) | TC-029 | n/a (spec draws only Cancel and Delete) | n/a (dialog is open) | n/a (spec silent) |
| Your selection includes premium content | n/a (the bar is behind the dialog) | n/a (not drawn) | TC-051 | n/a (dialog is open) | n/a (spec silent) |
| Upgrade to download these creations | n/a (the bar is behind the dialog) | n/a (not drawn) | TC-051 | n/a (dialog is open) | n/a (spec silent) |
| Batch download in progress | n/a (spec silent: Q-8) | n/a (spec draws none: Q-8) | n/a (spec silent: Q-8) | TC-043 | n/a (spec silent: Q-8) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-002 | multi-select reaches every Uploads tab, the Audio tab included | checking and downloading cards on each tab | TC-012, TC-013, TC-014 |
| R-003 | nothing under the mask can be used | trying to hover and check a card under the mask | TC-063 |
| R-038 | the ZIP name tells an Uploads download from a Creations one | the downloaded file's name | TC-012, TC-013, TC-014, TC-043 |
| R-057 | Download stays disabled while only failed items are selected | the button's state as failed and finished cards are checked | TC-062 |
| R-017 | items not loaded yet are selected too | scroll to the end of the tab after Select All: every card is checked and the count equals the tab's total | TC-015 |
| R-029 | the dialog does not show the count | reading the whole dialog | TC-028 |
| R-042 | names of the files inside the ZIP | the unzipped file list | TC-036 |
| R-048 | the upgrade-needed files are skipped | the ZIP's file list | TC-045 |
| R-049 | nothing downloads by itself after upgrading | Chrome's downloads list (chrome://downloads) before and after | TC-048 |
| R-050 | nothing downloads | Chrome's downloads list | TC-049 |
| R-054 | nothing downloads | Chrome's downloads list | TC-058 |
| R-056 | failed items are skipped | the ZIP's file list | TC-061 |
| R-060 | two separate jobs | two ZIPs with their own names and contents | TC-043 |

### Variants
Coverage pass 10: one line per tab, key, filter, plan or case the rule names (no settings chosen together, so no
Combinations grid).

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Creations Image | TC-002 |
| R-001 | Creations Video | TC-011 |
| R-002 | Uploads Image | TC-012 |
| R-002 | Uploads Video | TC-013 |
| R-002 | Uploads Audio | TC-014 |
| R-016 | Select All | TC-026 |
| R-016 | Ctrl/⌘+A | TC-027 |
| R-020 | Ctrl+A (Windows) | TC-016 |
| R-020 | ⌘+A (macOS) | TC-017 |
| R-023 | Select All | TC-020 |
| R-023 | Ctrl/⌘+A | TC-021 |
| R-025 | Select All | TC-023 |
| R-025 | Ctrl/⌘+A | TC-024 |
| R-036 | Creations | TC-034 |
| R-036 | Uploads | TC-035 |
| R-047 | Your selection includes premium content | TC-047 |
| R-047 | Upgrade to download these creations | TC-050 |
| R-048 | 2 or more files left | TC-045 |
| R-048 | 1 file left | TC-046 |
| R-058 | Plan=Free | TC-055 |
| R-058 | Plan=Pro | TC-056 |
