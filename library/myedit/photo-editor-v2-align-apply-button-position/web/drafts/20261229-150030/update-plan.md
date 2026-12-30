# Update plan — myedit/photo-editor-v2-align-apply-button-position / web: new table → draft 20261229-150030

A new table (no approved version). Spec: the Knowledge Center spec, version 548aff4, status ready_for_rd. 32 rows, all
`new`, every row waiting for a test-site build with the feature (none on https://demo.myedit.online on 2026-12-29).

## Not added (value check)
- Undo after Done or Discard (one history step for Done, none for Discard): drop — the spec does not state it; only KC code-derived notes describe it.
- 「Done」 locked while a Mask selection is still loading: drop — KC code-derived only (derived-base-feature-editor-tool), not in the spec; a run that sees it records it as an observation.
- Done / Discard on the embedded AI tools (Enhance, AI Replace, AI Removal, Photo Edit by Chat): drop — not changed by this spec; Enhance is used only as the reference look (TC-002).
- Leaving or reloading the editor while in Crop/Rotate or Mask mode: drop — the spec changes only how the mode is left; leaving the editor is unchanged (KP-025 n/a).
- AI Extender credits, image count and failure handling: drop — 「click behaviour unchanged」; no number is stated by this spec.
- Hover tooltips on 「Done」, 「Discard」 and 「Extend More」: drop — the spec states none.
- Mobile web (narrow window under 1200 px): drop — the spec says nothing of a narrow layout; R-030 checks 1280 × 720 only.
- Regression rows from open eBugs (rule 3): park — list_ebugs was refused in this session; pull the feature's tickets before the first run.
- Figma PM Spec Board (node 4442-1960): not read in this run and not owed (run brief); rows quote the spec text only. When it is read, the positions and looks it draws may refine TC-001, TC-002, TC-009, TC-022, TC-023.
- MUI: not part of this draft (run brief).

## Questions for PM
- Q-1 What the Esc key does in Crop/Rotate and Mask mode (TC-008).
- Q-2 Whether the classic Photo Editor keeps 「Apply」 (TC-040).
- Q-3 Whether 「Done」 can be pressed before any change in the mode (TC-016).

## Questions for you
- Every row waits for a demo build with the feature: confirm it on the site before the first run (each Precondition's first line).
- TC-030 – TC-032 need an AI Magic Designer project saved earlier on the test account (new ones start in MyEdit Business).
