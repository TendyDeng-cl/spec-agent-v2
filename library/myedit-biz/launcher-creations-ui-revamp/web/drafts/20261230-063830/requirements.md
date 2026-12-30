# Launcher: 'Creations' UI Revamp — requirements (web)
Spec: kc-launcher-creations-ui-revamp-20261230-d697616.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/launcher-creations-ui-revamp.md`, PM Christine Lin, ready_for_rd, updated 2026-12-28, Jira MB-478,
version d69761631f071a26e2b67137f5c3b6516fe89c83, read 2026-12-30 with get_document on cl-knowledge-center-myedit-biz).
Text spec, spec set `specs/2026-12-30`; its line-by-line text is `extracted/boards/kc-spec.md`.

**Rows wait for the build (REQ-002).** RD has only just started MB-478: the test site https://business-demo.myedit.online
has no build with this feature yet. No row can run until QA confirms a build with it; every row's Precondition begins
「The test site runs a build with this feature (confirmed by QA)」.

Tags: [KC <section> #n] a row or bullet of the KC spec (board `kc-spec`); [Req: REQ-…] the request ledger;
[Rule n: …] the coverage rules. Figma (B04 4.1–4.12, B00) is not read in this run and is not owed (REQ-001): there is no
Design source, so every row is PM-only (coverage pass 7; KC Design status pending, UJ). The spec follows MyEdit S04; the
MyEdit spec is MyEdit's and not a source here.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo, site language English, unless a row says otherwise.
Roles and fixtures: `web/fixtures.md`. MUI is not part of this draft (REQ-001). Out of scope here: select mode and batch
download (B12), Open in Editor details (B06), Uploads (B05), the Recent picker itself; this table checks only what this
spec states about them.

## Entry, sidebar and wording (4.1, 4.10, 4.11)
- R-001 [KC 4.1 #1; KC Different 1] The sidebar's Cloud section lists 「Projects」, 「Creations」 and 「Uploads」; none of its entries reads My Projects, My Generated Assets or My Uploads.
- R-002 [KC 4.1 #1] The account menu item that read My Generated Assets reads 「Creations」.
- R-003 [KC 4.1 #2] Clicking the sidebar's 「Creations」 opens the Creations page on the 「Image」 tab.
- R-004 [KC 4.10 #1] The Image tab's address ends in `/en/creations/image` and the Video tab's in `/en/creations/video` (the spec gives https://business.myedit.online/en/creations/image; demo host: Q-1); they replace `/assets/image` and `/assets/video`.
- R-005 [KC 4.10 #1] The language part of the Creations address follows the site language.
- R-006 [KC 4.10 #2] An old `/assets/image` or `/assets/video` link redirects to the matching Creations tab (marked "proposed in Figma": Q-2).
- R-007 [KC 4.1 #1; KC 4.11 #4] The Business Agent's reply after a result is saved reads 「Saved to {creations_link}.」, the link leading to Creations; no folder is named.
- R-008 [KC 4.1 #1; KC Different 1] The Agent leave dialog says 「Creations」 where it said My Generated Assets (full sentence in Figma 4.11: Q-3).
- R-009 [KC 4.11 #1] Every string that said My Generated Assets says 「Creations」, and My Uploads says 「Uploads」, using exactly those sidebar names.
- R-010 [KC 4.11 #5] Strings shared with MyEdit that said My Library say 「Creations」 wherever Business shows them (the list is in Figma 4.11: Q-3).
- R-011 [KC 4.11 #3] A link that opened My Generated Assets or a tool folder opens the Creations tab of the result's media type with 「All」 selected and the new result listed first (which links: Q-4).
- R-012 [KC 4.11 #3] Whether such a link opens in the same tab or a new tab stays as it is today — NOT TESTABLE: the spec does not state today's behaviour of each link (Q-4).
- R-013 [KC 4.11 #2; KC Open Questions] The 8 translated languages get new text for the renamed strings — NOT TESTABLE: MUI is not part of this draft and the wording and translations are still open with the content team (Q-5).

## Tabs, grid and cards (4.1)
- R-014 [KC 4.1 #3; KC Different 2] The Creations page has exactly two tabs, 「Image」 and 「Video」; there is no Audio tab.
- R-015 [KC 4.1 #3; KC 4.11 #2] Each tab lists every creation of its media type, from every tool, in one grid: there are no tool folders, no folder notes and no folder empty states.
- R-016 [KC 4.1 #3] Neither tab has a Create New button.
- R-017 [KC 4.1 #3] The Image tab shows square thumbnails.
- R-018 [KC 4.1 #3] The Video tab shows 16:9 thumbnails with the video's duration.
- R-019 [KC 4.1 #4] Each card shows the creation name and its tool tag on the thumbnail.
- R-020 [KC 4.1 #4] A tool name too long for the tag is cut with … and the full name shows on hover.
- R-021 [KC 4.1 #6] More results load while scrolling, with a loading indicator at the bottom of the list.

## Loading (4.9)
- R-022 [KC 4.9 #1] The loading state shows the first time the Creations page opens and the first time each tab loads; tabs, sort and the search icon show as normal during it.
- R-023 [KC 4.9 #2] 「All」 shows right away, with a small spinning icon where its count goes until the number is known.
- R-024 [KC 4.9 #3] After 「All」, 5 text-less tag placeholders with a breathing effect show until the real tags arrive; More shows only after loading.
- R-025 [KC 4.9 #4] When the tags are known but not their counts, the real tags show with the same loading icon where each count goes, 「All」 keeps its loading icon, no temporary numbers are shown and More shows its number.
- R-026 [KC 4.9 #5] Skeleton cards show until the results load.

## Empty states (4.3)
- R-027 [KC 4.3] An empty Image tab shows 「You don't have any image creations yet」 and the button 「Explore Product Tools」.
- R-028 [KC 4.3] An empty Video tab shows 「You don't have any video creations yet」 and the button 「Explore AI Video Tools」.
- R-029 [KC 4.3] The empty state has one line of text only; while a tab is empty the tag row, sort and page search are hidden.
- R-030 [KC 4.3; KC Different 5] 「Explore Product Tools」 opens Home scrolled to its Business category (Product: Q-6).
- R-031 [KC 4.3; KC Different 5] 「Explore AI Video Tools」 opens Home scrolled to its Business category (AI Video: Q-6).

## What is saved to Creations (4.1)
- R-032 [KC 4.1 saved, Image] A result of each of these tools is listed in the Image tab with its own tool tag: AI Design Studio (Agent), AI Extender, AI Image Generator, AI Product Background, AI Removal, AI Replace, AI Try On, AI Virtual Model, Flat Lay, Ghost Mannequin, Image Enhancer (generative results only), Photo Edit by Chat (Agent), Product Beautifier.
- R-033 [KC 4.1 #4] Agent results use the tool name as the tag: 「AI Design Studio」, 「Photo Edit by Chat」.
- R-034 [KC 4.1 #5; KC 4.1 saved, Video; KC Different 3] Each Text to Video, Image to Video, Video Edit by Chat and Video Enhancer result is its own card in the Video tab with its tool tag (Video Enhancer: a 「Video Enhancer」 tag, no folder); long tasks are no longer grouped.
- R-035 [KC 4.1 not creations] Photo Editor, Video Editor, AI Marketing Advisor and AI Marketing Video results are saved as projects and are not listed in Creations.
- R-036 [KC 4.1 not creations] Batch Editor and other non-generative results are not saved to Creations.
- R-037 [KC 4.5 #8; KC 4.1 saved, Image] Image Enhancer and AI Removal each have a single tag; only their generative AI results are saved, results of their versions that use no credits are not.
- R-038 [KC 4.10 #4] After a long task starts, a tool that opened its My Generated Assets folder opens Creations › Video with 「All」 selected, the generating card listed first (which tools: Q-13).

## Generating, failed and expiring (4.2)
- R-039 [KC 4.2 #1] A generating card is listed right after the pinned row, at the start of the list, as a processing card with today's remaining-time text (for example "4 minutes remaining..."), with no spinning icon.
- R-040 [KC 4.2 #1] A generating card cannot be opened, selected or pinned.
- R-041 [KC 4.2 #2] A failed card shows 「Failed」 only, without 「Click to see details」.
- R-042 [KC 4.2 #2] Clicking a failed card opens today's error dialog; confirming it returns to the tool to try again.
- R-043 [KC 4.2 #3] Hovering a failed card shows a trash icon at its top right; clicking it deletes the card right away, with no confirmation.
- R-044 [KC 4.2 #4] When cloud storage is full, results keep today's 24-hour countdown and storage-full dialog (the single-card look is being redesigned: Q-7).

## Pin and sort (4.4)
- R-045 [KC 4.4 #1] Hovering a card shows the pin; clicking it puts the creation first, in the pinned row or rows; other creations start on a new row below a thin divider, with no "Pinned" label.
- R-046 [KC 4.4 #1] Pinned creations stay first when a tag or a search is applied.
- R-047 [KC 4.4 #2] The sort menu offers 「Created (New-Old)」 (default), 「Created (Old-New)」, 「Alphabetical (A-Z)」 and 「Alphabetical (Z-A)」.
- R-048 [KC 4.4 #2] Each sort orders the cards by its rule, pinned and unpinned creations sorted separately.
- R-049 [KC 4.4 #3] The chosen sort is remembered per browser: it is kept after a reload and a new visit.
- R-050 [KC 4.4 #3] The chosen sort is shared by both tabs.
- R-051 [KC 4.4 #3; KC Open Questions] The sort is stored per browser rather than per account: the same account in another browser profile starts on the default, another account in the same browser gets the chosen sort.

## Tool tags (4.5)
- R-052 [KC 4.5 #1] The tag row reads 「All (count)」, then the tool tags in the row, then 「More (n)」.
- R-053 [KC 4.5 #2] Until the user has added or removed a tag, the tags are filled automatically from the tools with the newest results in this tab, up to one row; the rest go into More.
- R-054 [KC 4.5 #2] Before customizing, when a new tool gets results its tag joins at the end until the first row is full; tags already in the row never change position.
- R-055 [KC 4.5 #1] The counts (All and each tool tag) include only finished creations; generating and failed cards are not counted, in both tabs.
- R-056 [KC 4.5 #1] A tool that has only generating or failed cards shows its tag without a number; a tool with finished creations shows how many are finished.
- R-057 [KC 4.5 #1] Tag filters include generating and failed cards; a tool can be filtered as soon as its task is submitted, from the row or from More.
- R-058 [KC 4.5 #1] The n of 「More (n)」 is the number of tools in More, not the sum of their creations.
- R-059 [KC 4.5 #6] More lists every other tool with results in this tab, sorted by tool name A–Z, with counts.
- R-060 [KC 4.5 #6] More's search field filters its list by tool name as the user types, case-insensitive, partial match.
- R-061 [KC 4.5 #6] A More search with no match shows 「No results found.」
- R-062 [KC 4.5 #7] Selecting a tag filters the grid; 「All」 shows everything.
- R-063 [KC 4.5 #7] The selected tag resets to 「All」 on each visit.
- R-064 [KC Edge Cases] Deleting a creation updates the tag counts right away.
- R-065 [KC 4.5 #5] When a tool in the tag row no longer has any results in this tab, its tag is removed from the row automatically.
- R-066 [KC 4.5 #4] Hovering any tag, the automatic ones included, shows ×; clicking it removes the tag from the row and puts the tool back in More, and it does not come back on its own.
- R-067 [KC 4.5 #3] Picking a tool in More adds its tag at the end of the row, right before More; existing tags do not move.
- R-068 [KC 4.5 #1; KC 4.5 #3] After the first add or remove the row is customized: it follows the user's list exactly, in a fixed order saved per account, the same on every device.
- R-069 [KC 4.5 #1; KC 4.5 #3] There is no limit on added tags (the Figma limit of 5 is replaced): tags that don't fit wrap onto the next row, never move into More, and 「More (n)」 follows the last tag.
- R-070 [KC 4.5 #3] After customizing, a new tool with results does not join the row: it appears only in More; its new results still show first in the grid and the All count goes up.
- R-071 [KC 4.5 #7] In a small window the tags wrap the same way and never move into More.

## Page search (4.6)
- R-072 [KC 4.6 #1] A search icon next to sorting expands a field with the placeholder 「Search creations」.
- R-073 [KC 4.6 #1] Typing filters the current tab by creation name, together with the selected tag.
- R-074 [KC 4.6 #1] Generating and failed cards have a name from the moment the task is submitted, so search finds them too.
- R-075 [KC 4.6 #1] While searching the tag counts do not change; they still show the totals for the tab.
- R-076 [KC 4.6 #1] Search covers every creation in the tab, including ones not loaded by scrolling yet; skeleton cards show until the results arrive, and more results still load while scrolling.
- R-077 [KC 4.6 #2] × clears the text and collapses the field.
- R-078 [KC 4.6 #3] A search with no match shows 「No results found.」 with the hint 「Please try a different search.」; the search text is not repeated.
- R-079 [KC 4.6 #4] Switching between Image and Video keeps the search text and filters the new tab with it.

## Card actions (4.7)
- R-080 [KC 4.7 #1] Hovering a card shows its checkbox at the top left, and More and the pin at the top right, More to the left of the pin.
- R-081 [KC 4.7 #2] A card's More menu offers 「Rename」, 「Download」, 「Delete」 and, for image and video creations, 「Open in Editor」.
- R-082 [KC 4.7 #2; KC 4.8] 「Rename」 renames the creation (users can still rename creations).
- R-083 [KC 4.8] 「Download」 saves a file named `myedit_business_` followed by the creation name (today's rule).
- R-084 [KC 4.7 #2] 「Open in Editor」 opens the creation in an editor (B06; which editor: Q-18).
- R-085 [KC 4.7 #2] 「Delete」 removes the creation from the grid.

## Creations that need an upgrade
- R-086 [KC Upgrade #1; KC Upgrade #2] A creation that keeps a watermark on the user's current plan shows a small premium icon on its card thumbnail.
- R-087 [KC Upgrade #3] Clicking such a card opens the upgrade dialog directly instead of the preview.
- R-088 [KC Upgrade #4] The upgrade dialog's title is 「Upgrade to use this creation」, its body 「This creation has a watermark on your current plan. Upgrade to use it without a watermark and unlock all premium features.」 and its button 「Upgrade now」.
- R-089 [KC Upgrade #3] 「Open in Editor」 and 「Download」 in such a card's More menu open the same dialog.
- R-090 [KC Upgrade #4] Closing the upgrade dialog leaves the user on the Creations page.
- R-091 [KC Upgrade #4] 「Upgrade now」 opens today's subscription window.
- R-092 [KC Upgrade #3] Rename, Delete and pin work as usual on such a card.
- R-093 [KC Upgrade #3] Such cards can be multi-selected: the checkbox shows on hover and in select mode, Select All and Ctrl+A include them, and they can be deleted in bulk.
- R-094 [KC Upgrade #4] After upgrading, the icon disappears and the creation can be previewed and downloaded as usual.

## Creation names (4.8)
- R-095 [KC 4.8] A new creation is named when the task is submitted; its {YYMMDD}_{HHMM} is the date and time of submission.
- R-096 [KC 4.8; KC 4.2 #1] A generating card already shows this name, and it stays the same when the task finishes.
- R-097 [KC 4.8] The name stays the same when the task fails.
- R-098 [KC 4.8 one source] With one source the name is {source}_{YYMMDD}_{HHMM}, {source} being the file name without its extension (AI Product Background on serum_bottle.jpg → serum_bottle_YYMMDD_HHMM).
- R-099 [KC 4.8 one source] A source picked with Choose from Cloud or Recent gives the current name of that creation or upload as {source}.
- R-100 [KC 4.8 several sources] With several sources {source} is the first source the user added (first upload slot or first file added); preset models do not count (AI Try On with a preset model and dress.jpg → dress_YYMMDD_HHMM).
- R-101 [KC 4.8 several sources] Reference images count as sources; samples, preset models and templates do not.
- R-102 [KC 4.8 several sources] Image to Video with a start and an end frame takes the start frame's name.
- R-103 [KC 4.8 no source] With no source (prompt only) the name is {Tool name}_{YYMMDD}_{HHMM} with the tool's English name (AI Image Generator_YYMMDD_HHMM).
- R-104 [KC 4.8 no source] With only samples or presets the name uses the tool name (Product Beautifier on a sample → Product Beautifier_YYMMDD_HHMM).
- R-105 [KC 4.8 no source] The tool name in a name is the English name whatever the site language.
- R-106 [KC 4.8 several results] One run with several results gives the same name plus -1, -2 … in result order.
- R-107 [KC 4.8 several results] If a name already exists, the next free number is added, the same way project names work (format: Q-11).
- R-108 [KC 4.8 Agent] Agent creations follow the same rules: the first attached file, or with no file the name of the tool the Agent used.
- R-109 [KC 4.8] Later renaming or deleting the source does not change the creation's name.
- R-110 [KC 4.8] Creations made before this build keep their names.
- R-111 [KC 4.8] The whole name stays within 128 characters; when it would be longer, {source} is shortened (how: Q-12).

## Long-task emails (4.10, 4.12)
- R-112 [KC 4.10 #3; KC 4.12 #3] A link in a long-task email goes to `…/creations/video` and opens on the 「All」 tag; with the default sort the new result shows first.
- R-113 [KC 4.10 #3] A sort the user chose still applies when Creations is opened from an email link.
- R-114 [KC 4.12 failure emails] The failure emails of Product Video, Video Edit by Chat and AI Video Generator read the proposed text of the spec word for word, with 「select "Creations"」 (no extra space inside the quotes), {{.FeatureName}} filled in and the line breaks kept.
- R-115 [KC 4.12 #1; KC 4.12 #4; KC 4.10 #5] No long-task email shows "My Generated Assets"; other email templates that mentioned it say Creations too.
- R-116 [KC 4.12 #2] Translated emails use each language's Creations name — NOT TESTABLE: MUI is not part of this draft and the content team confirms the translations (Q-5).

## Small screens (Edge Cases)
- R-117 [KC Edge Cases; KC Different 6] Below 1200 px wide the small-screen mask is shown on the Creations page; at 1200 px and wider it is not (Q-15).

## Editor panels (4.1, 4.4, Upgrade)
- R-118 [KC 4.1 #4] The Photo Editor and Video Editor Creations panels cut long tool names with … and show the full name on hover.
- R-119 [KC 4.4 #3] The Photo Editor and Video Editor Creations panels remember their sort per browser in the same way.
- R-120 [KC Upgrade #4] The Photo Editor and Video Editor Creations panels use the same upgrade dialog.

## Edge cases
- R-121 [KC Edge Cases] Download limits and plan gates (Biz Pro) stay as they are today — NOT TESTABLE: the spec does not state today's limits; upgrade-needed creations are R-086 – R-094.
- R-122 [KC Different 6; KC Edge Cases] Desktop only, no mobile version — NOT TESTABLE here: web tables run in a desktop Chrome only (phones are not run); the desktop width rule is R-117.

## Open questions
- Q-1 The spec gives the production address https://business.myedit.online/en/creations/image (and …/creations/video), not the demo one. Assumption: on demo the same path follows the demo host, https://business-demo.myedit.online/en/creations/image; the full address is recorded. R-004; TC-004, TC-005. (RD)
- Q-2 The redirect of old `/assets/…` links is marked "proposed in Figma": is it part of this release? Assumption: yes, `/assets/image` opens Creations › Image and `/assets/video` Creations › Video. R-006; TC-007, TC-008. (PM)
- Q-3 The full new sentences of the account menu, the Agent leave dialog and the shared My Library strings are only in Figma 4.11 (not read), and their final wording is still open with the content team. The AI Agent: Handle Cloud Storage Limitations spec (KC) also still says Agent replies name My Generated Assets, while this spec says they say Creations. Assumption: this spec wins (newer, 2026-12-28): the rows check that 「Creations」 / 「Uploads」 replace the old names and record each whole sentence. R-007, R-008, R-010; TC-009, TC-010, TC-011. (PM / content team)
- Q-4 Which links (in which tools and messages) opened My Generated Assets or a tool folder today, and whether each opens in the same or a new tab, is not stated (the list is in Figma 4.11). Assumption: a finished tool's link to its saved result is one; the rows use one image tool and one video tool and record same or new tab. R-011, R-012; TC-012, TC-013. (PM)
- Q-5 The wording and the 8 translations of every 4.11 text change are open with the content team (spec Open Questions); translated emails likewise. No row: MUI is not part of this draft. R-013, R-116. (PM / content team)
- Q-6 The empty-state buttons "open Home scrolled to that category" without naming the category. Assumption: 「Explore Product Tools」 → the Product category, 「Explore AI Video Tools」 → the AI Video category. R-030, R-031; TC-023, TC-024. (PM)
- Q-7 The expiring state (storage full, 24-hour countdown) is being redesigned for a single card and the spec gives no new look. Assumption: today's countdown on the card and today's storage-full dialog on click; the look is recorded. R-044; TC-056. (PM / Design)
- Q-8 The spec says how to pin but not how to unpin, nor whether pins are kept after a reload, in another browser or for another account. Assumption: clicking the pin of a pinned card unpins it, and pins are kept after a reload; the rest is recorded. R-045; TC-069. (PM)
- Q-9 The spec states case-insensitive, partial matching for More's search only, not for the page search. Assumption: the page search matches the same way (case-insensitive, partial). R-073; TC-101. (PM)
- Q-10 What 「More (n)」 shows when every tool with results is already in the tag row (n = 0) is not stated. Assumption: recorded (「More (0)」, disabled or hidden), any outcome recorded as a Fail (question) for PM. R-058; TC-090. (PM)
- Q-11 "Add the next free number, the same way project names work": the format when a one-result name already exists (two submissions on the same source in the same minute) is not written out. Assumption: the second gets `-1` (serum_bottle_YYMMDD_HHMM-1). R-107; TC-128. (PM)
- Q-12 How {source} is shortened to keep the name within 128 characters is not stated. Assumption: the end of {source} is cut, `_YYMMDD_HHMM` is kept whole and the name is exactly 128 characters. R-111; TC-133. (PM)
- Q-13 Which tools open their My Generated Assets folder today after a long task starts is not listed; Video Enhancer is new in v2.1 and had no folder. Assumption: all four long-task tools (Text to Video, Image to Video, Video Edit by Chat, Video Enhancer) open Creations › Video with 「All」 and the generating card first. R-038; TC-038 – TC-041. (PM)
- Q-14 The spec's tool lists differ from other sources: its long-task emails name Product Video and AI Video Generator, which are not in its Video tab list, and the code-derived My Library page (KC, unconfirmed) has folders for Ironing, Product Fixer and Product Shot List (Image) and AI Video Generator and Product Video (Video). Assumption: rows cover the spec's lists; results of the other tools are recorded (tab and tag), any outcome a Fail (question) for PM. R-032, R-034; TC-049. (PM)
- Q-15 The spec shows the mask "below 1200 px wide"; the code-derived small-screen rule (KC, unconfirmed) masks at 1200 px too. Assumption: the spec: no mask at exactly 1200 px. R-117; TC-140. (PM)
- Q-16 Which Biz creations need an upgrade (keep a watermark on the current plan) depends on today's plan rules, which the spec does not list. Assumption: QA finds an account holding one (fixtures.md, role U) before the run. R-086; TC-110. (PM)
- Q-17 "In every tab": image tools may finish too fast to show a generating card in the Image tab. Assumption: if one shows, it is not counted; whether one shows is recorded. R-055; TC-073. (RD)
- Q-18 Open in Editor is "added for image and video creations (see B06)": which editor opens and how is in B06, not in this spec. Assumption: an editor opens with the creation loaded; which editor is recorded. R-084; TC-108, TC-109. (PM)
- Q-19 Figma B04 4.1–4.12 was not read in this run (REQ-001): layouts, icons, the 4.11 string list and any frame newer than the KC text are not compared. No row: Figma not read. All rows. (QA)

## Added 2026-12-30 — coverage passes and standing inputs

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 entries for CyberLink, myedit-biz or this feature) |

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (R-001 – R-122); MUI and Figma left out (R-013, R-116, Q-5, Q-19) |
| REQ-002 | every row's Precondition; note at the top of this file |

### Job states
Coverage pass 2: rows = jobs the feature shows, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Long video task in Creations | TC-038, TC-050 | TC-038, TC-052 | TC-053 | TC-054 | n/a (spec silent) | n/a (the remaining-time text is today's; spec gives no limit) | TC-134 |
| Image task in Creations | TC-073 | TC-025 | TC-074 | TC-054 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| First load of the page and a tab | TC-019, TC-020 | TC-019 | n/a (spec silent) | n/a (spec silent) | TC-020 | n/a (spec silent) | n/a (no notice) |
| Page search | TC-097 | TC-094 | TC-099 | n/a (spec silent) | TC-100 | TC-097 | n/a (no notice) |

### Error classes
Coverage pass 2: the spec names no error codes or classes; one column for any failure.

| Job | Failed (any cause) |
|---|---|
| Long video task in Creations | TC-053, TC-136, TC-137, TC-138 |
| Image task in Creations | TC-074 |

### Exit × stage
Coverage pass 8: every dialog and menu the feature opens × every way out the spec states.

| Stage | Confirm / main button | Close | Esc or click outside |
|---|---|---|---|
| Failed-task error dialog | TC-054 | n/a (spec states only confirm) | n/a (spec silent) |
| Upgrade dialog | TC-115 | TC-114 | n/a (spec silent) |
| Card More menu | TC-105 | n/a (spec silent) | n/a (spec silent) |
| More tag list | TC-086 | n/a (spec silent) | n/a (spec silent) |
| Page search field | n/a (filters as typed) | TC-098 | n/a (spec silent) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | the old names are gone, not only the new ones added | every sidebar entry's text read | TC-001 |
| R-009 | no string anywhere keeps the old names | a sweep of the pages and menus that showed them | TC-011 |
| R-049 | the sort is kept by the browser | reload and a new visit in the same profile | TC-065 |
| R-051 | stored per browser, not per account | a second Chrome profile with the same account; a second account in the first profile | TC-067, TC-068 |
| R-055 | generating and failed cards are left out of the counts | counts before and after submitting, and with a failed card | TC-072, TC-073, TC-074 |
| R-057 | a tag exists from the moment the task is submitted | the tag row and More read right after submitting | TC-076, TC-077 |
| R-068 | the customized row is saved per account | a second Chrome profile signed in to the same account | TC-088 |
| R-074 | a name exists from the moment the task is submitted | page search for the name while the card is generating | TC-096 |
| R-076 | search reaches items not loaded yet | search for a creation below the loaded part of the list | TC-097 |
| R-095 | the time in the name is the submission time, not the finish time | clock read at submit vs at finish of a long task | TC-121 |
| R-099 | {source} is the picked item's current name, not its original file name | rename an upload, then pick it with Choose from Cloud | TC-122 |
| R-100 | only the first source the user added names the creation | a two-input run with a preset model | TC-031 |
| R-109 | the name does not follow later changes of the source | rename and delete the source after the run | TC-129, TC-130 |

### Variants
Coverage pass 10: a rule stated for several tools or sort values, one line per variant (no setting is chosen together
with another, so there is no Combinations grid).

| Requirement | Variant | Rows |
|---|---|---|
| R-032 | AI Design Studio (Agent) | TC-025 |
| R-032 | AI Extender | TC-026 |
| R-032 | AI Image Generator | TC-027 |
| R-032 | AI Product Background | TC-028 |
| R-032 | AI Removal | TC-029 |
| R-032 | AI Replace | TC-030 |
| R-032 | AI Try On | TC-031 |
| R-032 | AI Virtual Model | TC-032 |
| R-032 | Flat Lay | TC-033 |
| R-032 | Ghost Mannequin | TC-034 |
| R-032 | Image Enhancer | TC-035 |
| R-032 | Photo Edit by Chat (Agent) | TC-036 |
| R-032 | Product Beautifier | TC-037 |
| R-034 | Text to Video | TC-038 |
| R-034 | Image to Video | TC-039 |
| R-034 | Video Edit by Chat | TC-040 |
| R-034 | Video Enhancer | TC-041 |
| R-035 | Photo Editor | TC-042 |
| R-035 | Video Editor | TC-043 |
| R-035 | AI Marketing Advisor | TC-044 |
| R-035 | AI Marketing Video | TC-045 |
| R-037 | Image Enhancer without credits | TC-047 |
| R-037 | AI Removal without credits | TC-048 |
| R-048 | Created (New-Old) | TC-061 |
| R-048 | Created (Old-New) | TC-062 |
| R-048 | Alphabetical (A-Z) | TC-063 |
| R-048 | Alphabetical (Z-A) | TC-064 |
| R-055 | Video tab | TC-072 |
| R-055 | Image tab | TC-073 |
| R-114 | Product Video | TC-136 |
| R-114 | Video Edit by Chat | TC-137 |
| R-114 | AI Video Generator | TC-138 |
| R-118 | Photo Editor panel | TC-141 |
| R-118 | Video Editor panel | TC-142 |
| R-119 | Photo Editor panel | TC-143 |
| R-119 | Video Editor panel | TC-144 |
| R-120 | Photo Editor panel | TC-145 |
| R-120 | Video Editor panel | TC-146 |

### Entry points
Coverage pass 12: the full table runs from the primary entry; every other entry gets a UI pass in its own Section.

| Entry | Source | Platforms | Section |
|---|---|---|---|
| Sidebar › Creations (primary) | KC 4.1 #2 | web | all Sections above |
| Account menu › Creations | KC 4.1 #1 | web | Entry › Account menu (TC-147) |
| Address `/en/creations/video` typed or bookmarked | KC 4.10 #1 | web | Entry › Creations address (TC-148) |
| Old `/assets/…` link | KC 4.10 #2 | web | Entry › Old assets link (TC-149) |
| Agent reply link 「Saved to {creations_link}.」 | KC 4.11 #4 | web | Entry › Agent reply link (TC-150) |
| A tool's link to its saved result | KC 4.11 #3 | web | Entry › Tool result link (TC-151) |
| Long task started in a tool | KC 4.10 #4 | web | Entry › Long task start (TC-152) |
| Long-task email link | KC 4.10 #3 | web | Entry › Email link (TC-153) |
