# EU AI Act: Add AI labels to CL-provided content — requirements (web)
Spec: kc-eu-ai-act-add-ai-labels-to-cl-provided-content-20261230-8d189b9.md (Knowledge Center `myedit/features/eu-ai-act-add-ai-labels-to-cl-provided-content.md`, version 8d189b9, ready_for_rd, updated 2026-12-29, Jira ME-1941)

**The rows wait for the build.** RD has only just started (2026-12-30): the test site https://demo.myedit.online has
no build with this feature yet. No row can run until QA confirms a build with the label is on the test site, so every
row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」 (REQ-001).

Source tags: `[KC: <section> › <item>]` = the spec's tables (User Flow › 「AI」標示, Tooltip, 範圍); `KB: KP-…` =
product domain knowledge. The spec is a text spec; its Figma links (「✅Spec」 and 「Planning」 pages) are not read in this
run and not owed (REQ-001): the spec says its tables hold every rule of the 「✅Spec」 page. The UI design is still
pending (front matter `design.status: pending`), so no row expects a colour, size or shape. Platform: desktop Chrome
at 1440 × 900 unless a row sets a narrow window; Mobile web (touch) rows are parked (update-plan › Not added).

## 「AI」 label: position and pages
- R-001 [KC: User Flow › 「AI」標示 › 位置] The label 「AI」 is shown immediately right of the MyEdit logo in the header.
- R-002 [KC: User Flow › 「AI」標示 › 位置] The label's position does not change when the user moves from one page to another.
- R-003 [KC: User Flow › 「AI」標示 › 頁面] The Launcher header shows the label.
- R-004 [KC: User Flow › 「AI」標示 › 頁面] The tool room header shows the label.
- R-005 [KC: User Flow › 「AI」標示 › 頁面] The editor header shows the label.
- R-006 [KC: User Flow › 「AI」標示 › 頁面] The official site header shows the label.
- R-007 [KC: User Flow › 「AI」標示 › 頁面] The SEO page header shows the label.
- R-008 [KC: User Flow › 「AI」標示 › 頁面] Site-wide: every header that shows the MyEdit logo shows the label, not only the pages named above.
- R-009 [KC: User Flow › 「AI」標示 › 沒有 logo 的 header (PM 2026-12-29)] On a phone-width screen (600 px wide or less) the tool editing screen header, which shows no MyEdit logo, still shows the label.
- R-010 [KC: User Flow › 「AI」標示 › 同版改 header 的需求 (PM 2026-12-29)] The header redesigned by the v6.1 Launcher: Add Global Search shows the label.
- R-011 [KC: User Flow › 「AI」標示 › 同版改 header 的需求 (PM 2026-12-29)] The header redesigned by the v6.1 Podcast Studio: Refine Header Layout shows the label.
- R-012 [KC: User Flow › 「AI」標示 › 上線 (PM 2026-12-29)] The official site and the SEO pages get the label in the same release as the product pages (no release where only some pages have it).
- R-013 [KC: User Flow › 「AI」標示 › 地區] The label is shown in every region, whatever the visitor's region.
- R-014 [KC: User Flow › 「AI」標示 › 點擊] Clicking the label follows no link and opens no other page.
- R-015 [KC: User Flow › 「AI」標示 › 樣式] The label's look follows the UI design; the spec's mock shows only position and behaviour. — NOT TESTABLE: the UI design is not drawn yet (design status pending) and no design is read in this run (Q-3)

