# Update plan — myedit/import-source-from-creations-uploads-to-all-tools / web: new table → draft 20261229-200717

New table (no approved version). 154 rows, all `new`, from the Knowledge Center spec version 7fb7663
(`spec_status: ready_for_rd`, so no status warning). Drafted without human review (REQ-001); a person reviews it on the
review page. Every row waits for a demo build with the feature (RD started 2026-12-29).

## Found by the analysis
- Spec trace: every numbered item of 10.1–10.4 traced in `specs/2026-12-29/extracted/board-notes.md` (a text spec has no
  boards for `annotations.ts`).
- Pass 2 / 8: job states, error classes and popup exits gridded in `requirements.md`; most cells are `n/a (spec silent)`.
- Pass 9 hidden clauses: 21 requirements (R-001 … R-085) with an observing row each.
- Pass 10 variants: one row per tool entry of the 10.4 table (TC-092 – TC-148, plus TC-009, TC-012 – TC-014, TC-054, TC-055,
  TC-083, TC-085, TC-086), per empty-state tab, per Use-button media and per limit class.
- Pass 12 entries: SEO import area (primary), empty tool page from Launcher / search / tool card, + tile dropdown, Replace,
  Agent + menu, editor dropdowns, Create from Scratch's three entries, Use Case page.
- Standing input 6: KP-002, KP-006, KP-013/069, KP-031/068, KP-034, KP-041, KP-050/056, KP-051/058, KP-052/053 → R-054,
  R-091 – R-099, R-005; KP-067 rules the full-storage fixture; the rest n/a with reasons.
- Standing input 7: `knowledge-center.md`, `mcp-checkpoints.md`; S07 / S04 upgrade-window text (R-068), S05 pinned sort (R-017).

## Not added (value check)
- R-006, R-023, R-033, R-047, R-076 (mobile: full-screen popup, Choose a file, one-line tags, no storage, bottom sheets):
  park — this table is desktop Chrome only (requester); a mobile-web table or a narrow-window section can take them later.
- Every sort, search, tag and selection check on every tool: merge — they run on the primary tool (Background Removal) and the
  Agent; each tool row checks the media filter and one Use (pass 12: every other entry gets a UI pass, not the full table).
- Tag filtering of the Creations grid: drop — this spec does not say what clicking a tag does (the Creations page spec does).
- The Recent row itself and its See all (S11), Podcast Studio's Add Audio window (v6.2), Open in Editor (S06): drop — separate
  specs; only the last-used ordering this spec states is kept (TC-064).
- Per-tool import UI of Figma 10.4 (which tools use the import area, the dropdown or Replace), Figma strings and colours: not
  read in this run (requester); Q-1. Rows quote the spec text only.
- Parked rows (kept, `needs` in Notes; to `phases.json` when the run is planned): TC-035, TC-037 (full-storage account,
  KP-067), TC-080 (a plan upgrade: purchase), TC-064 (Blocked if the build has no S11 Recent row).
- Regression rows: none — the feature is not built and `list_ebugs` was refused in this session; re-check before the first run.

## Run order notes
- One-way browser state: TC-016, TC-018 (default sort) and the first-open check of TC-031 run in a fresh profile before
  TC-017, TC-019, TC-029 and TC-032 change the remembered side, tab and sort.
- Empty account: TC-042 – TC-049 and TC-045 run before TC-036 (which makes its first upload).
- Tag rows TC-024 – TC-028 change the account's Creations tag row; each removes what it added.

## Spec status
- `ready_for_rd` (PM Christine Lin, updated 2026-12-28); not live (planned 2027-01-28, v6.1). Open KC question #3c8a29e382cb
  (Audio Merger pick count) waits for PM.

## Questions for PM
- Q-2, Q-3, Q-4, Q-5, Q-6, Q-7, Q-8, Q-9, Q-11, Q-12, Q-13 (requirements.md › Open questions).
- Q-1 (per-tool import UI) and Q-10 (whether S11 ships in the same build) for RD / PM.

## Questions for you
- None that block the draft; the review decides the parked rows and whether a mobile-web section is wanted.
