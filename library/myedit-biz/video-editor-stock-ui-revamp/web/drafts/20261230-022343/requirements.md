# Video Editor: 'Stock' UI Revamp — requirements (web)
Spec: kc-video-editor-stock-ui-revamp-20261230-0275319.md (MyEdit Biz Knowledge Center
`myedit-biz/features/video-editor-stock-ui-revamp.md`, version token 0275319d32a36e72260c6e28ced76ee955be79f4, PM
Christine Lin, updated 2026-12-22, `ready_for_rd`, Jira MB-493, read 2026-12-30). Text spec only: the Figma links it
names (B16 node 7416-117009, index B00 node 7416-104349) are not read in this run and not owed; the spec's own
`design: status: pending`.

**The rows wait for the build.** RD has only just started (KC: Alpha 2027-01-12, release planned 2027-01-28 with
v2.1). The test site https://business-demo.myedit.online has no build with this feature yet, so every row's
Precondition begins 「The test site runs a build with this feature (confirmed by QA)」; none can run before QA
confirms that build.

Tags: [KC:<heading> <item>] a heading and item of the spec; [Req: REQ-…] the request ledger. Every on-screen string a
row expects is quoted word for word from the spec. Strings the spec calls "today's" without quoting them are not
asserted: those rows compare with the build before this feature and record the result.
Platform: web, desktop Chrome at 1440 × 900 (product profile); MUI not part of this draft (REQ-001).

## Rail and Stock panel
- R-001 [KC:Stock Panel 1; KC:Different from MyEdit 1] The editor's rail lists, in this order, Uploads, Creations, Text, Subtitles, Brand Kit, Stickers, Stock, Transitions, with Projects at the bottom: Brand Kit right after Subtitles, Stock right after Stickers.
- R-002 [KC:Stock Panel 2] Stock opens one Stock panel with the tabs 「Video」 | 「Image」 | 「Audio」.
- R-003 [KC:Stock Panel 2] The Stock panel replaces today's separate stock entries: no Stock Videos in a Videos panel, no stock photos in a Photos panel and no Music and Sound Effects tabs in a Music panel remain anywhere else in the rail.
- R-004 [KC:Stock Panel 5] There is no search field in the Stock panel.

## Recently used and See all in the panel
- R-005 [KC:Stock Panel 3] Each tab shows Recently used with 「See all」, followed by the stock library.
- R-006 [KC:Stock Panel 3] The Video tab's Recently used shows the latest 2 items, in one row of two 16:9 thumbnails with no scrolling.
- R-007 [KC:Stock Panel 3] The Image tab's Recently used shows the latest 3 items.
- R-008 [KC:Stock Panel 3; KC:Music and Sound Effects 1] The Audio tab's Recently used shows the latest 3 items; the Audio tab has a Recently used row for Music and one for Sound Effects (3 each assumed, Q-1).
- R-009 [KC:Stock Panel 4] Recently used 「See all」 lists everything recently used in that tab, newest first.
- R-010 [KC:Stock Panel 4] The Recently used 「See all」 page has a back arrow to Stock.
- R-011 [KC:Stock Panel 4 (sub-item)] Each tab's stock library has 「See all」 next to its title: 「Stock videos」 (Video tab), 「Stock photos」 (Image tab), the Music or Sound Effects library title (Audio tab); it opens a page that shows only that library, with a back arrow to Stock.
- R-012 [KC:Stock Panel 4 (sub-item)] On the library page, video and image thumbnails are larger than in the panel; audio keeps today's rows (Q-2: the Design does not draw the library pages yet).
- R-013 [KC:Stock Panel 4 (sub-item)] Each tab has two 「See all」 links; when Recently used is hidden (empty), only the library's 「See all」 remains.

## Music and Sound Effects
- R-014 [KC:Music and Sound Effects 1] The Audio tab is split into two tags, 「Music」 and 「Sound Effects」; each has its own Recently used row followed by its library.
- R-015 [KC:Music and Sound Effects 2] Each audio row shows the name and duration, a play button and an add (+) button; no category is shown.
- R-016 [KC:Music and Sound Effects 2] The play button plays the row's audio, following today's Music panel.

