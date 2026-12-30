# Update plan — myedit/support-recent-files-in-import-area-to-all-tools / web: new table → draft 20261229-195526

A new table: no approved version, so only "Not added" and the notes below apply (SKILL.md step 2.3).
Spec: the Knowledge Center text spec, version 85ff9cd, status `ready_for_rd` (no status warning needed). The test site
has no build with the feature yet: every row waits for one (Precondition line 1).

## Not added (value check)
- Figma reads (S11 node 6507-20535, Design node 11762-83234): left out — not read in this run by the requester's instruction and not owed; no arrows, control inventory or Design strings, so no control-trace or flow-arrow rows. Rows quote only the spec text.
- MUI (the strings 「Recent」, 「See all」, 「Sample」 in other languages): left out — MUI is not part of this draft (REQ-001).
- The Choose from MyEdit popup's own rules (search, sort, tags, storage, multi-select numbering, empty states): left out — S10's feature; this table checks only that See all opens it (TC-041 – TC-044).
- The S07 upgrade window's body text and 「Upgrade now」 → subscription window: left out as assertions — another spec's strings; given to the tester in TC-037's Notes. No row upgrades a plan (no purchase).
- A full journey after loading a file in every tool: left out (merge) — the tool sweep (TC-050 – TC-053) checks the row in every tool of S10 10.4; the load itself is checked in Image Enhancer (TC-030, TC-031) and Video Enhancer (TC-032).
- Widening the window back after narrowing (do dropped thumbnails return?): dropped — the spec states no rule; a characterization with no expected result.
- Recent on the empty tool page for every tool in the sweep: left out (merge) — the SEO page is checked per tool; the empty tool page is checked in Image Enhancer (TC-002, TC-031).
- TC-022 (failed creation not shown): parked, not dropped — needs a failed-generation fixture the run cannot force; record Blocked (test-data) until one exists. phases.json is written when the first run is planned.
- Open eBugs as regression rows (rule 3): none added — the feature is new and list_ebugs was refused in this session (mcp-checkpoints.md).

## check.ts
- 0 errors. Two warnings left on purpose: no `arrows.json` and no `figma-frames.json`. Both come from the Figma, which this run does not read (it is not owed). They go away when someone reads the Figma for a later draft.

## Questions for PM
- Q-1 – Q-5, Q-7 – Q-10 (requirements.md › Open questions), each with the row that observes it.

## Questions for Design
- Q-6 thumbnail counts and drop widths.

## Questions for QA
- Q-11 the Mobile rows in a narrow desktop Chrome window.
