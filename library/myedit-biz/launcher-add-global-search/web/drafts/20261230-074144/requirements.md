# Launcher: Add Global Search — requirements (web)
Spec: `kc-launcher-add-global-search-20261230-86f5e5f.md` (Knowledge Center `myedit-biz/features/launcher-add-global-search.md`, version 86f5e5f, PM Christine Lin, updated 2026-12-15, status ready_for_rd, Jira MB-485), read 2026-12-30. [Req: REQ-001]

**The rows wait for the build.** RD has only just started this feature, so the test site https://business-demo.myedit.online has no build with it yet. No row can run until QA confirms a build with the feature is on the test site; every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」.

Source tags: `[KC:<section> <item>]` = the spec section and item number (`1.1` Search Field, `1.2` Search Window, `1.3` Results While Typing, `KW` English Tool Search Keywords, `1.4` Selecting a Result, `Edge` Edge Cases and Shared Rules, `Diff` Different from MyEdit); `[KC: <link>]` = another Knowledge Center source (`knowledge-center.md`); `[Rule n: …]` = a coverage rule. The spec is text only: its Figma links (B01, B00) are not read in this run and not owed (REQ-001), so layout, icons and anything only drawn are not asserted (Q-1). MUI is not part of this draft (REQ-001).

**Fixtures named by the rows** (set up once before the run, no credentials written here):
- Account A: a signed-in MyEdit Business account on the test site holding
  - 4 Image projects named 「QA Search 1」, 「QA Search 2」, 「QA Search 3」, 「QA Search 4」, made in that order;
  - one project of each type, named 「QA Type Image」, 「QA Type Video」, 「QA Type Marketing Video」, and one AI Marketing Advisor project for a product named 「QA Advisor Product」;
  - one project whose name is longer than its result row (e.g. 80 characters starting 「QA Long Name」);
  - at least 3 finished creations made with Background Removal, at least 1 finished creation made with AI Product Background, and no creation made with Ironing;
  - at least 4 finished creations whose names share one text, noted from the Creations page with the order they were made;
  - one video upload 「QA Upload Video」 and one audio upload 「QA Upload Audio」, uploaded first, then 4 image uploads named 「QA Upload 1」 – 「QA Upload 4」, uploaded in that order;
  - no project, creation or upload whose name contains 「background」, 「ironing」 or 「agent」;
  - at least 1 pinned tool.
- Account B: a second MyEdit Business account holding a project named 「QA Other Account Only」, no pinned tools and no selected searches yet.
- A Windows PC with Chrome (all rows); a Mac with Chrome for the ⌘ rows.

## Search Field (1.1)
- R-001 [KC:1.1 1] A Search field sits at the top of the sidebar on every Launcher page: Home, Start with AI, Agent, Product, Marketing, AI Image, AI Video, Projects, Creations and Uploads.
- R-002 [KC:1.1 1] The Search field shows the shortcut hint 「Ctrl K」 on Windows and 「⌘K」 on Mac.
- R-003 [KC:1.1 1] Tool pages and editors don't have the Search field.
- R-004 [KC:1.1 2; KC:Diff 2] The top navigation menus (Product, Marketing, AI Image, AI Video) stay as they are today.

