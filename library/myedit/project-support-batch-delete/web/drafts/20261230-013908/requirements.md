# Project: Support Batch Delete — requirements (web)
Spec: kc-project-support-batch-delete-20261230-915db2c.md, the Knowledge Center spec
`myedit/features/project-support-batch-delete.md` (version 915db2c17a098e97ca8aad7fcec9e93a753996e1, PM Christine Lin,
ready_for_rd, updated 2026-12-07, Jira ME-1852), read 2026-12-30 with its seven answered questions (merged into its
text) and three closed, unanswered ones (Open questions below).

**The rows wait for the build.** RD has only just started (Alpha 2027-01-12, release planned with v6.1 on
2027-01-28 per the Knowledge Center board). The test site https://demo.myedit.online has no build with this feature
yet, so every row starts with 「The test site runs a build with this feature (confirmed by QA)」 and none can run before
QA confirms such a build. Rows that use the Projects search bar or the header Global Search also need those features
(Launcher Projects: Add Search Bar, ME-1851; Launcher: Add Global Search) on the same build.

Tags: [KC: <section> <row>] the spec's table row (`specs/2026-12-30/extracted/boards/kc-*.md`); [KC#<id>] the answered
question the row cites; [KB: KP-…] product domain knowledge; [Rule n: …] coverage and verdict rules; [Req: REQ-…] the
request ledger. Figma (Cloud P2 › S13 and the Design file node 10866-184906) is not read in this run and not owed:
rows check behaviour and the spec's strings, not looks or positions beyond what the spec text states. Tab names in
Preconditions (Image, Video, AI Video Storyteller, AI Mini Drama, Podcast) follow the Knowledge Center's search-bar
spec and RD notes; the tester uses the labels the build shows. Platform: web, desktop Chrome at 1440 × 900 unless a
row says otherwise. MUI is not part of this draft. Draft for REQ-001.