## Tooltip
- R-016 [KC: User Flow › Tooltip › 文字] The tooltip reads 「Some images and videos on this site are created or enhanced with AI.」
- R-017 [KC: User Flow › Tooltip › 聲音範例 (PM 2026-12-29)] AI voice and song samples are not part of this version: the tooltip names only images and videos (the text of R-016, with no audio wording).
- R-018 [KC: User Flow › Tooltip › 電腦版] On desktop the tooltip opens when the mouse pointer moves onto the label.
- R-019 [KC: User Flow › Tooltip › 電腦版] On desktop the tooltip closes when the mouse pointer moves off the label.
- R-020 [KC: User Flow › Tooltip › Mobile web] On Mobile web one tap on the label opens the tooltip.
- R-021 [KC: User Flow › Tooltip › Mobile web] On Mobile web a second tap on the label closes the tooltip.
- R-022 [KC: User Flow › Tooltip › Mobile web] On Mobile web a tap anywhere else closes the tooltip.
- R-023 [KC: User Flow › Tooltip › 鍵盤] The Tab key moves focus to the label and the tooltip opens.
- R-024 [KC: User Flow › Tooltip › 鍵盤] With the tooltip open from the keyboard, Esc closes it.
- R-025 [KC: User Flow › Tooltip › 語系] The tooltip text is translated into every language MyEdit supports.
- R-026 [KC: User Flow › Tooltip › 語系] The label text 「AI」 is not translated: it reads 「AI」 in every site language.

## Scope
- R-027 [KC: User Flow › 範圍 › 本 Spec] The spec covers MyEdit Web, desktop and Mobile web. — NOT TESTABLE: scope statement; its parts are R-001 – R-026
- R-028 [KC: User Flow › 範圍 › MyEdit Business (PM 2026-12-29)] MyEdit Business also gets the label, under a separate spec. — NOT TESTABLE: outside this table (MyEdit Business has its own spec and table)

## Added 2026-12-30 — coverage passes and standing inputs
- R-029 [KB: KP-056] When the label has keyboard focus, the focus is visibly shown on it.
- R-030 [KB: KP-053] The tooltip does not stay over header controls: once the pointer leaves the label, nothing of the tooltip remains in the header.
- R-031 [KB: KP-061, KP-062, KP-063] In a non-English site language the tooltip shows that language's text, never the English sentence, a raw key or an empty box, and the whole text stays readable inside the tooltip.
- R-032 [KB: KP-052] In a narrow window the label stays fully visible and is not covered by or overlapping other header controls.
- R-033 [KB: KP-055] The tooltip text contrasts with the tooltip background and is legible.

### Job states
| Job | start/loading | success | failure | retry | Stop | leave and return | longest wait | done notice |
|---|---|---|---|---|---|---|---|---|
| (none) | n/a (the feature runs no job: a static label and tooltip) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) |

### Error classes
| Job | 4xxx | 5xxx | 6xxx |
|---|---|---|---|
| (none) | n/a (no job, no error states in the spec) | n/a (no job) | n/a (no job) |