## Search Window (1.2)
- R-005 [KC:1.2 1; KC:Diff 1] Clicking Search on any Launcher page opens a centered search window over the page (not a dropdown), with the cursor in the input.
- R-006 [KC:1.2 1] Pressing Ctrl+K (Windows) / ⌘K (Mac) on any Launcher page opens the same search window, with the cursor in the input.
- R-007 [KC:1.2 1] The input's placeholder is 「Search tools and your files」.
- R-008 [KC:1.2 1; KC:Diff 4; KC:1.3 9] Esc closes the window.
- R-009 [KC:1.2 1] Clicking outside the window closes it.
- R-010 [KC:1.2 1] Selecting a result closes the window.
- R-011 [KC:Diff 4; KC:1.3 9] The window shows no Esc hint and no Esc button.
- R-012 [KC:1.2 1 Text after closing] When the window is closed with Esc or a click outside, the typed text is kept: opening the window again (clicking Search or Ctrl+K / ⌘K) shows the same text and results.
- R-013 [KC:1.2 1 Text after closing] Selecting a result clears the typed text (the next opening shows an empty input); the search stays in Recent searches.
- R-014 [KC:1.2 1 Text after closing] Switching to another Launcher page clears the typed text.
- R-015 [KC:1.2 1 Text after closing] Reloading the page clears the typed text.
- R-016 [KC:1.2 1 Text after closing] Global search doesn't change the page: typing in it does not filter the Projects page, and the Projects page search keeps its own text when the user comes back to the page.
- R-017 [KC:1.2 1 Ctrl/⌘+A] On any page, with the cursor in the search input, Ctrl+A (Windows) / ⌘+A (Mac) selects only the text in the input, not projects or other items on the page (for example in Projects select mode).
- R-018 [KC:1.2 2] Recent searches lists the user's last 3 searches, newest first.
- R-019 [KC:1.2 2] Recent searches are saved per account.
- R-020 [KC:1.2 2] A search is saved to Recent searches only when the user selects one of its results.
- R-021 [KC:1.2 2] Selecting a recent search puts it back in the input and shows its results.
- R-022 [KC:1.2 2] The Recent searches section is hidden when there are none.
- R-023 [KC:1.2 3] Recommended for you shows 3 tools picked at random from the user's pinned tools and the Home Popular Tools list, each shown with its category.
- R-024 [KC:1.2 3] A new Recommended for you set is picked each time the window opens.
- R-025 [KC:1.2 4; KC:Diff 3] Each tool shows one category: the Launcher category it is listed in, one of Product / Marketing / AI Image / AI Video (e.g. AI Design Studio → Marketing, Photo Editor → AI Image); there is no Design Studio category.

## Results While Typing (1.3)
- R-026 [KC:1.3 1] Results update as the user types, without pressing Enter.
- R-027 [KC:1.3 1] Matching is case-insensitive.
- R-028 [KC:1.3 1] Matching is partial: typed text found inside a name matches.
- R-029 [KC:1.3 1] Tools are matched by name and by search keywords: 「remove bg」 → Background Removal, 「white background」 → AI Product Background.
- R-030 [KC:1.3 1] Projects, creations and uploads are matched by name, and Advisor projects by product name.
- R-031 [KC:1.3 2] Meaning-based search is not in this version: 「put my product on a beach」 does not find AI Product Background.
- R-032 [KC:1.3 2] The Business Agent's tool-picking data is not reused; a separate English keyword list is matched as text. — NOT TESTABLE: internal data source; its visible effect is checked by R-031 and R-053 – R-082.
- R-033 [KC:1.3 3] Tool names are searchable in every language MyEdit Business supports; search keywords exist only in the English UI; in other languages only that language's tool names are matched, with no extra keywords.
- R-034 [KC:1.3 4] Result groups appear in this order: Tools, Agent, Projects, Creations, Uploads.
- R-035 [KC:1.3 4] Each group shows up to 3 results; files are listed newest first.
- R-036 [KC:1.3 4] Groups with no results are hidden.
- R-037 [KC:1.3 4] There is no 「See all results」 page.
- R-038 [KC:1.3 4; KC:KW] The Tools group is ordered by match level: exact name match > name starts with the text > name contains the text > keyword match only; tools at the same level follow the Product / Marketing / AI Image / AI Video menu order.
- R-039 [KC:1.3 5; KC:Diff 6] The Agent group lists only the Business Agent itself, with no skills, and sits after Tools.
- R-040 [KC:1.3 6] Each result shows a thumbnail, the name and one detail line; a Tool's detail line is its category.
- R-041 [KC:1.3 6; KC:Diff 5] A Project's detail line is its project type only (Image / Video / Advisor / Marketing Video), with no last-edited time; Advisor and Marketing Video projects are included in the results.
- R-042 [KC:1.3 6] A Creation's detail line is 「Made with {tool}」, with no date.
- R-043 [KC:1.3 6] An Upload's detail line is 「Image / Video / Audio upload」 for its file type, with no date.
- R-044 [KC:1.3 7] If tools match but no file name does, the window shows 「Recent results from {top tool}」 with the user's 2 latest creations from that tool, hidden if there are none; the top tool is the first result of the sorted Tools group.
- R-045 [KC:1.3 7] Only finished creations are shown: creations still generating or that failed don't appear in the results or in 「Recent results from {top tool}」.
- R-046 [KC:1.3 7] The Projects group lists only finished projects: Marketing Video tasks still generating don't appear there, although the Projects page search does match them.
- R-047 [KC:1.3 8] With no match at all the window shows 「No results found.」 with the hint 「Please try a different search.」, does not repeat the search text, and keeps Recommended for you below it.
- R-048 [KC:1.3 9] ↑ / ↓ move the highlight and Enter opens the highlighted result; the first result is highlighted by default.
- R-049 [KC:1.3 9] The footer shows 「↑↓ to navigate  ↵ to open」.
- R-101 [Rule 2: wait thresholds] Results while typing appear with no wait longer than 5 s with no animation or 10 s with an animation.

