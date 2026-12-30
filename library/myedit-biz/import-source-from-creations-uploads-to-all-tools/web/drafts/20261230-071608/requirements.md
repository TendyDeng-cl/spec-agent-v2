# Import Source from 'Creations' & 'Uploads' to All Tools — requirements (web)
Spec: kc-import-source-from-creations-uploads-to-all-tools-20261230-d349fe8.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/import-source-from-creations-uploads-to-all-tools.md`, PM Christine Lin, ready_for_rd, updated
2026-12-28, Jira MB-482, version token d349fe85c321ea664bcdf7fea60eda54d31be74d; read 2026-12-30 with get_document on
cl-knowledge-center-myedit-biz). Text spec set `specs/2026-12-30`, board `kc-spec` (one line per spec item).

**The rows wait for the build.** RD started development on 2026-12-30; the test site (MyEdit Biz demo,
https://business-demo.myedit.online) has no build with this feature yet (KC: not released, planned for v2.1 on
2027-01-28, Alpha 2027-01-12). Every row's Precondition starts with 「The test site runs a build with this feature
(confirmed by QA)」; no row runs before QA confirms that build.

Tags: [KC <section>-<item>] the KC spec (board `kc-spec`; DfM = "Different from MyEdit", Layout / Search / Select =
the three parts of 10.2, Space = 10.3, List = 10.4); [KC:B04] / [KC:B11] an approved related spec named by this one
(`knowledge-center.md`); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is no Design yet (Design status pending, UI owner Mini, due 2027-01-05) and the spec's Figma links
(B10 10.1–10.4, B00) were not read in this run, so every row is PM-only (Notes 「PM-only: no Design frame yet」,
coverage pass 7) and is checked again when the Design arrives (Q-1).
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. MUI is not part of this
draft (REQ-001).

Accounts the rows name (no addresses here; QA maps them to test accounts before the first run):
- **A** — signed in, cloud storage with room; image and video files in Uploads and in Creations, at least two pinned
  files on each side, several Creations tags.
- **B** — signed in, no Uploads and no Creations, cloud storage with room.
- **C** — signed in, cloud storage over capacity, no Uploads of one media type.
- **D** — signed in, on a plan where at least one Creation is watermarked (a creation that needs an upgrade, B04).

## Import area (10.1)
- R-001 [KC 10.1-1; KC DfM-1] On a tool page the import area shows two stacked buttons: 「Upload from device」 (the primary button) and 「Choose from Cloud」.
- R-002 [KC Intro; KC 10.1-1] 「Upload from device」 opens the device file picker, and the picked file goes into the tool.
- R-003 [KC Intro] 「Choose from Cloud」 opens the Choose from Cloud popup, which offers files from Uploads and Creations.
- R-004 [KC 10.1-1] Dragging a file from the computer and dropping it into the import area still loads it into the tool.
- R-005 [KC DfM-2; KC 10.1-2] A tool opened from the Launcher keeps today's Launcher file-select popup; that popup shows the same two buttons, 「Upload from device」 and 「Choose from Cloud」, and each works as in the import area.
- R-006 [KC DfM-2; KC 10.1-2; KC:B11] The Launcher file-select popup also shows the Recent row (its content and rules belong to B11 and are not judged here).
- R-007 [KC 10.1-3; KC DfM-5] Desktop only: with the browser window below 1200 px wide, today's small-screen mask is shown over the tool page; at 1200 px and wider the page and its import area show without the mask (Q-2).
- R-008 [KC DfM-5] The Launcher requires sign-in, so the feature has no guest flow (Q-3 for a tool's SEO page opened while signed out).

## Choose from Cloud popup: layout (10.2)
- R-009 [KC Layout-1; KC DfM-1] The popup title is 「Choose from Cloud」.
- R-010 [KC Layout-1] 「Uploads」 and 「Creations」 sit on the left of the popup, 「Uploads」 first (Q-4 for the side open the first time).
- R-011 [KC Layout-1] Search and sort are at the top of the popup, with the file grid below them.
- R-012 [KC Layout-1; KC List] The popup shows only the media types the tool accepts: an image-only tool lists image files with no media tabs, a video-only tool lists video files with no media tabs, and an Image | Video tool shows the tabs 「Image」 and 「Video」.
- R-013 [KC Layout-2] On the Uploads side the sort list holds 「Uploaded (New-Old)」, 「Uploaded (Old-New)」, 「Alphabetical (A-Z)」 and 「Alphabetical (Z-A)」, in that order, with 「Uploaded (New-Old)」 the default.
- R-014 [KC Layout-2] On the Creations side the sort list holds 「Created (New-Old)」, 「Created (Old-New)」, 「Alphabetical (A-Z)」 and 「Alphabetical (Z-A)」, in that order, with 「Created (New-Old)」 the default.
- R-015 [KC Layout-2] Each sort option orders the file grid as its name says: by date newest first or oldest first, or by file name A to Z or Z to A.
- R-016 [KC Layout-2] Pinned files come first in the grid, ahead of the sorted files, under every sort option.
- R-017 [KC Layout-3; KC:B04] The Creations side shows the same tag row as the Creations page: 「All」, then the tags in the row, then 「More」.
- R-018 [KC Layout-3] The tag row is the same list as the Creations page's, saved per account: a tag added in the popup also appears on the Creations page.
- R-019 [KC Layout-3] A tag removed in the popup with its × also disappears from the Creations page.
- R-020 [KC Layout-3] Tags that don't fit wrap onto the next row (two or more rows are allowed); they never move into 「More」.
- R-021 [KC Layout-3] Every tag in the row has an ×.
- R-022 [KC Layout-4] The popup is only for picking files: hovering a thumbnail shows no More and no pin, so files cannot be pinned, downloaded or deleted in the popup.
- R-023 [KC Layout-5] The popup remembers the last side and media tab per browser: reopened in the same browser it opens on the side and tab last used (Q-5).
- R-024 [KC Layout-5] The popup remembers the sort choice per browser in the same way (Q-5).
- R-025 [KC Layout-6] The bottom of the left side, below 「Uploads」 and 「Creations」, shows cloud storage the same as the Launcher sidebar: 「Storage」, the used / total amounts and a progress bar.
- R-026 [KC Layout-6] Over capacity, the storage progress bar turns to the error color (Q-14).
- R-027 [KC Layout-6] The storage block is display only: clicking or hovering it does nothing, and the popup shows no upgrade card.
- R-028 [KC Layout-6] Usage is checked again after a file is uploaded with the empty-state 「Upload」 button: the storage block's used amount changes to include the new file.
- R-029 [KC Layout-6] When cloud storage is full, the empty-state 「Upload」 button shows today's storage-full dialog (Q-10).

## Choose from Cloud popup: search and empty states (10.2)
- R-030 [KC Search-1] The search field's placeholder is 「Search uploads」 on the Uploads side and 「Search creations」 on the Creations side.
- R-031 [KC Search-1] Search filters the current side by file name; the other side is not filtered.
- R-032 [KC Search-1] A search with no match shows 「No results found.」 with the hint 「Please try a different search.」, and the search text is not repeated in the message.
- R-033 [KC Search-2] Empty Uploads on the image tab (or in an image-only tool) shows 「You don't have any image uploads yet」 and an 「Upload」 button.
- R-034 [KC Search-2] Empty Uploads on the video tab (or in a video-only tool) shows 「You don't have any video uploads yet」 and an 「Upload」 button.
- R-035 [KC Search-2] The empty-state 「Upload」 button opens the device file picker; it is the popup's only way to upload, so it is always there when Uploads is empty (Q-10 for what the popup shows afterwards).
- R-036 [KC Search-3] Empty Creations shows 「You don't have any image creations yet」 on the image tab, the media type in the text following the tab (Q-9 for the video wording), and an 「Explore」 button.
- R-037 [KC Search-3] 「Explore」 opens the Launcher in a new tab.

## Choose from Cloud popup: selecting and using files (10.2)
- R-038 [KC Select-1] A single-select tool's popup has 「Cancel」 and 「Use photo」 (image tool) or 「Use video」 (video tool) (Q-6 for the other ways to close).
- R-039 [KC Select-1] The Use button stays disabled until a file is selected.
- R-040 [KC Select-2] In a multi-select tool, files are numbered in the order they are selected (Q-7).
- R-041 [KC Select-2] In a multi-select tool, files can be selected up to the tool's remaining slots and no further (Q-7).
- R-042 [KC Select-2] The multi-select Use button shows no number: 「Use photo」 with one image, 「Use photos」 with two or more; 「Use video」 / 「Use videos」 for videos; in Agent with mixed media types 「Use file」 / 「Use files」 (Q-8).
- R-043 [KC Select-3] 「Use」 passes the selected files to the tool exactly the way an upload of the same files would: the tool shows the same next step with them.
- R-044 [KC Select-3] Files that don't meet the tool's limits are not disabled in the popup; after 「Use」 the tool shows its existing error for them (the same error an upload of the same file gets).
- R-045 [KC Select-4; KC:B11] Using a file updates its last-used time, which drives Recent (B11) (Q-12).
- R-046 [KC Select-4] Files whose upload has not finished yet are not shown in the popup.
- R-047 [KC Select-4] Files still processing (a creation still being generated) are not shown in the popup.
- R-048 [KC Select-5; KC:B04] A creation that needs an upgrade (watermarked on the user's current plan, B04 definition) can be selected like any other file.
- R-049 [KC Select-5; KC:B04] Pressing 「Use」 with such a creation selected opens the 「Upgrade to use this creation」 window (the same window as B04 / B07), and the file is not passed to the tool (Q-11).

## Tools with little space (10.3)
- R-050 [KC Space-1] A tool with several upload boxes (Product Video, AI Try On, AI Virtual Model) shows both buttons, 「Upload from device」 and 「Choose from Cloud」, in each box.
- R-051 [KC Space-1] The popup opened from one of those boxes shows only that box's media type.
- R-052 [KC Space-2] A small upload area or a + tile opens a menu with 「Upload from device」 (「From your computer」) and 「Choose from Cloud」 (「Your uploads and creations」); the spec names the AI Image Generator reference image, the Image to Video frames and chat boxes.
- R-053 [KC Space-2] In that menu 「Choose from Cloud」 opens the Choose from Cloud popup and 「Upload from device」 opens the device file picker.
- R-054 [KC Space-3] In Agent the + menu adds 「Choose from Cloud」.
- R-055 [KC Space-3] In AI Design Studio the + menu adds 「Choose from Cloud」.
- R-056 [KC Space-3; KC DfM-3] The Agent popup shows only the tabs 「Image」 | 「Video」, 「Image」 first.
- R-057 [KC Space-3] The Agent popup allows multi-select within Agent's attachment limits (Q-7).
- R-058 [KC Space-4] After a file is added, the Replace icon (the first icon in the toolbar above the canvas) opens the same small menu instead of opening the file picker right away.
- R-059 [KC Space-4] A file chosen through that menu replaces the current one under the tool's existing replace rules.

## Tool list (10.4)
- R-060 [KC List] Every tool with an import area or a Replace button gets 「Choose from Cloud」, and its popup shows the media of the 10.4 table: Image only (no tabs), Video only (no tabs) or Image | Video tabs, one line per tool in the Variants grid (Q-1 for each tool's import UI, Q-13 for the tab order).
- R-061 [KC List] Video Edit by Chat: besides the source video and the reference media, the Replace video import uses the dropdown menu, and its popup shows video only.
- R-062 [KC List] Marketplace Design: the 「Upload your photo」 button on the SEO page and in the Launcher file-select popup opens the dropdown menu (「Upload from device」 / 「Choose from Cloud」), and the popup shows image only.
- R-063 [KC List] AI Image Generator: inside the tool the Reference image entry uses the dropdown menu, and the Reference image popup shows both buttons, 「Upload from device」 and 「Choose from Cloud」 (Q-15).
- R-064 [KC List] Photo Editor, Video Editor and Marketplace Design use their own editor panels (Uploads and Creations) inside the editor, not the Choose from Cloud popup.
- R-065 [KC List] In the Photo Editor, Replace for the background image and for a Photo PiP uses the dropdown menu.

## Open questions
- Q-1 There is no Design yet (pending, Mini, due 2027-01-05), and the spec puts each tool's import UI (import area, dropdown menu or button per box, inside the tool and for Replace) in Figma 10.4, which this run did not read; the PM settles each tool's import UI and accepted media types with RD directly. Assumption: each tool row reaches 「Choose from Cloud」 through whatever import UI the tool shows and checks only what the text spec states (the popup's media); the import UI seen is recorded. R-060; TC-075 – TC-094. All rows are checked again when the Design arrives.
- Q-2 The spec says the small-screen mask shows 「below 1200 px」, while the product's code-derived rule (not confirmed by PM) says 1200 px or less. Assumption: 1199 px shows the mask and 1201 px does not; what exactly 1200 px shows is recorded, any outcome a Fail (question). R-007; TC-008, TC-009, TC-010.
- Q-3 The spec says there is no guest flow because the Launcher requires sign-in, but a tool's SEO page with its import area can be opened while signed out. What does 「Choose from Cloud」 do there for a signed-out user (sign-in first, hidden, or something else)? Assumption: none; the row records what happens, any outcome a Fail (question). R-008; TC-011.
- Q-4 Which side and tab the popup opens on the first time, before it has anything to remember. Assumption: 「Uploads」 (listed first) and the first media tab. R-010; TC-012.
- Q-5 「Remembers the last side and tab per browser」: is the memory shared by every tool, and what happens when the remembered tab is one the next tool does not accept (Video remembered, an image-only tool opened)? Assumption: shared by every tool in the same browser; a remembered tab the tool does not accept is ignored. R-023, R-024; TC-028, TC-029.
- Q-6 The spec names only 「Cancel」 (for single-select tools). It does not say what 「Cancel」 does, whether multi-select tools have it, or whether the popup has an X, closes on Esc or on a click outside. Assumption: 「Cancel」 closes the popup and passes nothing to the tool; the other ways out are recorded. R-038; TC-044.
- Q-7 Which tools are multi-select and how many slots each has is not stated (only Agent is named, with 「attachment limits」 not given). It is also not said what happens when the user selects one file more than the remaining slots, or whether the numbers close up when a numbered file is deselected. Assumption: Agent is multi-select; a file beyond the remaining slots cannot be selected; what the popup shows when the limit is reached, and the numbers after a deselect, are recorded. R-040, R-041, R-057; TC-055, TC-056.
- Q-8 For Agent, the spec gives 「Use file」 / 「Use files」 only 「with mixed types」. Assumption: an Agent selection of images only reads 「Use photo」 / 「Use photos」, of videos only 「Use video」 / 「Use videos」, and a selection with both types 「Use files」. R-042; TC-057, TC-058, TC-059.
- Q-9 Empty Creations: the spec gives only the image text 「You don't have any image creations yet」 and says the media type follows the tab. Assumption: the video tab reads 「You don't have any video creations yet」. R-036; TC-041.
- Q-10 After a file is uploaded with the empty-state 「Upload」 button, the spec says only that usage is checked again: it does not say whether the file then shows in the grid or is selected. With storage full it says 「today's storage-full dialog」 without saying whether the file is uploaded. Assumption: the new file shows in the Uploads grid; with storage full the dialog the account's plan gets today appears and no file is added. R-028, R-029, R-035; TC-033, TC-034.
- Q-11 After the 「Upgrade to use this creation」 window opens from 「Use」, the spec does not say what closing it does to the popup and its selection, nor what happens in a multi-select tool when other files are selected with the creation that needs an upgrade. Assumption: closing returns to the popup with the selection kept; in a multi-select tool the window opens and no file is passed. R-049; TC-054.
- Q-12 The last-used time can only be seen through Recent (B11), a separate feature that may not be in the same build. Assumption: B11's Recent row is in the build and a file just used shows first in it. R-045; TC-050.
- Q-13 The 10.4 table gives Image | Video tabs to Agent, AI Marketing Video and AI Video Generator, but the tab order is stated only for Agent (Image first). Assumption: 「Image」 first in every tool with tabs; the order is recorded. R-060; TC-015, TC-093, TC-094.
- Q-14 「Over capacity」 is not defined (used above total, or used equal to total), and the error color is not named. Assumption: an account whose used storage is at or above its total shows the bar in the error color; the color seen is recorded. R-026; TC-032.
- Q-15 AI Image Generator: the spec says both that the Reference image entry uses the dropdown menu and that 「the Reference image popup shows both buttons」; it does not say how the two relate. Assumption: clicking the Reference image entry opens the dropdown menu; where the tool opens a Reference image popup of its own, that popup shows 「Upload from device」 and 「Choose from Cloud」. R-063; TC-064, TC-097.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. The approved related specs B04 and B11 are cited where
this spec names them; code-derived documents (「未經人確認」) only point at what the spec leaves unsaid (Q-2, Q-10).

## Added 2026-12-30 — coverage passes and standing inputs

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries apply) |

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | new web table from the KC spec, no human review before the draft, build-wait Precondition on every row, no MUI: this draft (R-001 – R-066) |

### Wait thresholds
- R-066 [Rule 2: wait thresholds] When the popup opens, its file grid shows within 5 s, or within 10 s while a loading animation runs.

### Flow arrows walked by existing rows
None: the spec's Figma boards were not read in this run, so there is no `arrows.json` (Q-1).

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|
| Open the popup (file grid) | TC-012 | TC-003, TC-012 | n/a (spec silent) | TC-026 | TC-012 | n/a (no notice) |
| Use (pass files to the tool) | n/a (spec silent) | TC-006, TC-046, TC-047, TC-060 | TC-048, TC-053 | n/a (spec silent) | n/a (spec silent) | n/a (no notice) |
| Empty-state Upload | n/a (spec silent) | TC-033 | TC-034 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Search | n/a (instant) | TC-036 | TC-037 | n/a (spec silent) | n/a (instant) | n/a (no notice) |
| Replace through the menu | n/a (existing replace) | TC-071, TC-072 | n/a (existing replace rules) | n/a (spec silent) | n/a (spec silent) | n/a (no notice) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure causes it states.

| Job | Over the tool's limit | Needs an upgrade | Storage full |
|---|---|---|---|
| Use (pass files to the tool) | TC-048 | TC-053, TC-054 | n/a (Use stores no file) |
| Empty-state Upload | n/a (spec silent) | n/a (an upload needs no upgrade) | TC-034 |

### Exit × stage
Coverage pass 8: every popup, menu and dialog the feature opens × every way out.

| Stage | Cancel | X | Esc | Click outside |
|---|---|---|---|---|
| Choose from Cloud popup, single-select tool | TC-044 | TC-044 (records whether one is drawn) | TC-044 | TC-044 |
| Choose from Cloud popup, multi-select (Agent) | n/a (spec silent, Q-6) | n/a (spec silent, Q-6) | n/a (spec silent, Q-6) | n/a (spec silent, Q-6) |
| Import dropdown menu | n/a (not stated) | n/a (not stated) | n/a (spec silent) | TC-073 (closes the menu between steps) |
| Upgrade to use this creation window | n/a (B04 window) | TC-054 | n/a (spec silent) | n/a (spec silent) |
| Storage-full dialog | n/a (today's dialog, not stated here) | n/a (today's dialog) | n/a (today's dialog) | n/a (today's dialog) |
| Device file picker | n/a (the browser's own dialog) | n/a (the browser's own dialog) | n/a (the browser's own dialog) | n/a (the browser's own dialog) |

### Hidden clauses
Coverage pass 9. Most lines below are listed because the requirement quotes the label 「Upload…」 or 「Uploads」, not
because something is hidden; the clause column says which.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | none: 「Upload from device」 is a label | the import area on screen | TC-001 |
| R-002 | the picked file is loaded the way today's upload loads it | the tool's next step compared with today's upload | TC-002, TC-007 |
| R-003 | none: 「Uploads」 names a side of the popup | the popup on screen | TC-003 |
| R-005 | the Launcher popup's buttons behave as in the import area | Use and the device picker from the Launcher popup | TC-005, TC-006, TC-007 |
| R-010 | none: 「Uploads」 is a label | the popup on screen | TC-012 |
| R-013 | none: 「Uploaded (…)」 are sort labels | the sort list on screen | TC-016 |
| R-025 | the storage amounts are the same data as the Launcher sidebar | the Launcher sidebar read before the popup | TC-030 |
| R-028 | usage is queried again after the upload | the used amount before and after the upload | TC-033 |
| R-029 | the storage check runs before the file is stored | the dialog and the Uploads list afterwards | TC-034 |
| R-030 | none: placeholders are labels | the search field on screen | TC-035 |
| R-033 | none: empty-state text | the empty Uploads side on screen | TC-038 |
| R-034 | none: empty-state text | the empty Uploads side on screen | TC-039 |
| R-035 | the button is the popup's only upload path | the empty state and the device picker | TC-033, TC-038, TC-039 |
| R-043 | the tool gets the files the way an upload passes them | the next step compared with an upload of the same file in a second tab | TC-046, TC-047, TC-060 |
| R-044 | the tool's limits are not checked in the popup | the file selectable in the popup, the tool's error after Use | TC-048 |
| R-046 | files whose upload has not finished are filtered out | an upload running in another tab | TC-049 |
| R-050 | none: 「upload boxes」 names the tool's areas | each box on screen | TC-061, TC-062, TC-063 |
| R-052 | none: the menu's labels | the menu on screen | TC-064, TC-065, TC-066 |
| R-053 | the menu item loads the file the way today's upload does | the device picker and the tool's next step | TC-067, TC-072 |
| R-062 | none: 「Upload your photo」 is a label | the dropdown menu on screen | TC-096, TC-098 |
| R-063 | none: labels of the Reference image popup | the popup on screen | TC-097 |
| R-064 | the editors do not call the popup | the editor panels used, no popup opened | TC-074, TC-099, TC-100 |
| R-045 | the last-used time is stored, seen only through B11 Recent | the Recent row before and after Use | TC-050 |
| R-047 | files still processing are filtered out | a generation running in another tab | TC-051 |

### Variants
Coverage pass 10: one line per media set, sort option, label, box, menu example, width and tool the spec names. No
setting is chosen together with another, so there is no Combinations grid.

| Requirement | Variant | Rows |
|---|---|---|
| R-007 | Window 1199 px | TC-008 |
| R-007 | Window 1201 px | TC-009 |
| R-007 | Window 1200 px | TC-010 |
| R-012 | Image only, no tabs | TC-013 |
| R-012 | Video only, no tabs | TC-014 |
| R-012 | Image and Video tabs | TC-015 |
| R-013 | Uploaded (New-Old), default | TC-016, TC-017 |
| R-013 | Uploaded (Old-New) | TC-016, TC-017 |
| R-013 | Alphabetical (A-Z) on Uploads | TC-016, TC-017 |
| R-013 | Alphabetical (Z-A) on Uploads | TC-016, TC-017 |
| R-014 | Created (New-Old), default | TC-018, TC-019 |
| R-014 | Created (Old-New) | TC-018, TC-019 |
| R-014 | Alphabetical (A-Z) on Creations | TC-018, TC-019 |
| R-014 | Alphabetical (Z-A) on Creations | TC-018, TC-019 |
| R-030 | Uploads side | TC-035 |
| R-030 | Creations side | TC-035 |
| R-038 | Image tool, Use photo | TC-043 |
| R-038 | Video tool, Use video | TC-045 |
| R-042 | Use photo, one image | TC-057 |
| R-042 | Use photos, two images | TC-057 |
| R-042 | Use video, one video | TC-058 |
| R-042 | Use videos, two videos | TC-058 |
| R-042 | Use files, Agent mixed | TC-059 |
| R-042 | Use file, Agent mixed | n/a (one file cannot hold mixed types; TC-059 records the one-file label, Q-8) |
| R-050 | Product Video | TC-061 |
| R-050 | AI Try On | TC-062 |
| R-050 | AI Virtual Model | TC-063 |
| R-052 | AI Image Generator reference image | TC-064 |
| R-052 | Image to Video frames | TC-065 |
| R-052 | Chat box (Video Edit by Chat) | TC-066 |
| R-060 | Marketplace Design, Image only | TC-096, TC-098 |
| R-060 | AI Try On, Image only | TC-062 |
| R-060 | AI Virtual Model, Image only | TC-063 |
| R-060 | AI Product Background, Image only | TC-075 |
| R-060 | Product Video, Image only | TC-061 |
| R-060 | Product Shadow, Image only | TC-076 |
| R-060 | Product Beautifier, Image only | TC-077 |
| R-060 | Ghost Mannequin, Image only | TC-078 |
| R-060 | Flat Lay, Image only | TC-079 |
| R-060 | Product Fixer, Image only | TC-080 |
| R-060 | Ironing, Image only | TC-081 |
| R-060 | AI Shot List, Image only | TC-082 |
| R-060 | AI Design Studio, Image only | TC-069 |
| R-060 | AI Product Post, Image only | TC-083 |
| R-060 | AI Marketing Advisor, Image only | TC-084 |
| R-060 | Batch Editor, Image only | TC-085 |
| R-060 | AI Image Generator reference image, Image only | TC-064 |
| R-060 | AI Replace, Image only | TC-086 |
| R-060 | AI Extender, Image only | TC-087 |
| R-060 | AI Removal, Image only | TC-088 |
| R-060 | Image Enhancer, Image only | TC-089 |
| R-060 | Image Upscaler, Image only | TC-090 |
| R-060 | Background Removal, Image only | TC-013 |
| R-060 | Image to Video start and end frame, Image only | TC-065 |
| R-060 | Video Edit by Chat reference image, Image only | TC-091 |
| R-060 | Video Edit by Chat source video, Video only | TC-092 |
| R-060 | Video Edit by Chat Replace video, Video only | TC-095 |
| R-060 | Video Auto Reframe, Video only | TC-014 |
| R-060 | Agent, Image and Video tabs | TC-068 |
| R-060 | AI Marketing Video Showcase Video, Image and Video tabs | TC-093 |
| R-060 | AI Marketing Video Promotion Video, Image and Video tabs | TC-094 |
| R-060 | AI Video Generator reference media, Image and Video tabs | TC-015 |
