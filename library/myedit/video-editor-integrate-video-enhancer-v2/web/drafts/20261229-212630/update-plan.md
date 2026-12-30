# Update plan — myedit/video-editor-integrate-video-enhancer-v2 / web: new table → draft 20261229-212630

A new table (no approved version). The Knowledge Center spec is ready_for_rd (no status warning). The test site has no
build with this feature yet: every row's Precondition says it waits for one, and nothing has run.

## Spec files
- New: kc-video-editor-integrate-video-enhancer-v2-20261229-5f9f3b1.md (Knowledge Center version 5f9f3b1139b8, a text
  spec; extracted into `specs/2026-12-29/extracted/boards/s01…s08.md` and `board-notes.md`). Figma links not read (not owed
  in this run).

## Case changes
- New (139): TC-001 – TC-139. Sections: Scope and entry (11), Enhance panel (7), Price (32), Input limits (16), Sending a
  clip (8), While enhancing (28), When done (11), Before / After and Enhance again (11), Results and storage (4), Emails
  (2), Failures (7), Plans (1), Entry: context menu (1).
- Parked (recorded Blocked until the fixture exists, `phases.json`): TC-003, TC-064, TC-071, TC-073, TC-108, TC-129,
  TC-130 – TC-137, TC-138.

## Found by the analysis
- Annotation trace: 161 blocks, all traced (R-…, Q-6, Q-10, Q-13, label / older).
- Pass 2 job states and error classes: grids in requirements.md (failure classes TC-131 – TC-137, send-time failures TC-070
  – TC-073).
- Pass 4 numbers: every rate of the 18-cell price table (TC-019 – TC-038), band ends 1 / 29.97 / 30 / 31 / 59.94 / 60 / 61 /
  120 fps (TC-039 – TC-044), rounding (TC-046), lengths 3.2 s / 90 s / 8:00 / 2:30.5 (TC-048), limits ±0.5 s (TC-051 – TC-055),
  resolution edges (TC-059 – TC-061).
- Pass 8 exits × stages: reload, leave and return, second tab across upload / processing / done (TC-089 – TC-093, TC-100,
  TC-101, TC-111).
- Pass 9 hidden clauses: R-028 (TC-126), R-029 (TC-104), R-030 (TC-069), R-037 (TC-068, TC-091), R-087 (TC-127) and others
  in the grid.
- Pass 10 combinations: Mode × Enhance Style × Output Resolution, 16 rows (TC-019 – TC-034).
- Pass 12 entry points: toolbar (primary), timeline right-click, clip more button, canvas right-click (TC-006 – TC-008,
  TC-139).
- Standing input 6 domain rules: KP-007 (R-034), KP-008 (R-115), KP-013 / KP-069 (R-113, TC-113), KP-031 / KP-035 / KP-068
  (R-114, TC-111), KP-039 / KP-040 (R-118), KP-043 (R-018); the rest n/a with reasons.
- Standing input 7 Knowledge Center: `knowledge-center.md`, `mcp-checkpoints.md`; the RD answer #dfed049fda18 conflicts with
  the spec on when credits are taken (Q-6).

## Not added (value check)
- R-025 (no rate found → no price, Enhance disabled): drop — every option the panel offers has a rate; not reachable.
- R-031 (editor export at most 4K / 30 fps): drop — the editor's own export rule, given as the reason for the settings.
- R-093 (emails configured on Feature ID VideoEditorEnhanceV2): drop — server configuration; its visible part is TC-129.
- R-105 (non-MP4 / MOV clip): drop — cannot occur, the main track takes only MP4 and MOV.
- No automatic splitting of long clips, and GA counting of length blocks: drop — out of scope in this version / analytics
  a tester cannot see.
- AI marks listing 「Enhanced • AI Edited」: drop — a later version (Edit with AI); this version has only 「Enhanced」.
- Future AI effects processed from the previous AI result (Video to Video): drop — not in this version.
- RD experiment on clip ids and overlay relinking (Open Questions table): drop — no behaviour stated yet; the visible part
  is TC-103.
- Regression rows from known eBugs (coverage rule 3): not added — `list_ebugs` was refused in this session and the feature
  has no build yet; to do at the first run.
- Build checks (standing input 3): none — no Testing Request or RD Note exists yet.
- Park: TC-064 (unreadable fps), TC-071 (storage full), TC-073, TC-108, TC-130 – TC-137 (server failures), TC-129 / TC-130
  (mailbox), TC-138 (second plan), TC-003 (second fresh account) — kept, Blocked until the fixture exists. Free route used
  for insufficient credits: an expensive setting on the normal account (TC-070).

## Questions for PM
- Q-1 Output Resolution disabled options in the editor · Q-2 Original tier thresholds · Q-3 seconds format and 「credit/sec」
  · Q-4 fps tier by actual or rounded value · Q-5 Professional hint text · Q-6 charge timing vs RD answer #dfed049fda18 · Q-7
  Enhance-again wording and disabled state · Q-8 first-use bubble text and scope · Q-9 menu Enhance while processing · Q-10
  email link host on demo · Q-11 leaving the panel before sending · Q-12 missing-media menu item · Q-13 final strings for
  the draft copy · Q-14 Undo keyboard shortcuts while processing.

## Questions for you
- None: the run had no reviewer; the questions above go to PM and RD through the review page.
