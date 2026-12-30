# Update plan — myedit-biz/video-editor-add-creations-ui-on-left-panel / web: new table → draft 20261230-122302

## Spec files
- New: kc-video-editor-add-creations-ui-on-left-panel-20261230-e529e7c.md (Knowledge Center PM spec B14, version e529e7c, read 2026-12-30). Text spec only; its Figma links are not read in this run (Q-12).
- Spec status: `ready_for_rd` (no warning needed). Design: pending (UJ): every row is PM-only.
- **The rows wait for the build:** RD has just started; https://business-demo.myedit.online has no build with this feature yet. Every Precondition begins "The test site runs a build with this feature (confirmed by QA)".

## Case changes
- New (66): TC-001 – TC-066, all `new`. Sections: Entry and rail 5, Made with 3, Sort 7, Pinned 4, Thumbnails 4, Search 3, Info card 7, Empty states 4, Adding to the timeline 6, Generating and failed 2, Creations that need an upgrade 13, Error handling 3, Small screens 5.

## Found by the analysis
- Annotation trace: 31 blocks traced (every paragraph and table row of the spec), links to related specs as labels, Figma and MyEdit S14 links to Q-12.
- Pass 2 job states / error classes: add, info-card download, delete, generating; the three error causes the spec lists (TC-059 – TC-061).
- Pass 4 numbers: 1200 px on both sides and at the edge (TC-062 – TC-064), three columns (TC-017, TC-021), 16:9 (TC-020).
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame yet (Design pending)」.
- Pass 8 exits: Delete confirmation cancel (TC-032), upgrade window close, Esc and outside click (TC-054), subscription window (TC-053).
- Pass 9 hidden clauses: every tool listed (TC-003, TC-004), sort kept per browser only (TC-013, TC-014), shared pins both ways (TC-018, TC-019), failed results left out (TC-045), timeline unchanged (TC-054, TC-060), no copy in Uploads (TC-043).
- Pass 10 variants and combinations: each tab for every per-tab rule, the four sort options, phone and tablet, and Tab × Gesture × Creation (usable / needs upgrade) for adding: 8 rows (TC-038 – TC-041, TC-048 – TC-051). First clip by click (video) and by drag (image) for the aspect-ratio prompt (TC-038, TC-042).
- Ordering: TC-013 → TC-014 (sort state), TC-018 → TC-019 (pin state), TC-031 → TC-032 → TC-033 (delete D1, one-way), TC-057 last in its section (one-way delete).

## Not added (value check)
- MUI (translations, truncation): not part of this draft (REQ-001); no mui.json written.
- Upgrade window body text ("This creation has a watermark on your current plan. …"): given only in B04, not in this spec — TC-048 compares the window with the Launcher's instead of quoting it.
- Small-screen mask texts and the Video Editor height ≤ 550 px mask: code-derived product rule only, not in this spec — rows check that "today's mask" shows and record its text.
- Search clearing, search together with a Made with tool, search text kept when switching tabs: spec silent (B04 states them for the Launcher page only) — drop until PM states them for the panel.
- Info-card Download errors and the error rows by drag: spec silent / not split by gesture — the click rows check the errors (Error classes grid).
- More results loading while scrolling, loading skeletons: spec silent for the panel (B04 page only) — drop.
- Download file name rule (myedit_business_ + name): B04 only — recorded in TC-029, TC-030 Notes, not judged.
- Regression rows from tickets (rule 3): list_ebugs was refused in this session, so no ticket list was read; none added.

## Parked (kept, Blocked until the fixture exists)
- TC-045 a failed result in the account.
- TC-046 – TC-057 an account whose creations need an upgrade (Q-14).
- TC-058 after upgrading: needs a test purchase route on demo (Q-14); never a real purchase.
- TC-059 a creation the editor can't use (Q-13).
- TC-014 a second Chrome profile signed in by the user.

## PM-only rows
- TC-001 – TC-066 (KC spec B14): no Design frame yet (Design pending, UJ). Re-check every row when the Figma or the Design is read (pass 7).

## Questions for PM
- Q-1 Which tab the panel opens on.
- Q-2 Whether the panel's sort is shared with the Launcher page and between its tabs.
- Q-3 Whether deleting in the panel removes the creation from the Launcher page too.
- Q-4 The Delete confirmation's cancel option.
- Q-5 Which Launcher page the empty-state buttons open.
- Q-6 Made with, Sort, Search on an empty tab.
- Q-7 Click on a video creation: this spec (click adds) vs B15 (videos drag only).
- Q-8 Whether adding a creation copies it into Uploads.
- Q-9 Where a generating creation is listed and what it allows.
- Q-10 Exactly 1200 px: spec "below 1200 px" vs the product rule "1200 px or less".
- Q-11 How the upgrade window is closed.

## Questions for you
- Q-12 Figma B14 and MyEdit S14 not read: read them on a machine with the Figma sign-ins before the run?
- Q-13 Which creation the editor can't use (RD).
- Q-14 Which demo account holds creations that need an upgrade, and a test purchase route for TC-058 (QA).
