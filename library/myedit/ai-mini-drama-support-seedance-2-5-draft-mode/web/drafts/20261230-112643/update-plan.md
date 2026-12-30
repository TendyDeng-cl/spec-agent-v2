# Update plan — myedit/ai-mini-drama-support-seedance-2-5-draft-mode / web: new table → draft 20261230-112643

A new table: every row is `new`; only "Not added" and the notes below apply.

**Spec status.** The Knowledge Center spec is `ready_for_rd` (PM confirmed 2026-12-17), so no status warning applies.
It is not live yet (planned v6.1, 2027-01-28); the Design is still in progress (UI owner UJ) and its Figma was not
read in this run. RD has just started: **no row can run until QA confirms a demo build with the feature** (every
Precondition says so).

## Spec files
- New: kc-ai-mini-drama-support-seedance-2-5-draft-mode-20261230-c771b3d.md (Knowledge Center version c771b3d).

## Case changes
- New (89): TC-001 – TC-089 (R-001 – R-087; R-083 not testable).

## Found by the analysis
- Reading: a text spec, so no render, OCR, board files or annotation trace (reading steps 2–3 and 9 need boards);
  the spec's sections are kept in `specs/2026-12-30/extracted/board-notes.md`; `arrows.json` is empty (no drawn arrows).
- Pass 2 job states: Finalize and Retry get start, success, failure with refund, retry, second failure, partial (skip),
  leave and return, longest wait (TC-056, TC-060, TC-083, TC-085, TC-086, TC-088, TC-058).
- Pass 4 numbers and bands: the countdown bands get both ends — 14d at start, 13 d 5 h (still 14d), 73 h (4d normal),
  72 h (3d warning), 24–48 h (2d), 23 h 30 min (24h), under 1 h (1h), expired (TC-022, TC-034 – TC-040); the same for
  the My Projects mask (TC-075 – TC-077, TC-081).
- Pass 8 exits: Export popup ✕, Edit popup Cancel / ✕, leave and reload during Finalize, bubble reload (TC-007,
  TC-046, TC-058, TC-059, TC-066).
- Pass 9 hidden clauses: Finalize reuses the draft's inputs and seed (TC-061), 480p drafts checked on the exported
  file (TC-054), only finalizable videos charged, refunds and Retry charges read on the balance (TC-050, TC-056,
  TC-083, TC-085, TC-052, TC-088).
- Pass 10 variants: models on Landing and Storyboard (TC-011, TC-012, TC-019, TC-073, TC-074), bubble entry
  (TC-003, TC-006), the two ways to dismiss the Video Production bubble (TC-024, TC-025).
- Pass 10b control states: 「Finalize」 credits and disabled state as rows are checked, unchecked or changed to a
  finalized or expired version (TC-044, TC-045, TC-050, TC-051, TC-053); Edit popup controls for a finalized version
  (TC-065).
- Pass 11: no Figma inventory; the text-read controls in `board-notes.md` › Controls are each pressed by a row.
- Pass 12: entries are Landing (primary), Storyboard and My Projects (`requirements.md` › Entry points).
- Standing inputs: request ledger REQ-001 (new `requests.md`); tickets: none known (`list_ebugs` was refused in this
  session); build notes: no TR or build yet; domain knowledge KP-001 – KP-075 applied or marked n/a (R-084 – R-087);
  Knowledge Center: `knowledge-center.md`, `mcp-checkpoints.md`.

## Not added (value check)
- Every Duration × Aspect Ratio × Language combination with 「Seedance 2.5 Draft」: older/other spec — the spec says
  these settings are unchanged and lists none of their values; TC-010 checks the values are kept and the lists match
  Seedance 2.5 Flash, and the parent table holds the combinations.
- Story Outline and Characters & Scenes in detail: merge — unchanged by this spec (parent table); TC-014 checks that
  Draft mode adds nothing there.
- Leave-warning and reload rules for Draft generation (Generate Video): merge — unchanged from the parent table.
- Exact look of the warning style, dot, mask, Retry and tags: drop — the spec leaves every style to UI and the Design
  is not finished; rows say 「warning style」 / 「normal style」 and are checked again when the Design is read.
- A row per plan or for a signed-out user: drop — the spec states no plan difference (Q-11).
- MUI rows: not part of this draft (request REQ-001).
- Park (fixture needed, rows kept and Blocked until it exists, Q-13): aged drafts (TC-031, TC-034 – TC-040, TC-052,
  TC-068, TC-076, TC-077, TC-079, TC-081, TC-082, TC-088), a Finalize failure (TC-083 – TC-087), a low-balance
  account (TC-089). Free route: TC-034 and TC-081 need only a 19-hour wait and TC-031 a 1-day wait. Three accounts new
  to Draft mode (A, B, C) for the one-way bubble rows (TC-003 – TC-008, TC-023 – TC-025).

## Run order notes (for the run plan)
- First, before anything else on accounts A, B, C: the bubble rows (TC-003 – TC-008), then TC-023 – TC-025.
- Generate the Draft projects early (D, E, F, H) and finalize G fully, so the 19-hour and 1-day rows can be read on a
  later day of the same round.

## Questions for PM
- Q-2 Finalizing text (KC question #8c318f999ae0); Q-3 credit amounts; Q-4 bubble dismissed without Got it; Q-5 date
  format; Q-6 NEW badge rule; Q-7 Export with nothing checked; Q-8 Edit › Regenerate Video under another model;
  Q-9 singular and hour wording; Q-10 pending during or after a failed Finalize; Q-11 plan differences; Q-12 route
  back to Video Production after changing the model.

## Questions for RD
- Q-1 the real Finalize deadline (14 or 7 days); Q-13 fixtures on demo for aged drafts and Finalize failure.

## Questions for you
- None that stop the draft; the reviewer decides the parked rows and the merges above.
