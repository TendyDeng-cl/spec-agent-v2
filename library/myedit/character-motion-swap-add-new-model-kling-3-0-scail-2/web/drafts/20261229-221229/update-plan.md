# Update plan — myedit/character-motion-swap-add-new-model-kling-3-0-scail-2 / web: new table → draft 20261229-221229

New table (no approved version). 95 rows (TC-001 – TC-102, IDs with gaps), all `new`, from the Knowledge Center spec
version 615ce0e (`ready_for_rd`, updated 2026-12-29). The test site has no build with this feature yet: every row
waits for one (Precondition 「The test site runs a build with this feature (confirmed by QA)」).

## Not added (value check)
- MUI: not part of this draft (request REQ-001).
- Figma reads (PM Spec, User Flow, 「Add 3rd party models」): not read in this run and not owed; strings come from the spec text only (Q-13). No figma-frames.json, so check.ts warns about the Figma comparison.
- Reference pptx 「MyEdit 3.9 Add 3rd Party AI Model Option」: location still to be added in the spec (Q-12).
- Landing page copy (R-056): out of the spec's scope; Web Commerce decides (KC #1c6cb26d5d86).
- Credit numbers per model and resolution (R-020): the MX spec is not in this set; rows record the credit line and the charge, never assert a number (Q-1).
- Kling 3.0 Motion Control maximum length (30 s): the same as today for all three models, so one Video Trimmer row per model (TC-036, TC-046, TC-054) stands for it; no separate 30.0 / 30.1 s rows.
- SCAIL-2 / Wan 2.2 Animate video side limits: no number in the spec; only the Kling-refused sizes are checked as accepted (Q-2). The refused classes for those two models are n/a in the Error classes grid.
- Video Trimmer for SCAIL-2 / Wan: no trimmed-clip generation rows; the minimum length is checked in the Trimmer only.
- A red-text check for under-200 px photos after a model switch: the minimum is 200 px for every model, so a switch cannot create it.
- Photo file size (5 MB today, from a code-derived document only): not in the spec.
- Each mode × each model on mobile: the mobile rows check the layout and the panel; generation combinations run on desktop only (TC-090 – TC-095).
- Upload, generation, Recent Gen, storage, leave dialogs, download: kept as today (spec › 維持現行與範圍外); their domain rules are n/a in requirements.md › Domain rules.
- Failed generation: no failure fixture, and failure handling is unchanged.

## Questions for PM
- Q-1 credits (MX spec), Q-3 what 720p / 1080p change, Q-6 mobile tooltip close, Q-7 two broken limits, Q-8 copy of the existing dialogs for the other models, Q-9 Model row in the Recent Gen preview, Q-10 model after reload, Q-11 whether bounds pass and how MB is counted, Q-14 NEW on Wan 2.2 Animate, Q-15 closing the mobile model list without a pick. Q-2 to RD (current size limits). Q-4 to Web Commerce (address). Q-5 to UI (logos). Q-12, Q-13 need files or Figma access.

## Questions for you
- Run order: the rows that need SCAIL-2 to accept a file first (TC-062, TC-063 after TC-042) and the generation rows before the My Library rows (TC-096 – TC-099 after TC-090 – TC-094).
- Fixtures to prepare before the build arrives: videos of one person at 1.9 / 2.5 / 2.9 / 3.0 / 5 / 10 / 40 s; 99 / 101 / 150 / 210 MB; 600 × 338, 604 × 340, 3850 × 2166, 3860 × 2160; photos 2600 × 1000, 1000 × 2600, 2500 × 1000, 1000 × 2500, 2800 × 1000, 3200 × 1000, 2000 × 1000, 199 × 300, 200 × 300, 250 × 375, 299 × 448, 1000 × 1500; a Home page template whose video breaks a Kling limit (TC-071); a result made before v6.1 (TC-100).
