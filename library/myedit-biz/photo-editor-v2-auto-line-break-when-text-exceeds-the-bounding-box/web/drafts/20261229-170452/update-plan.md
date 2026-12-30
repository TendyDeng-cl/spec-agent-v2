# Update plan — myedit-biz/photo-editor-v2-auto-line-break-when-text-exceeds-the-bounding-box / web: new table → draft 20261229-170452

New table (no approved version): only "Not added" applies (SKILL.md step 2), plus the spec status the product profile
asks for.

## Spec status
- The Knowledge Center spec is `ready_for_rd` (PM confirmed 2026-11-30, last edit 2026-12-01). RD has only just
  started: the test site has no build with this feature, so every row waits for one (REQ-002).

## Not added (value check)
- R-017 (rule 1-1, Canva as the reference, not Promeo): drop — a reference for RD, not an observable rule.
- R-051 (Video Editor out of scope): drop — no behaviour stated for this item.
- MUI section: not part of this draft (REQ-001); the spec adds no on-screen text.
- The spec's own Open questions (vertical text cost and decision): drop — both answered in the spec (vertical text supported, PM 2026-12-01) and covered by R-018, R-019.
- Linked sources the spec names (MyEdit spec, U groups, MYED-535, dashboard v1-12.md): not read — the spec text carries their dated rulings; Figma is not part of this run (none exists for this spec).
- Regression rows from tickets (coverage rule 3): none — `list_ebugs` was refused in this session and no ECL query was run; read the feature's tickets before the first run.
- Undo granularity of typing (one step per character or per burst): not added — the spec does not say; TC-046 presses Undo until the paste is gone instead of asserting a count.
- Combinations of Direction × mode: not a separate grid — every switch direction × mode the spec states has its row (TC-035, TC-036, TC-038, TC-039, TC-040).
- Rows TC-048 – TC-053 (Auto Line Break off): parked, not dropped — they need a way to turn the setting off (Q-2).
