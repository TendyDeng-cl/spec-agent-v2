# Update plan — myedit/speech-to-text-ai-rewrite / web: new table → draft 20261229-203605

Request REQ-001 (2026-12-29): a new web table drafted from the Knowledge Center spec, without human review, Figma not
read, MUI not included. 116 rows, all `new`; the rows wait for a demo build with the feature (none on 2026-12-29).
Spec status: `ready_for_rd` (Knowledge Center, PM Christine, updated 2026-12-18), so no status note is owed.

## Not added (value check)
- R-031 (results saved to My Library, later My Creations): older / later spec — comes with the My Library item in a later release; no row now. TC-040 checks the current 「not saved」 rule instead.
- The Clean Transcript tab's own empty-state wording, its strike-through and its srt download (kc-01, kc-08, kc-12): drop — the sibling spec `speech-to-text-ai-clean-up.md` owns them; this table only checks that the tab is empty (TC-010) and uses Clean Transcript as a comparison (TC-048).
- Out-of-scope requests (translate, email / LinkedIn / marketing tone, subtitles, speaker-separated transcript; kc-08): merge — there is no control to ask for them (TC-064); the rules they rest on are checked by TC-044 (L3), TC-037 (txt only) and TC-054 (G5).
- A second-failure row (retry fails again) for each job: drop — the spec is silent; `n/a (spec silent)` in the Job states grid.
- The 「Audio Language Not Matched」 body text and the 12-language dropdown list from the code-derived KC page: drop as expected values — not confirmed by a person; the list is used as test data only (TC-074 – TC-085), the label difference is Q-4.
- Rows needing what the run cannot provide yet — park, don't drop (`needs`, listed under `unavailable` when a run plan is made):
  - TC-086, TC-087, TC-088, TC-089: a forced generation / Regenerate failure (RD fixture).
  - TC-094, TC-095, TC-096: a test account with a balance below the price (never buy credits; free route: a test account that has used its credits).
  - TC-098: a test account without a subscription but with credits.
  - Every row: a demo build with the feature (confirmed by QA), and the recordings listed in `requirements.md` › Test data, which QA prepares with their scripts.
- Wait thresholds of coverage rule 2 (5 s / 10 s): not asserted on the AI processing windows — the spec gives no time limit; the rows record the wait (TC-005, TC-023, TC-052, TC-069) and check the window ends in a result (R-088).
- Figma reads (dated frames, control inventory, arrows; reading steps 8 and 10): not in this run and not owed (REQ-001). The Design change log entries of 2026-12-23 and 2026-12-28 (「New Version (Click to edit)」 box style, mobile margin) were not compared.
- MUI section: not part of this draft (REQ-001).
