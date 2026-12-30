# Update plan — myedit-biz/photo-editor-v2-stock-ui-revamp / web: new table → draft 20261230-023210

## Spec files
- New: kc-photo-editor-v2-stock-ui-revamp-20261230-5f2b225.md (KC PM spec, version 5f2b225). Text-only set; Figma links not read in this run.
- Spec status: `ready_for_rd` (no warning needed). Design: pending (UI Owner Mini, icon pending): every row is PM-only.
- The test site has no build with this feature yet (RD started 2026-12-30): every row waits for QA to confirm the build.

## Case changes
- New (46): TC-001 – TC-042, TC-044 – TC-047, all `new`. Sections: Rail 2, Stock panel 5, Recently used 16, See all (Recently used) 4, Shared with the Video Editor 3, Premium stock 4, AI Product Post editor 4, Design from Scratch editor 4, Today's list replaced 1, Small screens 2, Sign-in 1.

## Found by the analysis
- Annotation trace: every line of board `kc-spec` traced (headings and source links as labels).
- Pass 4 numbers: latest 3 (TC-003, TC-011), up to 50 at 49 → 50 and 50 → 51 (TC-015, TC-016), 1200 px at 1199 / 1200 (TC-044, TC-045).
- Pass 5 persistence: reload (TC-017), browser restart (TC-018), other account (TC-019, TC-020), other profile (TC-021), cleared data (TC-022).
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame yet」.
- Pass 8 exits: back arrows of both See all pages (TC-006, TC-024), leaving through the rail (TC-026, Q-10).
- Pass 9 hidden clauses: per project (TC-014), per account (TC-019, TC-020, TC-029), browser storage (TC-022), no sync (TC-021), shared with the Video Editor (TC-027, TC-028), shared with AI Product Post / Design from Scratch (TC-035, TC-036, TC-039, TC-040), today's list replaced (TC-042).
- Pass 10 variants: add by click, drag, drag-to-replace, library page (TC-009, TC-010, TC-047, TC-007); re-add from library, Recently used, See all (TC-012, TC-013, TC-025); Premium mark in panel and library page (TC-030, TC-031); plan without / with Biz Pro (TC-032, TC-033).
- Pass 12 entry points: AI Product Post (TC-034 – TC-037) and Design from Scratch (TC-038 – TC-041) UI passes.
- Ordering: TC-022 clears account A's list and runs last among account A's rows; TC-008 – TC-014 use account B from an empty list, before TC-019 – TC-020; TC-042 needs the old-build list prepared before the build is deployed.

## Not added (value check)
- MUI (translations, truncation): not part of this draft (REQ-001).
- Figma B09 / B00 boards and their flow arrows, control inventory: not read in this run (REQ-001); no `arrows.json`, no `inventory.json`.
- Search when third-party stock is connected: a future item, not this version — drop.
- Cloud (cross-device) Recently used: a separate future Kanban item — drop; this version's no-sync rule is TC-021.
- Recently used with a photo removed from the stock library: no way for a tester to remove one — Q-9 (no row).
- On a phone or tablet: the spec states only the width rule (TC-044, TC-045); no separate mobile row.
- MyEdit S09 (the MyEdit version): another product's spec, not a source.
- Code-derived wording (「Recently Used」, 「See All」, 「Stock Photos」, mask text): not used as Expected Results — Q-1, Q-2, Q-5.
- Regression rows from tickets: `list_ebugs` was refused in this session and no ECL query was run; none added.

## Parked (kept, Blocked until the fixture exists)
- Every row: the feature build is not on the test site yet.
- TC-027 – TC-029: need the Video Editor Stock revamp (B16) on the same site (Q-8).
- TC-042: needs the old-build list prepared before deployment (Q-4).
- TC-030 – TC-032: need the baseline screenshots of today's Premium mark and prompt, taken before deployment (Q-6).
- TC-033: needs a Biz Pro test account.
- TC-015, TC-016: need 49 photos added to account A's list first (fixture work, no cost).

## PM-only rows
- TC-001 – TC-042, TC-044 – TC-047 (KC PM spec): no Design frame yet (Design pending, Mini). Re-check every row when the Design arrives (pass 7).

## Questions for PM
- Q-1 Label wording and casing (Design pending).
- Q-2 Stock library title.
- Q-3 Which photo leaves at the 51st.
- Q-4 Today's list entries after the update.
- Q-5 Small-screen threshold at exactly 1200 px and the mask text.
- Q-6 Premium mark and prompt: text, outcome, where the mark shows.
- Q-7 What a signed-out visitor gets.
- Q-9 Removed stock photos in Recently used.
- Q-10 Stock after leaving a See all page through the rail.
- Q-11 Does drag-to-replace count as added.

## Questions for RD
- Q-8 When the Video Editor Stock revamp (B16) is deployed with this feature.

## Questions for you
- Which test accounts fill the roles in `web/fixtures.md` (account without Biz Pro, second account, Biz Pro account), and can the baselines and old-build list be prepared before the build lands?