## Entering multi-select
- R-001 [KC: User Flow 1] On the Projects page, moving the mouse over a project card shows a checkbox at the card's top-left corner (as on Creations).
- R-002 [KC: User Flow 1] Ticking any one card's checkbox enters multi-select: every card shows its checkbox, not only the hovered one.
- R-003 [KC: User Flow 2] In multi-select a bottom action bar shows 「{n} Selected」, 「Select All」, 「Delete」 and × (leave multi-select).
- R-004 [KC: User Flow 2] The bottom action bar has no Download.
- R-005 [KC: User Flow 2; KC#29e9533b9fd5] With nothing ticked (「0 Selected」) Delete cannot be pressed; with at least one project ticked it can.
- R-006 [KC: User Flow 3a] Only × leaves multi-select: unticking every project keeps multi-select and the bar (「0 Selected」).
- R-007 [KC: User Flow 3a] Pressing × leaves multi-select: the bottom bar disappears and cards show their checkbox only on hover again.
- R-008 [KC: User Flow 2] 「{n} Selected」 shows the number of ticked projects and follows every tick and untick.

## Select all
- R-009 [KC: User Flow 2, 3] Select All ticks every selectable project of the current tab, and only of that tab.
- R-010 [KC: User Flow 3] Ctrl+A (Windows) / ⌘+A (Mac) ticks every selectable project of the current tab.
- R-011 [KC: User Flow 3] Pressing Ctrl / ⌘+A again unticks every project (multi-select stays, R-006).
- R-012 [KC: User Flow 3, 3a] A selection lives in the current tab only: switching to another tab clears every tick (multi-select stays, only × leaves it).
- R-013 [KC: User Flow 3; KC#4e2f8e6abb61] When the tab's list has not finished loading, Select All / Ctrl+A still selects the whole tab, including projects not loaded yet: the bar shows 「Selecting... {count} items」 while the rest loads, then 「{n} Selected」 with the real count (Q-3).
- R-014 [KC: User Flow 3] With the cursor in the page's search field, Ctrl / ⌘+A selects the field's text and ticks no project.
- R-015 [KC: User Flow 3; KC#3ab59356899e] With the cursor in the header's Global Search, Ctrl / ⌘+A selects only the text in the Global Search bar and ticks no project, in multi-select and outside it.

## With the page search
- R-016 [KC: User Flow 4] With search text in the page's search field, Select All / Ctrl+A ticks only the projects the search shows, never the filtered-out, hidden ones.
- R-017 [KC: User Flow 4] Any change to the search text clears every tick (multi-select stays, R-006).

## Delete confirmation
- R-018 [KC: User Flow 5] Pressing Delete opens one confirmation dialog only (not the two dialogs of My Library's multi-delete), and the dialog does not show how many projects are selected.
- R-019 [KC: User Flow 5] The dialog's title is 「Permanently Delete」.
- R-020 [KC: User Flow 5] The dialog's body is 「After clicking 'Delete', you will permanently delete these projects and they can't be retrieved anymore.」
- R-021 [KC: User Flow 5] The dialog's buttons are 「Cancel」 and 「Delete」.
- R-022 [KC: User Flow 5, 3a] 「Cancel」 closes the dialog and deletes nothing; multi-select stays (only × leaves it) (Q-4).

## Deleting and after
- R-023 [KC: User Flow 6] After 「Delete」 in the dialog, the selected projects are removed from the list, on every tab of the page.
- R-024 [KC: User Flow 6] The Storage usage at the bottom left updates after the deletion (it goes down).
- R-025 [KC: User Flow 6; KC#52c4deb524eb] After a successful batch delete the ticks are cleared and multi-select is left by itself: the bottom bar disappears.
- R-026 [KC: User Flow 6] At most 50 projects are sent per delete request; a larger selection is sent in batches, and all of it is deleted.
- R-027 [KC: User Flow 7] While deleting, 「Deleting...」 progress shows.

## Projects that cannot be selected
- R-028 [KC: User Flow 8] A project that cannot be deleted right now (for example one still generating) cannot be ticked, and Select All / Ctrl+A leaves it out.
- R-029 [KC: User Flow 8; KC#249f78fb7f41] An AI Mini Drama project open in another browser tab shows no checkbox in multi-select, cannot be ticked and is left out of Select All / Ctrl+A.
- R-030 [KC: User Flow 8; KC#249f78fb7f41] RD confirms whether the Projects list can know that a project is open elsewhere, and reports to PM if not — NOT TESTABLE: an RD task, no screen behaviour.
- R-031 [KC: User Flow 8; KC#239a600e24ff] The Podcast tab's not-yet-created demo project card shows no checkbox and is not counted by Select All / Ctrl+A or in 「{n} Selected」.
- R-032 [KC: User Flow 8; KC#239a600e24ff] The demo project card is removed only with its own single delete, which still works.

## Single actions and Global Search
- R-033 [KC: User Flow 9] The project card's More menu and the single-project delete stay as they are now (Q-6).
- R-034 [KC: User Flow 10; KC#db87e4827ec2] In multi-select the header's Global Search stays usable: typing in it and opening its results work as usual (Q-7).

## Errors
- R-035 [KC: Error Handle] When a delete fails, a general error dialog shows and the projects that could not be deleted stay in the list (Q-8, Q-9).
- R-036 [KC: Error Handle; KC#249f78fb7f41] When a ticked AI Mini Drama project is opened in another tab before Delete is pressed, the other selected projects are still deleted, that project stays in the list, and a general error dialog shows (Q-8).

## Scope
- R-037 [KC: Scope] PC only: the Projects page stays unsupported in the mobile layout, as now, so it offers no multi-select there.

## Open questions
- Q-1 [R-010] The spec says Ctrl / ⌘+A selects every project of the tab, but not whether it works before multi-select is entered (no card ticked yet). Assumption: none; TC-012 records what Ctrl+A does outside multi-select, and any outcome is recorded as a Fail (question) for PM.
- Q-2 [R-006] 「Only × leaves multi-select」 does not say what happens when the user goes to another Launcher page (Home, Creations) or reloads while in multi-select; the RD notes say leaving Projects clears it. Assumption: none; TC-047 records whether multi-select and the ticks are still there on return, any outcome a Fail (question) for PM.
- Q-3 [R-013] The spec (#4e2f8e6abb61) wants 「Selecting... {count} items」 when Select All is pressed before the list has loaded, but the search-bar spec's answer #b40417ce31d0 says each tab loads all its projects at once, and the RD notes say Select All is disabled (「0 Selected」) while the list loads. Which holds, and how can QA reach the not-yet-loaded state? Assumption: the spec (TC-014).
- Q-4 [R-022] The spec names 「Cancel」 but not whether the ticks are kept after it, nor what Esc or a click outside the dialog does. Assumption: Cancel keeps multi-select with the same ticks (TC-023); TC-024 records Esc and a click outside, any outcome a Fail (question) for PM.
- Q-5 [R-028] Failed AI Video Storyteller task cards: the spec excludes only projects that cannot be deleted right now. Assumption: a failed task card can be ticked and batch-deleted (TC-036).
- Q-6 [R-033] Knowledge Center question #aaf42c617c17 (closed, no answer): is the card's More menu usable during multi-select, or hidden until ×? Assumption: none; TC-042 records it, any outcome a Fail (question) for PM. Outside multi-select the menu is unchanged (TC-041).
- Q-7 [R-034] Global Search stays usable in multi-select, but the spec does not say whether typing in it keeps the ticks (the page search clears them, R-017). Assumption: the ticks and 「{n} Selected」 stay while typing in Global Search (TC-043).
- Q-8 [R-035, R-036] Knowledge Center question #6d9537d85d1b (closed, no answer): after a failed or partly failed delete and the error dialog, does the page stay in multi-select, and are the projects that stayed still ticked? The RD notes keep multi-select with only the failed ones ticked. Assumption: none; TC-044 and TC-045 record it, any outcome a Fail (question) for PM.
- Q-9 [R-026, R-035] Knowledge Center question #ed0fd6eccba5 (closed, no answer): when one batch of 50 fails (e.g. network loss), are the projects of earlier batches removed from the list, and are later batches still sent? The RD notes remove nothing on screen and stop. Assumption: none; TC-046 records it, any outcome a Fail (question) for PM.
- Q-10 [R-029] The spec says other projects that cannot be deleted right now are handled like an AI Mini Drama project open elsewhere (no checkbox), but the RD notes keep Image, Video, AI Video Storyteller and Podcast projects open in another tab selectable, failing at delete with the general error dialog (an open Podcast project is deleted). Which is intended? Assumption: none; TC-038 records it, any outcome a Fail (question) for PM.

## Product rules (domain knowledge, standing input 6)
- R-040 [KB: KP-007, KP-008] The 「Deleting...」 progress ends once the deletion ends (done or failed); it never stays on screen for ever and never goes back.
- R-041 [KB: KP-031, KP-068] Deleted projects are still gone after a page reload, and the unselected projects are still there.
- R-042 [KB: KP-050, KP-056] At 「0 Selected」 Delete looks disabled and clicking it does nothing.
- R-043 [KB: KP-053] With the bottom bar shown, the last row of project cards can still be scrolled into view and ticked; the bar never hides it for good.
- R-044 [KB: KP-052] In a 1280 × 720 window the bottom bar's controls are visible and usable.
- R-045 [Rule 2: leave and return] Reloading while 「Deleting...」 shows and coming back to Projects leaves a list with nothing silently lost: every project is either deleted or still listed, never shown half-deleted.
- R-046 [Rule 2: wait thresholds] 「Deleting...」 for a selection of 51 projects shows an animation or progress; a wait over 10 s with an animation (5 s without) is a bug.

### Domain rules
- Cited above: KP-007, KP-008 (R-040); KP-031, KP-068 (R-041); KP-050, KP-056 (R-042); KP-053 (R-043); KP-052 (R-044).
- n/a: KP-001 (no model choice); KP-002 (no input limit the user can exceed: batches of 50 are split by the site, R-026); KP-003 (no prompt); KP-004, KP-005 (no numeric field or stepper); KP-006 (no import); KP-009 (no cancel of a running deletion in the spec); KP-010 (no generation job; delete failure is R-035); KP-011 (no input used by a running job); KP-012, KP-013, KP-014, KP-015, KP-016, KP-017, KP-069, KP-070 (no media result, download or export); KP-018, KP-019, KP-020, KP-021, KP-023 (no canvas, timeline or text editing); KP-022, KP-035 (no project is opened or generated by this feature); KP-024 (no multi-step flow); KP-025, KP-026, KP-027 (no unsaved input: a deletion is confirmed by its own dialog, R-018); KP-028 (no settings; layout covered by R-044); KP-029 (no playback); KP-030 (no templates); KP-032, KP-033, KP-034 (no library item is created; projects only leave the list); KP-036, KP-066, KP-067 (storage-full rules are for saving; this feature only frees storage, R-024); KP-037 (no model name); KP-039, KP-040, KP-043 (deleting projects costs no credits); KP-041, KP-042 (no sign-in, plan or trial limit in the spec); KP-044, KP-045, KP-071, KP-072, KP-073, KP-075 (not a new tool or entry: a change to the existing Projects page); KP-046 (the mobile limit is the existing one, R-037); KP-047, KP-051, KP-058, KP-059 (the feature adds no menu, dropdown or chip); KP-048 (no Open in Editor); KP-049 (not a MyEdit Agent skill); KP-054, KP-055, KP-057 (the spec does not say the Projects page is a Light Mode page, and Figma is not read); KP-060 (no time codes); KP-061, KP-062, KP-063 (MUI is not part of this draft, REQ-001); KP-064 (this table runs in Chrome only); KP-074 (no new route or page title).

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-046 (this draft) |

### Job states

| Job | Start / in progress | Success | Failure | Partial success | Retry | Stop | Leave and return | Longest wait |
|---|---|---|---|---|---|---|---|---|
| Batch delete | TC-025 | TC-025, TC-027, TC-028, TC-029, TC-030 | TC-044 | TC-045 | n/a (spec silent: no retry control; the state after a failure is Q-8, TC-044) | n/a (the spec has no stop control while deleting) | TC-048 | TC-033 |
| Select All on a list still loading | TC-014 | TC-014 | n/a (spec silent on a failed load) | n/a (spec silent) | n/a (no retry control) | n/a (no stop control) | n/a (spec silent; leaving in multi-select is Q-2, TC-047) | TC-014 |

### Error classes

| Job | Whole request fails | One project cannot be deleted | A later batch fails |
|---|---|---|---|
| Batch delete | TC-044 | TC-045 | TC-046 |

### Exit × stage

| Stage | × | Switch tab | Change search text | Leave Projects or reload |
|---|---|---|---|---|
| Projects ticked | TC-006 | TC-013 | TC-020 | TC-047 |
| 0 Selected | TC-007 | n/a (nothing ticked to clear; multi-select stays, R-006) | n/a (nothing ticked to clear) | TC-047 |
| Confirmation dialog open | n/a (the dialog's own exits: Cancel TC-023, Delete TC-025, Esc and outside click TC-024) | n/a (the dialog covers the page) | n/a (the dialog covers the page) | n/a (spec silent; nothing is deleted before Delete) |
| Deleting | n/a (spec silent; the progress covers the page) | n/a (spec silent) | n/a (spec silent) | TC-048 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-013 | Projects not loaded yet are selected too | The final 「{n} Selected」 compared with the tab's project count, counted after loading ends | TC-014 |
| R-018 | The dialog shows no count | The dialog's whole text read, checked for any number | TC-022 |
| R-026 | At most 50 projects are sent per delete request | Chrome DevTools › Network: the delete requests sent and the number of projects each one carries | TC-032, TC-033 |
| R-031 | The demo card is not counted | 「{n} Selected」 after Select All compared with the number of real project cards on the Podcast tab | TC-039 |
| R-036 | The other selected projects are still deleted | The list after the error dialog and after a reload | TC-045 |
| R-041 | The deletion is real on the server | The list after a page reload | TC-026 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-010 | Windows, Ctrl+A | TC-009 |
| R-010 | Mac, ⌘+A | TC-010 |
| R-015 | In multi-select | TC-016 |
| R-015 | Outside multi-select | TC-017 |
| R-016 | Select All button | TC-018 |
| R-016 | Ctrl+A | TC-019 |
| R-023 | Image projects tab | TC-025 |
| R-023 | Video projects tab | TC-027 |
| R-023 | AI Video Storyteller tab | TC-028 |
| R-023 | AI Mini Drama tab | TC-029 |
| R-023 | Podcast tab | TC-030 |
| R-028 | AI Mini Drama project generating | TC-034 |
| R-028 | AI Video Storyteller task card generating | TC-035 |
| R-028 | AI Video Storyteller task card failed (Q-5) | TC-036 |
