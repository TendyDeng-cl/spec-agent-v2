# Update plan — myedit/photo-editor-v2-add-creations-ui-on-left-panel / web: new table → draft 20261230-061329

A new table: no approved version, so only *Not added* and the notes below apply (SKILL.md step 2).
Spec status: ready_for_rd (Knowledge Center, updated 2026-12-01). The test site has no build with this feature yet:
every row waits for QA to confirm a demo build (Precondition line 1).

## Summary
- 74 requirements (R-003 and R-061 not testable), 74 rows (P1 23, P2 34, P3 17), 14 Open questions, all for PM.
- Sources: the KC spec (three rule tables), the approved Launcher: 'Creations' UI Revamp spec for the shared rules it
  names, the spec's change log, and the product domain knowledge (KP rules, *Domain rules* in requirements.md).

## Found by the analysis
- Annotation trace: 26 blocks of the four spec boards (`extracted/boards/`, written from the text spec), all traced.
- Linked documents read (step 9, *Follow every link*): `extracted/linked-kc-docs.md`. The approved Creations page
  spec gave R-006, R-007, R-016, R-020, R-023, R-024, R-034, R-062; the two code-derived pages only give
  references (TC-041, TC-050 Notes) and fixture hints.
- Pass 9 hidden clauses: R-001, R-004, R-016, R-022, R-034, R-038, R-059, R-072 (grid in requirements.md).
- Pass 10 variants and combinations: four sorts × Made with (All, one tool) → TC-013 – TC-017; add by click and drag
  (panel and Recent Gen); Free vs paid plan for upgrade-needed creations; empty account vs video-only account.
- Pass 2 / 8: job states for AI Generate and for a creation generating elsewhere; exits for the panel, the two dialogs
  and a running AI Generate job.
- Every Open question has an observing row (Q-1 – Q-14 → TC-006, TC-020, TC-031, TC-032, TC-034, TC-042, TC-043,
  TC-046, TC-045, TC-056, TC-058, TC-060, TC-059, TC-071, TC-011, TC-050).

## Not added (value check)
- Figma screens (Design 5220-5356, PM S07 6470-54129, S00 6385-17793): not read in this run and not owed (REQ-001);
  the control and arrow inventory (passes 1, 11) and every look rule wait for a later Figma read and design check.
- Design change log 2026-12-22 (badge, tag, more & pin, processing margins 6px) and the premium icon's final art
  (「最終 UI 由設計決定」): design-check items, not table rows.
- R-003 (desktop only): scope; no phone Photo Editor exists to test.
- R-061 (the Creations page and Video Editor use the same upgrade dialog): rows belong to those features' tables.
- Creations page rules the panel spec does not take over (tag row, More (n), multiple choice and batch actions,
  Rename, mobile layout, URLs, e-mail texts): another feature's table (Launcher: 'Creations' UI Revamp).
- Today's embedded generator details from the code-derived KC page (Recent Gen list kept only while the editor stays
  open, the Edit tab on return, JPG output, reference images cleared, the restricted-prompt dialog): code-derived
  (未經人確認), so not Expected Results; TC-050 compares the panel with the embedded generator instead (Q-14), and
  TC-059 records the tab on return (Q-11).
- AI Generate failure dialogs and credit refunds: the spec states none and a failure cannot be forced on demo.
- Tickets (standing input 2, rule 3): `list_ebugs` was refused in this session; no regression rows. ECL tickets were
  not queried (the feature is not built yet).
- Build notes (standing input 3): no Testing Request yet.
- MUI: not part of this draft (REQ-001).

## Parked rows (needs a fixture the run may not have)
- TC-044: a failed image creation on the account (test-data).
- TC-047: an account with video creations only (test-data).
- TC-061: an account whose cloud storage is already full (KP-067: never made by filling an account).
- TC-070: a plan purchase for account D (the user's go-ahead only).
- TC-071: an account without Creator Pro / Studio Pro whose Image Enhancer (Classic) free downloads can be used up
  (one-way: run last).
- TC-010, TC-037 use up a creation made for them (fixtures.md); run them after the rows that read account A as it is.

## Questions for PM
- Q-1 – Q-14 (requirements.md › Open questions). The most important: Q-6 (how a generating creation behaves in the
  panel), Q-2 (sort shared with the Creations page or not), Q-9 (where a new AI Generate result sits), Q-14 (what
  「the same settings as today's embedded generator」 means and what to compare with).

## Questions for you
- None: the draft is for review on the review page.