## Recently used lists
- R-017 [KC:Recently used 1] Recently used lists the stock items the user has added to any project, newest first (what counts as added: Q-11).
- R-018 [KC:Recently used 1] Adding an item again moves it to the front.
- R-019 [KC:Recently used 2] Each list keeps up to 50 items (which item leaves at the 51st: Q-3).
- R-020 [KC:Recently used 2] The lists are saved on the user's device, in the browser: they stay after a reload and after the editor is opened again in the same browser.
- R-021 [KC:Recently used 2] The lists are kept separately for each account that signs in on that device.
- R-022 [KC:Recently used 2] The lists are lost when the user changes computer or browser or clears browser data.
- R-023 [KC:Recently used 2] A list is hidden when it is empty.
- R-024 [KC:Recently used 3; KC:Different from MyEdit 2] The Image list is shared with the Business Photo Editor Stock panel (B09) in the same browser, one list per account.
- R-025 [KC:Recently used 3; KC:Different from MyEdit 3] Video, Music and Sound Effects each have their own list, belonging to the Video Editor only.
- R-026 [KC:Recently used 4] When a stock item has been removed from the library, Recently used handles it the way it does today — NOT TESTABLE: QA cannot remove an item from the stock library, and the spec does not state today's handling (Q-6).
- R-027 [KC:Recently used 5] There is no guest case: the Video Editor opens only when signed in — NOT TESTABLE: nothing of this feature to observe signed out.
- R-028 [KC:Recently used 2] No backend service is added; cloud saving is a separate Kanban item — NOT TESTABLE: a server detail; R-022 observes its result in the app.

## Adding to the timeline and viewer
- R-029 [KC:Adding to the Timeline 1] Video: dragging a stock video to the timeline adds a main clip.
- R-030 [KC:Adding to the Timeline 1] Video: clicking a stock video only shows today's hint, "Drag a video to the timeline to add it."
- R-031 [KC:Adding to the Timeline 2] Image: dragging a stock image to the timeline adds a main clip.
- R-032 [KC:Adding to the Timeline 2] Image: dragging a stock image to the viewer adds an overlay photo.
- R-033 [KC:Adding to the Timeline 2] Image: clicking a stock image keeps today's behavior (not stated in the spec: Q-4).
- R-034 [KC:Adding to the Timeline 3] Music and sound effects are added at the playhead with today's rules.
- R-035 [KC:Adding to the Timeline 3] When the new audio meets existing audio, today's "Add or replace audio?" or "Replace current audio?" dialog appears (which one when: Q-5).
- R-036 [KC:Adding to the Timeline 4] The first main clip asks for the aspect ratio.
- R-037 [KC:Adding to the Timeline 5; KC:Different from MyEdit 4] Premium stock items keep today's Premium marks and upgrade prompts for users without Biz Pro (Biz Pro and the Recently used / See all pages: Q-7).

## Scope
- R-038 [KC:Scope Platform; KC:Different from MyEdit 5] Desktop only: below 1200 px wide, today's small-screen mask is shown; at 1200 px and wider the editor with the Stock panel shows.
- R-039 [KC:Scope Platform] On phones and tablets, today's small-screen mask is shown.

