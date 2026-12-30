# Launcher: Add Pinned Tools Section — requirements (web)
Spec: kc-launcher-add-pinned-tools-section-20261230-8791b17.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/launcher-add-pinned-tools-section.md`, PM Christine Lin, ready_for_rd, updated 2026-12-23, Jira MB-486,
version token 8791b17c55e91811c3e0a0548bf050ca174fe808, read 2026-12-30 with get_document on cl-knowledge-center-myedit-biz).
Text-only spec set `specs/2026-12-30`; board `kc-spec` holds one line per spec sentence.

**The rows wait for the build.** RD has only just started (MB-486, planned for v2.1, 2027-01-28); the test site
https://business-demo.myedit.online has no build with this feature yet. Every row's Precondition starts with 「The test
site runs a build with this feature (confirmed by QA)」; nothing here has been seen on the site (REQ-002).

Tags: [KC §…] the KC spec, by its section and item (`2.1.4` = Pinning on Category Pages item 4, `D2` = Different from
MyEdit item 2); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is no Biz Design yet (spec header: design status pending, UI owner Mini) and the spec's Figma links
(B02 node 7416-104514, B00 node 7416-104349) are not read in this run and not owed (REQ-001): every row is PM-only (Notes
「PM-only: no Design frame yet」, coverage pass 7). Strings in Expected Results are the spec's own words. Where the spec
says "same as MyEdit" it gives the rule itself; the MyEdit spec and the MyEdit questions it cites are not read (another
product's connection).
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. Accounts and failure fixtures:
`web/fixtures.md`. MUI: not part of this draft (REQ-003).

## Layout: Home and category pages
- R-001 [KC intro; KC D1] Category pages (Product, Marketing, AI Image, AI Video) have no separate Pinned section: each is a single row, and pinned tools move to the front of that row.
- R-002 [KC D2] For now, both Home sections (Pinned Tools and Popular Tools) use today's Shortcuts card style, and the term "Shortcuts" is no longer used on Home.
- R-003 [KC D3; KC Scope Platform] Desktop only: below 1200 px wide the existing small-screen mask covers the Launcher (no mobile version); at 1200 px and wider there is no mask (Q-2).
- R-004 [KC D4; KC 2.2.1] Home order, top to bottom: Agent prompt box → design sizes → banner row → Pinned Tools → Popular Tools (Q-12 for the section titles).
- R-005 [KC 2.2.1] The two sections replace today's Popular Tools row: Home has no other Popular Tools or Shortcuts row.
- R-006 [KC intro; KC 2.2.1] Home scrolls down; the sections have no sideways scrolling and no arrows.

## Pinning on category pages
- R-007 [KC 2.1.1] Hovering a tool card on Product, Marketing, AI Image or AI Video shows a pin button at the top right of the card's thumbnail.
- R-008 [KC 2.1.1] An unpinned card shows the pin only while it is hovered.
- R-009 [KC 2.1.1] A pinned card always shows a filled pin, also when it is not hovered.
- R-010 [KC 2.1.1] Hovering a filled pin shows the tooltip "Unpin", on category pages and on Home.
- R-011 [KC 2.1.1] Hovering an unpinned pin shows no tooltip.
- R-012 [KC intro; KC 2.1.2] Clicking the pin of an unpinned card pins the tool and shows the toast "Tool pinned. You can find all pinned tools on Home." (Q-8: the click only pins).
- R-013 [KC intro; KC D1; KC 2.1.3] Pinned tools move to the front of their own category row, most recently pinned first, followed by the other tools in today's order.
- R-014 [KC 2.1.4] Clicking a filled pin unpins the tool, and the tool goes back to its usual place in its category row.
- R-015 [KC 2.1.4] An unpinned tool is removed from Pinned Tools on Home.
- R-016 [KC 2.1.4] Unpinning shows the toast "Tool unpinned." and there is no Undo button.
- R-017 [KC 2.1.4] A tool unpinned by mistake can be pinned again with its pin.
- R-018 [KC 2.1.5] Pins are saved per account: they stay after a reload and a new sign-in, and another account does not see them.
- R-019 [KC 2.1.5] There is no limit on how many tools can be pinned.
- R-020 [KC 2.1.5] A tool listed in more than one category shows as pinned in every one of them (Q-3).
- R-021 [KC 2.1.6] A pinned tool that is taken down or moved keeps its pin as long as a category page still lists its card, and clicking the card works the way that card works today (Q-9).
- R-022 [KC 2.1.6] Once a tool is removed from its category page, it is removed from the category row and from Home Pinned Tools automatically (Q-9).
- R-023 [KC 2.1.7] If a pin or unpin is not saved because of a network or server problem, the pin goes back to how it was, the card's place in the category row and in Home Pinned Tools is restored, the toast "No connection available. Check your network and then try again." shows, and the success toast is not shown; on category pages and on Home.
- R-024 [KC 2.1.7] If the user has left the Launcher before saving finishes (for example by opening a tool), no toast shows, whether the save succeeds or fails; a successful pin is kept and a failed one is reverted, so the Launcher shows the saved state on return (Q-10).
- R-025 [KC 2.1.8] When a category page or Home opens, pinned tools move to the front of their row, and Home Pinned Tools appears, only once the pins have loaded (about 0.25 seconds); no placeholders are shown first (Q-4).
- R-026 [KC 2.1.9] If loading pins fails, pinned tools stay in their usual place, Home shows no Pinned Tools section, the pin button does not show, and no message appears.
- R-027 [KC 2.1.9] After a failed load, switching tabs and coming back loads the pins again (Q-5).
- R-028 [KC 2.1.10] Closing the tab or reloading before a pin is saved shows no browser "Leave site?" prompt.
- R-029 [KC 2.1.11] Switching account in another tab has nothing pin-specific: back on the original tab the page is masked and the session-expired popup appears (site-wide behaviour).

## Home: Pinned Tools and Popular Tools
- R-030 [KC 2.2.2] Pinned Tools appears only when the user has at least one pinned tool.
- R-031 [KC 2.2.2] Pinned Tools lists pinned tools from every category, most recently pinned first.
- R-032 [KC 2.2.2] Pinned Tools cards fill a row and wrap to the next; Home shows every pinned tool with no row limit (no 2-row limit).
- R-033 [KC 2.2.2] The number of Pinned Tools cards per row follows the screen width.
- R-034 [KC 2.2.3] Popular Tools shows at most 2 rows of tool cards (the tools it lists are defined for each release and are not checked).
- R-035 [KC 2.2.3] Pinned tools are not removed from Popular Tools: a pinned tool can appear in both sections.
- R-036 [KC 2.2.4] Hovering a card on Home (Pinned Tools or Popular Tools) shows its pin.
- R-037 [KC 2.2.4] Unpinning a card in Pinned Tools removes it right away and shows the toast "Tool unpinned.", with no Undo.
- R-038 [KC 2.2.4] Pinning a Popular Tools card adds it to the front of Pinned Tools (Q-6 for the toast).
- R-039 [KC 2.2.5] Clicking a card on Home opens the tool the same way it does today.

## Guests
- R-040 [KC Scope Guests] Once Launcher Guest Access (MB-470) is live, signed-out guests can browse the Launcher but see no pin button on category pages or Home, and Home shows no Pinned Tools section for them (Q-11).

## Not testable here
- R-041 [KC Scope GA] GA events are not in this spec; they are defined separately. — NOT TESTABLE: no GA definition in this spec.
- R-042 [KC Related Specs] Global Search's "Recommended for you" picks from pinned tools and Popular Tools. — NOT TESTABLE: rule of the launcher-add-global-search spec (B01), not this table.
- R-043 [KC D2] The UI designer decides the final card style. — NOT TESTABLE: no Biz Design yet (Q-1).
- R-044 [KC intro; KC Spec Sources] The direction follows MyEdit S02; the Figma B02 / B00 pages and the MyEdit spec are the sources. — NOT TESTABLE: reference only; Figma not read in this run (REQ-001).

## Open questions
- Q-1 There is no MyEdit Biz Design yet (design pending, UI owner Mini) and the spec's Figma links are not read in this run: what the pin button, the filled and unfilled pin, the toasts and the cards look like, and where they sit, is not drawn for the rows. Assumption: the rows check only what the spec says in words; the card look is compared with today's Shortcuts card; the rows are checked again when the Design arrives (pass 7). R-002, R-043; TC-003.
- Q-2 Where the mask starts: the spec says "below 1200 px", while the Knowledge Center's small-screen rule (written from the code, not confirmed by a person) masks at 1200 px or less. Assumption: the spec wins: no mask at exactly 1200 px; a mask there is recorded for PM. R-003; TC-050, TC-051, TC-052.
- Q-3 The spec says a tool listed in more than one category shows as pinned in every one of them, but names no such tool; the Knowledge Center's Launcher list (code-derived) puts each tool in one category. Assumption: TC-017 uses such a tool when the build has one, else it is Blocked and the question goes to PM. R-020; TC-017.
- Q-4 While the pins load, does a category row show first in its usual order and then reorder, or wait until the pins have loaded? The spec says only that pinned tools move to the front once loaded and that no placeholders show. Assumption: no placeholder appears; a visible jump of the cards is recorded, not judged. R-025; TC-041, TC-042.
- Q-5 "Switching tabs and coming back loads them again": does "tabs" mean the Launcher pages (Home, Product, …) or browser tabs? Assumption: going to another Launcher page and back loads the pins; switching browser tabs is recorded too. R-027; TC-045.
- Q-6 Does pinning a Popular Tools card on Home show the same toast "Tool pinned. You can find all pinned tools on Home."? The spec gives that toast in the category-page section and, for Home, only the unpin toast. Assumption: the same toast shows. R-038; TC-027.
- Q-7 A pinned tool shown in Popular Tools: does its card there show the filled pin, and does clicking it unpin the tool the same way as in Pinned Tools? Assumption: yes: filled pin always, and unpinning removes it from Pinned Tools with "Tool unpinned.". R-009, R-037; TC-029.
- Q-8 Does clicking the pin button only pin the tool, without opening it? Assumption: only pins; the page stays. R-012; TC-010.
- Q-9 How can QA make a pinned tool be taken down, moved or removed from a category page on demo? Assumption: TC-054 and TC-055 are parked until RD gives a route. R-021, R-022; TC-054, TC-055.
- Q-10 "Left the Launcher before saving finishes (for example by opening a tool)": does a tool open in the same tab (a new tab would not leave the Launcher), and how can QA hold a save open long enough? Assumption: a tool that opens in the same tab, with DevTools latency throttling. R-024; TC-039, TC-040.
- Q-11 The guest rule needs Launcher Guest Access (MB-470) in the same build. Which build carries both? Assumption: TC-053 waits until QA confirms a build with both. R-040; TC-053.
- Q-12 The spec names the Home sections "Pinned Tools" and "Popular Tools": are those the on-screen section titles, word for word? Assumption: yes. R-004, R-030; TC-001, TC-019.
- Q-13 With the Launcher open in two tabs of the same account, does a pin made in one tab show in the other without a reload? The spec is silent. Assumption: none; the row records what the second tab shows before a reload (any outcome is recorded as a Fail (question) for PM) and checks it after a reload (R-018). R-018; TC-049.
- Q-14 How can QA make the save get a server error (not a network failure)? Assumption: a DevTools response override with a server-error status; else TC-038 is parked until RD gives a route. R-023; TC-038.
- Q-15 The Popular Tools list is "defined for each release", but the spec does not give the v2.1 list. Assumption: the rows do not check which tools are listed; TC-023 records them. R-034; TC-023.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Only the spec sets expected results; the code-derived
documents point at what the spec leaves unsaid (Q-2, Q-3).

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 entries for CyberLink, myedit-biz or this feature) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (R-001 – R-044); Figma not read, R-044 |
| REQ-002 | requirements.md header; every row's Precondition |
| REQ-003 | MUI not part of this draft (update-plan › Not added) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Pin save | n/a (spec silent: no saving indicator) | TC-010, TC-027 | TC-034, TC-036, TC-038 | n/a (spec silent: no retry; the user pins again) | TC-039, TC-040 | n/a (spec: saving is fast; nothing waits) | TC-010 |
| Unpin save | n/a (spec silent: no saving indicator) | TC-015, TC-028 | TC-035, TC-037 | n/a (spec silent: no retry) | n/a (the leave rule is checked on a pin, TC-039, TC-040) | n/a (spec: saving is fast) | TC-015, TC-028 |
| Load pins | TC-041, TC-042 | TC-041, TC-042 | TC-043, TC-044 | TC-045 | TC-032 | n/a (spec: about 0.25 seconds, checked in TC-041) | n/a (no notice: spec) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the causes it names.

| Job | Network failure | Server error |
|---|---|---|
| Pin save, category page | TC-034 | TC-038 |
| Unpin save, category page | TC-035 | n/a (same rule as the pin; one server-error row, TC-038) |
| Pin save, Home | TC-036 | n/a (same rule; one server-error row, TC-038) |
| Unpin save, Home | TC-037 | n/a (same rule; one server-error row, TC-038) |
| Load pins | TC-043, TC-044 | n/a (spec names no cause for load failures) |

### Exit × stage
Coverage pass 8: every way out of the Launcher the spec names × the stages of a pin.

| Stage | Open a tool | Reload | Close tab | Switch account in another tab |
|---|---|---|---|---|
| Pin save pending | TC-039, TC-040 | TC-046 | TC-047 | n/a (spec: nothing pin-specific) |
| Unpin save pending | n/a (the spec's leave rule is checked on a pin) | n/a (the no-prompt rule is stated for a pin) | n/a (the no-prompt rule is stated for a pin) | n/a (spec: nothing pin-specific) |
| Idle on the Launcher | TC-030 | TC-032 | n/a (nothing pending) | TC-048 |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-018 | pins are stored per account | A's pins after a reload and a new sign-in; account B sees none of them | TC-032, TC-033 |
| R-022 | the removal is automatic | Home and the category row after the tool is taken off | TC-055 |
| R-024 | a save that ends after leaving is kept or reverted | the Launcher state on return | TC-039, TC-040 |
| R-027 | pins load again after a failure | the rows after switching away and back | TC-045 |
| R-028 | no beforeunload prompt while a save is pending | reload and close right after a pin | TC-046, TC-047 |
| R-035 | Popular Tools is not filtered by pins | the pinned tool still in Popular Tools | TC-024 |

### Variants
Coverage pass 10.

| Requirement | Variant | Rows |
|---|---|---|
| R-007 | Product | TC-005 |
| R-007 | Marketing | TC-006 |
| R-007 | AI Image | TC-007 |
| R-007 | AI Video | TC-008 |
| R-013 | Product | TC-010 |
| R-013 | Marketing | TC-014 |
| R-013 | AI Image | TC-013 |
| R-013 | AI Video | TC-014 |
| R-010 | category page | TC-012 |
| R-010 | Home | TC-025 |
| R-036 | Pinned Tools card | TC-025 |
| R-036 | Popular Tools card | TC-026 |
| R-039 | Pinned Tools card | TC-030 |
| R-039 | Popular Tools card | TC-031 |
| R-003 | 1199 px | TC-050 |
| R-003 | 1200 px | TC-051 |
| R-003 | 1201 px | TC-052 |
| R-023 | Action=Pin | TC-034, TC-036 |
| R-023 | Action=Unpin | TC-035, TC-037 |
| R-023 | Surface=Category page | TC-034, TC-035 |
| R-023 | Surface=Home | TC-036, TC-037 |
| R-024 | save succeeds | TC-039 |
| R-024 | save fails | TC-040 |
| R-025 | category page | TC-041 |
| R-025 | Home | TC-042 |
| R-026 | category page | TC-043 |
| R-026 | Home | TC-044 |

### Combinations
- Setting Action: Pin, Unpin
- Setting Surface: Category page, Home

| Combination | Rows |
|---|---|
| Action=Pin · Surface=Category page | TC-034 |
| Action=Pin · Surface=Home | TC-036 |
| Action=Unpin · Surface=Category page | TC-035 |
| Action=Unpin · Surface=Home | TC-037 |
