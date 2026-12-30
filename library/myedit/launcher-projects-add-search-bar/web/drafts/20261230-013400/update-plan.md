# Update plan — myedit/launcher-projects-add-search-bar / web: new table → draft 20261230-013400

Spec: Knowledge Center spec `myedit/features/launcher-projects-add-search-bar.md`, version 190b3ec, status
**ready_for_rd** (no warning needed). The rows wait for a build with the feature on demo (REQ-001).

## Found by the analysis
- Annotation trace: 42 blocks traced (39 to requirements or questions, 3 labels: two unread Figma source links and the closed question #e9dcd63b749e).
- Pass 9 hidden clauses: R-017 (whole tab searched, no load-more) → TC-024; R-020 (spaces not trimmed) → TC-019; R-037 (no shared text with the global search) → TC-066.
- Pass 10 variants: R-013 per tab (TC-012, TC-040, TC-060, TC-025, TC-062); R-035 per tab (TC-050, TC-052); R-019 per editor (TC-017, TC-018); R-032 Home / Creations (TC-042, TC-043); R-033 return by Back / sidebar (TC-044, TC-045); R-041 cleared by × / by deleting (TC-064, TC-065).
- Pass 8 exits × stages: four field stages × seven exits (requirements.md › Exit × stage).
- Pass 12 entry points: user menu (TC-070), Podcast link (TC-071), editor panel (TC-072); primary: Launcher sidebar.
- Domain knowledge: KP-020 → R-019, KP-044 → R-043, KP-045 → R-009, KP-046 → R-042; the rest n/a with reasons.

## Not added (value check)
- Look of the search icon, field and × (R-012), and the responsive collapse order of the Design update of 2026-12-11 (125 / 150 dpi, search bar 200 / 160 px): park — the spec says QA does not verify the look until Design's new design is out (Q-7).
- Comparing the no-results illustration and layout with the finished design: park until QA has the design and the SharePoint illustration (Q-3); TC-050 / TC-052 keep screenshots for it.
- The search together with batch delete (Select All / Ctrl+A only picks filtered cards; changing the text clears the selection): drop here — it is a rule of the separate spec 「Project: Support Batch Delete」 and belongs to that feature's table.
- What the header global search lists beyond the Projects-group rule: drop here — the separate spec 「Launcher: Add Global Search」.
- A disabled search field: drop — question #e9dcd63b749e was closed without an answer; the spec defines no disabled state.
- MUI (other UI languages): not part of this draft (REQ-001).
- Fixtures that may not exist: TC-060 / TC-061 need generating and failed AI Video Storyteller task cards (a generation costs credits; a failure cannot be forced), TC-025 needs an AI Mini Drama project, TC-061 / TC-066 need the global search in the same build — park, don't drop: record Blocked (test-data) when missing.

## PM-only rows
- None marked: the spec is a PM text spec and no Design frame was read (REQ-001); every row is written from the PM text and the answered questions. When the Design is read, re-check every row against it.

## Questions for PM
- Q-1 full text of the mobile not-supported notice (TC-080, TC-081).
- Q-2 「More projects」 wording and the full list of renamed places (TC-006, TC-007).
- Q-4 empty tab during a search (TC-047).
- Q-5 inline card rename during a search (TC-048).
- Q-6 (with Design) × in an empty field (TC-036).

## Questions for Design
- Q-3 no-results illustration and layout to compare with (TC-050, TC-052).
- Q-7 whether the new search design is delivered (no row until then).

## Questions for you
- None that block the draft. Open eBugs were not checked: `list_ebugs` was refused in this session.
