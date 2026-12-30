# Update plan — myedit-biz/creations-uploads-multi-select-batch-download / web: new table → draft 20261230-071850

## Spec files
- New: kc-creations-uploads-multi-select-batch-download-20261230-c25fa4d.md (Knowledge Center PM spec, version c25fa4d, read 2026-12-30). Text-only set, no PDF, Figma not read.
- Spec status: `ready_for_rd` (no warning needed). Design: pending (UJ): every row is PM-only.
- **The rows wait for the build:** RD started on 2026-12-30 and demo has no build with the feature; the pages it extends (B04, B05) are not live either (planned with v2.1, 2027-01-28).

## Case changes
- New (65): TC-001 – TC-065, all `new`. Sections: Select mode 10, Tabs 4, Select All and Ctrl/⌘+A 13, Bulk Delete 6, Batch Download 10, Creations that need an upgrade 14, Locked and failed files 5, Small screens 3.

## Found by the analysis
- Annotation trace: 44 blocks traced (every paragraph and sub-item of the spec); the Figma and MyEdit S12 links → Q-15; the spec's open Q3 → Q-8.
- Pass 2 job states: Select All loading, bulk delete, batch download, single download (grid); error classes from the causes the spec names (network, some files fail).
- Pass 4 numbers: 50 files (TC-038 at 50, TC-039 at 51), about 1 GB (TC-040, Q-5), 1200 px (TC-063 at 1199, TC-064 at 1200, Q-1), 1 file vs 2 or more (TC-034 / TC-035 vs TC-036), {n} in the dialog text (TC-044 n=2, TC-046 and TC-054 n=1).
- Pass 8 exits: × (TC-005), switching tabs (TC-006), reload / leaving (TC-007, Q-14), Cancel (TC-029), closing the new dialogs (TC-051, Q-9).
- Pass 9 hidden clauses: unloaded items selected (TC-015), no count in the dialog (TC-028), names inside the ZIP (TC-036), skipped files (TC-045, TC-061), nothing downloads (TC-048, TC-049, TC-058), two jobs (TC-043).
- Pass 10 variants: five tabs (TC-002, TC-011 – TC-014), Ctrl+A / ⌘+A (TC-016, TC-017), Select All / Ctrl+A for search, tag and upgrade-needed (TC-020/021, TC-023/024, TC-026/027), single download on Creations / Uploads (TC-034, TC-035), watermark Free / Pro (TC-055, TC-056), Continue download leaving 2 / 1 files (TC-045, TC-046), Upgrade now in each dialog (TC-047, TC-050).
- Pass 10b control states: Download disabled during 「Selecting…」 (TC-015), with only failed items (TC-062), with nothing selected (TC-004).
- Pass 11 controls: no Figma inventory; the controls the spec names are listed in `board-notes.md` › Controls (text-read), each pressed by a row (pass owed until Figma is read, Q-15).
- Rule 2 wait thresholds: Select All loading (TC-015) and ZIP preparation (TC-041).
- Ordering: delete rows (TC-030 – TC-033, TC-042) use throwaway files and run after the rows that need those files; TC-048 (upgrade) is one-way and runs last.

## Not added (value check)
- MUI (translations, truncation): not part of this draft (REQ-001).
- The small-screen mask's wording, the deleting progress text and the delete error text: the spec says 「today's」 without quoting them; rows compare with today's behaviour on the same build instead of quoting (TC-030, TC-031, TC-063).
- Launcher global search › a Creation or Upload result: lands on the same page with a preview open; it is not an entry to select mode — no row (pass 12; the reviewer may add a UI pass).
- Photo Editor / Video Editor Creations panels and the Choose from Cloud popup: the spec names only the Creations and Uploads pages — drop.
- Select mode with every tab empty, sort changes, keyboard shortcuts other than Ctrl/⌘+A: spec silent — drop (not rules of this spec).
- A single file over the ZIP size limit, and every file failing: spec silent — Q-5, Q-7 (no own row).
- Known eBugs of the feature (rule 3): list_ebugs could not be called in this session; none known — recheck at the review.

## Parked (kept, Blocked until the fixture exists; phases.json › needs at the run plan)
- Every row: needs a demo build with this feature (confirmed by QA).
- TC-048: needs an upgrade of a Free test account (purchase route agreed with the user); one-way.
- TC-057: needs PM or RD to name the video download limit and how to reach it (Q-11).
- TC-031, TC-060: network cut and request blocking by hand in DevTools; TC-060 works only if the ZIP is built in the browser (spec Q3).
- TC-017: needs a Mac.
- TC-058, TC-059: need a storage-full account with locked files.
- TC-008: needs a generation running during the row.

## PM-only rows
- TC-001 – TC-065 (Knowledge Center PM spec): no Design frame read (Design pending; Figma B12 not read). Re-check every row when the Figma is read (pass 7).

## Questions for PM
- Q-1 1200 px boundary. Q-2 bar with nothing selected. Q-3 select mode after a bulk delete. Q-4 ZIP time stamp clock. Q-6 duplicate name form. Q-7 partial-failure toast wording, all-fail case. Q-9 closing the two upgrade dialogs. Q-10 locked + upgrade-needed together. Q-11 the video download limit. Q-12 Continue download leaving one file. Q-13 Delete during 「Selecting…」. Q-14 selection after reload or leaving.

## Questions for RD
- Q-5 exact ZIP size limit and a single file over it. Q-8 progress while a ZIP is prepared, cancel, leaving during a download (with the spec's Q3).

## Questions for you
- Q-15 Figma B12 / B00 and the MyEdit S12 spec were not read: read them before the review, or approve PM-only?
- Accounts for the run: a Free account with upgrade-needed and failed creations, a storage-full account with locked files, and a purchase route for TC-048.