## Open questions
- Q-1 Audio Recently used count. The spec says the Image and Audio tabs show the latest 3 items, and that Music and Sound Effects each have their own Recently used row. Is it 3 in each tag, or 3 for the whole Audio tab? Assumption: 3 in each tag. R-008, TC-020, TC-021.
- Q-2 Library 「See all」 pages. The Design does not draw them yet (PM, 2026-12-22): their title, how much larger the thumbnails are and the back arrow's look are not settled. Assumption: the page shows only that library, video and image thumbnails visibly larger than in the panel, audio in today's rows, and a back arrow to Stock; the look is recorded. R-011, R-012, TC-010, TC-015, TC-025, TC-026.
- Q-3 The 51st item. The spec says each list keeps up to 50 items but not which item leaves when a 51st is added. Assumption: the oldest leaves. R-019, TC-040, TC-041, TC-042, TC-043.
- Q-4 Clicking a stock image. The spec says clicking "keeps today's behavior" without stating it (with and without a main clip). What should a click do? Assumption: the same as clicking a stock photo in today's Photos panel on the build before this feature; the row records both and a difference is a Fail (question). R-033, TC-050.
- Q-5 The two audio dialogs. The spec names "Add or replace audio?" and "Replace current audio?" as today's dialogs but not which appears in which situation, nor their buttons. Assumption: each situation shows the dialog it shows today; the rows record which dialog appears. R-035, TC-053, TC-054.
- Q-6 Removed stock items. "Recently used handles it the way it does today", but the spec does not say what today's way is (hidden, greyed, an error on adding), and QA cannot remove a stock item on demo. What should Recently used show, and can RD provide a removed item on demo? No row: no way to make a removed stock item and no stated expectation. R-026.
- Q-7 Premium marks. The spec keeps today's Premium marks and upgrade prompts for users without Biz Pro. Does a Biz Pro account see the Premium mark (with no upgrade prompt)? Do the marks also show on items in Recently used and on both 「See all」 pages? Assumption: without Biz Pro the mark shows wherever a premium item appears; Biz Pro gets no upgrade prompt, and whether it sees the mark is recorded. R-037, TC-064, TC-065.
- Q-8 Design pending. The spec's Design is `pending` and its Figma was not read in this run, so the panel's words and layout come from the spec text alone (「Stock」, 「Video」, 「Image」, 「Audio」, 「Recently used」, 「See all」, 「Stock videos」, 「Stock photos」, 「Music」, 「Sound Effects」). Assumption: the spec's spelling and case; a different capitalisation on screen is recorded for Design, not failed. R-002, R-005, R-011, R-014, TC-002, TC-005, TC-010, TC-016.
- Q-9 Audio on an empty project. Adding music and sound effects works "with today's rules"; the spec does not say what the Audio tab does before the project has a main clip (whether it is greyed out, or adding is refused with a hint). Assumption: the same as today's Music panel on the build before this feature; the row records both. R-034, TC-059.
- Q-10 The 1200 px edge. "Below 1200 px wide" does not say whether it is the browser viewport (page) width or the window width. Assumption: the viewport width; 1199 px shows the mask, 1200 px shows the editor. R-038, TC-066, TC-067.
- Q-11 What counts as "added". Recently used lists items "added to any project". Does dragging an image to the viewer (overlay) count, does adding from a 「See all」 page count, and does a premium item stopped by the upgrade prompt count? Assumption: every successful add counts, from any place in the panel; an add stopped by the upgrade prompt does not. R-017, TC-032, TC-056, TC-063.
- Q-12 Photo Editor Stock (B09) on the same build. The shared Image list needs the Business Photo Editor Stock panel (photo-editor-v2-stock-ui-revamp) on the test build. If B09 is not on the same build, what does the Video Editor's Image list share with? Assumption: both ship together (both KC specs are planned for 2027-01-28); the shared-list rows are Blocked until B09 is on the build. R-024, TC-037, TC-038, TC-039.
- Q-13 Enough stock for the 50-item rows. The spec says the stock library is still small; the 50-item rows need at least 51 different items in each of the Video, Image, Music and Sound Effects libraries. How many does each hold on demo? Assumption: at least 51; otherwise the row is Blocked (test-data). R-019, TC-040, TC-041, TC-042, TC-043.

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft: every requirement above (no MUI section; Precondition prefix on every row) |

### Domain rules
- None apply: `knowledge.md` lists 0 entries for myedit-biz/video-editor-stock-ui-revamp (no CyberLink, MyEdit Biz or feature knowledge entries).

### Knowledge Center (standing input 7)
Source log: `knowledge-center.md` and `mcp-checkpoints.md` in this draft. The spec is PM-approved (`ready_for_rd`), with
no linked questions. The code-derived `product-rules/derived-video-editor-media-panels.md` (「未經 PM 確認」) is context
only: it showed what "today's" behaviour the spec leans on (Q-4, Q-5, Q-9) and sets no Expected Result.

### Job states

