# Update plan — myedit-biz/photo-editor-v2-add-creations-ui-on-left-panel / web: new table → draft 20261230-070223

## Spec files
- New: kc-photo-editor-v2-add-creations-ui-on-left-panel-20261230-2b0d03a.md (Knowledge Center PM spec, version 2b0d03a). Text spec set, no PDF, no Figma read (REQ-001).
- Spec status: `ready_for_rd` (no warning needed). Design: pending (owner Mini): every row is PM-only.
- **Rows wait for the build (REQ-002):** RD has just started (MB-480); business-demo has no build with this feature yet.

## Case changes
- New (66): TC-001 – TC-066, all `new`. Sections: Rail and entry 4, Made with dropdown 5, Sort 13, Pinned 6, Thumbnail actions 8, Thumbnails 2, Search 3, No creations 2, Adding to the canvas 2, AI Generate 8, Generating and failed results 1, Creations that need an upgrade 11, Scope 2.

## Found by the analysis
- Annotation trace: 31 blocks of `kc-spec` traced; every spec row names its requirements or questions.
- Pass 7 (PM-only): all rows, Notes 「PM-only: B07 Design pending, not read」.
- Pass 9 hidden clauses: sort per browser not per account (R-013 → TC-021), pins shared (R-016 → TC-025, TC-026), failed results kept out (R-031 → TC-053), credits charged (R-034 → TC-047), result saved to Creations (R-038 → TC-051).
- Pass 10 variants and combinations: 4 sorts × Made with All / one tool (TC-011 – TC-018); upgrade-needed vs normal creation (TC-055, TC-043); width 1199 / 1200 (TC-065, TC-066).
- Pass 4 numbers: 1200 px both sides (TC-065, TC-066).
- Rule 2 wait thresholds: generating in the panel (R-030 → TC-049).
- Pass 8 exits: info card, delete confirmation and upgrade window (Exit × stage grid); every unnamed exit is an Open question with an observing row.
- Pass 11 / 12: no `inventory.json` (Figma not read), so no control trace; the only entry is the Photo Editor rail.
- Ordering: TC-036 (cancel) runs before TC-035 (confirm) on the same throwaway creation; TC-063 deletes one of W's creations and runs last for W; TC-064 after a manual upgrade, last of all.

## Not added (value check)
- MUI (translations, truncation of the strings and of 「translated tool names」 beyond TC-031): not part of this draft — REQ-003; no mui.json.
- B07 / B00 Figma (layout, icons, any extra strings): not read in this run, not owed by it — Q-14.
- B04's upgrade dialog body text, delete confirmation text, sort sharing and pinned rules: another feature's spec; not quoted in rows (REQ-001), only compared with the Launcher page (TC-034, TC-058) — Q-6, Q-15.
- Download file-name rule (B04: myedit_business_ + creation name): another feature's rule — recorded in TC-033, not judged (Q-10).
- Phones and tablets: 「Desktop only」; the mask below 1200 px is checked at the edge (TC-065); a phone check adds nothing the spec states — drop.
- Regression rows from past tickets (coverage rule 3): no ECL query and `list_ebugs` refused; none added — re-check before the first run.
- Build checks (standing input 3): no TR or RD Note yet.

## Parked (kept, Blocked until the fixture exists; phases.json › needs)
- TC-053 failed generation: no failure fixture known (Q-13).
- TC-064 after upgrading: needs a purchase, done by hand by a person.
- TC-041, TC-042 account E; TC-054 – TC-063 account W; TC-021 a second Chrome profile: accounts and profiles named by QA before the run.

## PM-only rows
- TC-001 – TC-066 (KC PM spec): Design pending (owner Mini) and B07 not read. Re-check every row when the Design is read (pass 7).

## Questions for PM
- Q-1 AI Generate rail item 「same design as MyEdit」.
- Q-2 Order vs the Launcher More list.
- Q-3 Sort choice shared with the Launcher page or separate.
- Q-4 How to unpin in the panel.
- Q-5 Pinned with filter, sort, search.
- Q-6 Delete confirmation text, buttons, cancel.
- Q-7 How the info card closes.
- Q-8 Search with a Made with filter; clearing.
- Q-9 Which panel is 「today's Photos panel」.
- Q-10 Download file name and format.
- Q-11 Date, time and resolution format in the info card.
- Q-12 Mask boundary and text.
- Q-15 Upgrade window body and close control.
- Q-16 Processing UI and position of a generating item.
- Q-17 「First」 with pinned creations.
- Q-18 Which tool names are cut off.
- Q-19 Alphabetical sort key.

## Questions for you
- Q-13 A failed AI Image Generator result on demo (fixture for TC-053).
- Q-14 Read the B07 Figma in a later draft once the Design is out of pending?
- Which accounts play roles A, E and W on business-demo, and is there a test purchase route for TC-064?
