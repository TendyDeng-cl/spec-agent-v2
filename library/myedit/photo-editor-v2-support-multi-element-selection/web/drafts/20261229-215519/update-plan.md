# Update plan — myedit/photo-editor-v2-support-multi-element-selection / web: new table → draft 20261229-215519

A new table: no approved version, so only "Not added" and the notes below apply (SKILL.md step 2.3).

- Spec: Knowledge Center text spec, version 2524e9a, status `ready_for_rd` (no status warning needed). Design: not_needed.
- Every row waits for a build with this feature on https://demo.myedit.online (RD started 2026-12-29; planned v6.1, 2027-01-28).
- 110 rows, all `new`: 75 requirements, 7 Open questions (Q-1 – Q-7), each observed by a row.
- MUI is not part of this draft.

## Not added (value check)
- Figma PM spec versions A and B (nodes 4366-153, 4366-329): older / not read — the run did not read Figma and does not owe it; the spec text states their rules. No UI wording beyond the spec's is expected in any row.
- Cmd + click, Cmd + A, Cmd + C / V on macOS: park — the table runs on Windows desktop Chrome; the Ctrl rows cover the rule (Variants grid lines n/a).
- 「不採用 Promeo 的作法」: merge — a rule by contrast, already checked by the ±1 rows TC-045 / TC-046 (13 and 25, not one shared size).
- Editing Service engine notes (minimum photo size 10 % of the project height, text minimum from the canvas width, a click inside the multi-select box drags the group): drop as Expected Results — code-derived, not confirmed by a person for this spec; the limit rows record values instead (Q-7).
- Exact font size limits (e.g. 8–200 from the AI Photo Slideshow derived doc): drop — another tool, code-derived.
- Text effects fading with text Opacity (open KC question #8a74ec0542fa): drop — unanswered; the spec keeps the known limitation, checked by TC-071.
- Narrow-window toolbar (buttons folding into More): drop — stated by the Text Opacity spec, not this one.
- Ctrl + A while a text is being edited, Paste with an empty clipboard, locked objects: drop — the spec is silent and no stated rule depends on them.
- Registered eBugs (regression rows, coverage rule 3): not added — `list_ebugs` was refused by this session's permissions; re-read at Test Case review.
- `phases.json` and `fixtures.md`: not written — nothing can run until the build exists; the run plan is made when QA confirms it.

## PM-only rows
- All rows: the spec is PM-only by design (design: not_needed), so no Design frame will replace them.

## Questions for PM
- Q-1 Send Backward results (mirrored examples) — TC-076, TC-077, TC-078, TC-098
- Q-2 Toolbar version of the first build; retire the version A rows once Text Opacity is live? — TC-022, TC-033, TC-034, TC-039, TC-042
- Q-3 Underline / Strikethrough / Bullet Points launch on the build — TC-023, TC-024, TC-067, TC-068
- Q-4 Shift + click on the background during a multi-selection — TC-015
- Q-5 How a multi-selection ends (empty canvas click, background click, Esc) — TC-018
- Q-6 Placement and selection of pasted or duplicated copies — TC-091, TC-093, TC-094
- Q-7 Font size limit values (for RD) — TC-047, TC-048, TC-051, TC-052, TC-053

## Questions for you
- None: QA confirms the build before any row runs.
