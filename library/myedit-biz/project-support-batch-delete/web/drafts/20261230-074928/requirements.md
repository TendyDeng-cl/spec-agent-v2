# Project: Support Batch Delete — requirements (web)
Spec: kc-project-support-batch-delete-20261230-e97a6a2.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/project-support-batch-delete.md`, PM Christine Lin, ready_for_rd, updated 2026-12-07, Jira MB-488,
version e97a6a2, retrieved 2026-12-30 on cl-knowledge-center-myedit-biz). Text-only spec set `specs/2026-12-30`.

**The rows wait for the build.** RD has only just started MB-488 (KC: Alpha 2027-01-12, release planned with v2.1 on
2027-01-28). The test site https://business-demo.myedit.online has no build with this feature yet, so every row's
Precondition begins 「The test site runs a build with this feature (confirmed by QA)」 and no row can run before QA confirms it.

Tags: [KC] the KC spec (board `kc-spec`; the section and row number follow, e.g. [KC 13.1 #4]); [Req: REQ-…] the request
ledger; [Rule n: …] the coverage rules. Code-derived KC documents (「未經人確認」) set no expected result here; they only
word Open questions (`knowledge-center.md`).
Source order: the spec header gives Design status pending (Mini) and its Figma links were not read in this run (not owed,
REQ-001), so every row is PM-only (coverage pass 7) and every on-screen text a row expects is quoted from the spec. The PM
note of 2026-12-02 replaces Figma note 4 (two delete dialogs → one) and the Figma note on the per-request limit.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo, signed in, unless a row says otherwise. The page is the
Launcher's Cloud › Projects page (four tabs). MUI is not part of this draft (REQ-001).

## Select mode — entering and the bottom bar
- R-001 [KC 13.1 #1] Hovering a project card shows that card's checkbox at its top left.
- R-002 [KC 13.1 #1] Checking any checkbox starts select mode; from then on every card shows its checkbox.
- R-003 [KC diff 1; KC 13.1 #1] Multi-select (select mode, the bottom bar and bulk delete) works in each of the four tabs: Image, Video, Advisor and Marketing Video.
- R-004 [KC 13.1 #2] In select mode a bottom bar shows 「{n} Selected」, 「Select All」, 「Delete」 and 「×」.
- R-005 [KC 13.1 #2] The bottom bar has no Download.
- R-006 [KC 13.1 #2] With nothing checked (「0 Selected」) 「Delete」 is disabled; it becomes enabled once at least one project is checked.
- R-007 [KC 13.1 #2] 「{n} Selected」 shows how many projects are checked and follows each check and uncheck.

## Select mode — scope and leaving
- R-008 [KC 13.1 #3] The selection applies only to the current tab; switching tabs clears it.
- R-015 [KC 13.1 #5] Only 「×」 leaves select mode (Esc or a click on an empty part of the page does not).
- R-016 [KC 13.1 #5] Unchecking every project keeps the page in select mode.
- R-017 [KC 13.1 #5] Exception: a successful bulk delete leaves select mode by itself (R-034).

## Select All and Ctrl/⌘+A
- R-009 [KC 13.1 #4] 「Select All」 selects the whole current tab, including projects not loaded yet, and 「{n} Selected」 shows the real count of the tab.
- R-010 [KC 13.1 #4] Ctrl+A (Windows) / ⌘+A (macOS) selects the whole current tab in the same way, including projects not loaded yet.
- R-011 [KC 13.1 #4] While the rest of the tab is loading after Select All or Ctrl/⌘+A, the bar shows 「Selecting... {count} items」, then 「{n} Selected」 when done.
- R-012 [KC 13.1 #4] Pressing Ctrl/⌘+A again clears the selection.
- R-013 [KC 13.1 #4] With the cursor in the page search field, Ctrl/⌘+A selects the text in the field, not projects.
- R-014 [KC 13.1 #4] With the cursor in the sidebar Search (B01), Ctrl/⌘+A selects only the text in that search field, not projects.

## With page search and Marketing Video tags
- R-018 [KC 13.1 #6] With search text entered, 「Select All」 selects only the filtered projects.
- R-019 [KC 13.1 #6] With search text entered, Ctrl/⌘+A (cursor outside the field) selects only the filtered projects.
- R-020 [KC 13.1 #6] Changing the search text clears the selection.
- R-021 [KC 13.1 #7] In the Marketing Video tab with a tag selected, 「Select All」 selects only the projects under that tag.
- R-022 [KC 13.1 #7] In the Marketing Video tab with a tag selected, Ctrl/⌘+A selects only the projects under that tag.
- R-023 [KC 13.1 #7] Changing the Marketing Video tag clears the selection.

## Projects that can't be selected, single actions, global search
- R-024 [KC diff 2; KC 13.1 #8] In the Marketing Video tab, Promotion Video tasks that are still generating can't be selected: they cannot be checked and Select All leaves them out of the count.
- R-025 [KC 13.1 #8] Every project that can't be deleted today can't be selected (Q-8: the spec names only generating Promotion Video tasks).
- R-026 [KC 13.1 #9] The card More menu and single delete stay as today.
- R-027 [KC 13.1 #10] The sidebar Search (B01) stays usable in select mode; select mode does not affect it.

## Bulk delete
- R-028 [KC Bulk #1; KC PM note 2026-12-02] 「Delete」 shows one confirmation dialog: title 「Permanently Delete」, body 「After clicking 'Delete', you will permanently delete these projects and they can't be retrieved anymore.」, buttons 「Cancel」 and 「Delete」.
- R-029 [KC Bulk #1] The confirmation dialog does not show how many projects are selected.
- R-030 [KC Bulk #1] 「Cancel」 in the confirmation closes it without deleting anything (Q-6).
- R-031 [KC Bulk #1; KC PM note 2026-12-02] There is only one confirmation: 「Delete」 in the dialog starts the deletion with no second dialog, in every tab (it replaces today's two project-delete confirmations).
- R-032 [KC Bulk #2] After deleting, the deleted projects disappear from the list.
- R-033 [KC Bulk #2] After deleting, the Storage meter updates.
- R-034 [KC Bulk #2] After a successful delete, the selection is cleared and the page leaves select mode, so the bottom bar disappears.
- R-035 [KC diff 3; KC Bulk #2] Deleting an AI Marketing Video project deletes only the cloud copy, as today (Q-7).
- R-036 [KC Bulk #3] Up to 50 projects are sent per delete request; larger selections are sent in batches.
- R-037 [KC Bulk #4] While deleting, 「Deleting...」 progress is shown.
- R-038 [Rule 2: wait thresholds] The 「Deleting...」 wait never runs longer than 5 s with no animation, or longer than 10 s with an animation.

## Error handling
- R-039 [KC Error] When a delete fails, a general error dialog appears.
- R-040 [KC Error] The projects that couldn't be deleted stay in the list.

## Scope
- R-041 [KC diff 4; KC Scope] Desktop only: with the browser window below 1200 px wide, the Projects page shows today's small-screen mask; at 1201 px it shows the page (Q-2 for exactly 1200 px).
- R-042 [KC Scope] On phones and tablets the Projects page shows today's small-screen mask.

## Open questions
- Q-1 The spec says Select All and Ctrl/⌘+A select the whole tab, but not whether Ctrl/⌘+A also works before select mode has started (no checkbox checked yet). Assumption: none; TC-019 records whether it starts select mode and selects the tab, and any outcome is recorded as a Fail (question) for PM. R-010; TC-019.
- Q-2 The spec masks the page 「Below 1200 px wide」; the code-derived small-screen rule masks at 「1200 px（含）以下」. Exactly 1200 px is therefore unclear. Assumption: the spec wins, 1200 px shows the page with no mask. R-041; TC-049.
- Q-3 The spec does not say what a click on a card does in select mode (toggle its checkbox or open the project) nor whether the card More menu can be opened in select mode (it says only that the More menu and single delete 「stay as today」). Assumption: none; TC-009 records both. R-026; TC-009.
- Q-4 The spec does not say whether changing the sort order in select mode keeps or clears the selection (today's My Library clears it, code-derived). Assumption: none; TC-014 records it. R-008; TC-014.
- Q-5 For a failed delete the spec gives no error text (「a general error dialog」) and does not say whether the page stays in select mode, whether the projects left behind stay checked, or what happens when only one batch of a larger selection fails. Assumption: an error dialog appears and the failed projects stay in the list; the rest is recorded. R-039, R-040; TC-046.
- Q-6 The spec names 「Cancel」 but not whether the selection is kept after it, nor whether the dialog has an X or closes on Esc or a click outside. Assumption: Cancel deletes nothing and keeps the selection and select mode as they were; the other ways out are recorded. R-030; TC-037.
- Q-7 「Deletes only the cloud copy, as today」 for AI Marketing Video projects: the spec does not say what other copy exists or how a tester can see it is kept. Assumption: the row checks the project leaves the Projects list; what else remains is recorded. R-035; TC-045.
- Q-8 Besides Promotion Video tasks that are still generating, which projects 「can't be deleted today」 and so can't be selected is not listed. Assumption: only generating Promotion Video tasks; any other card without a checkbox is recorded. R-025; TC-032.
- Q-9 The spec does not say whether 「Delete」 can be used while the bar shows 「Selecting... {count} items」 (code-derived: My Library allows it). Assumption: none; TC-016 records it. R-011; TC-016.
- Q-10 The spec says the sidebar Search stays usable in select mode and is not affected, but not whether the page's selection is kept after the sidebar Search is used and closed. Assumption: the selection and select mode are kept. R-027; TC-035.
- Q-11 The spec's Figma (B13 7416-115350, index B00 7416-104349; Design status pending, Mini) and the MyEdit S13 spec it follows were not read in this run (Figma not owed; S13 is on the MyEdit connection). Assumption: rows quote the KC spec only; when the Biz Design is read, a newer Design frame may change strings or layout (coverage pass 7). No row: it is a question about the source set, not about the app.
- Q-12 The spec says pressing Ctrl/⌘+A again clears the selection, but not what 「Select All」 does when everything is already selected (code-derived: in My Library the button only selects). Assumption: the button keeps everything selected. R-009; TC-020.
- Q-13 「Single delete stays as today」: today (code-derived) Advisor cards and generating tasks confirm a single delete twice, while bulk delete confirms once. Assumption: single delete keeps today's dialogs exactly, compared with the current production site. R-026; TC-033.

## Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 entries for CyberLink, myedit-biz or this feature) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (all requirements); build-wait Precondition on every row; no MUI section; Q-11 (Figma not read) |

### Entry points
Coverage pass 12: the feature lives on one page, Cloud › Projects; its four tabs are variants (R-003), not entries. No other entry is stated.

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Partial success | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|
| Select All (loading the rest of the tab) | TC-015 | TC-015 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-015 | TC-015 |
| Bulk delete | TC-038 | TC-039, TC-040 | TC-046 | n/a (spec silent) | n/a (spec silent: one failed batch, Q-5) | n/a (spec silent) | TC-042 | n/a (spec names no notice; the list and the bar change, TC-039) |

### Error classes
Coverage pass 2: the spec names no error codes, only 「Delete fails」.

| Job | Delete fails (general error dialog) |
|---|---|
| Bulk delete | TC-046 |

### Exit × stage
Coverage pass 8: each stage of the feature × every way out.

| Stage | × | Esc | Click an empty area | Switch tab | Cancel |
|---|---|---|---|---|---|
| Select mode, projects checked | TC-008 | TC-007 | TC-007 | TC-013 | n/a (not on the bar) |
| Select mode, 0 Selected | TC-034 | n/a (spec: only × leaves; checked with projects checked, TC-007) | n/a (as Esc) | n/a (nothing to clear) | n/a (not on the bar) |
| Confirmation dialog | n/a (spec draws none: Q-6) | TC-037 | TC-037 | n/a (the dialog covers the tabs) | TC-037 |
| 「Deleting...」 progress | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | projects not loaded yet are selected too | 「{n} Selected」 equals the tab's total, and cards loaded later by scrolling are already checked | TC-015 |
| R-024 | generating tasks are left out of Select All | 「{n} Selected」 after Select All = cards in the tab minus the generating tasks | TC-031 |
| R-033 | the freed space is counted | the Storage meter before and after | TC-039 |
| R-035 | only the cloud copy is deleted | the project leaves the list; what else remains is recorded (Q-7) | TC-045 |
| R-036 | at most 50 projects per request, batches beyond | Chrome DevTools › Network: the delete requests and the ids in each, for 50 and 51 projects | TC-041, TC-042 |

### Variants
Coverage pass 10.

| Requirement | Variant | Rows |
|---|---|---|
| R-003 | Tab=Image | TC-002, TC-039 |
| R-003 | Tab=Video | TC-010, TC-043 |
| R-003 | Tab=Advisor | TC-011, TC-044 |
| R-003 | Tab=Marketing Video | TC-012, TC-045 |
| R-010 | Key=Ctrl+A (Windows) | TC-017 |
| R-010 | Key=⌘+A (macOS) | TC-021 |
| R-012 | Key=Ctrl+A (Windows) | TC-018 |
| R-012 | Key=⌘+A (macOS) | TC-021 |
| R-036 | 50 projects (one request) | TC-041 |
| R-036 | 51 projects (two batches) | TC-042 |
| R-041 | Width=1199 px | TC-047 |
| R-041 | Width=1200 px | TC-049 |
| R-041 | Width=1201 px | TC-048 |
| R-042 | Device=phone | TC-050 |
| R-042 | Device=tablet | TC-051 |

### Combinations
Coverage pass 10: no settings are chosen together in this feature.
- Not combined: tab, key, width, device (each is the room or the machine a separate rule holds in: the tab is where a row runs, the key is the OS's shortcut, width and device belong to the small-screen rule that masks the page before any tab or shortcut can be used)