## English Tool Search Keywords
- R-050 [KC:KW] Keywords are used only in the English UI; the typed text matches when it is part of a keyword (case-insensitive); tools not listed in the keyword table are found by their name only.
- R-051 [KC:KW] One keyword can match more than one tool; all of them appear, ordered by the Tools group rule (R-038).
- R-052 [KC:KW] The Business Agent is matched by name only.
- R-053 [KC:KW Product] AI Shot List is found by 「product shots」, 「shot list」, 「product photo set」.
- R-054 [KC:KW Product] Product Beautifier is found by 「retouch product」, 「enhance product photo」.
- R-055 [KC:KW Product] Product Fixer is found by 「fix product」, 「repair product photo」.
- R-056 [KC:KW Product] AI Product Background is found by 「white background」, 「change background」, 「product background」, 「replace background」.
- R-057 [KC:KW Product] AI Product Post is found by 「social post」, 「product post」.
- R-058 [KC:KW Product] Product Video is found by 「animate product」, 「product animation」.
- R-059 [KC:KW Product] AI Virtual Model is found by 「ai model」, 「model photo」, 「on model」, 「fashion model」.
- R-060 [KC:KW Product] AI Try On is found by 「virtual try on」, 「outfit」, 「clothes」.
- R-061 [KC:KW Product] Ghost Mannequin is found by 「invisible mannequin」, 「hollow man」, 「apparel photo」.
- R-062 [KC:KW Product] Flat Lay is found by 「flatlay」, 「top view」, 「overhead」.
- R-063 [KC:KW Product] Ironing is found by 「wrinkle」, 「remove wrinkles」.
- R-064 [KC:KW Marketing] AI Design Studio is found by 「design」, 「poster」, 「banner」, 「flyer」, 「ai marketing post」, 「web banner」, 「profile pic」, 「event invitation」, 「invitation」.
- R-065 [KC:KW Marketing] AI Marketing Post is found by 「social media post」, 「instagram post」, 「ad」.
- R-066 [KC:KW Marketing] AI Marketing Video is found by 「promo video」, 「ad video」, 「showcase video」, 「promotion video」.
- R-067 [KC:KW Marketing] AI Marketing Advisor is found by 「marketing strategy」, 「marketing ideas」.
- R-068 [KC:KW Marketing] Marketplace Design is found by 「blank canvas」, 「design」.
- R-069 [KC:KW AI Image] Photo Editor is found by 「edit photo」, 「image editor」.
- R-070 [KC:KW AI Image] Batch Editor is found by 「bulk edit」, 「batch resize」, 「multiple photos」, 「batch enhance」, 「batch upscale」, 「batch add text」, 「batch add shadow」, 「batch remove background」, 「batch replace background」.
- R-071 [KC:KW AI Image] AI Image Generator is found by 「text to image」, 「generate image」, 「create image」.
- R-072 [KC:KW AI Image] AI Replace is found by 「replace object」, 「swap object」.
- R-073 [KC:KW AI Image] AI Extender is found by 「expand image」, 「extend background」, 「outpaint」, 「uncrop」.
- R-074 [KC:KW AI Image] AI Removal is found by 「remove object」, 「erase」, 「eraser」, 「remove person」.
- R-075 [KC:KW AI Image] Image Enhancer is found by 「sharpen」, 「improve quality」, 「enhance photo」, 「low quality」.
- R-076 [KC:KW AI Image] Image Upscaler is found by 「upscale」, 「increase resolution」, 「enlarge image」, 「4k」.
- R-077 [KC:KW AI Image] Background Removal is found by 「remove bg」, 「remove background」, 「cutout」, 「transparent background」, 「change background」.
- R-078 [KC:KW AI Video] Video Editor is found by 「edit video」.
- R-079 [KC:KW AI Video] AI Video Generator is found by 「text to video」, 「generate video」.
- R-080 [KC:KW AI Video] Image to Video is found by 「animate photo」, 「photo to video」.
- R-081 [KC:KW AI Video] Video Edit by Chat is found by 「edit video with prompt」.
- R-082 [KC:KW AI Video] Video Auto Reframe is found by 「vertical video」, 「aspect ratio」, 「resize video」.
- R-083 [KC:KW] Product Shadow has no extra keywords: it is found by 「shadow」 through its name.
- R-084 [KC:KW] The maintained copy of the keyword list is the Global Search Google Sheet (MyEdit Business tab), updated when tools are added or removed. — NOT TESTABLE: a maintenance process; the sheet was not read in this run (Q-11), rows use the spec's table.

