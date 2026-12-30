# Update plan — myedit/podcast-studio-refine-header-layout / web: new table → draft 20261229-191614

New table (no approved version). Spec: the Knowledge Center spec `myedit/features/podcast-studio-refine-header-layout.md`,
status ready_for_rd (version 5385d25), read as text; its Figma links are not read in this run. Every row waits for a
demo build with the feature (none yet on 2026-12-29); every Precondition starts "The test site runs a build with this
feature (confirmed by QA)". 31 rows, all `new`: P1 ×8, P2 ×16, P3 ×7.

## Not added (value check)
- A separate "switch between the three editors" row for the Goal (R-014): merge — TC-002, TC-010 and TC-016 already compare the menus, file name and save status, and Undo / Redo with Photo Editor (and Video Editor for the menus) side by side.
- A separate row for window resizing (R-018): merge — folded into TC-025, which resizes and checks the project, name and status are kept.
- Regression rows from past tickets (coverage rule 3): not added — list_ebugs was refused in this session and ECL was not queried; to be checked before the first run.
- Build checks (standing input 3): not added — no Testing Request or RD note exists yet for this feature.
- Rows from the Figma (exact spacing, icons, order on the left side, flow arrows, control inventory): not added — the Figma links are not read in this run (Q-1); the comparison rows judge the look against the Photo Editor header, which the spec names as the reference.
- Language rows (MUI): not added — MUI is not part of this draft (REQ-001).
- Photo Editor and Video Editor headers themselves: not added — the spec does not change them; they are only the reference in the comparison rows.
- Parked (kept, Blocked without the fixture): TC-014 (needs a storage-full account; never fill one, KP-067), TC-031 (needs a second test account). Listed in `phases.json` › needs.

## PM-only rows
- Every row (spec is PM text; no Design frame read yet). When the Design Figma is read, each row is re-checked against it.

## Questions for PM
- Q-1 exact order and look of the left side (PM / Design) — TC-002, TC-010, TC-016
- Q-2 what remains of the bar below the header, where the transcript search goes (PM / RD) — TC-022, TC-023
- Q-3 whether Audio Merger's shared top menus keep the old names (PM / RD) — TC-024
- Q-4 how a long file name shows in the header (PM / Design) — TC-015
- Q-5 which item list each renamed menu keeps (PM) — TC-003 – TC-006
- Q-6 whether the shared-link view gets the new header (PM) — TC-031
- Q-7 which save states the header shows (RD) — TC-012 – TC-014

## Questions for you
- Confirm when a demo build with this feature is up, and take the baseline screenshots of the old Podcast Studio and Audio Merger headers before it replaces them (requirements.md › Baseline).