| Job | Start / loading | Success | Failure | Leave and return |
|---|---|---|---|---|
| Stock library load (each tab) | n/a (spec silent) | TC-002, TC-010 | n/a (spec silent) | n/a (spec silent) |
| Audio preview (play) | n/a (spec silent) | TC-019 | n/a (spec silent) | n/a (spec silent) |
| Add stock item to the project | n/a (spec: today's behaviour, unchanged) | TC-045, TC-048, TC-049, TC-051 | n/a (spec silent) | TC-034 (Recently used kept after reopening) |

### Error classes

| Job | Error copy |
|---|---|
| Stock panel | n/a (the spec names no error class; UI-only change) |

### Exit × stage

| Stage | Back arrow | Another rail entry |
|---|---|---|
| Recently used 「See all」 page | TC-009, TC-014, TC-023 | n/a (spec silent) |
| Library 「See all」 page | TC-011, TC-015, TC-025 | n/a (spec silent) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | None: 「Uploads」 is the name of a rail entry, not a file upload | Reading the rail on screen | TC-001 |
| R-017 | Only items added to a project enter Recently used; playing a preview does not | Play a Music row without adding it: Music Recently used stays unchanged | TC-030 |
| R-017 | A click on a video only shows the hint, so nothing is added | Click a stock video: Video Recently used stays unchanged | TC-031 |
| R-017 | "Any project": the list is not per project | Add in one project, open another: the item is in Recently used | TC-029 |
| R-024 | The Image list is one store for two editors | Add in Photo Editor Stock, read Video Editor Image Recently used, and back | TC-037, TC-038 |
| R-021 | The browser store is keyed by account | A second account on the same browser sees its own lists | TC-035, TC-039 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | Video | TC-006 |
| R-005 | Image | TC-013 |
| R-005 | Audio (Music, Sound Effects) | TC-016 |
| R-009 | Video | TC-008 |
| R-009 | Image | TC-014 |
| R-009 | Music | TC-023 |
| R-009 | Sound Effects | TC-024 |
| R-011 | Video (「Stock videos」) | TC-010 |
| R-011 | Image (「Stock photos」) | TC-015 |
| R-011 | Music | TC-025 |
| R-011 | Sound Effects | TC-026 |
| R-013 | Video empty / not empty | TC-005, TC-006 |
| R-013 | Image empty / not empty | TC-012, TC-013 |
| R-013 | Music empty, Sound Effects not empty | TC-022 |
| R-015 | Music | TC-017 |
| R-015 | Sound Effects | TC-018 |
| R-019 | Video | TC-040 |
| R-019 | Image | TC-041 |
| R-019 | Music | TC-042 |
| R-019 | Sound Effects | TC-043 |
| R-029 | from the library | TC-045 |
| R-029 | from Recently used | TC-055 |
| R-029 | from the library 「See all」 page | TC-058 |
| R-032 | from the library | TC-049 |
| R-032 | from the library 「See all」 page | TC-057 |
| R-034 | Music | TC-051 |
| R-034 | Sound Effects | TC-052 |
| R-034 | from the Recently used 「See all」 page | TC-056 |
| R-035 | Music, playhead on existing audio | TC-053 |
| R-035 | Sound Effects, overlapping later audio | TC-054 |
| R-036 | first clip a video | TC-044 |
| R-036 | first clip an image | TC-047 |
| R-037 | Video tab, without Biz Pro | TC-060 |
| R-037 | Image tab, without Biz Pro | TC-061 |
| R-037 | Audio tab, without Biz Pro | TC-062 |
| R-037 | Biz Pro | TC-064 |
| R-038 | 1199 px | TC-066 |
| R-038 | 1200 px | TC-067 |

### Controls (pass 11)
No `inventory.json`: the Figma was not read in this run. Every control the spec text names is traced by hand:
- Rail 「Stock」: TC-001, TC-002; tabs 「Video」, 「Image」, 「Audio」: TC-002, TC-012, TC-016; tags 「Music」, 「Sound Effects」: TC-016.
- Recently used 「See all」: TC-008, TC-014, TC-023, TC-024; library 「See all」: TC-010, TC-015, TC-025, TC-026; back arrows: TC-009, TC-011, TC-014, TC-015, TC-023, TC-025.
- Audio row play button: TC-019, TC-030; add (+): TC-051, TC-052, TC-056; video and image thumbnails (drag, click): TC-044 – TC-050, TC-055, TC-057, TC-058.
- Not this feature's: the other rail panels, the aspect-ratio picker's choices, the audio dialogs' buttons, the upgrade prompt's buttons (today's, unchanged): n/a.

### Entry points (pass 12)
The Stock panel is opened from the rail only (R-001). Items are added from three places in it, the panel, Recently used
and the two 「See all」 pages; the main add rows use the panel library, and each other place gets an add row
(TC-055 – TC-058).

### Build checks
- None yet: no build with this feature exists on the test site (standing input 3).