## Selecting a Result (1.4)
- R-085 [KC:1.4 Tool; KC:Diff 7] Selecting a Tool opens it the same way as clicking its tool card on the Launcher today: a tool that needs a file opens today's file-select popup on the Launcher.
- R-086 [KC:1.4 Tool] Selecting a Tool that has its own Launcher page goes to that page.
- R-087 [KC:1.4 Tool] Selecting Batch Editor opens it in a new tab.
- R-088 [KC:1.4 Agent] Selecting the Agent result opens the Business Agent page in the same tab.
- R-089 [KC:1.4 Project] Selecting an Image project opens it in Photo Editor in a new tab; the Launcher tab stays as it was.
- R-090 [KC:1.4 Project] Selecting a Video project opens it in Video Editor in a new tab; the Launcher tab stays as it was.
- R-091 [KC:1.4 Project] Selecting an Advisor project opens that product's AI Marketing Advisor results in a new tab; the Launcher tab stays as it was.
- R-092 [KC:1.4 Project] Selecting a Marketing Video project opens its editor in a new tab; the Launcher tab stays as it was.
- R-093 [KC:1.4 Creation] Selecting a Creation opens the Creations page in the same tab on the creation's media tab, clears the tag filter and page search, scrolls to the creation and opens its preview.
- R-094 [KC:1.4 Upload] Selecting an Upload opens the Uploads page in the same tab on the file's media tab, clears page search, scrolls to the file and opens its preview.

