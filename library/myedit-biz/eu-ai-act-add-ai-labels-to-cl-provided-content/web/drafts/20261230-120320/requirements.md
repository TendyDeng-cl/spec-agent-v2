# EU AI Act: Add AI labels to CL-provided content — requirements (web)
Spec: `kc-eu-ai-act-add-ai-labels-to-cl-provided-content-20261230-3da0cf7.md` (Knowledge Center
`myedit-biz/features/eu-ai-act-add-ai-labels-to-cl-provided-content.md`, version 3da0cf7, `ready_for_rd`, PM Christine
Lin, updated 2026-12-29, Jira MB-529; Design pending, owner Mini). Text spec only: the Figma 「✅Spec」 page it links was
not read in this draft (REQ-001).

**The rows wait for the build.** RD has only just started (Alpha 2027-01-12, release planned with v2.1 on 2027-01-28,
`knowledge-center.md`). The test site https://business-demo.myedit.online has no build with this feature yet, so no row
can run until QA confirms a build that has it; every row's Precondition begins 「The test site runs a build with this
feature (confirmed by QA)」. Table: desktop Chrome, 1440 × 900 (product profile). MUI is not part of this draft.

Source tags: `[PM: <heading> › <item>]` = the spec's own heading and table row (the spec is PM text; no Design yet);
`[KC: …]` = another Knowledge Center document, used only for test data (page lists), never for an Expected Result.

## 「AI」 label
- R-001 [PM: User Flow › 「AI」標示 › 位置; Goal] A shared label reading 「AI」 sits immediately to the right of the MyEdit Business logo.
- R-002 [PM: User Flow › 「AI」標示 › 位置] When the user switches pages, the 「AI」 label keeps its position (right of the logo).
- R-003 [PM: User Flow › 「AI」標示 › 頁面] The 「AI」 label is shown site-wide: every place that shows the MyEdit Business logo, including the Launcher, the tool rooms, the editors, the official site and the SEO pages.
- R-004 [PM: User Flow › 「AI」標示 › Launcher] On the Launcher the logo is at the top of the left menu, and the 「AI」 label sits to the right of the logo there too.
- R-005 [PM: User Flow › 「AI」標示 › Launcher] After the same version's (v2.1) Launcher: Add Global Search revamp adds a search bar at the top of the left menu, the revamped Launcher still shows the 「AI」 label (right of the logo). The two designs are drawn together and are not delivered yet (Q-2).
- R-006 [PM: User Flow › 「AI」標示 › 手機版] On phones, the SEO pages, the pricing page and the official homepage show the 「AI」 label (the feature itself has no phone version). — NOT TESTABLE: phone browsers are outside this desktop Chrome table (Q-5)
- R-007 [PM: User Flow › 「AI」標示 › 上線] The official homepage and the SEO pages (kept by the SEO Team) show the 「AI」 label from the same release as the product pages: on a build that has the feature, the product pages and those pages all show it (Q-1).
- R-008 [PM: User Flow › 「AI」標示 › 地區] The 「AI」 label is shown worldwide, the same in every region.
- R-009 [PM: User Flow › 「AI」標示 › 點擊] Clicking the 「AI」 label follows no link and opens no other page.
- R-010 [PM: User Flow › 「AI」標示 › 樣式] The spec's pictures show only position and behaviour; the label's look follows the UI design. — NOT TESTABLE: the UI design is not delivered yet (Design pending), so no row asserts a look (Q-3)
- R-019 [PM: Goal] The AI disclosure is the one shared label beside the logo: CyberLink-provided templates, examples and banners get no AI label of their own, image by image.