### Exit × stage
| Stage | Click the label | Leave the page |
|---|---|---|
| Any page with the label | TC-012, TC-013 (no navigation, tooltip state recorded) | TC-009 (label stays right of the logo on the next page) |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-013 | No region check hides the label | A visit from another region (VPN or a tester abroad) | TC-029 |
| R-012 | The official site and SEO pages ship in the same release as the product | The label on the official site, an SEO page and the Launcher of the same build, and on production on release day | TC-005, TC-006, TC-030 |
| R-017 | The tooltip leaves out audio | The tooltip text read word for word | TC-001 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-005 | Photo Editor | TC-003 |
| R-005 | Video Editor | TC-004 |
| R-007 | SEO page, signed out | TC-006 |
| R-007 | SEO page, signed in | TC-007 |
| R-025 | Traditional Chinese (繁體中文) | TC-027 |
| R-025 | Japanese (日本語) | TC-028 |
| R-025 | Every other supported language | n/a (MUI is not part of this draft, REQ-001; the language list is Q-8) |
| R-026 | Traditional Chinese (繁體中文) | TC-027 |
| R-026 | Japanese (日本語) | TC-028 |
| R-009 | Width 600 px (the stated bound) | TC-018 |
| R-009 | Width 360 px (a small phone) | TC-019 |
| R-009 | Width 601 px (just over the bound) | TC-020 |
| R-018 | Desktop window 1440 × 900 | TC-001 |
| R-018 | Narrow desktop window, mouse (Q-5) | TC-022 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-052 | R-032 |
| KP-053 | R-030 |
| KP-055 | R-033 |
| KP-056 | R-029 |
| KP-061, KP-062, KP-063 | R-031 |
| KP-064 | n/a (this table is desktop Chrome only, REQ-001; other browsers are not in its scope) |
| KP-054, KP-057 | n/a (no Light Mode page is named by the spec, and the label's look follows a UI design not drawn yet, Q-3) |
| KP-001, KP-002, KP-003, KP-004, KP-005, KP-006 | n/a (the feature has no inputs, limits or imports) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (the feature runs no job) |
| KP-012, KP-013, KP-014, KP-015, KP-016, KP-017, KP-069, KP-070 | n/a (no media result, download or import) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 | n/a (no canvas, timeline or editable object) |
| KP-024, KP-025, KP-026, KP-027, KP-028 | n/a (no multi-step flow or unsaved state; the label has no setting) |
| KP-029 | n/a (no playback) |
| KP-030 | n/a (no template is applied) |
| KP-031, KP-032, KP-033, KP-034, KP-035, KP-036, KP-037, KP-066, KP-067, KP-068 | n/a (nothing is saved to the library or cloud) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (no credits, plan or trial; the label shows for every visitor) |
| KP-044, KP-045, KP-046, KP-047 | n/a (the label is no entry, menu or route: it links nowhere, R-014) |
| KP-048, KP-049 | n/a (no Open in Editor or MyEdit Agent part) |
| KP-050, KP-051 | n/a (the label has no on/off state and opens no menu of a group) |
| KP-058, KP-059, KP-060 | n/a (no dropdown, category chips or timecode) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: no tool card, NEW tag, Pricing line or tab title) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-033 (every row's Precondition begins with the build line; no MUI section; Figma not read) |

## Open questions
- Q-1 (RD; the spec's own question, 「待 RD 開發時確認」) Are the official site and SEO page headers the same header as the Launcher and tool pages? If not, who changes them so they ship with the product (R-006, R-007, R-012)? Assumption: on a build with the feature the official site and SEO pages show the label like the product pages. Rows: TC-005, TC-006, TC-007, TC-013.
- Q-2 (Designer; the spec's own question, open) The redesigned headers of Launcher: Add Global Search (mobile header included) and Podcast Studio: Refine Header Layout do not draw the label yet (R-010, R-011). Assumption: in those headers the label sits right of the logo as in every other header. Rows: TC-010, TC-011.
- Q-3 (Designer) The label's look is not designed yet (design status pending): size, colour, shape and the tooltip's look (R-015). Assumption: the label shows the letters 「AI」, and rows check only its text, place and tooltip text. Rows: TC-001 – TC-008.
- Q-4 (PM) 「Position does not change when switching pages」 (R-002): does it mean the same place on screen on every page, also where headers differ (Launcher, tool room, editor), or only that it always sits right of the logo? Assumption: right of the logo on every page, at the same place on screen between pages that share a header layout. Row: TC-009 records the place on each page; a shift between different header layouts is recorded as a Fail (question) for PM, not a defect.
- Q-5 (PM / RD) What decides 「Mobile web」 behaviour (tap) versus desktop (hover): the device's touch input or the window width? The spec names 600 px only for the editing header (R-009); a code-derived Knowledge Center page (not confirmed by a person) says the site's mobile layout starts at 1200 px (R-018, R-020). Assumption: with a mouse, hover opens the tooltip at any window width. Row: TC-022 records what a narrow desktop window does; anything else is recorded as a Fail (question).
- Q-6 (PM) Keyboard: does the tooltip close when Tab moves focus past the label, and after Esc does focus stay on the label (R-023, R-024)? Assumption: the tooltip closes when focus leaves the label. Row: TC-017.
- Q-7 (PM) Desktop: what does a click on the label do to the tooltip (stays open, toggles, nothing)? The spec only says it opens no link (R-014). Assumption: the click changes nothing except what hover already shows. Rows: TC-012, TC-013 record the tooltip state after the click.
- Q-8 (PM) Which languages does MyEdit support for the tooltip, and what is each translation (R-025)? The spec gives neither; a meeting slide lists nine user-menu languages, which is not a spec. Assumption: every language of the site's language list shows a translated tooltip and 「AI」 untranslated. Rows: TC-027, TC-028 (two languages; the rest is for the MUI section, not part of this draft).