## Edge Cases and Shared Rules
- R-095 [KC:Edge 1] Search covers only the user's own files.
- R-096 [KC:Edge 2] Long names are truncated with an ellipsis; the full name shows on hover.
- R-097 [KC:Edge 3] Opening search from the Projects, Creations or Uploads page still searches everything; the search inside those pages filters only that page.
- R-098 [KC:Edge 4; KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/myedit-business-agent.md] Selecting a Creation or Upload from a Business Agent conversation that already has messages, or whose input box has unsent content, first shows the Agent page's existing leave dialog 「Do you want to leave the room?」 with 「Cancel」 / 「Leave」: Cancel keeps the user on the Agent page, Leave continues to Creations or Uploads.
- R-099 [KC:Edge 5; KC: https://rdccwebengine.clt.gocyberlink.com/questions/f65e849157d8] Guests (signed out, once Launcher Guest Access MB-470 is live) can use Search (clicking Search or Ctrl+K / ⌘K opens the window); results show only Tools, the Agent group and Recommended for you; Recommended picks only from Popular Tools; the Projects, Creations and Uploads groups and Recent searches are hidden; selecting a result follows the existing Launcher Guest Access rules.
- R-100 [KC:Edge 6; KC:Diff 8] Desktop only: below 1200 px wide, and on phones and tablets, today's small-screen mask is shown.

Note: the spec index B00 (Spec Sources) still says 「sign-in required」; the spec's Edge Cases 5 and the PM answer #f65e849157d8 (2026-12-09) are newer and let guests search once MB-470 is live. The guest rows follow the newer source and wait for MB-470.

## Open questions
- Q-1 The Figma boards B01 (Launcher: Add Global Search) and B00 (spec index) are not read in this run, and the Design is still in progress (due 2027-01-05): the window's layout, the thumbnail of each result type, the look of the highlight and of the Search field are not asserted. Which layout and copy does the Design settle? Assumption: only what the spec text states is checked. No row: the Figma boards were not read in this run and are not owed.
- Q-2 The Upload detail line is written 「Image / Video / Audio upload」. Does each upload show only its own type (for example 「Image upload」), or the whole string? Assumption: one type per upload; the row records the exact text and any other wording is a Fail (question) for PM. R-043, TC-051.
- Q-3 Which languages does MyEdit Business support, and what are the localized tool names? In a non-English UI, does the English tool name still match? Assumption: the languages in the site's language menu; the localized name matches, English keywords do not; the English-name result is recorded. R-033, TC-100.
- Q-4 Recommended for you: are the 3 tools always different, and what shows when pinned tools and Popular Tools together hold fewer than 3 tools? Assumption: 3 different tools. R-023, TC-029, TC-031.
- Q-5 Are Recent searches and Recommended for you shown only while the input is empty, or also next to results while typing (the spec keeps Recommended below 「No results found.」)? Assumption: none; the row records what shows. R-022, R-023, TC-032.
- Q-6 What does Ctrl+K / ⌘K do while the window is already open, and while the cursor is in another text box on a Launcher page (the Agent input, the Projects page search)? Assumption: none; the rows record it and any outcome is a Fail (question) for PM. R-006, TC-013, TC-014.
- Q-7 Selecting a Creation or Upload from an Agent conversation with no messages and no unsent input: does the Agent page leave with no dialog? The spec states the dialog only for the other case; the derived page (written from the code, 未經人確認) says no dialog. Assumption: no dialog. R-098, TC-120.
- Q-8 Selecting a Tool or the Agent result from an Agent conversation that has messages: does the leave dialog appear first? The spec states it only for Creations and Uploads. Assumption: none; the row records it. R-085, TC-121.
- Q-9 Where does 「Recent results from {top tool}」 sit in the window (after the Tools group, at the end)? Assumption: none; the row records its place. R-044, TC-058.
- Q-10 What detail line does the Agent result show? The spec names detail lines only for Tools, Projects, Creations and Uploads. Assumption: none; the row records it. R-039, TC-047.
- Q-11 The maintained keyword list is the Global Search Google Sheet (MyEdit Business tab), which was not read in this run; it may differ from the spec's table. Which one is current? Assumption: the spec's table; a keyword that the site does not match is a Fail (question). R-084, TC-068.
- Q-12 Selecting the same search twice: does Recent searches hold it once (moved to the top) or twice? And which text is saved, the typed text at the moment of selecting? Assumption: the typed text; duplicates are recorded. R-018, TC-028.
- Q-13 What do ↓ on the last result and ↑ on the first result do (stop or wrap), and does the highlight move across groups? Assumption: the highlight moves across groups in display order; the ends are recorded. R-048, TC-067.
- Q-14 For files, 「newest first」: newest by creation time or by last change? Assumption: by creation time (the fixtures are made in order and not edited afterwards). R-035, TC-042.
- Q-15 Which product name matches an Advisor project: the product name entered in AI Marketing Advisor? Is the project's own name matched too? Assumption: the product name entered in the Advisor. R-030, TC-039.
- Q-16 Which Launcher tools have their own Launcher page (R-086), and which tools need a file (R-085)? The spec gives only Batch Editor by name. Assumption: whatever clicking each tool card does today; the row picks one tool of each kind by clicking the cards first. R-085, R-086, TC-101, TC-102.

## Added 2026-12-30 — coverage passes and standing inputs

### Job states

| Job | Start / loading | Success | Failure | Leave and return | Longest wait |
|---|---|---|---|---|---|
| Search results while typing | n/a (spec silent: no loading state named) | TC-033 | n/a (spec silent: no error state for search) | TC-015 | TC-033 |

### Error classes

| Job | Error classes |
|---|---|
| Search results while typing | n/a (spec names no error classes) |

### Exit × stage

| Stage | Esc | Click outside | Select a result | Switch Launcher page | Reload |
|---|---|---|---|---|---|
| Window open, input empty | TC-009 | TC-010 | n/a (a Recent search fills the input and keeps the window open, TC-026) | n/a (the window covers the page; closing first is TC-018) | n/a (nothing typed to clear) |
| Window open, text typed, results shown | TC-015 | TC-016 | TC-017 | TC-018 | TC-019 |
| Window open, no results | TC-064 | TC-016 | n/a (no result to select) | TC-018 | TC-019 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | None beyond the screen: 「Uploads」 here is the name of a Launcher page | The Search field on the Uploads page | TC-001 |
| R-013 | The selected search is stored in Recent searches although nothing on screen says so | Reopening the window and reading Recent searches | TC-017 |
| R-019 | Recent searches are stored per account on the server | Signing in as account B, then back as account A | TC-027 |
| R-020 | Typing alone does not store a search | Reopening the window after Esc and reading Recent searches | TC-024 |
| R-030 | Upload names are matched (the Uploads group is the user's uploaded files) | The Uploads group on screen with the fixture uploads | TC-038 |
| R-034 | The Uploads group is the user's uploaded files | The group order on screen | TC-041 |
| R-043 | The Uploads detail line names the uploaded file's type | The detail line of each fixture upload | TC-051 |
| R-045 | Generating and failed creations are left out of the results | A creation still generating, searched by its name | TC-061 |
| R-046 | Generating Marketing Video tasks are left out of the Projects group only | Global search and the Projects page search for the same task | TC-062 |
| R-094 | Selecting an Upload opens the user's uploaded file on the Uploads page | The Uploads page after selecting | TC-110 |
| R-095 | Search runs only over the signed-in user's files | Account B's project name searched as account A | TC-112 |
| R-097 | The Uploads page search filters only that page | Global search opened on the Uploads page with page search active | TC-115 |
| R-098 | Leaving the Agent for Creations or Uploads asks first | The leave dialog on screen | TC-116, TC-117, TC-118, TC-119 |
| R-099 | Guests' Uploads group, Projects, Creations and Recent searches are hidden | Searching signed out | TC-123 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Home | TC-001, TC-007 |
| R-001 | Start with AI | TC-001, TC-007 |
| R-001 | Agent | TC-001, TC-007 |
| R-001 | Product | TC-001, TC-007 |
| R-001 | Marketing | TC-001, TC-007 |
| R-001 | AI Image | TC-001, TC-007 |
| R-001 | AI Video | TC-001, TC-007 |
| R-001 | Projects | TC-001, TC-007 |
| R-001 | Creations | TC-001, TC-007 |
| R-001 | Uploads | TC-001, TC-007 |
| R-002 | Windows (「Ctrl K」) | TC-002 |
| R-002 | Mac (「⌘K」) | TC-003 |
| R-006 | Windows (Ctrl+K) | TC-007 |
| R-006 | Mac (⌘K) | TC-008 |
| R-017 | Windows (Ctrl+A) | TC-021 |
| R-017 | Mac (⌘+A) | TC-022 |
| R-033 | English UI | TC-036, TC-068 – TC-098 |
| R-033 | Each other supported language | TC-100 |
| R-041 | Image | TC-049 |
| R-041 | Video | TC-049 |
| R-041 | Advisor | TC-049 |
| R-041 | Marketing Video | TC-049 |
| R-043 | Image upload | TC-051 |
| R-043 | Video upload | TC-051 |
| R-043 | Audio upload | TC-051 |
| R-097 | From Projects | TC-020 |
| R-097 | From Creations | TC-114 |
| R-097 | From Uploads | TC-115 |
| R-098 | Messages, Creation selected | TC-116, TC-117 |
| R-098 | Unsent input, Upload selected | TC-118, TC-119 |
| R-100 | 1199 px wide | TC-126 |
| R-100 | 1200 px wide | TC-126 |
| R-100 | Phone or tablet | TC-127 |

### Combinations
- Not combined: Windows, Mac (platform of the machine, not a setting chosen together with another)

### Domain rules

| Entry | Requirements |
|---|---|
| (none) | n/a (the knowledge brief `knowledge.md` has 0 entries for this feature and platform) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | Every requirement of this draft (new table from the spec version 86f5e5f; rows wait for the build; MUI and Figma left out) |
