# Update plan — myedit-biz/launcher-add-pinned-tools-section / web: new table → draft 20261230-024120

## Spec files
- New: kc-launcher-add-pinned-tools-section-20261230-8791b17.md (KC PM spec myedit-biz/features/launcher-add-pinned-tools-section.md, version 8791b17, read straight from the Knowledge Center). Text-only set, no PDF, Figma not read (not owed).
- Spec status: `ready_for_rd` (no warning needed). Design: pending (UI owner Mini): every row is PM-only.
- **No build yet:** RD has only just started (MB-486, v2.1). Every row waits for a build QA confirms (REQ-002).

## Case changes
- New (55): TC-001 – TC-055, all `new`. Sections: Layout 4, Pinning on category pages 14, Home: Pinned Tools and Popular Tools 13, Saved per account 2, Save failures 7, Loading pins 5, Leaving and sessions 4, Small screens 3, Guests 1, Taken-down tools 2.

## Found by the analysis
- Annotation trace: 50 blocks traced (one per spec sentence); one PM rationale line traced as a label.
- Pass 2 job states: pin save, unpin save, load pins (grid); error classes network / server (grid).
- Pass 4 numbers: 1200 px at 1199 / 1200 / 1201 (TC-050 – TC-052), Popular Tools ≤ 2 rows at three widths (TC-023), the removed 2-row limit (TC-021), about 0.25 s load (TC-041).
- Pass 5 persistence: per account across reload and sign-in (TC-032), another account (TC-033), a second open tab (TC-049, Q-13).
- Pass 8 exits: open a tool / reload / close tab / switch account while a pin is saving (Exit × stage grid).
- Pass 9 hidden clauses: R-018, R-022, R-024, R-027, R-028, R-035 (grid).
- Pass 10 variants: four category pages (TC-005 – TC-008), Home vs category for the tooltip, hover, card click, loading and load failure; the save-failure rule over Action × Surface (Combinations grid, TC-034 – TC-037).
- Pass 7 PM-only: all rows (no Biz Design).
- Ordering: the rows that pin start from account A with no pins and say in their Precondition what they need; TC-018 pins every tool and unpins all after. Failure rows (TC-034 – TC-045) use DevTools fixtures (web/fixtures.md).

## Not added (value check)
- MUI (translation, truncation): not part of this draft — REQ-003; no mui.json written.
- GA events: not in this spec (R-041) — drop.
- Global Search "Recommended for you" from pinned tools: the launcher-add-global-search spec's rule (R-042) — another table.
- Final card style by the UI designer: no Biz Design yet (R-043, Q-1) — park until the Design arrives.
- Figma B02 / B00 and the MyEdit S02 spec and questions the spec cites: not read in this run (R-044) — not owed.
- Small-screen mask texts and the session-expired popup text: the spec only says "today's mask" / "site-wide behaviour" and gives no words — rows check the mask and popup appear, the text is recorded, not judged.
- Phones and tablets: the spec says desktop only, no mobile version; the mask on phones is the site-wide rule, not this feature's — drop.
- Regression rows from open eBugs (rule 3): none; list_ebugs was refused in this session and the feature has no build yet — re-check before the first run.

## Parked (kept, Blocked until the fixture exists)
- Every row: waits for a build with this feature on demo (REQ-002).
- TC-017: no tool is known to be listed in two categories (Q-3).
- TC-038: no server-error route known (Q-14).
- TC-053: needs Launcher Guest Access MB-470 in the same build (Q-11).
- TC-054, TC-055: no route to take a tool down or remove it from a category page (Q-9).

## PM-only rows
- TC-001 – TC-055 (KC PM spec): no Biz Design frame yet (Design pending, UI owner Mini). Re-check every row when the Design arrives (pass 7).

## Questions for PM
- Q-2 Mask at exactly 1200 px (spec "below 1200 px" vs the code-derived rule "1200 px or less").
- Q-3 Which tools are listed in more than one category.
- Q-4 Row shown first in today's order and then reordered while pins load, or held.
- Q-5 Which "tabs" reload the pins after a load failure.
- Q-6 Toast when pinning from Popular Tools on Home.
- Q-7 Filled pin and unpin on a pinned tool's Popular Tools card.
- Q-8 Pin click only pins (does not open the tool).
- Q-12 Section titles 「Pinned Tools」 / 「Popular Tools」 on screen.
- Q-13 Second open tab updates without reload.
- Q-15 v2.1 Popular Tools list.

## Questions for RD
- Q-9 Route to take a pinned tool down / move it / remove it from a category page on demo.
- Q-10 Whether tools open in the same tab, and how to keep a save pending to test leaving.
- Q-14 Route to make the pin save return a server error.

## Questions for you
- Q-1 Biz Design pending: re-draft when Mini's Design arrives.
- Q-11 Which build carries both this feature and Launcher Guest Access MB-470.