## Tooltip
- R-011 [PM: User Flow › Tooltip › 文字] The tooltip text is 「Some images and videos on this site are created or enhanced with AI.」
- R-012 [PM: User Flow › Tooltip › 電腦版] On a computer, moving the mouse onto 「AI」 shows the tooltip.
- R-013 [PM: User Flow › Tooltip › 電腦版] Moving the mouse off 「AI」 closes the tooltip.
- R-014 [PM: User Flow › Tooltip › 手機] On a phone, tapping 「AI」 shows the tooltip; tapping it again or tapping anywhere else closes it. — NOT TESTABLE: phone browsers are outside this desktop Chrome table (Q-5)
- R-015 [PM: User Flow › Tooltip › 鍵盤] The Tab key can move focus to 「AI」, and focus on it shows the tooltip.
- R-016 [PM: User Flow › Tooltip › 鍵盤] Pressing Esc closes the tooltip.
- R-017 [PM: User Flow › Tooltip › 語系] The tooltip text is translated into every language MyEdit Business supports. — NOT TESTABLE: MUI is not part of this draft, and the spec does not list the languages or give the translations (Q-4)
- R-018 [PM: User Flow › Tooltip › 語系] The label 「AI」 itself is not translated in any language. — NOT TESTABLE: MUI is not part of this draft (Q-4)

## Open questions
- Q-1 The spec's own Open question (for the SEO Team, open): can the official homepage and the SEO pages get the 「AI」 label in the same release as the product (v2.1)? The spec requires it (R-007), but the SEO Team has not confirmed, and it is not known whether those pages on the test site get the label from the same build. Assumption: they do; TC-016 – TC-019 expect the label on the homepage and the SEO pages on the build that has it on the product pages, and a missing label there is recorded as a Fail (question) for the SEO Team, not a pass. Affects R-003, R-007; TC-016, TC-017, TC-018, TC-019.
- Q-2 The spec's own Open question (for the Designer, open): the 「AI」 label is to be drawn into the Launcher: Add Global Search left-menu design, which is not delivered. Where the label sits once the search bar is at the top of the left menu is not drawn. Assumption: the label stays immediately right of the logo and is not covered by the search bar; TC-008 asserts this. Affects R-004, R-005; TC-008.
- Q-3 The label's look (size, colour, shape, the tooltip's look and placement) follows the UI design, which is not delivered (Design 設計中, Mini). Assumption: until it is, rows check only the label's text, position and behaviour and keep a screenshot for the design check; TC-001 records the look on the Launcher and asserts no style. Affects R-010; TC-001.
- Q-4 Which languages MyEdit Business supports and the tooltip's translation in each are not in the spec (only a meeting slide shows a list). MUI is not part of this draft, so R-017 and R-018 have no row. Affects R-017, R-018. No row: MUI is not part of this draft; the language list and translations are needed before an MUI section is written.
- Q-5 The phone rules (R-006: the label on the phone SEO pages, pricing page and homepage; R-014: tap to show, tap again or tap elsewhere to close) are outside this desktop Chrome table. Whether QA covers them in a separate phone-browser table (or with Chrome's device mode) is not decided. Affects R-006, R-014. No row: this table runs in desktop Chrome only.
- Q-6 The spec names the pricing page only for phones (R-006); on a computer it falls under 「every place with the MyEdit Business logo」 (R-003). Assumption: the desktop pricing page shows the label too; TC-020 and TC-021 assert it, and a missing label there is recorded as a Fail (question) for PM. Affects R-003, R-006; TC-020, TC-021.

## Added 2026-12-30 — coverage passes and standing inputs

Pass notes. Pass 1 (flow arrows): no Design and no `arrows.json` (text spec). Pass 3 (fields): the feature has no
input. Pass 4 (numbers): the spec states no number. Pass 5 (persistence): nothing is saved. Pass 6 (MX): no tier,
credit or purchase rule. Pass 7 (PM-only): every row is PM-only, since the Design is not delivered (Notes say so).
Pass 10b (control states): the label has two stated states, tooltip shown and closed; every event the spec names that
changes it (mouse on, mouse off, Tab focus, Esc) has a row on each page type. Pass 11: no `inventory.json` (no Figma
read); the one control is the 「AI」 label, pressed (hover, click, Tab, Esc) on every page type. Pass 12: below.

### Job states
| Job | Start / loading | Success | Failure | Retry | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|
| (none: a static label and tooltip, no job runs) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) |

