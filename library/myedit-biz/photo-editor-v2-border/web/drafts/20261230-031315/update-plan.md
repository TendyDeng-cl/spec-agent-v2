# Update plan — myedit-biz/photo-editor-v2-border / web: new table → draft 20261230-031315

## Spec files
- New (text spec set `specs/2026-12-30`): kc-photo-editor-v2-border-20261230-d049e62.md, the MyEdit Biz Knowledge
  Center spec `features/photo-editor-v2-border.md` at version d049e62 (PM Erin Chiu, updated 2026-12-09, Jira MB-501).
- Spec status: `ready_for_rd` (nothing to flag). Design: pending (UI Owner Mini); the MyEdit Design is a behaviour
  reference only. The spec's Figma links are not read in this run and are not owed (REQ-001).
- The rows wait for the build: business-demo has no build with the feature yet (RD just started); every Precondition
  starts 「The test site runs a build with this feature (confirmed by QA)」.

## Case changes
- New (60): TC-001 – TC-060, every row `new` (Toolbar, entry and panel 4, First open and defaults 3, Closing the
  panel 4, Color menu 12, Thickness, Blur and Opacity 8, None and remembered values 6, Border with other photo tools
  11, Layers, copies, project and export 6, Entry › AI Product Post 3, Entry › Design from Scratch 3).

## Found by the analysis
- Pass 2 / 8: no server job of its own; Job states lists the AI Replace, Enhance and Export jobs a border must survive; Exit × stage covers 「X」, empty area, another Photo and 「Border」 again on a coloured photo, a 「None」 photo and the open colour menu.
- Pass 3 (fields × rules): every number box gets in-range typing (TC-027), above-range typing (TC-028 – TC-030) and the uncovered below-range / decimal cases (TC-031, Q-2); every input is dismissed by Enter.
- Pass 4 (numbers): each range at both ends by drag (TC-024 – TC-026); Recently Used's 5 (TC-019); defaults 3 / 0 / 100 (TC-005).
- Pass 4 (during a gesture): live preview during a drag with a recording (TC-007, Q-6).
- Pass 5 (persistence): per-Photo memory (TC-036, TC-037), project reopen with a colour and with 「None」 (TC-052, TC-053).
- Pass 9 hidden clauses: shared Recently Used (TC-020, TC-021), values remembered under 「None」 (TC-033, TC-034), per-Photo storage, saved 「None」 values.
- Pass 10 variants: three colour sources and the picker's two ways (TC-014 – TC-017), three entries (R-005), background image and colour block (TC-003, TC-004), AI Replace and Enhance (TC-041, TC-042), plain / masked / cut-out photo (TC-006, TC-039, TC-038), Duplicate and Copy & Paste.
- Pass 10b control states: 「Border」 selected / not selected (TC-002, TC-011), 「None」 selected with the sliders enabled (TC-032), the swatch after the menu collapses (TC-013).
- Pass 11 controls: traced by hand in requirements.md › Controls (no inventory.json for a text spec).
- Pass 12 entries: AI Product Post and Design from Scratch get a UI pass each (TC-055 – TC-060).
- Knowledge Center: Thickness 0 (Q-4) from question #5045759e2628; Undo (Q-3), photo Opacity (Q-7) and Crop/Rotate (Q-8) from code-derived Editing Service notes, used as questions only.

## Not added (value check)
- Border look against Shape Outline (R-042): not testable — the spec says they need not match and gives no reference look.
- Panel colours, icons, group headings and layout: no MyEdit Biz Design yet (Q-1); reviewer may add rows when it arrives.
- Combinations of Color × Thickness × Blur × Opacity: not added — the four are free values, not chosen options; each range end and the 「None」 interplay has its own row.
- Undo / Redo expected results: not asserted (spec silent, Q-3); TC-045 records them.
- Photo selection after an empty-area click: the spec leaves it to the click position; TC-009 records it, not judged.
- Every Default palette colour applied one by one: not added; the palette is compared with Shape Outline's (TC-022) and colours are used across TC-014 – TC-019.
- MUI: not part of this draft (REQ-001).
- Open agent-registered eBugs (rule 3): `list_ebugs` was refused in this session; check again at Test Case review.

## PM-only rows
- TC-001 – TC-060 (KC spec): no MyEdit Biz Design frame yet (Design pending). Re-check every row when the Biz Design is attached (Q-1).

## Questions for PM
- Q-2 values below 0 and decimals. Q-3 Undo / Redo. Q-4 Thickness 0. Q-5 what counts as 色塊 and canvas background.
- Q-6 live-preview delay. Q-7 photo Opacity vs border. Q-8 Crop/Rotate and Corner with a border.
- Q-10 Recently Used order and 「None」. Q-11 which Enhance. Q-12 resize vs canvas zoom.

## Questions for Design
- Q-1 Biz Design (look of the panel). Q-9 width at which the colour dropdown collapses.

## Questions for you
- None for this draft; the account and media for the rows go into `web/fixtures.md` before the first run (Cutout plan, credits for AI Replace and Enhance, a cut-out product photo, a second image for Replace, a shape).
