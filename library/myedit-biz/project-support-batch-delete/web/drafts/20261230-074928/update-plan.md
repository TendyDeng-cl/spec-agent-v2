# Update plan — myedit-biz/project-support-batch-delete / web: new table → draft 20261230-074928

## Spec files
- New: kc-project-support-batch-delete-20261230-e97a6a2.md (KC PM spec, version e97a6a2). Text-only set, no PDF, Figma not read (not owed in this run, REQ-001).
- Spec status: `ready_for_rd` (no warning needed). Design: pending / 設計中 (Mini), so every row is PM-only.
- **Build:** RD has just started; https://business-demo.myedit.online has no build with the feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」.

## Case changes
- New (51): TC-001 – TC-051, all `new`. Sections: Select mode 13 (TC-001 – TC-012, TC-034), Scope 2, Select All and Ctrl/⌘+A 9, Page search and tags 7, Projects that can't be selected 2, Single actions and global search 2, Bulk delete 10, Error handling 1, Small screens 5.

## Found by the analysis
- Annotation trace: 26 blocks of `kc-spec` traced (22 to requirements, some with their Q-n; 2 to Q-11 (Figma and MyEdit S13 not read); 2 labels).
- Pass 4 numbers: 50 per request at 50 and 51 (TC-041, TC-042); 1200 px at 1199 / 1200 / 1201 (TC-047 – TC-049).
- Pass 8 exits: ×, Esc, click outside, tab switch in select mode (TC-007, TC-008, TC-013, TC-034); Cancel / Esc / click outside of the dialog (TC-037).
- Pass 9 hidden clauses: unloaded projects in Select All (R-009 → TC-015), generating tasks left out of the count (R-024 → TC-031), Storage meter (R-033 → TC-039), only the cloud copy (R-035 → TC-045), 50 per request in DevTools (R-036 → TC-041, TC-042).
- Pass 10 variants: four tabs (R-003), Ctrl+A / ⌘+A (R-010, R-012), widths, phone / tablet.
- Rule 2 wait thresholds: 「Deleting...」 on 51 projects (R-038 → TC-042).
- Order: the delete rows (TC-036 – TC-046, TC-033) consume throwaway projects and run after every row that only selects; TC-041 / TC-042 need 50 and 51 throwaway projects and run last.

## Not added (value check)
- MUI (translations, truncation): not part of this draft (REQ-001).
- One batch of a larger selection failing while another succeeds: no way for a tester to fail only one batch is known, and the spec does not state the outcome — Q-5 (Job states › Partial success n/a).
- Selection kept across a page reload, leaving and coming back: spec silent — drop (no rule to check).
- Delete during 「Deleting...」, closing the tab while deleting: spec silent — drop.
- Text of the general error dialog and of the small-screen mask: the spec quotes neither, so rows record them instead of expecting a string.
- Code-derived behaviour of today's My Library (unchecking all leaves select mode, sort clears the selection, Delete during 「Selecting...」): not used as expected results; worded as Q-4, Q-9, Q-12 only. The spec's opposite rule for unchecking all (R-016) stands.
- eBug regression rows (coverage rule 3): list_ebugs was denied in this session and the feature is not built yet; no ticket is known.

## Parked (kept, Blocked until the fixture exists)
- Every row: until QA confirms a build with this feature on the test site.
- TC-021 ⌘+A: needs a Mac with Chrome.
- TC-031 generating Promotion Video task: starting one spends credits; needs the user's go-ahead.
- TC-041, TC-042: 50 / 51 throwaway Image projects (e.g. made with Duplicate).
- TC-033: the current production site open beside the test site for comparison.

## PM-only rows
- TC-001 – TC-051 (KC PM spec): no Design frame read (Design pending, Figma not read in this run). Re-check every row when the Biz Design is read (pass 7, Q-11).

## Questions for PM
- Q-1 Ctrl/⌘+A before select mode has started.
- Q-2 Exactly 1200 px: spec 「Below 1200 px」 vs code-derived 「1200 px and below」.
- Q-3 Card click and the More menu in select mode.
- Q-4 Sort change in select mode.
- Q-5 Failed delete: error text, select mode afterwards, one batch failing.
- Q-6 Selection after Cancel; X / Esc / click outside of the dialog.
- Q-7 What 「only the cloud copy」 leaves behind for AI Marketing Video projects.
- Q-8 Other projects that 「can't be deleted today」.
- Q-9 Delete during 「Selecting... {count} items」.
- Q-10 Selection after using the sidebar Search.
- Q-12 Select All when everything is already selected.
- Q-13 Single delete keeps today's two confirmations (Advisor) while bulk delete confirms once.

## Questions for you
- Q-11 Read the B13 Figma (Design pending) when it is final, and re-draft if it changes strings or layout?
