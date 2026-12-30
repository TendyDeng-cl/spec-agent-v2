# Update plan — myedit-biz/launcher-add-global-search / web: new table → draft 20261230-074144

New table: no approved version. Spec `kc-launcher-add-global-search-20261230-86f5e5f.md` (Knowledge Center version
86f5e5f, status `ready_for_rd`, PM confirmed, updated 2026-12-15). The site has no build with this feature yet: every
row waits for QA to confirm a build on https://business-demo.myedit.online (REQ-001).

## Summary
- Requirements: R-001 – R-101 (99 testable, 2 NOT TESTABLE: R-032, R-084).
- Rows: 122, every one `new` (P1 16, P2 58, P3 48).
- Open questions: Q-1 – Q-16 (Q-1 has no row: the Figma boards are not read in this run).

## Found by the analysis
- Reading: the spec is one text file, read whole (all sections, the keyword table, the linked question's answer);
  `specs/2026-12-30/extracted/board-notes.md` traces every spec item to its requirements. No PDF boards, so no
  `boards/`, `annotation-trace.json` or OCR; no Design arrows (`arrows.json` not written: the Figma flow is not read).
- Pass 3 (fields): one input (the search input): placeholder, focus on open, Ctrl/⌘+A, text kept / cleared by each
  way of closing (TC-006, TC-015 – TC-022).
- Pass 4 (numbers): 3 recent searches (TC-025 selects 4), 3 recommended tools drawn 6 times (TC-030), up to 3 per
  group with 4 fixtures each (TC-042 – TC-044), 2 recent results (TC-058), 1200 px boundary at 1199 and 1200
  (TC-126).
- Pass 5 (persistence): recent searches per account and across sign-out (TC-027), typed text across close / reopen,
  page switch and reload (TC-015 – TC-019).
- Pass 8 (exits): Esc, click outside, select, page switch and reload × empty / results / no results (`### Exit × stage`).
- Pass 9 (hidden clauses): what is saved and when, per-account storage, own files only, generating items left out
  (`### Hidden clauses`).
- Pass 10 (variants): the 10 Launcher pages, Windows / Mac shortcuts, the 4 project types, the 3 upload types,
  English / other languages, the 3 pages with their own search, every keyword of every tool (TC-068 – TC-097).
- Tools order: match levels checked with tools from different categories so each level is seen to beat the menu
  order (TC-035, TC-054 – TC-057, TC-080).
- Pass 12 (entry points): the window opens from all 10 Launcher pages by click and Ctrl+K (TC-001, TC-007); the
  full table runs from Home, with Projects / Creations / Uploads / Agent passes (TC-020, TC-114 – TC-121).
- Standing input 7 (Knowledge Center): `knowledge-center.md`, `mcp-checkpoints.md`. The guest rule comes from the PM
  answer #f65e849157d8 (newer than B00's 「sign-in required」).
- Rule 2 (wait thresholds): R-101 → TC-033.

## check.ts
- No errors. Two warnings left on purpose: no `arrows.json` and no `figma-frames.json`. Both come from the Figma reads,
  which this run does not do and does not owe (REQ-001). No `figma-pending.json` is written either, since nothing is
  owed.

## Not added (value check)
- MUI rows: left out — REQ-001 (MUI is not part of this draft).
- Figma B01 / B00 layout, icons, thumbnails, highlight look: left out — not read in this run and not owed (Q-1).
- R-032 (separate keyword list, Agent data not reused): drop — internal data source; its visible effect is TC-040 and
  the keyword rows.
- R-084 (Google Sheet as maintained copy; update process): drop — a maintenance process; the sheet was not read (Q-11).
- Failed-creation half of R-045: park — needs a failed creation fixture; TC-061 runs the generating half and Notes say
  so.
- Real phones and tablets for R-100: park — the web table runs in desktop Chrome; TC-127 uses device emulation.
- Guest rows TC-122 – TC-125: park until Launcher Guest Access (MB-470) is live on the test site (planned v2.1).
- Mac rows TC-003, TC-008, TC-022: kept, need a Mac with Chrome.
- Regression rows from tickets (rule 3): none — the feature is new, and `list_ebugs` was refused in this session.
- Build checks (standing input 3): none — no Testing Request or build exists yet.
- Job states beyond the search itself: n/a — the feature runs no generation job.

## PM-only rows
- Every row is from the PM text spec; the Design is still in progress (UI Owner Mini, due 2027-01-05). When the Design
  is read, every row is re-checked against it (analysis pass 7).

## Questions for PM
- Q-2 Upload detail line text · Q-3 languages and localized tool names · Q-4 Recommended for you with fewer than 3
  tools / distinct tools · Q-5 Recent searches and Recommended next to results · Q-6 Ctrl/⌘K while open or in
  another box · Q-7 Agent with an empty conversation · Q-8 Tool or Agent result from an Agent conversation · Q-9
  place of 「Recent results from {top tool}」 · Q-10 the Agent result's detail line · Q-11 Google Sheet vs the spec's
  keyword table · Q-12 duplicate recent searches · Q-13 keyboard at the ends · Q-14 meaning of 「newest」 · Q-15 Advisor
  product name · Q-16 which tools need a file / have their own Launcher page.

## Questions for you
- Q-1 The Figma boards are owed to nobody in this run; read them once the Design is done (due 2027-01-05).
