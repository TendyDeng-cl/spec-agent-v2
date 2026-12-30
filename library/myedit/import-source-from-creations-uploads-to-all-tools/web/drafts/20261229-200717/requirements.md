# Import Source from 'Creations' & 'Uploads' to All Tools — requirements (web)
Spec: kc-import-source-from-creations-uploads-to-all-tools-20261229-7fb7663.md (the Knowledge Center spec
`myedit/features/import-source-from-creations-uploads-to-all-tools.md`, version 7fb7663, PM Christine Lin, updated 2026-12-28,
ready_for_rd, Jira ME-782; MyEdit Cloud P2 S10).

**Waiting for the build.** RD started this feature on 2026-12-29 and demo (https://demo.myedit.online) has no build with it
yet. No row can run until QA confirms a demo build that has it; every row's Precondition starts with 「The test site runs a
build with this feature (confirmed by QA)」 (that line comes first, unnumbered, and the row's own conditions follow, numbered).

Tags: [S10 a.b] = section and item of the spec (10.1 Import Area, 10.2 Popup: L = Layout, S = Search and Empty States,
U = Selecting and Using Files; 10.3 Import Menu; 10.4 Tool List, T = the table, N = the notes under it); [S10 intro] = the
opening paragraph; [KC: …] = another Knowledge Center document (`knowledge-center.md`); [KB: KP-…] = product knowledge.
Figma (10.1–10.4, the Spec index S00 and the Design link) was not read in this run, at the requester's instruction, and is not
owed: strings come from the spec text only, and where the spec sends the reader to Figma (the per-tool import UI of 10.4) the
rows use the spec's words and Q-1 says so.
Platform: web, desktop Chrome at 1440 × 900 (product profile). The spec's mobile rules are listed but not testable here.
No MUI section (requester).

Fixtures (named in the rows' Notes; accounts are chosen by the run, never written here):
- **media account**: signed in; Uploads hold at least three images, three videos and three audio files (kept in Uploads because
  they were added inside Photo Editor, Video Editor, Podcast Studio or AI Video Storytelling, [KC: launcher-uploads-ui-revamp]),
  with names that sort differently from their dates, at least one Podcast Studio recording, and at least one pinned file in each
  tab of both sides; Creations hold at least three results of each media type, from at least two tools.
- **empty account**: signed in, with nothing in Uploads or Creations.
- **upgrade account**: signed in on a plan that cannot remove a watermark, with at least two creations that need an upgrade
  (S07 definition) and some that do not.
- **full-storage account**: cloud storage at or over its total (KP-067: never filled, emptied or re-planned to make the case).

## Import area (10.1)
- R-001 [S10 10.1.1] The import area shows two stacked buttons: 「Upload from device」 (primary) and 「Choose from MyEdit」.
- R-002 [S10 10.1.1] Dragging a file into the import area still adds it to the tool.
- R-003 [S10 intro; S10 10.1.1] 「Upload from device」 opens the device file picker, as the tool's file choice does today.
- R-004 [S10 10.1.2] The empty tool page (the tool page before a file is added), opened from the Launcher, from search or from a tool card, uses the same layout as the import area on the SEO page.
- R-005 [S10 10.1.3; KB: KP-041] A guest who clicks 「Choose from MyEdit」 first gets the sign-in dialog; after signing in, the popup opens.
- R-006 [S10 10.1.4] Mobile: no empty tool page; 「Choose from MyEdit」 sits under 「Choose a file」 and opens the popup full screen. — NOT TESTABLE: this table is desktop Chrome only.
- R-007 [S10 intro] 「Choose from MyEdit」 reuses a file from Uploads or Creations without uploading it again.

## Popup layout (10.2)
- R-010 [S10 10.2.L1] Uploads and Creations sit on the left, Uploads first; search and sort are at the top, with the file grid below.
- R-011 [S10 10.2.L2] The popup shows only the media types the tool accepts; a tool that takes a single media type has no media tabs.
- R-012 [S10 10.2.L2; S10 10.4.T] A tool that takes several media types shows tabs in the order Image | Video | Audio, Image first: Agent shows Image | Video | Audio, AI Video Generator (reference media) and AI Video Storytelling show Image | Video.
- R-013 [S10 10.2.L3] The Uploads › Audio tab has the tags 「All」, 「Uploads」 and 「Recordings」, the same as the Launcher Uploads page, so a tool can pick a Podcast Studio recording.
- R-014 [S10 10.2.L4] Uploads sort options: 「Uploaded (New-Old)」 (default), 「Uploaded (Old-New)」, 「Alphabetical (A-Z)」, 「Alphabetical (Z-A)」.
- R-015 [S10 10.2.L4] Creations sort options: 「Created (New-Old)」 (default), 「Created (Old-New)」, 「Alphabetical (A-Z)」, 「Alphabetical (Z-A)」.
- R-016 [S10 10.2.L4] Each sort option orders the grid as its name says (by date or by name, in the direction named).
- R-017 [S10 10.2.L6; KC: launcher-uploads-ui-revamp] Pinned and unpinned files are sorted apart: the sort orders each group, and pinned files stay first.
- R-018 [S10 10.2.L5] The Creations side has the Creations page's tag row: 「All」, the tags in the row, then 「More」.
- R-019 [S10 10.2.L5] The tag row is the same list as the Creations page, saved per account: a tag added in the popup also shows on the Creations page, and one added on the Creations page shows in the popup.
- R-020 [S10 10.2.L5] Removing a tag in the popup also removes it from the Creations page.
- R-021 [S10 10.2.L5] Tags that don't fit wrap onto the next row (two or more rows); they never move into 「More」.
- R-022 [S10 10.2.L5] Every tag in the row has ×.
- R-023 [S10 10.2.L5] Mobile keeps one scrolling tag line with + at the end. — NOT TESTABLE: desktop Chrome only.
- R-024 [S10 10.2.L6] Pinned files come first in their own row, followed by a divider, as on the Launcher pages.
- R-025 [S10 10.2.L6] Hovering a thumbnail shows no More and no pin: files cannot be pinned, downloaded or deleted from the popup.
- R-026 [S10 10.2.L7] The popup remembers the last side (Uploads or Creations) and media tab in the browser, per browser, and reopens where the user left off.
- R-027 [S10 10.2.L7; KC: launcher-uploads-ui-revamp] The sort choice is remembered in the browser.
- R-028 [S10 10.2.L8] The bottom of the left side (below Uploads and Creations) shows cloud storage as the Launcher sidebar does: 「Storage」, used / total (for example 「7.7 GB / 50 GB」) and a progress bar.
- R-029 [S10 10.2.L8] Over capacity, the storage bar turns to the error color.
- R-030 [S10 10.2.L8] Storage is display only: clicking or hovering it does nothing, and there is no upgrade card.
- R-031 [S10 10.2.L8] Usage is checked again after a file is uploaded with the empty-state 「Upload」 button: the storage line shows the new used amount.
- R-032 [S10 10.2.L8] When storage is full, the empty-state 「Upload」 button shows today's storage-full dialog.
- R-033 [S10 10.2.L8] Mobile: the full-screen popup has no left side, so storage is not shown. — NOT TESTABLE: desktop Chrome only.

## Search and empty states (10.2)
- R-040 [S10 10.2.S1] The search placeholder reads 「Search uploads」 on the Uploads side and 「Search creations」 on the Creations side.
- R-041 [S10 10.2.S1] Search filters the current side and tab by name as the user types.
- R-042 [S10 10.2.S1] When nothing matches, the popup shows 「No results found.」 with the hint 「Please try a different search.」, and the message does not repeat the search text.
- R-043 [S10 10.2.S2] An empty Uploads tab shows the Launcher text for its tab: 「You don't have any image uploads yet」, 「You don't have any video uploads yet」 or 「You don't have any audio uploads yet」.
- R-044 [S10 10.2.S2] An empty Uploads tab has an 「Upload」 button that opens the device file picker.
- R-045 [S10 10.2.S3] An empty Creations tab shows 「You don't have any image creations yet」, the media type following the tab (Q-9).
- R-046 [S10 10.2.S3] An empty Creations tab has a blue 「Explore」 button that opens the Launcher in a new tab.
- R-047 [S10 10.2 Mobile] Mobile popup: full screen, an Uploads | Creations switch, search, sort, tags and a 3-column grid; selection, footer, errors and empty states as on desktop. — NOT TESTABLE: desktop Chrome only.

## Selecting and using files (10.2)
- R-050 [S10 10.2.U1] In a single-select tool, clicking a file selects it and shows a check mark; clicking another file moves the selection to it.
- R-051 [S10 10.2.U1] The footer shows 「Cancel」 and 「Use photo」, 「Use video」 or 「Use audio」 by the tool's media type (Q-5).
- R-052 [S10 10.2.U1] The Use button stays disabled until a file is selected.
- R-053 [S10 10.2.U2] In a multi-select tool, files are numbered in the order they are selected.
- R-054 [S10 10.2.U2; KB: KP-002] A multi-select tool allows up to its remaining slots; once the limit is reached the other files are disabled (Q-2).
- R-055 [S10 10.2.U2] The multi-select Use button shows no number: 「Use photo」 (1 file) / 「Use photos」 (2 or more); 「Use video」 / 「Use videos」; 「Use audio」 / 「Use audio files」; Agent with mixed types 「Use file」 / 「Use files」 (Q-13).
- R-056 [S10 10.2.U3] Use closes the popup and passes the file(s) to the tool exactly as an upload would, with the same validation and the same next step.
- R-057 [S10 10.2.U3] Files that break the tool's limits (size, resolution, duration) are not disabled in the popup; after Use the tool shows its existing error for that limit.
- R-058 [S10 10.2.U4] Using a file updates its last-used time, which orders the Recent row (S11) (Q-10).
- R-059 [S10 10.2.U4] Files that are still uploading or processing are not shown in the popup.
- R-060 [S10 10.2.U5] Choosing a file does not copy it: the tool uses the cloud file directly, and no new item appears in Uploads.
- R-061 [S10 10.2.U5] The tool's results are saved as new creations.
- R-062 [S10 10.2.U6] A creation that needs an upgrade (a watermark the user's current plan cannot remove; S07 definition) can be selected in the popup like any other file.
- R-063 [S10 10.2.U6] Pressing Use with one such creation selected opens the S07 upgrade window titled 「Upgrade to use this creation」, and the file is not passed to the tool.
- R-064 [S10 10.2.U6] 「Upgrade now」 in that window opens the subscription window.
- R-065 [S10 10.2.U6] After the user upgrades, the creation can be used as usual.
- R-066 [S10 10.2.U6, draft] The thumbnail of such a creation shows the S07 premium icon (marked in the spec as a draft that needs PM confirmation, Q-6).
- R-067 [S10 10.2.U6, draft] In a multi-select tool, closing the upgrade window takes the user back to the popup with the selection kept (draft, Q-6, Q-8).
- R-068 [KC: photo-editor-v2-add-creations-ui-on-left-panel; KC: launcher-creations-ui-revamp] The upgrade window's text reads 「This creation has a watermark on your current plan. Upgrade to use it without a watermark and unlock all premium features.」 with the button 「Upgrade now」.

## Import menu (10.3)
- R-070 [S10 10.3.1] Clicking a small upload area or a + tile opens a menu with 「Upload from device」 (「From your computer or phone」) and 「Choose from MyEdit」 (「Your uploads and creations」).
- R-071 [S10 10.3.2] Before any file is added, the upload box shows both buttons; after that, the + tile opens the dropdown (example: AI Collage).
- R-072 [S10 10.3.3] Each upload area shows both buttons, and the popup shows only that area's media type (Character Motion Swap: the character image area shows Image, the reference video area shows Video).
- R-073 [S10 10.3.4] The Agent's + menu adds 「Choose from MyEdit」; its popup has Image / Video / Audio tabs and allows multi-select within the Agent's attachment limits (Q-2).
- R-074 [S10 10.3.5] After a file is added, the Replace icon (the first icon in the toolbar above the canvas) opens the same small menu instead of opening the file picker right away.
- R-075 [S10 10.3.5] The file picked through that menu replaces the current one under the tool's existing replace rules.
- R-076 [S10 10.3.6] Mobile: every menu, Replace included, opens as a bottom sheet with the same two options. — NOT TESTABLE: desktop Chrome only.

## Tool list (10.4)
- R-080 [S10 10.4; S10 10.4.T] Every tool with an import area or a Replace button offers 「Choose from MyEdit」, and its popup shows the media of its line in the table: Image only, Video only or Audio only (no tabs), Image | Video, or Image | Video | Audio (one Variants line per tool entry; the per-tool import UI is in Figma 10.4, Q-1).
- R-081 [S10 10.4.N1] Photo Editor, Create from Scratch and Video Editor use their editor panels (Uploads and Creations) inside the editor and open no popup there.
- R-082 [S10 10.4.N1] In the Photo Editor, the background image and Photo PiP Replace use the dropdown menu.
- R-083 [S10 10.4.N2] Create from Scratch: the 「Upload photos」 button on the SEO page and on the empty tool page opens the dropdown menu (Upload from device / Choose from MyEdit), and the popup shows Image only.
- R-084 [S10 10.4.N2; KC #27f5d15f4e64] Create from Scratch: the 「Upload Photo」 tile (the first tile in the common layout on the choose-size page) opens the same dropdown instead of the file picker, and its popup shows Image only.
- R-085 [S10 10.4.N3] AI Image Generator: inside the tool the Reference image entry uses the dropdown menu, and the Reference image popup shows both buttons, 「Upload from device」 and 「Choose from MyEdit」 (Q-11).
- R-086 [S10 10.4.N4] Video Edit by Chat: the Replace video import also uses the dropdown menu, and its popup shows Video only.
- R-087 [S10 10.4.N5] AI Photo Slideshow: inside the tool the photo import area shows both buttons, and Import Audio uses the dropdown menu whose popup shows Audio only (desktop only).
- R-088 [S10 10.4.N6] A Use Case page follows the tool the page opens: its import offers 「Choose from MyEdit」 with that tool's media.

## Product rules (domain knowledge, standing input 6)
- R-091 [KB: KP-006] A file over a tool limit, chosen in the popup, gets the tool's validation message and never stays processing.
- R-092 [KB: KP-031, KP-068] A tag added in the popup is still in the tag row (popup and Creations page) after a reload.
- R-093 [KB: KP-050, KP-056] A disabled Use button and disabled files look disabled and do nothing when clicked; a selected file looks clearly selected.
- R-094 [KB: KP-051, KP-058] The sort menu and the import dropdown open beside their control without covering it, every option visible; opening one closes the other.
- R-095 [KB: KP-052, KP-053] In a 1280 × 720 window and at 150 % browser zoom, the popup's grid, its footer (Cancel, Use) and its sort stay reachable (by scrolling if needed).
- R-096 [KB: KP-013, KP-069] An image with EXIF orientation, chosen in the popup, shows upright in the tool, the same as when it is added from the device.
- R-099 [KB: KP-034] The file the tool receives is the one whose thumbnail and name were selected.

## Open questions
- Q-1 [R-080, R-082 – R-088] The spec leaves each tool's import UI (import area on the SEO and empty tool pages, import inside the tool, Replace) to Figma 10.4, which this run did not read; the PM settles each tool's import UI and media with RD directly. Assumption: every tool of the table offers 「Choose from MyEdit」 in its import area or in its dropdown, and the popup shows the media of its table line; a tool whose build shows another import UI is recorded, not failed on the UI alone (TC-092 – TC-148).
- Q-2 [R-054, R-073] The spec names Agent as multi-select but no other multi-select tool, and gives no slot numbers (the Agent's 「attachment limits」 are not stated; KC #3c8a29e382cb on Audio Merger's count waits for PM). Assumption: a tool is multi-select when its popup numbers the files, and its limit is whatever count disables the other files; the rows record that count (TC-069, TC-070, TC-147).
- Q-3 [R-026] The spec says the popup reopens where the user left off but not where it opens the first time in a browser. Assumption: Uploads and the Image tab (both listed first) (TC-031).
- Q-4 [R-027] The sort choice is remembered 「the same way」 as the side and tab, but Uploads and Creations have different options: one remembered choice per side, or per tab, is not stated. Assumption: each side keeps its own choice in the browser (TC-032).
- Q-5 [R-051] The footer has 「Cancel」 but the spec does not say what it does. Assumption: it closes the popup and the tool is unchanged (nothing passed, an earlier file kept) (TC-056).
- Q-6 [R-066, R-067] The spec marks the premium icon on upgrade-needed thumbnails and 「closing the window returns to the popup with the selection kept」 as drafts that need PM confirmation. Assumption: both as drafted (TC-078, TC-079).
- Q-7 [R-031, R-044] After a file is chosen with the empty-state 「Upload」 button, the spec says only that storage is checked again; where the file is saved and whether it appears (and is selected) in the popup is not stated. Assumption: it is saved to Uploads and appears in the current tab, unselected; the row records what happens (TC-036).
- Q-8 [R-063, R-067] The upgrade window is stated for Use with one upgrade-needed creation selected. With several files selected, one of them upgrade-needed, the spec implies the window (it speaks of closing it in multi-select) but not whether the other files are passed. Assumption: the window opens and nothing is passed (TC-079).
- Q-9 [R-045] Only the Image string of the empty Creations tab is quoted; 「the media type follows the tab」 gives 「You don't have any video creations yet」 and 「You don't have any audio creations yet」. Assumption: those two strings (TC-047, TC-048).
- Q-10 [R-058] The Recent row belongs to S11 (support-recent-files-in-import-area-to-all-tools), a separate feature of the same release; if the build has no Recent row, the last-used time cannot be seen. Assumption: S11 ships with this build; otherwise the row is Blocked (TC-064).
- Q-11 [R-085] 「The Reference image popup shows both buttons」 for AI Image Generator: it is unclear whether this is the window opened by the Reference image entry (showing Upload from device and Choose from MyEdit as buttons) or the dropdown itself. Assumption: the Reference image window inside the tool shows the two buttons, and Choose from MyEdit opens an Image-only popup (TC-096).
- Q-12 [R-032] 「Today's storage-full dialog」 is not quoted, and the only description of today's dialogs is a code-derived Knowledge Center page (Upgrade or Manage by plan, not confirmed by a person). Assumption: the dialog the site shows today for a full upload appears and the file is not saved; the row records its title and buttons (TC-037).
- Q-13 [R-055] 「Agent with mixed types: Use file / Use files」: when every file picked in the Agent is of one type, the spec does not say whether the button uses that type's words (Use photos) or Use files. Assumption: one type uses that type's words; mixed types use Use file(s) (TC-073).

## Added 2026-12-29 — coverage passes and standing inputs

### Entry points
- primary: Background Removal SEO page › import area › 「Choose from MyEdit」 (S10 10.1.1; an Image-only, single-file tool) — Sections Import area through Using files.
- Empty tool page from the Launcher, from search and from a tool card (S10 10.1.2) — Import area, TC-006 – TC-008.
- Dropdown of a + tile (AI Collage, S10 10.3.2) — Import menu, TC-081 – TC-084.
- Replace icon above the canvas (S10 10.3.5) — Import menu, TC-087 – TC-089.
- Agent's + menu (S10 10.3.4) — Popup layout TC-012 and Multi-select.
- Each tool of the 10.4 table — Tool list sections, one row per tool entry.
- Photo Editor background image and Photo PiP Replace; Create from Scratch's three entries; Use Case pages (S10 10.4 notes) — Tool list › Editors and special entries.
- Not here: the Recent row's See all (S11, a separate spec) and Podcast Studio's Add Audio window (v6.2 spec).
- Mobile entries (10.1.4, 10.3.6): not testable on this desktop table.

### Job states

| Job | Loading | Success | Failure | Leave and return |
|---|---|---|---|---|
| Popup file list | n/a (spec silent on a loading state) | TC-009 | n/a (spec silent on a list that fails to load) | TC-029 |
| Use hand-off | n/a (spec silent) | TC-057 | TC-061 | n/a (the popup closes on Use) |
| Empty-state Upload | n/a (spec silent) | TC-036 | TC-037 | n/a (spec silent) |

### Error classes

| Job | Size | Resolution | Duration | Storage full | Upgrade needed |
|---|---|---|---|---|---|
| Use hand-off | TC-062 | TC-061 | TC-063 | n/a (Use adds no file to storage, R-060) | TC-076 |
| Empty-state Upload | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-037 | n/a (not a creation) |

### Exit × stage

| Exit | Nothing selected | File selected | Upgrade window open |
|---|---|---|---|
| Cancel | TC-056 | TC-056 | n/a (the window is closed first, TC-079) |
| Use | TC-052 | TC-057 | n/a (the window covers the popup) |
| Close the upgrade window | n/a (no window) | n/a (no window) | TC-079 |
| Explore (empty Creations) | TC-049 | n/a (an empty tab has no file) | n/a (no window) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | 「Upload from device」 is the primary of the two | The two buttons' styles compared | TC-001 |
| R-017 | Pinned and unpinned files are sorted apart | The pinned row's order under each sort | TC-017, TC-019 |
| R-026 | The side and tab are kept per browser, across tools | Reopening in the same tool, another tool and another profile | TC-029, TC-030, TC-031 |
| R-027 | The sort is kept in the browser | The sort after a reload | TC-032 |
| R-028 | The values equal the Launcher sidebar's | Both read on the same account | TC-033 |
| R-003 | Upload from device keeps today's file choice | The device file picker opening | TC-002 |
| R-007 | No second upload of the reused file | The Uploads list before and after Use | TC-059 |
| R-010 | Uploads is listed above Creations | The left side's order | TC-009 |
| R-013 | Recordings come from Podcast Studio | A known recording listed under 「Recordings」 | TC-015 |
| R-014 | 「Uploaded (New-Old)」 is the default | The sort label on first open | TC-016 |
| R-031 | Usage is re-read after an empty-state upload | The used amount before and after | TC-036 |
| R-032 | Only a full storage shows the dialog | The dialog on the full-storage account | TC-037 |
| R-040 | The placeholder follows the side | The placeholder read on each side | TC-038 |
| R-043 | The text follows the tab | The text read on each Uploads tab | TC-042, TC-043, TC-044 |
| R-044 | The button reads Upload and opens the picker | The button label and the picker | TC-045 |
| R-056 | The same validation and next step as an upload | The tool's screen after Use compared with the same file added from the device | TC-057, TC-058 |
| R-059 | Unfinished files are left out | A file still processing missing from the grid | TC-065 |
| R-060 | No copy is made | No new item in Uploads after Use | TC-059 |
| R-070 | The second line of each option | The two subtitles read | TC-082 |
| R-071 | The dropdown appears only after a file is added | The upload box before and the + tile after | TC-081, TC-082 |
| R-072 | Each area filters to its own media | The popup of each area | TC-085, TC-086 |
| R-081 | No popup inside the three editors | Adding media inside each editor | TC-149, TC-150, TC-151 |
| R-083 | The button opens a menu, not the picker | The click result on both pages | TC-093, TC-094 |
| R-084 | The tile opens a menu instead of the picker | The click result on the choose-size page | TC-095 |
| R-085 | Both buttons in the Reference image window | The window's buttons | TC-096 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Entry: Launcher | TC-006 |
| R-004 | Entry: search | TC-007 |
| R-004 | Entry: tool card | TC-008 |
| R-012 | Tool: Agent (Image, Video, Audio) | TC-012 |
| R-012 | Tool: AI Video Generator (Image, Video) | TC-013 |
| R-012 | Tool: AI Video Storytelling (Image, Video) | TC-148 |
| R-043 | Tab: Image | TC-042 |
| R-043 | Tab: Video | TC-043 |
| R-043 | Tab: Audio | TC-044 |
| R-045 | Tab: Image | TC-046 |
| R-045 | Tab: Video | TC-047 |
| R-045 | Tab: Audio | TC-048 |
| R-051 | Media: photo | TC-053 |
| R-051 | Media: video | TC-054 |
| R-051 | Media: audio | TC-055 |
| R-055 | Media: photo, 1 and 2+ | TC-067, TC-068 |
| R-055 | Media: video, 1 and 2+ | TC-071 |
| R-055 | Media: audio, 1 and 2+ | TC-072 |
| R-055 | Media: mixed (Agent) | TC-073 |
| R-057 | Limit: resolution | TC-061 |
| R-057 | Limit: size | TC-062 |
| R-057 | Limit: duration | TC-063 |
| R-080 | Image only: Photo Edit by Chat | TC-092 |
| R-080 | Image only: Create from Scratch (Upload photos, SEO page) | TC-093 |
| R-080 | Image only: Create from Scratch (Upload photos, empty tool page) | TC-094 |
| R-080 | Image only: Create from Scratch (Upload Photo tile, choose-size page) | TC-095 |
| R-080 | Image only: AI Image Generator (reference image) | TC-096 |
| R-080 | Image only: AI Photoshoot | TC-097 |
| R-080 | Image only: AI Collage | TC-083 |
| R-080 | Image only: AI Image Fusion | TC-098 |
| R-080 | Image only: Image to Video (start frame) | TC-099 |
| R-080 | Image only: Image to Video (end frame) | TC-100 |
| R-080 | Image only: AI Photo Slideshow (photos) | TC-101 |
| R-080 | Image only: AI Cinematic Shorts | TC-102 |
| R-080 | Image only: Image Enhancer | TC-103 |
| R-080 | Image only: Image Upscaler | TC-104 |
| R-080 | Image only: Reflection Removal | TC-105 |
| R-080 | Image only: Deblur | TC-106 |
| R-080 | Image only: Denoise | TC-107 |
| R-080 | Image only: AI Replace | TC-108 |
| R-080 | Image only: AI Removal | TC-109 |
| R-080 | Image only: AI Extender | TC-110 |
| R-080 | Image only: AI Art | TC-111 |
| R-080 | Image only: AI Face Swap | TC-112 |
| R-080 | Image only: AI Headshot | TC-113 |
| R-080 | Image only: AI Hairstyle | TC-114 |
| R-080 | Image only: AI Try On | TC-115 |
| R-080 | Image only: Pet Try On | TC-116 |
| R-080 | Image only: AI Sketch | TC-117 |
| R-080 | Image only: Cartoonize Effect | TC-118 |
| R-080 | Image only: Background Removal | TC-009, TC-010, TC-011 |
| R-080 | Image only: AI Shadow | TC-119 |
| R-080 | Image only: AI People Background | TC-120 |
| R-080 | Image only: Crop/Rotate/Flip | TC-121 |
| R-080 | Image only: Resize Image | TC-122 |
| R-080 | Image only: Convert to JPG | TC-123 |
| R-080 | Image only: Convert to PNG | TC-124 |
| R-080 | Image only: Video Edit by Chat (reference images) | TC-125 |
| R-080 | Image only: Character Motion Swap (character photo) | TC-085 |
| R-080 | Image only: AI Music Generator (reference images) | TC-126 |
| R-080 | Video only: Video Edit by Chat (source video) | TC-127 |
| R-080 | Video only: Video Edit by Chat (Replace video) | TC-128 |
| R-080 | Video only: Video to Anime | TC-129 |
| R-080 | Video only: AI Sound for Video | TC-130 |
| R-080 | Video only: Character Motion Swap (reference video) | TC-086 |
| R-080 | Video only: Video Enhancer | TC-054 |
| R-080 | Video only: Video Restoration | TC-131 |
| R-080 | Video only: Video Auto Reframe | TC-132 |
| R-080 | Video only: Video Trimmer | TC-133 |
| R-080 | Video only: Video Merger | TC-134 |
| R-080 | Audio only: AI Photo Slideshow (Import Audio) | TC-135 |
| R-080 | Audio only: Speech to Text | TC-014, TC-055 |
| R-080 | Audio only: Audio Denoise | TC-136 |
| R-080 | Audio only: Speech Enhancement | TC-137 |
| R-080 | Audio only: Voice Cleaner | TC-138 |
| R-080 | Audio only: Wind Remover | TC-139 |
| R-080 | Audio only: Noise Gate | TC-140 |
| R-080 | Audio only: Voice Changer | TC-141 |
| R-080 | Audio only: Vocal Remover | TC-142 |
| R-080 | Audio only: Vocal Isolator | TC-143 |
| R-080 | Audio only: Pitch Changer | TC-144 |
| R-080 | Audio only: Audio Trimmer | TC-145 |
| R-080 | Audio only: BPM Finder | TC-146 |
| R-080 | Audio only: Audio Merger | TC-147 |
| R-080 | Image and Video: AI Video Generator (reference media) | TC-013 |
| R-080 | Image and Video: AI Video Storytelling | TC-148 |
| R-080 | Image, Video and Audio: Agent | TC-012 |
| R-081 | Editor: Photo Editor | TC-149 |
| R-081 | Editor: Create from Scratch | TC-150 |
| R-081 | Editor: Video Editor | TC-151 |
| R-082 | Photo Editor: background image | TC-152 |
| R-082 | Photo Editor: Photo PiP Replace | TC-153 |
| R-083 | Page: SEO page | TC-093 |
| R-083 | Page: empty tool page | TC-094 |

### Combinations
No two settings are chosen together: side, tab and sort only choose what the grid lists, and each is checked on its own.

### Domain rules
| Entry | Requirements |
|---|---|
| KP-002 | R-054 |
| KP-006 | R-091 |
| KP-013, KP-069 | R-096 |
| KP-031, KP-068 | R-092 |
| KP-034 | R-099 |
| KP-041 | R-005 |
| KP-044 | R-004, R-080 (every entry row lands on its own tool's popup) |
| KP-050, KP-056 | R-093 |
| KP-051, KP-058 | R-094 |
| KP-052, KP-053 | R-095 |
| KP-067 | Fixture rule of TC-035 and TC-037 (full storage is never made by filling the account) |
| KP-001 | n/a (no model choice in the popup) |
| KP-003 | n/a (no prompt) |
| KP-004, KP-005 | n/a (no numeric field or stepper) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (the popup runs no job; each tool's job belongs to that tool's table) |
| KP-012, KP-014, KP-015, KP-016, KP-017 | n/a (the popup makes no result or download) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 | n/a (no canvas objects, timeline, text or trim in the popup) |
| KP-024 | n/a (one-step popup) |
| KP-025, KP-026, KP-027 | n/a (the popup holds no unsaved work and the spec states no leave confirmation) |
| KP-028 | n/a (only side, tab and sort are chosen, kept by R-026 and R-027) |
| KP-029 | n/a (the popup plays no media; the spec states no preview playback) |
| KP-030 | n/a (no templates) |
| KP-070 | n/a (the popup has no download) |
| KP-032 | n/a (the popup lists only finished files, R-059) |
| KP-033, KP-035 | n/a (no save or project in the popup) |
| KP-036, KP-066 | n/a (storage-full generation is each tool's own rule; the popup's storage rule is R-032) |
| KP-037 | n/a (no model name) |
| KP-039, KP-040, KP-042, KP-043 | n/a (the popup charges no credits) |
| KP-045, KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool, menu entry or tool card) |
| KP-046 | n/a (no route of its own) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | n/a (not an Agent skill) |
| KP-054, KP-055, KP-057 | n/a (the popup's colour mode is drawn in Figma, not read in this run) |
| KP-059 | n/a (the spec does not make tags scroll the grid) |
| KP-060 | n/a (the spec shows no time codes in the popup) |
| KP-061, KP-062, KP-063 | n/a (UI languages are not part of this draft; no MUI) |
| KP-064 | n/a (this table runs in desktop Chrome only) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | This draft: R-001 – R-099 |
