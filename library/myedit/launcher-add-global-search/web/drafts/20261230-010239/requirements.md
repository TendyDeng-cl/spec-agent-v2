# Launcher: Add Global Search — requirements (web)
Spec: kc-launcher-add-global-search-20261230-6b0dde9.md, the Knowledge Center PM spec
`myedit/features/launcher-add-global-search.md` (PM Christine Lin, `ready_for_rd`, updated 2026-12-22, Jira ME-1848,
version token 6b0dde9f929a767006b12c1b5fd6f964019eb60f, read 2026-12-30; planned for v6.1, 2027-01-28).

**Waiting for the build.** RD has only just started this feature: the test site (https://demo.myedit.online) has no
build with it yet. Every row waits for that build, and every row's Precondition starts with 「The test site runs a
build with this feature (confirmed by QA)」. Nothing here has been seen on the site.

Tags: [KC:<board> <row>] a rule of the spec, by its board in `specs/2026-12-30/extracted/boards/` and the row number
or name of the spec's table; [KC#<id>] an answered Knowledge Center question merged into the spec; [KB: KP-…] a
product rule (standing input 6); [KC: <path>] another Knowledge Center document (standing input 7,
`knowledge-center.md`).
Sources: one PM text spec. Its Figma links (Design node 10644-9789; Cloud P2 S01 6472-25372, S00 6385-17793) are not
read in this run and not owed; layout, looks and every string the spec text does not quote stay open (Q-1). Every
on-screen string a row expects is quoted word for word from the spec.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. Mobile-web rows (the spec's 「1200px 以下」)
hold the page at a width of 1200 px or less in the same desktop Chrome (a narrow window or a device-metrics override),
so what only a phone shows (the on-screen keyboard) is not observed (Q-11). GA rows read the GA4 requests the page
sends (DevTools network, `collect` requests, event name `en`, parameters `ep.*`).
MUI is not part of this draft.

## Header (desktop Launcher)
- R-001 [KC:kc-2-header 1] The desktop Launcher header shows the tool dropdowns 「Image」, 「Video」 and 「Audio」 where it showed 「Image Tools」, 「Video Tools」 and 「Audio Tools」.
- R-002 [KC:kc-2-header 1] Each of 「Image」, 「Video」 and 「Audio」 opens the same tool menu as before: the same tools, in the same order, as the 「Image Tools」, 「Video Tools」 and 「Audio Tools」 menus of a tool page header.
- R-003 [KC:kc-2-header 1, 2] Tool pages, editors, the website and each tool's SEO page keep their header as before: 「Image Tools」, 「Video Tools」 and 「Audio Tools」, and the Light Mode header's Explore menu.
- R-004 [KC:kc-2-header 1, 5] The mobile ☰ menu is unchanged: it keeps 「Image Tools」, 「Video Tools」 and 「Audio Tools」, Explore and Pricing.
- R-005 [KC:kc-2-header 2] The desktop Launcher header has no Explore (formerly Use Cases) and no Pricing.
- R-006 [KC:kc-2-header 2] The Launcher sidebar still has Explore.
- R-007 [KC:kc-2-header 3] Every Launcher page has the search bar in its header: Home, Explore, Agent, Image Tools, Video Tools, Audio Tools, Projects, Creations and Uploads.
- R-008 [KC:kc-2-header 3] Tool pages and editors show no search bar.
- R-009 [KC:kc-2-header 4] The search bar's placeholder reads 「Search tools and your files」 with the shortcut hint 「Ctrl K」 on Windows.
- R-010 [KC:kc-2-header 4] On a Mac the shortcut hint reads 「⌘K」.
- R-011 [KC:kc-2-header 5] At a window width of 1200 px or less the Launcher header is the mobile header: ☰, MyEdit logo, search icon, What’s New bell and avatar, with the search icon to the left of the bell.
- R-012 [KC:kc-2-header 5; KB: KP-052] At 1201 px, just above the mobile width, the desktop header shows the search bar and 「Image」, 「Video」, 「Audio」, and each can be used.

## Opening and closing the search
- R-013 [KC:kc-3-open 1; KB: KP-058] Clicking the search bar opens the dropdown under the bar, with the cursor in the input.
- R-014 [KC:kc-3-open 1] Ctrl+K (⌘K on a Mac) on any Launcher page opens the dropdown with the cursor in the input.
- R-015 [KC:kc-3-open 2] Esc closes the dropdown.
- R-016 [KC:kc-3-open 2] A click outside the dropdown closes it.
- R-017 [KC:kc-3-open 2, 2a] Choosing a result closes the dropdown and empties the input.
- R-018 [KC:kc-3-open 2a] After Esc or a click outside, the input keeps its text; clicking the bar again or pressing Ctrl+K shows the results for that same text.
- R-019 [KC:kc-3-open 2a] Switching to another Launcher page empties the input.
- R-020 [KC:kc-3-open 2a] Reloading the page empties the input.
- R-021 [KC:kc-3-open 2a] A search emptied this way can be brought back from Recent searches when it was saved (R-027).
- R-022 [KC:kc-3-open 2a] On mobile, ← keeps the text like Esc does.
- R-023 [KC:kc-3-open 2a] The global search never changes the page's content: on Projects, text typed in it does not filter the project list, and the Projects page's own search keeps its own text.
- R-024 [KC:kc-3-open 2b; KC#3ab59356899e] With the cursor in the search bar, Ctrl+A (⌘+A on a Mac) selects only the bar's text on every page, never projects or other page items (Projects multi-select).
- R-025 [KB: KP-051] Opening the 「Image」 dropdown while the search dropdown is open leaves only one of them open.

## Recent searches and Recommended for you
- R-026 [KC:kc-3-open 3] Recent searches lists at most 3 searches, newest first.
- R-027 [KC:kc-3-open 3] A search is saved to Recent searches only when the user chose one of its results.
- R-028 [KC:kc-3-open 3; KB: KP-031] Recent searches belong to the account: the same list shows after a reload and in another browser profile signed in to the same account.
- R-029 [KC:kc-3-open 3] Clicking a recent search puts its text in the input and shows its results.
- R-030 [KC:kc-3-open 3] With no recent searches the whole Recent searches section is hidden.
- R-031 [KC:kc-3-open 4] Recommended for you shows 3 tools picked at random from the user's Pinned Tools and Home's Popular Tools, each with its category (Image, Video or Audio).
- R-032 [KC:kc-3-open 4] Recommended for you is picked again each time the dropdown opens.
- R-033 [KC:kc-3-open 4] The Popular Tools list is set per version and shared by PC and mobile, and mobile does not leave out desktop-only tools — NOT TESTABLE: the list for the build is not given, and random picks cannot show that a tool is never left out.

## Results while typing
- R-034 [KC:kc-4-results 1] Results update as each character is typed.
- R-035 [KC:kc-4-results 2] Matching ignores case and accepts part of a name.
- R-036 [KC:kc-4-results 2] Tools match on their name and on their search keywords: 「remove bg」 finds Background Removal.
- R-037 [KC:kc-4-results 2] Projects, Creations and Uploads match on their name only.
- R-038 [KC:kc-4-results 2] Tool names can be found in every language MyEdit supports; search keywords exist only in the English site, so another language matches only that language's tool names.
- R-039 [KC:kc-4-results 2; KC#a6160e3c1937] There is no search by meaning: 「make my photo sharper」 does not find Image Enhancer.
- R-040 [KC:kc-4-results 3] Groups show in the order Tools, Agent, Projects, Creations, Uploads.
- R-041 [KC:kc-4-results 3] Each group shows at most 3 results; file groups list the newest first.
- R-042 [KC:kc-4-results 3] A group with no result is hidden, and there is no 「See all results」 link or page.
- R-043 [KC:kc-4-results 3; KC#8626daac20a2] The Tools group ranks an exact name match first, then a name that starts with the text, then a name that contains it, then a keyword-only match.
- R-044 [KC:kc-4-results 3; KC#8626daac20a2] Tools of the same rank follow their order in the Image, Video and Audio menus.
- R-045 [KC:kc-4-results 4] Each result shows a thumbnail, a name and one line; a tool's line is its category label.
- R-046 [KC:kc-4-results 4; KC#e536907a01b0] A project's line is its project type (for example 「Image project」), with no last-edited time and no date.
- R-047 [KC:kc-4-results 4] A creation's line reads 「Made with {tool}」.
- R-048 [KC:kc-4-results 4] An upload's line reads 「Image／Video／Audio upload」 for its media type (Q-12).
- R-049 [KC:kc-4-results 4] The Agent group, titled 「Agent」, holds Agent itself and its skills; a skill result shows a skill tag.
- R-050 [KC:kc-4-results 4; KC#250227fd2044] The AI Agent result uses the same static thumbnail as in the Agent input's Skills dropdown.
- R-051 [KC:kc-4-results 5; KC#8626daac20a2] When tools match but no project, creation or upload name does, 「Recent results from {top tool}」 lists the user's newest 2 creations made with the top tool, the first result of the Tools group.
- R-052 [KC:kc-4-results 5] When the user has no creation from the top tool, 「Recent results from {top tool}」 does not show.
- R-053 [KC:kc-4-results 6] With no match at all the dropdown shows 「No results found.」 and 「Please try a different search.」, without repeating the typed text, and keeps Recommended for you below.
- R-054 [KC:kc-4-results 7; KB: KP-056] ↑ and ↓ move the highlight through all results across groups, the first result is highlighted by default, Enter opens the highlighted result, and keyboard hints show at the bottom.
- R-055 [KC:kc-4-results 7] The search offers no way to ask Agent from it.
- R-056 [KC:kc-4-results 8] Only finished creations appear: a creation still generating or failed shows neither in the results nor in 「Recent results from {top tool}」.
- R-057 [KC:kc-8-other 3] A long name is cut with an ellipsis, and hovering shows the full name.
- R-058 [KC:kc-8-other 2] The search finds only the user's own files.
- R-059 [KC:kc-8-other 4] On the Projects, Creations and Uploads pages the global search still searches everything, while each page's own search filters only that page.

## Category labels
- R-060 [KC:kc-5-categories] Image to Video, AI Photo Slideshow and AI Cinematic Shorts are labelled 「Video」.
- R-061 [KC:kc-5-categories] Every other tool is labelled with the menu it is in: 「Image」, 「Video」 or 「Audio」.
- R-062 [KC:kc-5-categories] Agent and its skills (Creative Reel, Story to Video, AI Transition, AI Multi-Angle, AI Effect) never show in the Tools group; they show in the Agent group, after Tools.

## English tool search keywords
- R-063 [KC:kc-6-keywords] In the English site, text that is part of a keyword matches its tool, in any case.
- R-064 [KC:kc-6-keywords Image] Each keyword of the 28 Image tools in the spec's table finds its tool (AI Image Generator through Create from Scratch).
- R-065 [KC:kc-6-keywords Video] Each keyword of the 16 Video tools in the spec's table finds its tool (Image to Video through AI Mini Drama).
- R-066 [KC:kc-6-keywords Audio] Each keyword of the 16 Audio tools in the spec's table finds its tool (Text to Speech through Podcast Studio).
- R-067 [KC:kc-6-keywords; KC#99aef795f2a7] The use cases' words find the tool they belong to: 「hd video converter」 and 「frame interpolation」 find Video Enhancer, 「video denoiser」 and 「video brightener」 find Video Restoration.
- R-068 [KC:kc-6-keywords] A tool not in the keyword table is still found by its name, and a word in no name and no keyword finds no tool.
- R-069 [KC:kc-6-keywords] A word that is a keyword of two tools shows both, in the Tools group's ranking.
- R-070 [KC:kc-6-keywords] Agent and its skills match on their names only, never on a tool keyword.
- R-071 [KC:kc-6-keywords] The maintained keyword list is the Global Search Google Sheet (MyEdit tab), updated when tools are added — NOT TESTABLE: a team process; the rows use the spec's table (Q-8).

## Choosing a result (desktop)
- R-072 [KC:kc-7-select Tool; KB: KP-044] Choosing a tool opens, in a new tab, that tool's blank tool page (the /edit page before a file is added, not its SEO page); the Launcher tab stays.
- R-073 [KC:kc-7-select Tool; KC#a3f2c06d81be; KC: features/Launcher Direct Top Menu Feature Links to Editing Pages Instead of SEO Pages.md] Signed out (Guest), choosing a tool opens its /edit page with no sign-in prompt at once.
- R-074 [KC:kc-7-select Tool; KC#a3f2c06d81be] Signed out, choosing Podcast Studio or Video Editor goes to that tool's intro page instead.
- R-075 [KC:kc-7-select Tool] At a window of 1200 px or less a tool that needs an import shows its intro page content at /edit — NOT TESTABLE from the search: at that width the Launcher shows the mobile layout, where a tool opens its SEO page (R-096) (Q-10).
- R-076 [KC:kc-7-select Tool] The unsupported-browser notice stays as it is now — NOT TESTABLE: the spec gives no notice text and Chrome is a supported browser.
- R-077 [KC:kc-7-select Agent] Choosing Agent opens the Agent page in the same tab, from Home too.
- R-078 [KC:kc-7-select Agent skill] On Launcher Home, choosing a skill stays on Home and selects that skill in Home's Agent input.
- R-079 [KC:kc-7-select Agent skill] On the Agent page, choosing a skill selects it in the current conversation.
- R-080 [KC:kc-7-select Agent skill] On any other Launcher page, choosing a skill opens the Agent page in the same tab with that skill selected.
- R-081 [KC:kc-7-select Project] Choosing a project opens it in its editor (for example Photo Editor, Video Editor) in a new tab; the Launcher tab stays as it was.
- R-082 [KC:kc-7-select Creation] Choosing a creation opens Creations in the same tab on the creation's media tab (Image, Video or Audio), with tag filters and the page search cleared, scrolled to the creation with its preview open; closing the preview stays at that place in Creations.
- R-083 [KC:kc-7-select Upload] Choosing an upload opens Uploads in the same tab on its media tab, with the page search cleared, scrolled to the file with its preview open; closing the preview stays at that place in Uploads.

## Leaving the Agent for a creation or upload
- R-084 [KC:kc-8-other 5] Choosing a creation or an upload asks first when Agent is generating, when the Agent page's input or Home's Agent input holds unsent content, or when the Agent page has a finished conversation.
- R-085 [KC:kc-8-other 6] In that dialog Cancel (modal.cancel) stays on the page and Leave (modal.leave) goes on to Creations or Uploads.
- R-086 [KC:kc-8-other 6; KC:kc-9-agent-leave 1; KC#17b12a98001e] The dialog reuses the Agent page's leave dialog: 「Do you want to leave the room?」 with the body 「If you have generated any results, they have been saved. You can view or download them in My Library, but further edits will not be possible.」 (while Agent generates, Q-2).
- R-087 [KC:kc-9-agent-leave 2; KC#17b12a98001e] After Leave the conversation is not kept: the Agent page opens as a new empty conversation, and unsent text and attachments are gone.
- R-088 [KB: KP-027; KC:kc-9-agent-leave 1] With an empty Agent page (no message, nothing typed) choosing a creation opens it with no dialog.

## Signed out (Guest)
- R-089 [KC:kc-8-other 1] Signed out, the search shows only the Tools and Agent groups and Recommended for you; the Projects, Creations and Uploads groups and Recent searches are hidden.

## Mobile web (1200 px or less)
- R-090 [KC:kc-3-open 5] The search icon opens a full-screen search page with the cursor in the input (on a phone the keyboard opens, Q-11).
- R-091 [KC:kc-3-open 5] The mobile search page's placeholder reads 「Search MyEdit」.
- R-092 [KC:kc-3-open 5] Before typing, the mobile page shows Recent searches (at most 3) and Recommended for you (3 tools).
- R-093 [KC:kc-3-open 5] ← closes the mobile search page and returns to the page it was opened from.
- R-094 [KC:kc-4-results 9] Mobile results group into Tools, Agent, Creations and Uploads (at most 3 each, matched as on desktop), with no Projects group and no keyboard hints; tapping a result opens it.
- R-095 [KC:kc-4-results 9] With no match the mobile page shows the same as desktop (R-053).
- R-096 [KC:kc-7-select Tool (mobile)] On mobile, choosing a tool opens its SEO page, as a mobile tool card does.
- R-097 [KC:kc-7-select Agent, Agent skill] On mobile, choosing Agent or a skill does what it does on desktop (R-077 – R-080).
- R-098 [KC:kc-7-select Creation (mobile); KC#68b505f79114] On mobile, choosing a creation opens its media tab in Creations, scrolled to it, with the mobile preview; closing the preview stays at that place.
- R-099 [KC:kc-7-select Upload (mobile); KC#68b505f79114] On mobile, choosing an upload opens its media tab in Uploads, scrolled to it, with the mobile preview; closing the preview stays at that place.

## GA events
- R-100 [KC:kc-10-ga; KC#d2f8fd150965] 「open_global_search」 is sent with no parameters each time the dropdown (or the mobile search page) opens, whether by click or by Ctrl+K: no parameter says how it was opened.
- R-101 [KC:kc-10-ga] 「search」 is sent once per search, when a result is chosen or the dropdown closes with text in it, never per keystroke, with 「search_term」 = the input's text.
- R-102 [KC:kc-10-ga] 「select_content」 is sent when a result is chosen, with 「content_type」 tools, agent, project, creation, upload, recent_results, recent_search or recommended, and 「content_id」 = the name for a tool, Agent or a skill, and no 「content_id」 for a project, creation or upload; no parameter gives the result's position.
- R-103 [KC:kc-10-ga] A tool opened from the search sends only 「select_content」 (content_type tools), never 「click_launcher_tool」.
- R-104 [KC:kc-10-ga] Clicking a recent search sends 「select_content」 with content_type recent_search, and choosing a result after it sends another 「select_content」.
- R-105 [KC:kc-10-ga] 「global_search_no_results」 is sent once per search when 「No results found.」 shows, with 「search_term」.
- R-106 [KC:kc-10-ga] The mobile page sends the same events.
- R-107 [KC:kc-10-ga] The DebugView check of search_term and the FCS GA tag spec — NOT TESTABLE: Web Commerce's release process, not site behaviour.

## Product rules (domain knowledge, standing input 6)
- R-108 [KB: KP-061, KP-062, KP-063] In another site language the search dropdown's texts are in that language, with no raw string key or English default, and longer texts stay readable.

## Open questions
- Q-1 [all rows] The Figma links (Design 10644-9789; Cloud P2 S01 6472-25372 and S00 6385-17793) are not read in this run, so the layout, the highlight and hover looks, the section titles, the keyboard-hint wording, the skill tag and the empty-state picture are not known; rows check only what the spec text states. Assumption: none; the reviewer decides when the Design is read. No row: no Figma read is part of this draft.
- Q-2 [R-086] The spec lets the leave dialog reuse the Agent page's text but leaves to PM whether the text changes while Agent is generating (Story to Video loses its film if left mid-way, credits still charged). Assumption: the existing 「Do you want to leave the room?」 dialog also while generating (TC-085).
- Q-3 [R-084] The PM rule (2026-11-30) asks first when Home's Agent input holds unsent text, but RD's description of the current site (#17b12a98001e) says leaving Home with unsent text does not ask and clears it. Assumption: the PM rule, a dialog shows (TC-087); if the site does not ask, PM decides.
- Q-4 [R-077] Choosing the Agent result while already on the Agent page with a conversation (or a running generation): the spec says Agent always opens the Agent page in the same tab, but not whether the conversation is kept, a new one starts or the leave dialog shows. Assumption: none; TC-089 records what happens for PM.
- Q-5 [R-014] Ctrl+K while the cursor is in another text field of a Launcher page (Home's Agent input, the Projects page search): the spec says Ctrl+K opens the search on any Launcher page but not from inside another input. Assumption: none; TC-023 records what happens for PM.
- Q-6 [R-027] Recent searches: the spec does not say whether choosing a Recommended for you tool (no text typed) or a 「Recent results from {top tool}」 creation saves a search, nor whether repeating a saved search adds a second entry or moves it to the top. Assumption: none; TC-031 and TC-032 record what happens for PM.
- Q-7 [R-044] A tool listed in two menus (Image to Video, AI Photo Slideshow, AI Cinematic Shorts are in Image Tools and Video Tools) has two menu positions; the spec does not say which one sets its place among tools of the same rank. Assumption: none. No row: no search word in the spec's lists makes such a tool tie with another of the same rank where the 3-result limit would show it.
- Q-8 [R-064, R-065, R-066, R-071] The maintained keyword list is a Google Sheet (MyEdit tab) that this run could not open; it may hold more or other keywords than the spec's table. Assumption: the spec's table (TC-060 – TC-063); QA or PM to give access to the sheet or confirm the table is complete.
- Q-9 [R-031] Recommended for you: the spec does not say whether the 3 tools are always 3 different tools, nor what the pool is for a user with no Pinned Tools or a Guest. Assumption: 3 different tools, drawn from Popular Tools alone when there are no pins (TC-029, TC-090).
- Q-10 [R-075] The inherited rule 「below 1200 px a tool needing an import shows its intro page at /edit」 cannot be reached from the search: at that width the Launcher shows the mobile layout, where a tool opens its SEO page (Knowledge Center comment on #c113bdb8b109, 2026-12-01). Assumption: the rule does not apply to the search. No row: the desktop search does not exist at that width.
- Q-11 [R-090] The mobile rows run in desktop Chrome at 1200 px or less, which shows the mobile layout but no on-screen keyboard. Assumption: the cursor in the input stands for 「keyboard open」 (TC-093); a phone check is for QA to decide.
- Q-12 [R-048] The spec writes the upload line as 「Image／Video／Audio upload」. Assumption: it reads 「Image upload」, 「Video upload」 or 「Audio upload」 by the file's media type (TC-046); PM to confirm the wording.
- Q-13 [R-051] The spec does not say where 「Recent results from {top tool}」 sits among the groups (after Tools, after Agent, or at the end). Assumption: none; TC-049 records its place for PM.

## Knowledge Center (standing input 7)
Source log: `knowledge-center.md` and `mcp-checkpoints.md` in this draft. The spec itself is the approved source; the
Top Menu /edit spec (`features/Launcher Direct Top Menu Feature Links to Editing Pages Instead of SEO Pages.md`,
ready_for_rd) and the Launcher Guest Access spec are the documents this spec says it follows (R-073, R-074, R-089).

## Added 2026-12-30 — coverage passes and standing inputs

### Domain rules
- Cited: KP-025, KP-026 (the leave dialog: R-084 – R-087 come from the spec itself, which states the same); KP-027 (R-088); KP-031 (R-028); KP-044 (R-072); KP-051 (R-025); KP-052 (R-012); KP-056 (R-054); KP-058 (R-013); KP-061, KP-062, KP-063 (R-108).
- n/a: KP-001, KP-003, KP-004, KP-005 (no model, prompt limit, number field or stepper in the search); KP-002, KP-006 (no import or input limit); KP-007, KP-008, KP-009, KP-010, KP-011 (the search runs no job); KP-012, KP-013, KP-014, KP-015, KP-016, KP-017, KP-069, KP-070 (no download, result media or export); KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 (no timeline, canvas or editor objects); KP-024 (no multi-step flow); KP-028 (no setting to keep; the text kept after closing is R-018); KP-029 (no playback); KP-030 (no template); KP-032, KP-033, KP-034, KP-035 (the search saves no library item; Recent searches are R-026 – R-030); KP-036, KP-066, KP-067, KP-068 (no storage use); KP-037 (no model name); KP-039, KP-040, KP-041, KP-042, KP-043 (no credits or trial; Guest is R-073, R-089); KP-045 (the spec renames the Launcher dropdowns on purpose while other headers keep 「Image Tools」, R-001, R-003: the spec wins for this feature); KP-046 (no route limited by the search); KP-047 (the dropdowns have no nested submenu); KP-048 (no Open in Editor); KP-049 (the search has no Agent request, R-055); KP-050 (no on/off control); KP-053 (no floating control near a work area); KP-054, KP-055, KP-057 (the spec does not say the Launcher is a Light Mode page, and its Design is not read, Q-1); KP-059 (no category chips); KP-060 (no time code); KP-064 (this table runs in Chrome only); KP-071, KP-072, KP-073, KP-074, KP-075 (not a new tool).

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-108 (this draft) |

### Job states

| Job | Typing | Results | No results | Failure |
|---|---|---|---|---|
| Search while typing | TC-033 | TC-037 | TC-052 | n/a (spec silent: no search error state is stated) |

### Error classes

| Class | Rows |
|---|---|
| No error class stated | n/a (spec silent: the search names no error) |

### Exit × stage

| Stage | Esc | Click outside | Choose a result | Switch Launcher page | Reload | Mobile ← |
|---|---|---|---|---|---|---|
| Dropdown open, input empty | TC-102 | TC-022 | TC-031 | n/a (nothing to clear: the empty case adds no check) | n/a (nothing to clear) | TC-094 |
| Dropdown open, text typed | TC-015 | TC-016 | TC-017 | TC-018 | TC-019 | TC-094 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-007 | The search bar is on every Launcher page, Uploads included | The header read on each of the nine pages | TC-007 |
| R-027 | A search is saved only when one of its results was chosen | A search closed without a choice, then the Recent searches list | TC-025, TC-026 |
| R-037 | Files match on their name only | A word only in a file's line (「Made with」) finds no file | TC-036 |
| R-040 | The group order holds with every group present | One search that matches tools, Agent and all three file kinds | TC-037 |
| R-048 | The line follows the file's media type | Three uploads of different media | TC-046 |
| R-051 | The section shows only while no project, creation or upload name matches | A search matching the top tool on an account whose file names do not contain the text | TC-049 |
| R-056 | Generating and failed creations are left out | A creation in progress (and a failed one when the account has one) searched by name | TC-051 |
| R-058 | Only the user's own files are searched | A file name of another account searched | TC-057 |
| R-059 | The global search ignores the page's own filter | The global search typed on the Creations page while its page search filters | TC-058 |
| R-083 | The Uploads page search is cleared on arrival | The page search box read after arriving from the global search | TC-081 |
| R-084 | The dialog depends on the Agent's state, not on the target | Each of the four states, then a creation or upload chosen | TC-083, TC-085, TC-086, TC-087 |
| R-085 | Leave goes on to the file chosen | The page and preview after Leave | TC-084 |
| R-089 | The file groups are hidden even when names match | Signed out, a word that matches the test account's files | TC-091 |
| R-094 | No Projects group on mobile even when a project matches | A word matching a project, at 1200 px | TC-095 |
| R-099 | The mobile upload preview opens at the file's place | The Uploads list position after closing the preview | TC-098 |
| R-100 | No parameter tells the opening method | The 「open_global_search」 request's parameters after a click and after Ctrl+K | TC-102 |
| R-101 | 「search」 is not sent per keystroke | The requests while typing, then on closing | TC-103, TC-104 |
| R-102 | 「content_id」 is left out for files; no position parameter | The 「select_content」 parameters per result kind | TC-104, TC-105, TC-106 |
| R-103 | 「click_launcher_tool」 is not sent | The requests after a tool is chosen | TC-104 |
| R-104 | Two 「select_content」 events for a recent search | The requests after the recent search click and the result click | TC-106 |
| R-105 | Once per search | The requests while more letters are typed after 「No results found.」 shows | TC-107 |
| R-106 | Mobile sends the same events | The requests at 1200 px | TC-108 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-009 | Windows: 「Ctrl K」 | TC-008 |
| R-010 | Mac: 「⌘K」 | TC-009 |
| R-014 | Ctrl+K (Windows) | TC-014 |
| R-014 | ⌘K (Mac) | TC-009 |
| R-024 | Ctrl+A (Windows) | TC-021 |
| R-024 | ⌘+A (Mac) | TC-009 |
| R-038 | English site: names and keywords | TC-035, TC-060 |
| R-038 | Another site language: localized names only | TC-067 |
| R-048 | Image upload | TC-046 |
| R-048 | Video upload | TC-046 |
| R-048 | Audio upload | TC-046 |
| R-060 | Image to Video | TC-068 |
| R-060 | AI Photo Slideshow | TC-068 |
| R-060 | AI Cinematic Shorts | TC-068 |
| R-061 | An Image tool, a Video tool, an Audio tool | TC-069 |
| R-084 | Agent generating | TC-085 |
| R-084 | Unsent content in the Agent page input | TC-086 |
| R-084 | Unsent content in Home's Agent input | TC-087 |
| R-084 | Finished conversation on the Agent page | TC-083 |
| R-089 | Signed in | TC-037 |
| R-089 | Signed out | TC-090, TC-091 |
| R-102 | content_type tools | TC-104 |
| R-102 | content_type agent | TC-105 |
| R-102 | content_type project | TC-105 |
| R-102 | content_type creation | TC-105 |
| R-102 | content_type upload | TC-105 |
| R-102 | content_type recent_results | TC-105 |
| R-102 | content_type recent_search | TC-106 |
| R-102 | content_type recommended | TC-105 |
