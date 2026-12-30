# AI Product Post: Auto keywords recommendation — requirements (web)
Spec: kc-ai-product-post-auto-keywords-recommendation-20261229-387d196.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/ai-product-post-auto-keywords-recommendation.md`, PM Erin Chiu, ready_for_rd, updated 2026-12-14, Jira
MB-467, version token 387d1965…; read 2026-12-29 with get_document on cl-knowledge-center-myedit-biz). Text spec set
`specs/2026-12-29`, no PDF. The spec's Figma links were not read in this run and are not owed (REQ-001).

**The rows wait for the build.** RD has only just started development (2026-12-29); the test site
https://business-demo.myedit.online has no build with this feature yet (the KC lists the spec as not live, planned for v2.1 on
2027-01-28). Every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」: no row runs
until QA confirms such a build is deployed (REQ-001).

Tags: [KC: <section> › <row>] the KC spec (board `kc-spec`, one line per table row); [KC:rule <doc>] another approved KC spec
(standing input 7, `knowledge-center.md`); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is only the PM spec text (no Design text was read), so every row is written from it; Notes say
「PM-only: Design Figma not read in this run」 (coverage pass 7, Q-3). Where the RD answers appended to the spec differ from
the spec body, the spec body wins: PM Erin Chiu's change of 2026-12-14 13:55 is the newest entry of the change log (R-009, R-010).
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo, signed in with a MyEdit Biz test account, unless a row says
otherwise. Path to the tool: Marketing › AI Product Post › Upload Image (Standard, Custom) or Generate Image (entry page
「Create with AI」) [KC:rule support-clear-all-action-in-prompt-field].
MUI: not part of this draft (REQ-001).

## Scope and placement
- R-001 [KC: User Flow › 適用範圍 適用工具與入口; 位置] In AI Product Post › Upload Image › Standard tab, the recommendation row appears in the Product Information area, below the keywords field 「Add keywords or key messages about your product」.
- R-002 [KC: User Flow › 適用範圍 適用工具與入口; 位置] In AI Product Post › Upload Image › Custom tab, the recommendation row appears below the keywords field 「Add keywords or key messages about your product」.
- R-003 [KC: User Flow › 適用範圍 適用工具與入口; 位置] In AI Product Post › Generate Image (entry page 「Create with AI」), the recommendation row appears above 「Describe your background image (optional)」.
- R-004 [KC: User Flow › 適用範圍 不在本次範圍] Event Invitation and Web Banner are not in scope (MyEdit Biz has no tool page for them; they are part of the AI Design Studio chat flow). — NOT TESTABLE: an out-of-scope statement, nothing to observe in this feature.

## Trigger
- R-005 [KC: 流程 步驟 1] While the topic field 「Describe your product / service / topic」 is empty and no recommendation has been made yet, no recommendation row is shown.
- R-006 [KC: 流程 步驟 2; 觸發條件 主題欄有內容且失焦; Goal] After a topic is typed and the user clicks a blank area (the topic field loses focus), 5 keyword tags are recommended automatically and shown below the keywords field.
- R-007 [KC: 流程 步驟 4; 觸發條件 主題內容修改後再次失焦] After the topic is changed and the topic field loses focus again, a new set of 5 tags is generated and replaces the previous recommendation (Q-11).
- R-008 [KC: 觸發條件 主題內容與上一次推薦時相同] When the topic is the same as at the last recommendation, losing focus does not generate again.
- R-009 [KC: 觸發條件 主題清空] When the topic field becomes empty by deleting its text by hand, the row keeps its tags: it is neither hidden nor regenerated.
- R-010 [KC: 觸發條件 主題清空; KC:rule support-clear-all-action-in-prompt-field] When the topic field is emptied with its clear button (MB-446), the row keeps its tags: it is neither hidden nor regenerated.
- R-011 [KC: 觸發條件 主題清空] After the topic was emptied, typing a new topic and clicking a blank area generates a new set of 5 recommendations that replaces the kept ones.
- R-012 [KC: 觸發條件 Try prompt] Clicking an idea's Try prompt in Explore Popular Ideas brings its name and style description into the fields and immediately recommends a new set of 5 keywords for the brought-in topic, replacing the previous recommendation, with no click on the topic field (Q-10).
- R-013 [KC: 觸發條件 Try prompt] When the fields already have content and the replace confirmation appears, confirming brings the idea in and recommends for it.
- R-014 [KC: 觸發條件 Try prompt] Cancelling the replace confirmation keeps the previous recommendation row.
- R-015 [KC: 觸發條件 Try prompt] When the topic Try prompt brings in is the same as at the last recommendation, no new recommendation is generated.

## Keyword tags
- R-016 [KC: Keyword tags 數量與文字] Each recommendation is 5 tags, each reading 「+ {keyword}」.
- R-017 [KC: Keyword tags 數量與文字] Tags that do not fit on one line wrap to the next line.
- R-018 [KC: 流程 步驟 3; Keyword tags 點擊 tag] Clicking a tag adds its keyword to the keywords field.
- R-019 [KC: Keyword tags 點擊 tag] When the keywords field already has content, the keyword is appended at the end after 「, 」.
- R-020 [KC: Keyword tags 點擊 tag] The keywords field's character count updates when a tag adds a keyword.
- R-021 [KC: 流程 步驟 3; Keyword tags 點過的 tag] A clicked tag is removed from the row.
- R-022 [KC: Keyword tags 點過的 tag] When all 5 tags have been clicked, the row is hidden.
- R-023 [KC: Keyword tags 自行編輯] The user can still edit the keywords field freely; the recommendation does not affect editing.
- R-024 [KC: Keyword tags keywords 欄位被清空; KC:rule support-clear-all-action-in-prompt-field] After the keywords field is emptied with its clear button, tags clicked earlier do not return; the row stays as it is.
- R-025 [KC: Keyword tags keywords 欄位被清空] After the keywords field is emptied by deleting its text by hand, tags clicked earlier do not return; the row stays as it is.

## Language, credits, tab sync
- R-026 [KC: 其他規則 語言] On the Standard tab, the recommended keywords are in the language currently chosen in 「Choose a template language」.
- R-027 [KC: 其他規則 語言] On the Custom tab, the recommended keywords are in the language currently chosen in 「Choose a template language」.
- R-028 [KC: 其他規則 語言] In Generate Image, the recommended keywords are in the language currently chosen in 「Choose a template language」.
- R-029 [KC: 其他規則 語言] The Standard tab's 「Choose a template language」 menu currently has three languages: English, Traditional Chinese (繁體中文) and Japanese (日文).
- R-030 [KC: 其他規則 語言 (#a4b2edad6c77)] After the row has appeared, changing the language menu regenerates a set of 5 for the current topic in the new language and replaces the previous recommendation, with no click on the topic field.
- R-031 [KC: 其他規則 語言 (#a4b2edad6c77)] Changing the language while the topic field is empty generates nothing; tags the row still keeps stay with the same words in the same language.
- R-032 [KC: 其他規則 語言 (#a4b2edad6c77)] Keywords already added to the keywords field are not changed or translated when the language changes.
- R-033 [KC: 其他規則 點數] Recommending keywords costs no credits.
- R-034 [KC: 其他規則 分頁同步] Standard and Custom share the two Product Information fields with the same content, and the recommendation row shows the same content on both tabs.
- R-035 [KC: 其他規則 AI 串接; Open Questions 1] How the recommendation connects to its AI service (board note 「Add 'Get Hint Suggestion from ChatGPT'」) is decided by RD during development. — NOT TESTABLE: server-side and not decided (Q-1).

## Errors and the character limit
- R-036 [KC: Error Handle 推薦產生中] While a recommendation is being generated, a loading state is shown (position and style are defined by Design in the UI spec, Q-2).
- R-037 [KC: Error Handle 推薦失敗] When the recommendation fails, no recommendation row is shown and no error prompt appears (Q-8).
- R-038 [KC: Error Handle 未滿 150 字、點擊後會超過] When the keywords field is under 150 characters and clicking a tag would take it past 150, the keyword is not added, an error dialog appears, and the tag stays in the row (Q-9).
- R-039 [KC: Error dialog 文案 Title] The error dialog's title reads 「Character Limit Exceeded」.
- R-040 [KC: Error dialog 文案 Description] The error dialog's description reads 「Adding this keyword would exceed the 150-character limit. Please shorten your keywords and try again.」
- R-041 [KC: Error dialog 文案 Button] The error dialog's button reads 「Got it」 (Q-4 for what it does).
- R-042 [KC: Error Handle 已滿 150 字] When the keywords field holds 150 characters, every tag in the row is disabled and cannot be clicked.
- R-043 [KC: Error Handle 已滿 150 字] Disabled tags show no tooltip.
- R-044 [KC: Error Handle 已滿 150 字] At 150 characters the keywords field keeps the at-limit display it already had before this feature.
- R-045 [KC: Error Handle 未滿 150 字、點擊後會超過] A tag whose keyword brings the field to exactly 150 characters does not exceed the limit, so it is added with no error dialog (Q-9).
- R-046 [Rule 2: wait thresholds] The recommendation's loading never waits longer than 10 s with an animation or 5 s with none.
- R-047 [KC: Error Handle 已滿 150 字; Error Handle 未滿 150 字] When the keywords field drops back under 150 characters, the tags can be clicked again (only a full field disables them; Q-5).

## Open questions
- Q-1 [KC: Open Questions 1] How the recommendation connects to its AI service (the board note 「Add 'Get Hint Suggestion from ChatGPT'」) is still open in the spec, for RD to settle during development. Assumption: nothing about it is checked; it matters to testers only if it changes what the user sees. R-035. No row: server-side, nothing a tester can see until RD decides.
- Q-2 The spec says a loading state shows while the recommendation is generated, with its position and style defined by Design in the UI spec, which this run did not read. Assumption: a visible loading indicator shows in or near the row area until the tags appear; the row records where it is and what it looks like, not judged against Design. R-036; TC-003.
- Q-3 The Figma files the spec names (the source board 2170-2 and the AI Marketing Post Design 951-12864) were not read in this run, so the tags' look, the row's exact position, the loading state and the error dialog's layout come only from the spec text. Assumption: rows check the spec text; the table is checked again against the Design when it is read, and the Design wins where it differs. All rows (e.g. TC-002, TC-024).
- Q-4 The spec gives the error dialog's button 「Got it」 but not what it does. Assumption: it closes the dialog, the keywords field stays as it was and the tag stays in the row. R-041; TC-025.
- Q-5 The spec disables every tag when the keywords field is full (150) but does not say what happens when the user then deletes text so the field is under 150 again. Assumption: the tags can be clicked again (the under-150 rule applies). R-047; TC-029.
- Q-6 The spec says Standard and Custom share the fields and show the same recommendation row, but says nothing of Generate Image, whose fields the current site keeps apart from Upload Image (a code-derived KC document). Assumption: Generate Image has its own row from its own topic field; a recommendation in Upload Image does not change it. R-003, R-028; TC-047.
- Q-7 The spec does not say whether the recommendation row is kept when the user leaves the tool and comes back (e.g. Generate Image › Back to the entry page, then 「Create with AI」 again, where the site keeps the typed fields). Assumption: none; the row records whether the tags come back, the same, regenerated or gone, and any outcome is recorded as Fail (question) for PM, not a pass. R-006; TC-048.
- Q-8 The spec says a failed recommendation shows no row and no error, but not how a tester can make it fail. Assumption: blocking the recommendation's network request in Chrome DevTools counts as a failure; the row waits until RD names the request. R-037; TC-030.
- Q-9 The spec puts the limit at 150 characters but does not say whether the 「, 」 a tag adds counts toward it. Assumption: it counts, since it becomes part of the field's text and its count. R-038, R-045; TC-023, TC-026.
- Q-10 The spec gives the Try prompt rule without naming the tabs; the current site has Explore Popular Ideas only on the Custom tab and in Generate Image (code-derived KC document). Assumption: the Try prompt rows run on Custom and in Generate Image; Standard has none. R-012 – R-015; TC-037 – TC-040, TC-046.
- Q-11 The spec says a changed topic gives 「a new set of 5」 but not whether it may repeat keywords from the replaced set or keywords already in the keywords field. Assumption: not judged; the row checks that the row is regenerated (loading shown) and again holds 5 tags. R-007; TC-005.

## Added 2026-12-29 — coverage passes and standing inputs

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries exist) |

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (all requirements); build wait in every Precondition; MUI not added (update-plan › Not added) |

### Entry points
Coverage pass 12: the full table runs on the primary entry (Standard tab); each other entry gets a UI pass in its own Section.

| Entry | Section | Rows |
|---|---|---|
| Upload Image › Standard (primary) | Trigger, Keyword tags, Topic cleared, Language, Character limit, Errors and loading, Credits | TC-001 – TC-031 |
| Upload Image › Custom | Custom tab | TC-032 – TC-040 |
| Generate Image (Create with AI) | Generate Image | TC-041 – TC-048 |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Recommend (topic loses focus) | TC-003 | TC-002, TC-041 | TC-030 | n/a (spec silent: no retry control) | TC-048 | TC-003 | n/a (the tags themselves; spec names no notice) |
| Regenerate (topic changed) | TC-005 | TC-005, TC-015, TC-034, TC-043 | n/a (spec states one failure rule, checked on the first recommendation: TC-030) | n/a (spec silent) | n/a (spec silent) | TC-005 | n/a (spec names no notice) |
| Regenerate (language changed) | TC-017, TC-020 | TC-017, TC-020, TC-021 | n/a (spec states one failure rule: TC-030) | n/a (spec silent) | n/a (spec silent) | TC-020 | n/a (spec names no notice) |
| Regenerate (Try prompt) | TC-037 | TC-037, TC-038, TC-046 | n/a (spec states one failure rule: TC-030) | n/a (spec silent) | n/a (spec silent) | TC-037 | n/a (spec names no notice) |

### Error classes
Coverage pass 2: the spec names no error codes; one failure class.

| Job | Request failed |
|---|---|
| Recommend (topic loses focus) | TC-030 |
| Regenerate (topic changed) | n/a (spec states the failure rule once; not repeated per trigger) |
| Regenerate (language changed) | n/a (spec states the failure rule once; not repeated per trigger) |
| Regenerate (Try prompt) | n/a (spec states the failure rule once; not repeated per trigger) |

### Exit × stage
Coverage pass 8: every dialog the feature opens or relies on × every way out.

| Stage | Primary button | Cancel | X | Esc or click outside |
|---|---|---|---|---|
| Character Limit Exceeded dialog | TC-025 | n/a (not in the spec) | n/a (not in the spec) | n/a (spec silent) |
| Replace confirmation (Try prompt) | TC-038 | TC-039 | n/a (spec names confirm and cancel only) | n/a (spec silent) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | the Standard tab is reached only after a product image is uploaded (Upload Image) | the row appears on Standard after the upload | TC-002 |
| R-002 | the Custom tab is reached only after a product image is uploaded (Upload Image) | the row appears on Custom after the upload | TC-032 |
| R-008 | blur with an unchanged topic sends no new request | no loading state, same 5 tags in the same order | TC-004 |
| R-015 | an unchanged Try prompt topic sends no new request | no loading state, same 5 tags | TC-040 |
| R-024 | clicked tags are not restored when the field is cleared | the row before and after the clear | TC-011 |
| R-031 | an empty topic stops the language regeneration | no loading, kept tags' words and language unchanged | TC-022 |
| R-032 | the field's text is not translated | the field's text before and after the language change | TC-021 |
| R-033 | no credits charged | the credit balance (device-web.ts credits) before and after two recommendations | TC-031 |

### Variants
Coverage pass 10: one line per entry and per language the rules name.

| Requirement | Variant | Rows |
|---|---|---|
| R-006 | Entry=Standard | TC-002 |
| R-006 | Entry=Custom | TC-034 |
| R-006 | Entry=Generate Image | TC-041 |
| R-026 | Language=English | TC-002 |
| R-026 | Language=Traditional Chinese | TC-018 |
| R-026 | Language=Japanese | TC-019 |
| R-027 | Language=English | TC-032 |
| R-027 | Language=Traditional Chinese | TC-035 |
| R-027 | Language=Japanese | TC-036 |
| R-028 | Language=English | TC-041 |
| R-028 | Language=Traditional Chinese | TC-044 |
| R-028 | Language=Japanese | TC-045 |

### Combinations
- Setting Entry: Standard, Custom, Generate Image
- Setting Language: English, Traditional Chinese, Japanese

| Combination | Rows |
|---|---|
| Entry=Standard · Language=English | TC-002 |
| Entry=Standard · Language=Traditional Chinese | TC-018 |
| Entry=Standard · Language=Japanese | TC-019 |
| Entry=Custom · Language=English | TC-032 |
| Entry=Custom · Language=Traditional Chinese | TC-035 |
| Entry=Custom · Language=Japanese | TC-036 |
| Entry=Generate Image · Language=English | TC-041 |
| Entry=Generate Image · Language=Traditional Chinese | TC-044 |
| Entry=Generate Image · Language=Japanese | TC-045 |
