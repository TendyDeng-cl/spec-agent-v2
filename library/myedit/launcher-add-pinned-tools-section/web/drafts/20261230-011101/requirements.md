# Launcher: Add Pinned Tools Section — requirements (web)
Spec: kc-launcher-add-pinned-tools-section-20261230-8140669.md (the Knowledge Center spec
`myedit/features/launcher-add-pinned-tools-section.md`, version 8140669d0ae2635faf28241824f2c67a94d66d53, read 2026-12-30;
PM Christine Lin, updated 2026-12-15, ready_for_rd, Jira ME-1849; its 7 answered questions are merged into its text).

**Waiting for the build.** RD has only just started: the test site (https://demo.myedit.online) has no build with this
feature yet, so no row can run until QA confirms one; every row's Precondition starts with that condition.

Tags: [KC §Cat n] row n of the spec's 分類頁（Image／Video／Audio Tools）table; [KC §Home n] row n of its Home table;
[KC §Scope]; [KC#<id>] one of its answered questions (already merged into the row it cites); [KB: KP-…] product domain
knowledge (standing input 6); [Req: REQ-…] the request ledger.
Figma: the spec's Figma links are not read in this run (task scope), so icon looks, the toast's place and the section
headings are not checked against a Design; every on-screen text a row expects is quoted from the spec text.
Platform: web, desktop Chrome at 1440 × 900 (product profile) unless a row says otherwise. The spec covers PC and mobile
web; the mobile-web rows use Chrome's device emulation at 375 × 812 with touch (Q-6). Draft for REQ-001.
"Category page" below means each of Image Tools, Video Tools and Audio Tools.

## Category page: pin button
- R-001 [KC §Cat 1] Moving the pointer onto a tool card whose tool is not pinned shows a pin button at the top right of the card's thumbnail; the button shows only while the pointer is on the card.
- R-002 [KC §Cat 1, §Cat 3] A card whose tool is pinned always shows a filled pin, with or without the pointer on it.
- R-003 [KC §Cat 1] Moving the pointer onto a filled pin shows the tooltip 「Unpin」, the same in the Pinned section, in the card's original group and on Home.
- R-004 [KC §Cat 1] Moving the pointer onto the pin button of a card that is not pinned shows no tooltip.
- R-005 [KC §Cat 1] A Guest (signed out) sees no pin button on any card.

## Pin and the Pinned section
- R-006 [KC §Cat 2] Clicking the pin button pins the tool: it is added to the Pinned section of every category page that lists the tool and to Home's Pinned Tools.
- R-007 [KC §Cat 2] Pinning shows the toast 「Tool pinned. You can find all pinned tools on Home.」
- R-008 [KC §Cat 3] The Pinned section sits at the top of the category page, above the first tool group, and lists the tools of this category that are pinned, most recently pinned first.
- R-009 [KC §Cat 3] A pinned tool also stays in its original group, where its card shows a filled pin.
- R-016 [KC §Cat 5] There is no limit on the number of pinned tools.
- R-017 [KC §Cat 5] A tool listed in two categories (the spec's example: Image to Video) shows as pinned on both category pages.
- R-041 [KC §Cat 7] Clicking a pinned card does what that card does today in its original group.

## Unpin
- R-010 [KC §Cat 4] Clicking the filled pin of a card in the Pinned section unpins the tool: its card leaves the Pinned section at once and the tool is removed from the Pinned section of every page and from Home.
- R-011 [KC §Cat 4] Clicking the filled pin of the card in its original group unpins the tool the same way.
- R-012 [KC §Cat 4; KC#72fd9d3e240f] Unpinning shows the toast 「Tool unpinned.」 with no Undo button.
- R-013 [KC#72fd9d3e240f] After a mistaken unpin, pinning the tool again puts it first in the Pinned section.
- R-014 [KC §Cat 4] A Pinned section with no tools is hidden, and no count of pinned tools is shown anywhere.

## Saved with the account
- R-015 [KC §Cat 5; KB: KP-031, KP-068] Pins belong to the account: the same pinned tools, in the same order, show after a reload, after signing out and in, and in another browser signed in to the same account.

## Moved or delisted tools
- R-018 [KC §Cat 7] A tool whose card the category page still lists keeps its pin, including a tool moved to MyEdit Business whose card opens a dialog (the spec's example: AI Product Background); clicking the pinned card does what that card does today.
- R-019 [KC §Cat 7] A tool taken off the category page is removed from the Pinned section and from Home automatically.

## Home layout
- R-029 [KC §Home 1] Home shows, top to bottom: the Agent input box, the AI model list (unchanged), Pinned Tools, Popular Tools.
- R-030 [KC §Home 2] Pinned Tools shows only when the user has pinned at least one tool.
- R-031 [KC §Home 2] Pinned Tools lists the pinned tools of all categories, most recently pinned first.
- R-032 [KC §Home 2] Pinned Tools shows every pinned tool: cards wrap to a new row when a row is full, there is no row limit, the number of cards per row follows the window width, and there is no horizontal scrolling.
- R-033 [KC §Home 3] Popular Tools shows at most 2 rows, with no horizontal scrolling; which tools it lists is defined per version (not checked here).
- R-034 [KC §Home 3] A pinned tool is not removed from Popular Tools: it shows in both sections.
- R-039 [KC Goal] Home has no 「Continue designing」 section.

## Home: pin and unpin
- R-035 [KC §Home 4] Moving the pointer onto a card on Home shows its pin.
- R-036 [KC §Home 4; KC#72fd9d3e240f] Unpinning in Pinned Tools removes that card at once and shows the toast 「Tool unpinned.」 with no Undo button.
- R-037 [KC §Home 4] Pinning a Popular Tools card adds it to the front of Pinned Tools.
- R-038 [KC §Home 5; KB: KP-044] Clicking a card on Home opens the tool exactly as clicking the same card on its category page does.
- R-040 [KC §Cat 1, §Cat 4, §Home 3] A Popular Tools card of a pinned tool shows a filled pin, and clicking it unpins the tool (removed from Pinned Tools, still in Popular Tools) (Q-2).

## Save failure
- R-020 [KC §Cat 8; KC#26afc689de81] When a pin cannot be saved (network down or a server problem), the pin goes back to how it was (the card is not added to the Pinned section or Home), the toast 「No connection available. Check your network and then try again.」 shows, and no success toast shows.
- R-021 [KC §Cat 8; KC#26afc689de81] When an unpin cannot be saved, the pin goes back to filled and the card returns to the Pinned section and Home, with the same error toast and no success toast.
- R-022 [KC §Cat 8; KC#26afc689de81] The same failure rule holds for pinning and unpinning on Home.

## Leaving before the save ends
- R-023 [KC §Cat 8; KC#c25bd1be7363] When the user leaves the Launcher (e.g. clicks a tool card into its editing page) before the pin or unpin is saved, no toast shows afterwards, whether the save succeeds or fails; on success the pin is kept, on failure it is reverted, and back on the Launcher the page shows the state actually kept.
- R-027 [KC §Cat 10; KC#3593d2a8164f] Closing the tab or reloading before a pin is saved shows no browser 「Leave site?」 prompt.
- R-028 [KC §Cat 11; KC#bf224eda461a] After the account is changed in another tab, returning to the Launcher tab shows the site's usual mask and session-expired popup (the same as with My Library open in two tabs); nothing pin-specific is shown.

## Loading the pins
- R-024 [KC §Cat 9; KC#17f725d705df] Entering a category page or Home, the Pinned section and Home's Pinned Tools are not shown and have no placeholder until the pins are read; they then appear and the tools below move down (RD measured about 0.25 s; the time is not checked).
- R-025 [KC §Cat 9; KC#62baf047d1a9] When the pins cannot be read, the Pinned section, Home's Pinned Tools and the pin buttons are not shown, and no message is shown.
- R-026 [KC §Cat 9; KC#62baf047d1a9] After a failed read, switching away and coming back reads the pins again (Q-3).

## Mobile web
- R-042 [KC §Cat 6] On mobile every tool card always shows its pin: hollow = not pinned, filled = pinned; one tap pins or unpins.
- R-043 [KC §Cat 6] On mobile no 「Unpin」 tooltip shows.
- R-044 [KC §Cat 6; KC#72fd9d3e240f] On mobile pinning shows the same toast as on desktop (R-007), and unpinning shows 「Tool unpinned.」 with no Undo.
- R-045 [KC §Cat 6] On mobile a Guest sees no pin.
- R-046 [KC §Cat 6] On mobile the Pinned section sits at the top of the 2-column card grid, most recently pinned first.
- R-047 [KC §Home 6] Mobile Home uses a 2-column card grid: Pinned Tools shows every pinned tool, Popular Tools at most 2 rows (4 tools), and the cards always show their pin.
- R-048 [KC §Cat 8] On mobile a failed pin or unpin save follows R-020 / R-021.

## Scope
- R-049 [KC §Scope] GA events are not part of this spec. — NOT TESTABLE: defined elsewhere (PM, 2026-11-30).

## Product rules (domain knowledge, standing input 6)
- R-050 [KB: KP-056] The pin button's hover and pressed states look clearly different from its normal state.
- R-051 [KB: KP-020, KP-050] A tool's pin looks the same (filled or not) in every place it shows at that moment: the Pinned section, its original group, the other category page that lists it, and Home.
- R-052 [KB: KP-045] A card in the Pinned section or Home's Pinned Tools carries the same tool name and thumbnail as the tool's card in its original group.
- R-053 [KB: KP-028, KP-052] Changing the window width keeps the pinned tools, and Pinned Tools and Popular Tools stay reachable (by scrolling if needed).

## Open questions
- Q-1 [R-007, R-037] Pinning on Home: the spec gives the pin toast in the category-page table and, for Home, names only the unpin toast. Does pinning a Popular Tools card on Home show 「Tool pinned. You can find all pinned tools on Home.」 too? Assumption: yes, the same toast (TC-035). Ask PM.
- Q-2 [R-040] A Popular Tools card on Home whose tool is pinned: the spec says pinned cards always show a filled pin and that unpinning removes the tool from Home's Pinned Tools, but does not say how a Popular Tools card looks or behaves once its tool is pinned. Assumption: it shows a filled pin with the 「Unpin」 tooltip, clicking it unpins (card leaves Pinned Tools, stays in Popular Tools, 「Tool unpinned.」 toast) (TC-038). Ask PM.
- Q-3 [R-026] 「切換分頁再回來會重新讀取」: is the 分頁 a browser tab or a Launcher page (Image / Video / Audio Tools, Home)? Assumption: going to another Launcher page and back reads again; TC-054 also records what a browser-tab switch does. Ask PM.
- Q-4 [R-020 – R-022, R-025] How can QA force a failed save or read on the test site? Going offline covers the network case of a save (TC-041 – TC-044, TC-062), but a server error, and a read failure while the page itself still loads, need the name of the pin read and save requests (to block them in DevTools) or a test switch. Assumption: blocking the request in DevTools stands for both (TC-047, TC-052, TC-053); the server-error class is not run until RD answers. Ask RD.
- Q-5 [R-019] How can QA take a tool off a category page on the test site to check that its pin is removed automatically? Assumption: the row is parked until RD gives a way (TC-027). Ask RD.
- Q-6 [R-042 – R-048] What makes the site use its mobile layout (window width breakpoint, touch, or user agent)? Assumption: Chrome device emulation at 375 × 812 with touch shows it (TC-056 – TC-062). Ask RD.
- Q-7 [R-008, R-029] The spec names the sections 「Pinned」 and 「Pinned Tools」 but does not give their on-screen headings as strings, and the Figma links (two different files in the spec: `jOfKmgHkh9D7P2YEkhQhN5` in its header, `hNWAofSYof2EnO7wUnXeeB` in Spec Sources) are not read in this run. Assumption: rows record the headings and do not judge them (TC-004, TC-029). Ask PM / Design which file is current and the heading texts.

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | Every requirement of this draft (R-001 – R-053) |

### Job states
| Job | Loading | Success | Failure | Leave before done | Retry |
|---|---|---|---|---|---|
| Read pins | TC-050, TC-051 | TC-021 | TC-052, TC-053 | n/a (spec silent: no rule for leaving while the pins are read) | TC-054 |
| Save pin | n/a (spec silent: no saving indicator) | TC-004 | TC-041, TC-043, TC-062 | TC-046, TC-047 | TC-041 |
| Save unpin | n/a (spec silent: no saving indicator) | TC-016 | TC-042, TC-044 | n/a (the spec states one rule for pin and unpin; TC-046 and TC-047 check it on pin) | TC-042 |

### Error classes
| Job | Network down | Server error |
|---|---|---|
| Save pin | TC-041, TC-043, TC-062 | n/a (no way to force a server error on the test site yet, Q-4) |
| Save unpin | TC-042, TC-044 | n/a (Q-4) |
| Read pins | TC-052, TC-053 | n/a (Q-4) |

### Exit × stage
| Exit | Pins saved | Save not finished |
|---|---|---|
| Click a tool card (leave the Launcher) | TC-039, TC-040 | TC-046, TC-047 |
| Reload | TC-021 | TC-048 |
| Close the tab | n/a (nothing pending; reopening is TC-022, TC-023) | TC-049 |
| Account changed in another tab | TC-055 | n/a (site-wide session behaviour, no pin-specific rule) |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-015 | Pins are kept by the account, not the browser | The same pins and order in a second Chrome profile signed in to the same account | TC-023 |
| R-019 | A delisted tool's pin is removed without a user action | Pinned section and Home after the tool is taken off the page | TC-027 |
| R-023 | A save that ends after the user left still keeps or reverts the pin | The pin state back on the Launcher after leaving during a slowed save | TC-046, TC-047 |
| R-024 | No placeholder while the pins are read | A screen recording of the page load with the network slowed | TC-050, TC-051 |
| R-025 | A failed read shows no message | The page and toasts after the read request is blocked | TC-052, TC-053 |
| R-026 | Coming back reads the pins again | The Pinned section after unblocking and coming back | TC-054 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-003 | Pinned section | TC-009 |
| R-003 | Original group | TC-010 |
| R-003 | Home | TC-036 |
| R-006 | Image Tools page | TC-004 |
| R-006 | Video Tools page | TC-005 |
| R-006 | Audio Tools page | TC-006 |
| R-005 | Guest on desktop | TC-003 |
| R-005 | Guest on mobile web (R-045) | TC-060 |
| R-020 | Category page | TC-041, TC-042 |
| R-020 | Home (R-022) | TC-043, TC-044 |
| R-020 | Mobile web (R-048) | TC-062 |
| R-012 | Unpin from the Pinned section | TC-016 |
| R-012 | Unpin from the original group | TC-017 |
| R-012 | Unpin on Home (R-036) | TC-037 |
| R-012 | Unpin on mobile web (R-044) | TC-058 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-020, KP-050 | R-051 |
| KP-028, KP-052 | R-053 |
| KP-031, KP-068 | R-015 |
| KP-044 | R-038 |
| KP-045 | R-052 |
| KP-056 | R-050 |
| KP-041 | R-005, R-045 (a Guest gets no pin; the spec gives no prompt, so none is checked) |
| KP-025, KP-026, KP-027 | n/a (the spec rules no leave prompt for a pending pin, R-027, KC#3593d2a8164f; the spec wins for its feature) |
| KP-053 | n/a (the toast's place comes from the Design, not read in this run) |
| KP-054, KP-055, KP-057 | n/a (the spec does not say the Launcher is a Light Mode page) |
| KP-059 | n/a (the feature adds no category chips) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft, REQ-001) |
| KP-064 | n/a (this table runs in Chrome only) |
| KP-071, KP-072, KP-073, KP-074 | n/a (no new tool or tool page) |
| KP-075 | n/a (the Pinned section repeats a tool's own card by design; no new thumbnail) |
| KP-001, KP-002, KP-003, KP-004, KP-005, KP-006 | n/a (no inputs, limits, prompts, numeric fields or imports) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (no jobs with progress) |
| KP-012, KP-013, KP-014, KP-015, KP-016, KP-017 | n/a (no media result or download) |
| KP-018, KP-019, KP-021, KP-022, KP-023, KP-024 | n/a (no editor, timeline or multi-step flow) |
| KP-029, KP-030 | n/a (no playback or templates) |
| KP-032, KP-033, KP-034, KP-035, KP-036, KP-037 | n/a (no library items or projects) |
| KP-039, KP-040, KP-042, KP-043 | n/a (no credits or trials) |
| KP-046, KP-047, KP-048, KP-049, KP-051, KP-058 | n/a (no restricted route, submenu, Open in Editor, Agent skill, exclusive menus or dropdowns) |
| KP-060, KP-066, KP-067, KP-069, KP-070 | n/a (no timecodes, storage, imports or downloads) |
