# Update plan — myedit-biz/photo-editor-v2-photo-edit-by-chat / web: new table → draft 20261230-025715

## Spec files
- New: kc-photo-editor-v2-photo-edit-by-chat-20261230-f6b7034.md (KC PM spec, version f6b7034, read 2026-12-30). Text-only set, no PDF, no Figma.
- Spec status: `ready_for_rd` (no warning needed). Design: pending (MB-513, Mini): every row is PM-only.
- **Waiting for the build:** demo has no build with this feature yet (RD started 2026-12-30); every row starts 「The test site runs a build with this feature (confirmed by QA)」.

## Case changes
- New (107): TC-001 – TC-107, all `new`. Sections: Entry › AI Tools 3, Chat panel 4, Model menu 6, Send and generate 10, Continuous edits 7, Select Area 3, Done / Discard / Show Original 5, Output 2, Errors 5, Plans 1, Image size 2, Description limits by model 20, Generation by model 35, Entry › Background image 3, Confirm Credit Usage › Don't show again 1.

## Found by the analysis
- Annotation trace: 61 blocks traced (54 spec lines to requirements or questions, 7 headings as labels).
- Pass 2 job states and error classes: generate (whole, Select Area) × start, success, failure, retry; failure, not enough credits, disallowed word, server block, inappropriate result, cloud storage (grids in requirements.md).
- Pass 3 fields × rules: the one input × blank, limit and recovery, Enter, Shift+Enter, IME Enter (TC-017 – TC-021, TC-049 – TC-068).
- Pass 4 numbers: every description limit at the limit and at limit + 1 (TC-049 – TC-068); 1 image per send (TC-016); Qwen Image Edit 1024 px (TC-047).
- Pass 8 exits: Done and Discard × every stage (Exit × stage grid).
- Pass 9 hidden clauses: R-035 → TC-024, R-039 → TC-028, R-047 → TC-031 / TC-032, R-053 → TC-037, R-057 → TC-039, R-065 → TC-012 / TC-087, R-068 → TC-023.
- Pass 10 variants and combinations: 20 models × limit; 20 models × {Whole image, Select Area} = 40 combinations, 37 rows plus 3 n/a (no Select Area for the three Qwen models); Plan Free / Pro.
- Pass 10b control states: Done (TC-006, TC-015, TC-027, TC-034, TC-040), Show Original (TC-006, TC-033), generate button (TC-006, TC-015, TC-020, TC-021), Select Area per model (TC-011 – TC-013).
- Pass 11: no Figma inventory; the controls the spec names are traced by hand (requirements.md › Controls (text-read)). Owed until the Design arrives.
- Pass 12: background-image entry gets a UI pass (TC-104 – TC-106).
- Rule 2 wait thresholds: R-034 → TC-015, TC-031.
- Ordering: TC-107 ticks 「don't show again」 and runs last (one-way state). TC-014 → TC-015 → TC-016 run in a chain; TC-024's R1 / R2 feed TC-025 – TC-028 and TC-034; TC-031 feeds TC-032.

## Not added (value check)
- MUI (translations, truncation): not part of this draft (REQ-002); no mui.json written.
- Home-page hot-model entry, Download All, download from the canvas, Open in Editor, mobile: out of scope for Biz (PM 2026-12-11). Only the absence of the in-tool controls is checked (TC-007); Biz has no mobile version and no Photo Edit by Chat tool page, so no row.
- Future menu sync with MyEdit (R-059): not testable now; rows check the 2026-12-29 menu (Q-15).
- Behaviour from the two MyEdit reference documents: not readable here (Q-1); nothing beyond the Biz spec is expected.
- Page reload or closing the tab while generating, Undo / Redo of Done on the canvas, the tick's lifetime: spec silent — no row (Q-6 covers the tick).
- Code-derived KC facts (storage prompt texts and 「Generate Anyway」, AI Tools list on a background, background stays locked after Done): context only, not expected results.
- Price numbers per model and edit type: not in the spec (Q-5); rows record and compare, never assert a number.

## Parked (kept, Blocked until the fixture exists; phases.json › needs)
- TC-040 inappropriate result, TC-044 server block: need a trigger from RD (Q-9).
- TC-041 network fault mid-generation: by hand with DevTools.
- TC-042 low-credit account, TC-045 storage-full account, TC-046 Biz Free account with credits: accounts not named yet.
- Every row: waits for a demo build with this feature.

## PM-only rows
- TC-001 – TC-107 (KC PM spec): no Biz Design frame yet (MB-513 Design pending). Re-check every row when the Design arrives (pass 7).

## Questions for PM
- Q-1 Which MyEdit behaviours beyond the Biz spec apply (the reference documents).
- Q-2 Biz Design missing: layout and looks.
- Q-3 Place of Photo Edit by Chat in a background image's AI Tools list.
- Q-4 Do all 17 other models support Select Area.
- Q-5 Credits per model and edit type.
- Q-6 Confirm Credit Usage buttons, cancel, box label and how long the tick lasts.
- Q-7 Message and refund on failure and on not enough credits.
- Q-8 Profanity hint text and behaviour.
- Q-10 Which cloud-storage prompt, and Generate Anyway.
- Q-11 My Generated Assets vs Creations at release.
- Q-12 Qwen Image Edit with a photo over 1024 px.
- Q-13 Aspect-ratio change on Done and how to produce it.
- Q-14 Spaces-only description.
- Q-15 Menu changes between 2026-12-29 and the run.
- Q-16 Where 「Original」 sits; results list before the first result.
- Q-17 What Show Original shows after several rounds.
- Q-18 How description characters are counted.

## Questions for RD
- Q-9 Triggers for a server block and an inappropriate result; what happens to the round and credits on a block.

## Questions for you
- Which demo build carries the feature (every row waits for it), and which accounts are the Free, low-credit and storage-full fixtures (web/fixtures.md is not written yet).
