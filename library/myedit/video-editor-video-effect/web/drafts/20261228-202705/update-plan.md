# Update plan — myedit/video-editor-video-effect / web: new table → draft 20261228-202705

New table (no approved version): 133 rows (TC-001 – TC-133), every row `new`, from REQ-001. Rows wait for a demo
build with the feature (none yet on 2026-12-28).

## Spec
- KC spec `myedit/features/video-editor-video-effect.md`, version db4469948bda, spec_status **ready_for_rd** (PM
  confirmed, RD may start); Design status **pending** (UJ, due 2027-01-08). Search lists it as not live yet (v6.1,
  planned 2027-01-28).
- Figma links (PM boards E-1 – E-6, V-1 – V-4, rule tables R-E / R-A) not read in this run by the requester's
  instruction: every row is PM-only (Q-19).

## Found by the analysis
- Annotation trace: 68 blocks traced (every table row of the spec, the Open Questions and the answer of #dcaae94883e6).
- Pass 4 (numbers): 5 s default, shortening to the main track's end, 0.1 s minimum (TC-010, TC-013, TC-014, TC-015),
  12 preset colours (TC-059), 121 templates (TC-005), 1 s transition overlap (TC-109).
- Pass 4 (scenarios): handles dragged outward and inward on both sides (TC-042, TC-043), body moved both ways (TC-044),
  partial overlap (TC-030), both twin handles stopping at a neighbour (TC-034, TC-035), slider drag recorded whole
  (TC-065, TC-087).
- Pass 9 hidden clauses: thumbnails made without the clip effect (TC-097); settings kept with the project (TC-077,
  TC-111).
- Pass 10 variants: selected item kinds (TC-016 – TC-021), drop targets (TC-025 – TC-028), colour inputs (TC-060 –
  TC-062), each Old Movie parameter (TC-064, TC-073), Premium for both parts and both accounts (TC-124 – TC-130).
- Pass 10b control states: Paste greyed / enabled (TC-050, TC-051), parameter buttons selected (TC-059, TC-064, TC-070),
  Clip Effects selected (TC-082, TC-101), Effect track expanded / collapsed / hovered (TC-038 – TC-041), icons hidden /
  shown (TC-037, TC-106).
- Pass 11: no `inventory.json` (Figma not read); every control the spec names is pressed by a row (requirements.md
  › Variants and the rows' Actions); the HEX input and number box are dismissed by Enter (TC-062, TC-066).
- Pass 12: entries listed in requirements.md › Entry points; no toolbar sheet for MyEdit.
- Standing inputs: request ledger REQ-001; domain knowledge KP-004, KP-012, KP-020, KP-031, KP-035, KP-041, KP-050,
  KP-051, KP-056, KP-068 applied, the rest n/a with reasons; Knowledge Center read (knowledge-center.md,
  mcp-checkpoints.md); tickets not read (`list_ebugs` refused in this session); no build notes yet.
- Every Open question has an observing row except Q-19 (Figma read, no row).

## Not added (value check)
- R-048 parameter ranges, defaults and units per template: not testable until RD gives them (Q-8); rows compare with a
  freshly added template instead of numbers.
- R-075 Copy / Paste of clip effects: drop — the spec leaves it out of this version and main-track clips have no Copy /
  Paste today.
- R-085 GA events (view_limitation_popup category_ID, apply events): drop — analytics not visible in the app.
- 「Remove Effect」 button on the Clip Effects parameter page (spec change log 2026-12-24 14:30 and the answer of
  #dcaae94883e6): older spec — replaced the same day (15:31) by the list's 「None」 (R-059, R-060; TC-086 checks no remove
  button).
- Earlier change-log rule 「點片段右下的 clip effect icon 回參數頁」 (2026-12-16 10:10): older spec — replaced at 10:21
  (R-071, TC-105).
- Recently Used cap of 48: not asserted — it comes only from a code-derived KC page that no one confirmed; TC-009
  compares with Transitions on the same build (Q-1).
- 「不用時間軸的 Delete，因為選取片段按 Delete 會刪掉整個片段」: no row of its own — it explains why 「None」 removes a clip
  effect and states existing Delete behaviour.
- PiP, text and sticker Clip Effects (「下一版再看」): no rows beyond TC-081, which checks they have no 「Clip Effects」.
- MUI: not part of this draft (REQ-001).

## PM-only rows
- TC-001 – TC-133 (KC spec text): no Design frame yet (Design pending, due 2027-01-08; Figma not read in this run).
  Re-check every row when the Design and the PM Figma boards are read.

## Questions for PM
- Q-1, Q-3 – Q-7, Q-9, Q-10, Q-12 – Q-14, Q-17, Q-18, Q-20, Q-21 (requirements.md › Open questions).

## Questions for RD
- Q-8 parameter definitions, Q-15 order with Adjust and BG Blur, Q-16 transition with clip effect.

## Questions for Design
- Q-11 Enhance gradient and parameter icons; Q-17 panel title (with PM).

## Questions for you
- Q-2 access to 「MyEdit Video Effects List.xlsx」 (SharePoint) to check the 121 templates, their categories and
  Premium usage; Q-19 the Figma read for the next draft.
