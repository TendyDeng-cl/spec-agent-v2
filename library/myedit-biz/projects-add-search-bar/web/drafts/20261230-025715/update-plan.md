# Update plan — myedit-biz/projects-add-search-bar / web: new table → draft 20261230-025715

## Spec files
- New: kc-projects-add-search-bar-20261230-7582ca7.md (Knowledge Center PM spec, version 7582ca7). Text-only set, no PDF; the Figma boards it links were not read in this run (requester's decision, not owed).
- Spec status: `ready_for_rd` (no warning needed). Design: pending. Every row is PM-only.
- **Rows wait for the build:** the test site has no build with this feature yet (REQ-001).

## Case changes
- New (57): TC-001 – TC-059, all `new` (TC-023 and TC-026 not used). Sections: Rename 7, Page search: opening the field 3, filtering 14, Marketing Video tags 4, Page search and global search 2, no results 5, closing and clearing 7, tabs, pages and reload 5, Create New 5, Small screens 5.

## Found by the analysis
- Annotation trace: 30 blocks traced (every spec line; the Figma and MyEdit links to Q-1 / Q-2, the derived page document as a label).
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame read」.
- Pass 9 hidden clauses: description not matched (R-016 → TC-016), unloaded projects searched (R-022 → TC-024), separate field text (R-045 → TC-049), generating tasks left out of global search (R-046 → TC-031).
- Pass 10 variants: four tabs (TC-011, TC-014, TC-015, TC-027; TC-044; TC-050 – TC-054), three tags × matching / no match (TC-027 – TC-029, TC-033 – TC-035), two editors (TC-003, TC-004), Home / Creations (TC-045, TC-046), phone / tablet (TC-058, TC-059).
- Pass 4 numbers: 1200 px both sides plus the edge (TC-055 – TC-057).
- Pass 8 exits: Exit × stage grid over the field's states (empty, text, spaces only, text deleted).
- Rule 2 wait thresholds: search loading (R-025 → TC-024).
- Every Open question that a row can reach names its row (TC-005, TC-007, TC-008, TC-010, TC-016, TC-018, TC-024, TC-025, TC-031, TC-032, TC-043, TC-047, TC-049, TC-057 – TC-059).

## Not added (value check)
- MUI: the rename in every other language and the no-mid-word-break check in other languages (Rename 3) — not part of this draft (REQ-002).
- Spaces-only search with No results (the 「or No results」 branch of Search 2): needs a tab where no project name holds a space, which the fixture set does not have; TC-021 checks the filtering branch, TC-032 the No results message — merge.
- Text of the tag's own empty page and of the small-screen mask: not stated in this spec (「today's」) — rows check which page or mask shows and record the text (TC-036, TC-055).
- Code-derived behaviour not in the spec (list scroll-to-top on new text, IME composition, Ctrl/⌘+A in the field, toolbar collapse by width, tablet detection limits): drop — RD tech guide only.
- The 1.12 release date of the rename as a build check: not testable from the site beyond recording the build (TC-001 Notes, Q-13).
- Figma B03 / B00 and MyEdit S03: not read in this run — Q-1, Q-2.

## Parked (kept, Blocked until the fixture or build exists)
- Every row: no build with the feature on the test site yet.
- TC-030, TC-031: a generating Marketing Video task spends credits; QA's go-ahead needed.
- TC-031, TC-049: need B01 (sidebar Search) in the same build (Q-12).
- TC-010, TC-054: account C with no projects; TC-036: account B with Promotion Video projects only.

## PM-only rows
- TC-001 – TC-059 (KC PM spec): no Design frame read (Design pending). Re-check every row when the Design is read (pass 7).

## Questions for PM
- Q-3 New Project vs Create New · Q-4 search icon on an empty tab · Q-5 exactly 1200 px · Q-6 rename in an editor without reload · Q-7 which pages are outside the Launcher · Q-9 AI Marketing Video leave dialog · Q-10 other places of 「My Projects」 · Q-11 Advisor description · Q-12 B01 in the same build · Q-13 1.12 vs v2.1 · Q-16 × on an empty field.

## Questions for Design
- Q-1 Figma boards not read · Q-8 loading state look.

## Questions for RD
- Q-14 projects shown before scrolling · Q-15 phone and tablet on desktop Chrome.

## Questions for you
- Q-2 MyEdit S03 is on the MyEdit connection: read it for the parts this spec leaves to it?
