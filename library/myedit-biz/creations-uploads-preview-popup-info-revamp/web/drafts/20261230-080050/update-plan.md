# Update plan — myedit-biz/creations-uploads-preview-popup-info-revamp / web: new table → draft 20261230-080050

## Spec files
- New: kc-creations-uploads-preview-popup-info-revamp-20261230-5d26295.md (KC PM spec B17, MB-498, version 5d26295). Text spec only; its Figma links were not read in this run and are not owed by it.
- Spec status: `ready_for_rd` (no warning needed). Design: pending (Mini). KC board: not live, planned for v2.1 (2027-01-28).
- The test site (https://business-demo.myedit.online) has no build with this feature yet: every row starts 「The test site runs a build with this feature (confirmed by QA)」.

## Case changes
- New (70): TC-001 – TC-070, all `new`. Sections: Popup layout 6, Info rows — Creations 32, Info rows — Uploads 4, Actions 13, Arrows 7, Results that do not open the preview 4, Plans 1, Small screens 2, Other preview places 1.

## Found by the analysis
- Annotation trace: 48 blocks traced (every paragraph and table row of the spec); the three Figma links → Q-10; the MyEdit S17 pointer → label.
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame read」.
- Pass 9 hidden clauses: original-file size (R-023 → TC-031, TC-039), local and saved time (R-025 → TC-032, R-026 → TC-041), Agent not mentioned (R-019 → TC-010, TC-019), Resolution waits for the original (R-047 → TC-037), nothing calculated (R-055 → TC-033), no file format (R-057 → TC-039, TC-040), Launcher tab stays (R-043 → TC-047 – TC-050).
- Pass 10 variants: one row per model tool (5), per AI Product Background style (4), per 17.4 #1 tool (6), per tool the spec does not list (7, Q-4), per Use Prompt tool (4), per Open in Editor file kind (4), per list order (tag, search, sort, Uploads).
- Pass 4 numbers: 128-character title (TC-005), 2-line title (TC-005, TC-006), 4-line prompt (TC-035, TC-036), 1200 / 1201 px (TC-068, TC-069), 「00:05」 (TC-033).
- Pass 8 exits: popup close (TC-003); Esc and click outside n/a (spec silent).
- Pass 12 entry points: Creations Image tab (primary), Creations Video tab, Uploads; other preview places → Q-8 (TC-070).
- Ordering: TC-054 and TC-055 delete throwaway items and run last in their section; TC-037 turns network throttling off afterwards.

## Not added (value check)
- MUI (labels in each language, 17.2 #3 「in each language」): not part of this draft (REQ-001).
- B06 rules until B17 ships (Scope 2): not testable on a build with B17 — B06's own table.
- Open in Editor details beyond the click (project name, aspect ratio, missing file, pop-up blocker, unsupported file): B06's rules, not changed by B17 — left to a B06 table.
- Upgrade window body text and 「Upgrade now」: B04's rules — the row only checks the title the spec names (TC-066).
- Delete dialog wording: 「today's dialog」 with no text in the spec; the code-derived wording is not a source — dropped (characterization).
- Esc / click outside to close the popup, ‹ › keyboard keys: spec silent — dropped.
- Card More menu, tags, search and sort themselves: B04's table; used here only as the list the arrows walk.

## Parked (kept, Blocked until the fixture exists)
- Every row: no build with the feature on the test site yet.
- TC-038: no way known to make an image whose size can't be read (Q-7).
- TC-065: needs a storage-full account with an expiring creation.
- TC-066, TC-067: need a Biz Free account with suitable creations.
- TC-022, TC-023, TC-046: need older results without a saved model / style.

## PM-only rows
- TC-001 – TC-070 (KC spec): no Design frame read (Design pending). Re-check every row when the B17 Design is read (pass 7, Q-10).

## Questions for PM
- Q-2 Duration value and rounding vs today's actual-length update.
- Q-3 Use Prompt model for a result with no saved model.
- Q-4 Rows of the tools 17.4 does not list; 「Text to Video」 vs 「AI Video Generator」.
- Q-5 Arrows at the ends of the list.
- Q-6 Popup after Delete.
- Q-8 Other previews (Recent Creations, editor panels).
- Q-9 Download rule (B06 states none); file name for Uploads items.
- Q-10 Design not read: labels and layout from text only.
- Q-11 Tool value for Image to Video custom and template results.

## Questions for RD
- Q-1 Agent results' prompt and Use Prompt today (the spec's own open question).
- Q-7 How to make an image whose size can't be read; what shows before the original loads.

## Questions for you
- list_ebugs was refused in this session: check the feature's open tickets before the first run (rule 3).
