# Update plan — myedit/ai-agent-enable-batch-editing-capability / web: new table → draft 20261230-060217

New table (REQ-001): 75 rows (TC-001 – TC-076; TC-032 not used), all `new`, from the Knowledge Center spec (version
82e8c02, ready_for_rd). The rows wait for a demo build with the feature (none on 2026-12-30). Figma not read (task
scope); MUI not part of this draft. Open questions Q-1 – Q-9 are in `requirements.md`.

## Not added (value check)
- Phase 2 (limit 20, collapsing beyond 10) and the Save chat history timing (R-010): drop — not in this spec's scope; no row.
- Reply wording (R-016): drop — IRIS decides it; rows check what a reply says, never its words.
- Estimated time values per cell (R-017): drop as a value check — the spec gives no values; rows check that each cell shows its own estimate.
- Layout, icon look and positions from the Figma Phase 1 page: not read in this run (task scope, not owed); rows check what the spec text states.
- 10-result rows for uploaded videos or audio files: merge — the 10 limit is one rule for every media (R-011); uploaded files are checked on photos (TC-025, TC-026), generated media at 10 and 11 per media (TC-009, TC-011, TC-038, TC-039, TC-049 – TC-052).
- All-failed rows for images and audio, partly failed rows for videos and sound effects: merge — the spec states one failure rule for every media; checked once per rule (TC-063 images, TC-064 audio card, TC-065 videos), see Job states.
- Regression rows from tickets (coverage rule 3): none — the feature is not built yet; `list_ebugs` was refused in this session (mcp-checkpoints.md).
- Build checks (standing input 3): none — no Testing Request or build yet.
- Parked, kept in the table (needs, to be tagged in phases.json when the run plan is made):
  - failure fixture (a way to make one or all results of a batch fail on demo): TC-033, TC-063, TC-064, TC-065, TC-066, TC-067;
  - moderation fixture (a prompt or file moderation blocks on demo): TC-068;
  - low-balance account (covers 1 image, less than 4): TC-076 — never spend credits to create it.
- Costly rows kept: TC-009, TC-012, TC-025 (10 images), TC-038 (10 videos), TC-049, TC-051 (10 audio). They are the stated limit per media and stay; the run plan may order them last.
