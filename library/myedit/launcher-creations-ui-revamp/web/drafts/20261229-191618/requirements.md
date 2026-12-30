# Launcher: 'Creations' UI Revamp — requirements (web)
Spec: kc-launcher-creations-ui-revamp-20261229-c927f04.md (the Knowledge Center spec `myedit/features/launcher-creations-ui-revamp.md`,
version token c927f04cf1e4bdc8522ddfe159f1ae9c6d9bae29, PM Christine Lin, spec_status ready_for_rd, updated 2026-12-22 with
changes logged to 2026-12-28, Jira ME-1838; read 2026-12-29 straight from the Knowledge Center, exact text).

**The rows wait for the build.** RD has only just started development (2026-12-29): the test site https://demo.myedit.online
has no build with this feature yet. Every row's Precondition starts 「The test site runs a build with this feature
(confirmed by QA)」, and no row can run until QA has confirmed such a build is deployed (build read from `version.json`).

Tags: [KC:kc-NN #n] the spec's table row n, as split into the text boards `specs/2026-12-29/extracted/boards/kc-NN-*.md`;
[KC#<id>] one of the spec's answered Knowledge Center questions (all 「已統整」 into the spec text); [KB: KP-…] product
domain knowledge (`knowledge.md` of this draft); [Req: REQ-…] the request ledger.
Sources not read: the spec's Figma links (S04 4.1–4.13, S00, the Design file jOfKmgHkh9D7P2YEkhQhN5) are not read in this
run and are not owed (REQ-001); every on-screen string a row expects is quoted word for word from the spec text. Where the
spec says a look is decided by Design (placeholder count and animation, the premium icon's final place, the expiring
card), the rows check only what the text states.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. "Mobile layout" rows hold the page at 375 × 812
(a narrow Chrome window through a device-metrics override, as earlier MyEdit tables did); the spec does not say at which
width the mobile layout starts.
Accounts: signed-in test accounts chosen at run time (no account names are written here); a row says what the account
must hold (results per tab, a failed result, a plan whose results need an upgrade).
MUI (the nine translated languages) is not part of this draft (REQ-001).

## Entry and tabs
- R-001 [KC:kc-02 #1; Req: REQ-001] The desktop sidebar lists Home, Explore, Agent | Image Tools, Video Tools, Audio Tools | Projects, Creations, Uploads | the storage block, in these groups and this order, and has no 「My Library」 item.
- R-002 [KC:kc-02 #2] Opening Creations (sidebar) opens the Image tab by default.
- R-003 [KC:kc-02 #2] Opening Creations from the Video Tools page opens the Video tab.
- R-004 [KC:kc-02 #2] Opening Creations from the Audio Tools page opens the Audio tab.
- R-005 [KC:kc-02 #3] Each tab shows the results of every tool of that media type in one grid, with no tool folders.
- R-006 [KC:kc-02 #3] Image tab cards have square thumbnails.
- R-007 [KC:kc-02 #3] Video tab cards have 16:9 thumbnails with the video's length.
- R-008 [KC:kc-02 #3] An Audio card shows its name, tool, date, a play control and 「Download」.
- R-009 [KC:kc-02 #4] Every card shows its name (Output Format) and a tool tag on the thumbnail.
- R-010 [KC:kc-02 #4] A tool name too long for the card's tool tag is cut with 「…」, and hovering the tag shows the full name.
- R-011 [KC:kc-02 #4] The tool tags in the Photo Editor and Video Editor panels follow the same rule (cut with 「…」, full name on hover).
- R-012 [KC:kc-02 #5] Every result that was saved in My Library before the change appears in Creations, in the tab of its media type.
- R-013 [KC:kc-02 #5] Exports from Photo Editor, Video Editor, Podcast Studio and AI Video Storytelling are not creations: they do not appear in Creations and stay in Projects.
- R-014 [KC:kc-02 #6] Long tasks are no longer grouped: every image or video of an AI Avatar batch, Image to Video, AI Video Generator and similar long tasks is its own card.
- R-015 [KC:kc-02 #7] Scrolling down loads more cards, with a loading indicator at the bottom of the list while it loads.
- R-016 [KC:kc-02 #8] Mobile layout: the bottom navigation is Home, Create, Agent, Explore, Cloud (formerly My Library).
- R-017 [KC:kc-02 #8] Mobile layout: tapping Cloud opens a small menu Creations / Uploads, and Cloud stays highlighted while Creations or Uploads is open.
- R-018 [KC:kc-02 #8] Mobile layout: a Guest (signed out) does not see Cloud.
- R-019 [KC:kc-02 #8] Mobile layout: the Image grid has 3 columns, the Video grid 2 columns, and Audio one card per row.

## Generating and failed cards
- R-020 [KC:kc-03 #1] A generating card is placed after the pinned row and before every other card.
- R-021 [KC:kc-03 #1] A generating card shows 「{time} minutes remaining...」 (the existing string, {time} a number) and no spinner.
- R-022 [KC:kc-03 #1] A generating card cannot be opened, selected or pinned.
- R-023 [KC:kc-03 #2] A failed card shows only 「Failed」; 「Click to see details」 is gone.
- R-024 [KC:kc-03 #2] Clicking a failed card opens the existing failure dialog asking whether to retry; confirming opens the tool's page.
- R-025 [KC:kc-03 #2; KC#f5d6ea7a67c8] A failed card made by an Agent skill (e.g. Story to Video, Animated Chart, AI Transition): confirming the retry opens Agent in the same browser tab with the original skill selected.
- R-026 [KC:kc-03 #3] Hovering a failed card shows a trash icon at its top right; clicking it deletes the card at once, with no confirmation.
- R-027 [KC:kc-03 #3] Mobile layout: the failed card's trash icon is always shown.
- R-028 [KC:kc-03 #4; KB: KP-067] Results that will expire because the cloud storage is full keep today's countdown and lock on their single card; the card's new look is redrawn by Design and not checked here (Q-7).

## Empty states
- R-029 [KC:kc-04] An empty Image tab shows 「You don’t have any image creations yet」 and the button 「Explore Image Tools」, which opens the image tool category.
- R-030 [KC:kc-04] An empty Video tab shows 「You don’t have any video creations yet」 and the button 「Explore Video Tools」, which opens the video tool category.
- R-031 [KC:kc-04] An empty Audio tab shows 「You don’t have any audio creations yet」 and the button 「Explore Audio Tools」, which opens the audio tool category.
- R-032 [KC:kc-04] An empty tab shows only the one line of text and one blue button: the tag row, the sort and the in-page search are hidden.
- R-033 [KC:kc-04] Mobile layout: the empty states are the same.

## Pin and sort
- R-034 [KC:kc-05 #1] Hovering a card shows a pin; pinned cards come first in a row (or rows) of their own, the other cards start on the next row, with a thin divider between and no 「Pinned」 text.
- R-035 [KC:kc-05 #1] With a tag selected, or during a search, the pinned cards that match still come first.
- R-036 [KC:kc-05 #1] Mobile layout: pinning works the same way.
- R-037 [KC:kc-05 #2] The sort options are Created (New-Old) (default), Created (Old-New), Alphabetical (A-Z) and Alphabetical (Z-A).
- R-038 [KC:kc-05 #2] Pinned and unpinned cards are each sorted by the chosen option on their own.
- R-039 [KC:kc-05 #3] The sort choice is remembered in the browser (not in the account, as My Library does today) and is shared by the three tabs.
- R-040 [KC:kc-05 #3] The Photo Editor and Video Editor panels remember their sort choice the same way (Q-4).
- R-041 [KC:kc-05 #3] Mobile layout: sort opens a bottom sheet with the current option ticked.

## Tool tags
- R-042 [KC:kc-06 #1] The tag row reads All (count) → the tool tags of the row → More (n), with More (n) right after the last tag.
- R-043 [KC:kc-06 #1] The tag row is one list kept in the account: it is the same in another browser or device signed in to the same account.
- R-044 [KC:kc-06 #1] Tags that do not fit wrap onto the next row (two or more rows are fine), with no limit on their number, and are never pushed into More.
- R-045 [KC:kc-06 #1; KC#aaceb49bb5c8] The n of More (n) is the number of tools in More (the tools not on the tag row), not the number of their creations.
- R-046 [KC:kc-06 #1; KC#28c27bb397e6] Tag filtering includes generating and failed cards: as soon as a task is submitted its tool's tag (on the row or in More) filters it.
- R-047 [KC:kc-06 #1; KC#28c27bb397e6] The counts (All and each tool tag) count only completed creations, never generating or failed cards, in the Image, Video and Audio tabs alike.
- R-048 [KC:kc-06 #1; KC#28c27bb397e6] A tool with only generating or failed cards still has its tag, shown with no number (no 「(0)」); a tool with completed creations shows the completed count only.
- R-049 [KC:kc-06 #2] While the user has never added or removed a tag, the system places tags from this tab's latest results to fill one row, and the other tools go to More.
- R-050 [KC:kc-06 #2] While not customized, a new tool's results add its tag at the end of the row until the row is full; tags already on the row keep their places.
- R-051 [KC:kc-06 #3] Choosing a tool in More adds its tag at the end of the row (before More), leaves the other tags where they are, wraps when there is no room, and has no limit.
- R-052 [KC:kc-06 #3] After the first add or remove the row is customized: it is exactly the user's list in a fixed order kept in the account; a new tool's results appear only in More, not on the row, while the new cards still come first and the All count grows.
- R-053 [KC:kc-06 #4] Every tag, system-placed ones included, shows × on hover; clicking × removes it from the row to More, and it never comes back to the row by itself.
- R-054 [KC:kc-06 #5] A tool on the tag row that has no results left in this tab is removed from the row automatically.
- R-055 [KC:kc-06 #6] More lists the other tools that have results, A–Z by tool name, each with its count.
- R-056 [KC:kc-06 #6] More's search box filters by tool name as the user types (case-insensitive, partial match); with no match it shows 「No results found.」.
- R-057 [KC:kc-06 #7] Selecting a tag filters the grid and All shows everything; the selection resets to All each time the page is entered.
- R-058 [KC:kc-06 #7] On a small screen the tags wrap in the same way and are not moved into More.
- R-059 [KC:kc-06 #8] Mobile layout: the tags are one horizontally scrolling line (no wrap), More becomes a 「+」 fixed at the right end, and every tag always shows ×.
- R-060 [KC:kc-06 #8] Mobile layout: 「+」 opens a bottom sheet with a search and the other tools A–Z with counts; choosing one adds it at the end of the line and selects it.
- R-061 [KC:kc-06 #8] Mobile layout: the tag line is the same list as on desktop.
- R-062 [KC:kc-06 #9; KC#c14db96dc4f1] Image Enhancer and AI Removal are split by whether generative AI was used into two tags each, 「AI Removal」 / 「Generative AI Removal」 and 「Image Enhancer」 / 「Generative AI Enhance」, each on the row and in More with its own count; the card's tool tag uses the same names.
- R-063 [KC:kc-06 #10; KC#e8a6bb719c67] Videos made with Image to Video's Motion Path are under the Image to Video tag and their card tag reads Image to Video; the Image to Video and AI Video Generator counts equal the cards each tag shows (the backend counts them apart).
- R-148 [KC:kc-06 #1, #2] Whether the account's tag list is one list for all three tabs or one per tab is not stated (Q-2).

## In-page search
- R-064 [KC:kc-07 #1] The search icon beside the sort opens a search field with the placeholder 「Search creations」.
- R-065 [KC:kc-07 #1] Typing filters the current tab by name as the user types, together with the selected tag.
- R-066 [KC:kc-07 #1] Generating and failed cards have their name from the moment the task is submitted and are found by search too.
- R-067 [KC:kc-07 #1] The tag counts do not change during a search (they stay the tab's totals).
- R-068 [KC:kc-07 #1; KC#7d471a2f70ff] The search covers every creation of the tab, including those not scrolled into view yet.
- R-069 [KC:kc-07 #1; KC#7d471a2f70ff] Skeleton cards show until the search results arrive, and the results load more on scrolling.
- R-070 [KC:kc-07 #2] × clears the text and closes the field.
- R-071 [KC:kc-07 #3] With no match the page shows 「No results found.」 and 「Please try a different search.」 (existing strings), without repeating the search text.
- R-072 [KC:kc-07 #4] Mobile layout: the search icon replaces the title bar with the search field; × clears it and closes it.
- R-073 [KC:kc-07 #5] Switching between Image, Video and Audio keeps the search text and filters the new tab with it.

## Card actions
- R-074 [KC:kc-08 #1] Desktop: hovering a card shows a checkbox at the top left and More and pin at the top right, More to the left of pin.
- R-075 [KC:kc-08 #1] The More menu's items and behaviour are the same as today's My Library menu; only its place changes.
- R-076 [KC:kc-08 #2] Mobile layout: checkbox, ⋯ and pin are always shown, in the desktop order, and there is no 「Select」 text button.
- R-077 [KC:kc-08 #2] Mobile layout: ⋯ opens a bottom sheet with the same content as today's mobile More.

## Loading
- R-078 [KC:kc-09 #1] The loading state shows the first time Creations opens and the first time a tab loads; the tabs, the sort and the search icon show as usual during it.
- R-079 [KC:kc-09 #2] All shows at once, with a spinner where its count goes until the number is known.
- R-080 [KC:kc-09 #3] After All, 5 tag placeholders without text (breathing effect) show until the data arrives and are then replaced by the real tags; More shows only once loaded.
- R-081 [KC:kc-09 #4] When the tags are known but their counts are not, the real tags show with a spinner where the count goes and no temporary number; More shows its number.
- R-082 [KC:kc-09 #5] Skeleton cards show until the results load, and loading on scroll works as R-015; mobile layout is the same, its 「+」 shown only once loaded. Placeholder count, colour and animation are Design's and not checked.

## Upgrade-needed creations
- R-083 [KC:kc-10 #1] Upgrade-needed creations are the results whose watermark can be removed only by upgrading the plan (those My Library today does not let the user preview or download on the current plan).
- R-084 [KC:kc-10 #2] An upgrade-needed card carries a small premium icon on its thumbnail (its final place is Design's).
- R-085 [KC:kc-10 #3; KB: KP-041] Clicking an upgrade-needed card opens the upgrade window instead of the preview.
- R-086 [KC:kc-10 #3] The More menu's Open in Editor and Download on an upgrade-needed card open the same upgrade window.
- R-087 [KC:kc-10 #3] Rename, Delete and pin work as usual on an upgrade-needed card.
- R-088 [KC:kc-10 #3; KC#dcb1720871de, replaces #7b861c819dc4] Upgrade-needed cards can be multi-selected: they show a checkbox like other cards, Select All and Ctrl/⌘+A select them too, and they can be deleted in a batch.
- R-089 [KC:kc-10 #4] The upgrade window has the title 「Upgrade to use this creation」, the text 「This creation has a watermark on your current plan. Upgrade to use it without a watermark and unlock all premium features.」 and the button 「Upgrade now」, which opens the subscription window as it does today; it replaces 「My Library actions are limited with you current plan」 for these creations.
- R-090 [KC:kc-10 #4] Closing the upgrade window leaves the user on the Creations page.
- R-091 [KC:kc-10 #4] After upgrading, the premium icon is gone and the creation previews and downloads as usual.
- R-092 [KC:kc-10 #4] The Creations panels of Photo Editor and Video Editor use the same upgrade window.
- R-093 [KC:kc-10 #5; KC#dcb1720871de] Mobile layout: the card has the icon, tapping it opens the upgrade window, and it shows a checkbox and can be multi-selected.
- R-094 [KC:kc-10 #6; KC#dcb1720871de] On an account without Creator Pro or Studio Pro, once its 3 free Image Enhancer downloads are used, Image Enhancer (Classic) results become upgrade-needed (premium icon, upgrade window on click); while downloads remain they are normal cards that preview and download.

## Creation names
- R-095 [KC:kc-11] A new creation's name is fixed when the task is submitted, {YYMMDD}_{HHMM} being the submit date and time; the generating card shows that name and it does not change when the task completes or fails.
- R-096 [KC:kc-11] Changing or deleting the source later does not change the creation's name.
- R-097 [KC:kc-11] Existing creations keep their names.
- R-098 [KC:kc-11] A whole name is at most 128 characters; when longer, {source} is shortened.
- R-099 [KC:kc-11] The user can rename a creation as before.
- R-100 [KC:kc-11] One source: the name is {source}_{YYMMDD}_{HHMM}, {source} being the file name without its extension (e.g. selfie_beach_261123_1015).
- R-101 [KC:kc-11] One source picked with Choose from MyEdit or Recent: {source} is the current name of that creation or uploaded file.
- R-102 [KC:kc-11] Several sources: {source} is the first source the user added (the first upload slot or the first file added); reference and style images count as sources, samples, default models and templates do not (e.g. beach_01_261123_1020).
- R-103 [KC:kc-11] No source (only a prompt, a sample or a default): the name is {Tool name}_{YYMMDD}_{HHMM} with the tool's English name, replacing today's MyEdit_YYMMDD_HHMM (e.g. AI Image Generator_261123_1037).
- R-104 [KC:kc-11] Several results at once: the same name with -1, -2 …; a clash takes the next free number, as project names do (e.g. family_trip_261122_2130-1).
- R-105 [KC:kc-11] Agent: the same rules, using the first attached file; with no file, the name of the tool Agent used.

## URLs and links
- R-106 [KC:kc-12 #1] The tabs' addresses are …/cloud/creations/image, /video and /audio, with the locale segment following the site language, replacing /cloud/library/…; the mobile layout uses the same addresses.
- R-107 [KC:kc-12 #2] An old /cloud/library/… link goes to the matching Creations tab (Figma marks this proposed; Q-6).
- R-108 [KC:kc-12 #2] Old links to the Uploaded Images, Uploaded Videos, Uploaded Audio and Podcast Recordings folders go to the matching Uploads tab (Q-5 for Podcast Recordings).
- R-109 [KC:kc-12 #2a] The tool folders' 「Create New」 is gone and Creations offers no replacement entry.
- R-110 [KC:kc-12 #3; KC:kc-13 #3] A long-task email for images links to …/cloud/creations/image and one for videos to …/cloud/creations/video, opening at All with the new result first (or in the sort the user chose).
- R-111 [KC:kc-12 #4] After a long task starts, tools that today open their My Library folder open the matching media tab of Creations at All, with the generating card first.
- R-112 [KC:kc-12 #5] Long-task emails that sent the user to My Library now say Creations (list: Long-task emails below).
- R-113 [KC:kc-12 #6] Every UI text that said My Library now says Creations (results) or Uploads (files the user uploaded), using the sidebar name 「Creations」, never 「My Creations」 (the full list is Figma 4.11, not read: Q-1).
- R-114 [KC:kc-12 #6] Folder descriptions (tooltips, subtitles) are retired: no folder tooltip or subtitle shows anywhere in Creations.
- R-115 [KC:kc-12 #6] Links that opened My Library or a tool folder now open the Creations tab of the result's media type at All, in the same or a new browser tab as before.
- R-116 [KC:kc-12 #6a] The avatar (user) menu item 「My Library」 is renamed 「Creations」 and opens Creations; no Uploads item is added.
- R-117 [KC:kc-12 #6] The nine translated languages change the same texts (key unchanged) — NOT TESTABLE in this draft: MUI is not part of it (REQ-001; Q-1).

## Long-task emails
The EDM team, not AP RD, changes these server email templates (spec, 2026-12-18). Each failure-email requirement quotes
the Proposed (en) string; 「<br>」 stands for the line break of the original.
- R-118 [KC:kc-13 #1, #4] No long-task email shows 「My Library」 any more, listed or not; the listed strings change only "My Library" to "Creations", keeping the rest of the sentence, {{.FeatureName}} and the line breaks.
- R-119 [KC:kc-13 email 1] The Character Motion Swap failure email reads 「This may be due to an unsupported image or video format, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}」.
- R-120 [KC:kc-13 email 2] The Video to Anime failure email reads 「This may be due to an unsupported video format, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}」.
- R-121 [KC:kc-13 email 3] The Image to Video failure email reads 「This may be due to an unsupported image format, content that violates our policy, or temporary server issues.<br>To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}」.
- R-122 [KC:kc-13 email 4] The Video Edit by Chat failure email reads 「This may be due to an unsupported video format, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}」.
- R-123 [KC:kc-13 email 5] The AI Cinematic Shorts failure email reads 「This may be due to an unsupported image format, content that violates our policy, or temporary server issues.<br>To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}」.
- R-124 [KC:kc-13 email 6] The AI Transition failure email reads 「This may be due to an unsupported image format, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}.」.
- R-125 [KC:kc-13 email 7] The AI Multi-Angle failure email reads 「This may be due to an unsupported image format, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}.」.
- R-126 [KC:kc-13 email 8] The AI Effect failure email reads 「This may be due to an unsupported image format, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}.」.
- R-127 [KC:kc-13 email 9] The Video Restoration failure email reads 「This may be due to content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}.」.
- R-128 [KC:kc-13 email 10] The Video Enhancer failure email reads 「This may be due to content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}.」.
- R-129 [KC:kc-13 email 11] The Creative Reel failure email reads 「This may be due to an unsupported image format, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}.」.
- R-130 [KC:kc-13 email 12] The Animated Chart failure email reads 「This may be due to an unsupported or unreadable CSV file, no data found for your topic, content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "Creations", and navigate to {{.FeatureName}}.」.
- R-131 [KC:kc-13 #2] Translated emails replace each language's My Library name with its Creations name — NOT TESTABLE in this draft: MUI is not part of it (REQ-001; Q-1).

## Edge cases
- R-134 [KC:kc-14] On the free plan, download limits, watermarks and the free users' 24-hour retention stay as they are today.
- R-135 [KC:kc-14] Deleting a creation that another browser tab is previewing: that preview closes on its next refresh, and the tag counts update at once.

## Product rules (domain knowledge, standing input 6)
From `library/myedit/knowledge/` (KP-001 – KP-075). They apply where the spec is silent; applicability per rule: *Domain rules* below.
- R-136 [KB: KP-031, KP-068] Pinned cards and a customized tag row are still as left after a page reload.
- R-137 [KB: KP-008, KP-032] A generating card ends as a completed or a failed card and shows its latest status after a reload at the latest; it never stays generating.
- R-138 [KB: KP-034] A card's thumbnail, name, tool tag and (video) length all belong to the same result.
- R-139 [KB: KP-044, KP-045] The sidebar's Creations, the avatar menu's 「Creations」 and the mobile Cloud menu's Creations carry the same name and open the same Creations page.
- R-140 [KB: KP-046] A Guest opening a Creations address directly does not get a Creations list (Q-8).
- R-141 [KB: KP-050, KP-056] The selected tag and the selected sort option look selected; hover and focus on tags, sort and card controls are visible.
- R-142 [KB: KP-051, KP-058] The sort menu and More are never open at the same time; each opens beside its control without covering it and shows every option or scrolls to it.
- R-143 [KB: KP-028, KP-052, KP-053] Resizing the window keeps the selected tab, tag, sort and search text, and at a narrow window (1280 × 720) or 150 % zoom the tabs, tag row, sort, search and cards stay reachable (by scrolling if needed).
- R-144 [KB: KP-029] A playing Audio card stops when the user switches to another tab or plays another Audio card.
- R-145 [KB: KP-060] Video lengths and Audio times never show xx:60; 60 seconds carry to the minute.
- R-146 [KB: KP-070] The downloaded file's name of a new creation is not defined by the spec (Q-9).
- R-147 [KB: KP-074] The browser tab title on /cloud/creations/image, /video and /audio is readable and names the page, never a string key, 「undefined」 or another page's title.

## Open questions
- Q-1 [R-113, R-117, R-131] The full list of UI texts that change (Figma 4.11) is not read in this run, and the spec's own Open question 「4.11 所有改字的最終文字與 9 個語系翻譯」 is still undecided by the Content team; the email translations wait on the same answer. Assumption: no English UI text of the site says 「My Library」 any more, and Creations / Uploads are named as the spec states (TC-154, TC-156); translations are not checked (no MUI in this draft).
- Q-2 [R-148, R-043, R-049] The spec calls the tag row 「one list kept in the account」 but also has the system fill it 「from this tab's latest results」: is there one tag list for all three tabs, or one per tab? Assumption: one per tab (the counts and tools differ per tab). TC-085 records what adding a tag in Image does to the Video tab; any outcome other than the assumption is recorded as a Fail (question) for PM.
- Q-3 [R-095, R-100] Which clock gives {YYMMDD}_{HHMM}: the user's local time or a server time zone? Assumption: the browser's local time at submit (TC-121); a difference is recorded as a Fail (question) for PM.
- Q-4 [R-040] 「Photo Editor、Video Editor 面板也這樣記」: do the panels share the Creations page's browser-stored sort, or keep their own? Assumption: each panel's choice is remembered in the browser; TC-052 and TC-053 record whether it is shared with the Creations page.
- Q-5 [R-108] Which Uploads tab does an old Podcast Recordings folder link open? TC-147 records the landing tab; any landing is recorded as a Fail (question) until PM answers.
- Q-6 [R-107] The spec marks the old /cloud/library/… redirect 「Figma 標 proposed」 while the rest is confirmed, and does not list which old folder maps to which tab. Assumption: the redirect ships and a tool folder link opens the tab of that tool's media type (TC-141 – TC-143).
- Q-7 [R-028] The expiring (storage-full) card's single-card look is 「由設計重畫」 and the Design is not read. Assumption: the countdown and the lock still show on the card (TC-035).
- Q-8 [R-140] What a Guest gets on a direct Creations address is not stated (only that Guests do not see Cloud). TC-158 records it; any outcome other than a sign-in prompt or a redirect away from the list is a Fail (question).
- Q-9 [R-146] The spec defines the creation's display name but not the downloaded file's name. TC-138 records the file name of a new creation's download; whether it should follow the new name is for PM.
- Q-10 [R-034] How a card is unpinned is not stated. Assumption: clicking the pin of a pinned card unpins it and the card returns to its sorted place (TC-046).
- Q-11 [R-088] Where 「Select All」 sits is not described in the text (Figma not read). Assumption: it appears once a checkbox is ticked (TC-112).
- Q-12 [R-075, R-077] 「More 選單內容與行為不變」 refers to today's My Library menu, whose items the spec does not list. Assumption: the Creations More menu (and the mobile ⋯ sheet) holds the same items as the current release's My Library menu for the same kind of result (TC-096, TC-098); a difference is recorded as a Fail (question).

## Knowledge Center rules (standing input 7, checkpoint 2026-12-29)
Source log: `knowledge-center.md` and `mcp-checkpoints.md` in this draft. The spec itself is the Knowledge Center's approved
spec; its seven answered questions are already merged into its text (traced on board kc-15). Code-derived Knowledge
Center pages (「自動整理的產品現況，不是 PM 規格」) set no Expected Result here.

## Added 2026-12-29 — coverage passes and standing inputs

### Domain rules
- Cited above: KP-008, KP-032 (R-137); KP-028, KP-052, KP-053 (R-143); KP-029 (R-144); KP-031, KP-068 (R-136); KP-034 (R-138); KP-041 (R-085); KP-044, KP-045 (R-139); KP-046 (R-140); KP-050, KP-056 (R-141); KP-051, KP-058 (R-142); KP-060 (R-145); KP-067 (R-028: storage-full rows record plan and storage, Blocked without the precondition); KP-070 (R-146); KP-074 (R-147).
- n/a: KP-001 (no model choice on the page); KP-002 (no input limit on the page; tags are unlimited, R-051); KP-003 (no prompt); KP-004, KP-005 (no numeric field or stepper); KP-006 (no import on the page); KP-007 (a generating card shows remaining minutes, not a progress value; its end state is R-137); KP-009 (no cancel on the page); KP-010, KP-011 (no job runs on the page; failed cards are R-023 – R-026); KP-012, KP-014 (download is unchanged by this spec, R-075; owned by each tool's table); KP-013, KP-069 (no import); KP-015, KP-016, KP-017 (no generation settings or export on the page); KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 (no editor, timeline or canvas on the page); KP-024, KP-025, KP-026, KP-027 (no multi-step flow or unsaved input on the page); KP-030 (no templates); KP-033 (results save themselves); KP-035 (no project opened from the page); KP-036, KP-066 (storage-full saving is unchanged by this spec, Edge cases; owned by the tool tables); KP-037 (the preview popup is unchanged by this spec and tool folders are gone); KP-039, KP-040, KP-043 (no credit action on the page); KP-042 (no trial); KP-047 (no nested submenu); KP-048 (Open in Editor is spec S06, not this one; its upgrade case is R-086); KP-049 (no Agent request made from the page; the Agent retry is R-025); KP-054, KP-055, KP-057 (the spec does not make the Launcher page a Light Mode tool page); KP-059 (tags filter the grid, they do not scroll it); KP-061, KP-062, KP-063 (MUI is not part of this draft, REQ-001); KP-064 (this table runs in Chrome only, run-web.md); KP-071, KP-072, KP-073, KP-075 (Creations is a page, not a new tool with a card or a Pricing line).

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 (this draft: every requirement and row; build precondition on every row; MUI left out: R-117, R-131) |

### Job states

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait |
|---|---|---|---|---|---|---|
| Creations list load | TC-099, TC-101 | TC-005 | n/a (spec silent on a list that fails to load) | n/a (spec silent) | TC-077 | TC-090 |
| Creation task (generating card) | TC-027 | TC-029 | TC-030 | TC-031, TC-032 | TC-149 | n/a (the wait is the tool's; the card shows remaining minutes, TC-027) |
| In-page search | TC-090 | TC-087 | TC-092 | n/a (no retry; a new search text) | TC-093 | TC-090 |

### Error classes

| Job | Failed card | Agent-skill failure |
|---|---|---|
| Creation task | TC-030, TC-031 | TC-032 |

### Exit × stage

| Stage | Switch tab | Leave the page and come back | Reload |
|---|---|---|---|
| Searching | TC-093 | n/a (spec silent on keeping the search when leaving the page) | n/a (spec silent) |
| Tag selected | n/a (spec silent; the tag row per tab is Q-2) | TC-077 | TC-077 |
| Sort chosen | TC-050 | TC-050 | TC-050 |
| Generating card present | n/a (the card stays in its media tab) | TC-149 | TC-029 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | 「Uploads」 is only a sidebar name here; no hidden clause beyond the item's presence | The sidebar read in full | TC-001 |
| R-017 | 「Uploads」 is only a menu item's name here; Cloud's highlight on the Uploads page is the only clause off the Creations page | The bottom navigation read on the Uploads page | TC-024 |
| R-013 | Exports are kept out of Creations but stay in Projects | Creations read for the export by name, then Projects | TC-014, TC-015, TC-016, TC-017 |
| R-043 | The tag row is kept in the account, not the browser | A second Chrome profile signed in to the same account shows the same row | TC-070, TC-081 |
| R-046 | The tag exists from the moment the task is submitted, before any file exists | The tag row and More read right after submitting, while the card is generating | TC-061, TC-062 |
| R-039 | The sort is kept in the browser, not the account | A second Chrome profile on the same account opens with the default sort | TC-051 |
| R-063 | The backend counts Motion Path videos apart from AI Video Generator reference videos | Each tag's count compared with the number of cards its filter shows | TC-084 |
| R-066 | The name exists from submit, before the result | Search by the name while the card is still generating | TC-088 |
| R-068 | The search runs over the whole tab, not only the loaded cards | Search for a creation that sits below the loaded part of the list | TC-090 |
| R-095 | The name is fixed at submit time, not at save time | The generating card's name compared with the submit time and with the finished card | TC-029, TC-121 |
| R-101 | The current name of the picked creation or uploaded file is used, not its file name | Rename the source first, then pick it and read the new creation's name | TC-122, TC-123 |
| R-102 | Only the first source the user added counts | Add two files in a known order and read the name | TC-124, TC-125 |
| R-108 | Old Uploads folder links are redirected server- or client-side to the Uploads tabs | Open each old link and read the address and tab landed on | TC-144, TC-145, TC-146, TC-147 |
| R-113 | Text keys stay the same while the English text changes | The visible English text only (keys are not visible) | TC-154 |
| R-116 | The menu key user_info_my_library is kept; only the text changes | The visible menu text only | TC-156 |
| R-117 | Translations change with the same keys | n/a (MUI not part of this draft) | n/a (not testable in this draft) |
| R-131 | Translated emails change too | n/a (MUI not part of this draft) | n/a (not testable in this draft) |
| R-135 | The tag counts update at once while the other tab's preview closes only on refresh | The first tab's counts read right after the delete, the second tab read before and after its refresh | TC-173 |
| R-136 | Pins and the customized row are kept on the server | Reload the page and read pins and row | TC-043, TC-070 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-013 | Photo Editor export | TC-014 |
| R-013 | Video Editor export | TC-015 |
| R-013 | Podcast Studio export | TC-016 |
| R-013 | AI Video Storytelling export | TC-017 |
| R-014 | AI Avatar batch | TC-018 |
| R-014 | Image to Video | TC-019 |
| R-014 | AI Video Generator | TC-020 |
| R-011 | Photo Editor panel | TC-011 |
| R-011 | Video Editor panel | TC-012 |
| R-035 | Tag selected | TC-044 |
| R-035 | Search | TC-045 |
| R-037 | Created (New-Old) (default) | TC-179 |
| R-037 | Created (Old-New) | TC-047 |
| R-037 | Alphabetical (A-Z) | TC-048 |
| R-037 | Alphabetical (Z-A) | TC-049 |
| R-040 | Photo Editor panel | TC-052 |
| R-040 | Video Editor panel | TC-053 |
| R-047 | Image tab | TC-058 |
| R-047 | Video tab | TC-059 |
| R-047 | Audio tab | TC-060 |
| R-048 | Only a generating card | TC-061 |
| R-048 | Only a failed card | TC-062 |
| R-048 | Completed and generating cards | TC-063 |
| R-062 | 「AI Removal」 / 「Generative AI Removal」 | TC-082 |
| R-062 | 「Image Enhancer」 / 「Generative AI Enhance」 | TC-083 |
| R-092 | Photo Editor Creations panel | TC-116 |
| R-092 | Video Editor Creations panel | TC-117 |
| R-094 | Free downloads left | TC-119 |
| R-094 | Free downloads used up | TC-120 |
| R-101 | A creation picked with Choose from MyEdit | TC-122 |
| R-101 | An uploaded file picked from Recent | TC-123 |
| R-102 | First upload slot / first file added | TC-124 |
| R-102 | Reference or style image added first | TC-125 |
| R-103 | Prompt only | TC-128 |
| R-103 | Sample only | TC-126 |
| R-103 | Template only | TC-127 |
| R-105 | Agent with an attached file | TC-131 |
| R-105 | Agent with no file | TC-132 |
| R-106 | Image / Video / Audio addresses | TC-002, TC-139 |
| R-106 | Another site language | TC-140 |
| R-107 | Image tool folder link | TC-141 |
| R-107 | Video tool folder link | TC-142 |
| R-107 | Audio tool folder link | TC-143 |
| R-108 | Uploaded Images | TC-144 |
| R-108 | Uploaded Videos | TC-145 |
| R-108 | Uploaded Audio | TC-146 |
| R-108 | Podcast Recordings | TC-147 |
| R-110 | Image long task email | TC-151 |
| R-110 | Video long task email | TC-152 |
| R-110 | User's own sort | TC-153 |
| R-111 | Video long task (Image to Video) | TC-149 |
| R-111 | Image long task (AI Avatar batch) | TC-150 |

### Entry points
`entry-points.ts` reads an editor toolbar sheet; MyEdit's `product.json` names none, and Creations is a Launcher page, so
the entries come from the spec:
- primary: Desktop sidebar › Creations (kc-02 #1, #2) — the whole table except the sections below.
- Video Tools / Audio Tools page › Creations (kc-02 #2) — Section 「Entry › Video Tools page」 (TC-178), with TC-003, TC-004.
- Avatar menu › Creations (kc-12 #6a) — Section 「Entry › Avatar menu」 (TC-174), with TC-156.
- Mobile layout › Cloud › Creations (kc-02 #8) — Section 「Entry › Mobile Cloud menu」 (TC-177), with TC-023.
- A tool page after a long task starts (kc-12 #4) — Section 「Entry › Long task started」 (TC-175), with TC-149, TC-150.
- Long-task email link (kc-12 #3) — TC-151 – TC-153 (parked: mailbox).
- Old /cloud/library/… link (kc-12 #2) — Section 「Entry › Old My Library link」 (TC-176), with TC-141 – TC-143.
- Tool-page links that opened a My Library folder (kc-12 #6) — TC-155.

### Controls (text-read, pass 11)
No `inventory.json` (Figma not read): the controls the text names are traced by hand in the draft's `board-notes.md`
(`specs/2026-12-29/extracted/board-notes.md`, 「Controls (text-read)」).