### Error classes
| Job | Any error class |
|---|---|
| (none: a static label and tooltip, no job runs) | n/a (the spec names no error and no error class) |

### Exit × stage
| Stage | Leave the page | Close the tooltip |
|---|---|---|
| Tooltip shown by hover | n/a (the spec names no exit rule beyond closing the tooltip) | TC-003, TC-009, TC-012, TC-014, TC-016, TC-018, TC-020 |
| Tooltip shown by Tab focus | n/a (the spec names no exit rule beyond closing the tooltip) | TC-006, TC-010, TC-013, TC-015, TC-017, TC-019, TC-021 |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-008 | the label does not depend on the visitor's region | opening the site from an EU location and from a location outside the EU (VPN or proxy fixture) and comparing | TC-023 |
| R-007 | the SEO Team's pages get the label in the same release as the product | the homepage and SEO pages checked on the same test build that shows it on the Launcher | TC-016, TC-018 |
| R-009 | the click follows no link (the logo next to it may) | the address bar and the tab count before and after the click | TC-004, TC-010, TC-013, TC-015, TC-017, TC-019, TC-021 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-003 | page type = Launcher (every Launcher page) | TC-001, TC-007 |
| R-003 | page type = tool room (every tool) | TC-009 |
| R-003 | page type = editor: Photo Editor | TC-012 |
| R-003 | page type = editor: Video Editor | TC-014 |
| R-003 | page type = official homepage | TC-016 |
| R-003 | page type = SEO pages | TC-018 |
| R-003 | page type = pricing page (desktop) | TC-020 |
| R-004 | Launcher = current left menu | TC-001 |
| R-004 | Launcher = after the Global Search revamp | TC-008 |
| R-012 | hover on Launcher / tool room / Photo Editor / Video Editor / homepage / SEO page / pricing page | TC-002, TC-009, TC-012, TC-014, TC-016, TC-018, TC-020 |
| R-009 | click on Launcher / tool room / Photo Editor / Video Editor / homepage / SEO page / pricing page | TC-004, TC-010, TC-013, TC-015, TC-017, TC-019, TC-021 |
| R-015 | Tab on Launcher / tool room / Photo Editor / Video Editor / homepage / SEO page / pricing page | TC-005, TC-010, TC-013, TC-015, TC-017, TC-019, TC-021 |
| R-008 | region = an EU country | TC-023 |
| R-008 | region = a country outside the EU | TC-023 |

### Combinations
- Not combined: page type, region (the region is checked on one page type, the Launcher; the spec ties no rule to a page × region pair)

### Entry points
The feature has no entry of its own: the label is part of every page that shows the logo. Each page type is treated as
an entry and gets a UI pass (label, hover and mouse off, click, Tab and Esc) in its own Section. The Launcher page list
comes from the Global Search spec [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-add-global-search.md];
the editor names (Photo Editor, Video Editor) from the Knowledge Center's specs of those editors; they are test data, not expectations.
- Launcher › Home (and every Launcher page) — primary; spec 「頁面」 and 「Launcher」 rows; web; Section 「Launcher」
- Launcher › any tool card › tool room — spec 「頁面」; web; Section 「Tool rooms」
- Photo Editor — spec 「頁面」 (editor); web; Section 「Editors」
- Video Editor — spec 「頁面」 (editor); web; Section 「Editors」
- Official homepage — spec 「頁面」, 「上線」; web; Section 「Official site and SEO pages」
- SEO pages — spec 「頁面」, 「上線」; web; Section 「Official site and SEO pages」
- Pricing page — spec 「手機版」 (phone) and 「頁面」 (all places with the logo); web; Section 「Official site and SEO pages」
- Phone SEO pages, phone pricing page, phone homepage — spec 「手機版」; phone browsers; no Section (Q-5)

### Domain rules
| Entry | Requirements |
|---|---|
| (none) | n/a (the knowledge brief for this feature has 0 entries, `knowledge.md`) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-019 (the whole draft; every row's Precondition starts with the build gate) |
