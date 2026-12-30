# Video Editor: 'Stock' UI Revamp — requirements (web)
Spec: kc-video-editor-stock-ui-revamp-20261229-afc6577.md (Knowledge Center `myedit/features/video-editor-stock-ui-revamp.md`,
version afc6577371bab322cca13c54dd7e8649e8b15c6e, read 2026-12-29; PM Christine Lin, updated 2026-12-22,
`ready_for_rd`, Jira ME-1846, MyEdit Cloud P2 S16). A text spec: no PDF; its Figma links are not read in this run.

**Waiting for the build.** RD started development on 2026-12-29 and the test site (https://demo.myedit.online) has
no build with this feature yet. Every row waits for that build: each Precondition starts with 「The test site runs a
build with this feature (confirmed by QA)」, and no row has been run.

Tags: [KC:<section> §n] the spec's section and item (boards `kc-1` – `kc-7` in `extracted/boards/`);
[KC#<id>] an answered Knowledge Center question merged into the spec; [KC: <spec>] another approved spec named by
this one (`knowledge-center.md`); [KB: KP-…] product domain knowledge; [Req: REQ-…] the request ledger.
Platform: web, desktop Chrome at 1440 × 900 on demo, signed in, unless a row says otherwise.
The spec changes the UI only: what it says works 「as today」 is checked against the released build where a row
says so, never against a value written here. On-screen texts quoted in rows come from the spec word for word; the
rest (the Recently used heading, See all, the back arrow, the look) wait for the Design (Q-1).

## Stock panel (16.1)
- R-001 [KC:Stock Panel §1; Req: REQ-001] The left rail lists, top to bottom, Uploads, Creations, Text, Subtitles, Stickers, Stock, Transitions, with Projects at the very bottom: Stock sits right after Stickers.
- R-002 [KC:Stock Panel §2] Clicking Stock in the rail opens one Stock panel with the tabs 「Video」, 「Image」 and 「Audio」, in that order.
- R-003 [KC:Stock Panel §2; KC: video-editor-add-upload-ui-on-left-panel] The Stock panel replaces today's separate stock entries: no rail panel other than Stock holds Stock Videos (today in Videos), stock photos (today in Photos) or stock audio (today in Music).
- R-004 [KC:Stock Panel §3] In each tab, Recently used with its See all comes first, followed by the stock library.
- R-005 [KC:Stock Panel §3; KC#7637921d29d0] The Video tab's Recently used shows the latest 2 items, in one row of two 16:9 thumbnails, with no scrolling.
- R-006 [KC:Stock Panel §3; KC#7637921d29d0] The Image tab's Recently used shows the latest 3 items.
- R-007 [KC:Stock Panel §3; KC:Music and Sound Effects §1] The Audio tab's Recently used shows the latest 3 items, in the Music tag and in the Sound Effects tag (Q-3).
- R-008 [KC:Stock Panel §4] The Recently used See all opens a list of everything recently used in that tab, newest first, with a back arrow that returns to Stock.
- R-009 [KC:Stock Panel §4] The stock library has See all next to its title: 「Stock videos」 in the Video tab, 「Stock photos」 in the Image tab, and the Music or Sound Effects library title in the Audio tab (Q-2).
- R-010 [KC:Stock Panel §4] The library See all opens a page that shows only that library, with a back arrow that returns to Stock.
- R-011 [KC:Stock Panel §4] On the library page, video and image thumbnails are larger than in the panel, and audio keeps today's rows (name, duration, play, +).
- R-012 [KC:Stock Panel §4] A tab whose Recently used has items shows two See all links (Recently used and library); when Recently used is hidden (empty), only the library's See all remains.
- R-013 [KC:Stock Panel §5] The Stock panel has no search field, in any tab.

## Music and Sound Effects
- R-014 [KC:Music and Sound Effects §1] The Audio tab is split into two tags, 「Music」 and 「Sound Effects」; each has its own Recently used row followed by its own library.
- R-015 [KC:Music and Sound Effects §2; KC#cda2bf1ee166] Each audio row shows the name and duration, a play button and an add (+) button; no category is shown.
- R-016 [KC:Music and Sound Effects §2] The play button of an audio row plays that item, as in today's Music panel.

## Recently used
- R-017 [KC:Recently used §1] Recently used lists the stock items the user has added to any project, newest first: an item added in one project is listed when another project is open (Q-9).
- R-018 [KC:Recently used §1; KB: KP-033] Adding an item again moves it to the front; it is listed once.
- R-019 [KC:Recently used §2] Each list keeps up to 50 items (Q-7).
- R-020 [KC:Recently used §2; KC#6e246e9106fe] The lists are saved on the user's device (in the browser), kept separately for each account that signs in on that device: another account in the same browser does not see the first account's items.
- R-021 [KC:Recently used §2; KC#6e246e9106fe] No backend service keeps the lists: the same account in another browser, or after browser data is cleared, has no Recently used items.
- R-022 [KC:Recently used §2] A Recently used list is hidden when it is empty.
- R-023 [KC:Recently used §3; KC#6e246e9106fe; KC: photo-editor-v2-stock-ui-revamp] The Image list is shared with the Photo Editor Stock panel in the same browser, one list per account: a stock photo added in either editor is first in the other's Recently used.
- R-024 [KC:Recently used §3] The Video list is its own: stock videos added show only in the Video tab's Recently used.
- R-025 [KC:Recently used §3] The Music and Sound Effects lists are shared with Podcast Studio: music or a sound effect added in either editor goes into the same list.
- R-026 [KC:Recently used §3] Podcast Studio's pins are not shown in the Video Editor (Q-8).
- R-027 [KC:Recently used §4] When a stock item has been removed from the library, Recently used handles it the way it does today (Q-4).
- R-028 [KC:Recently used §5; KB: KP-041] The Video Editor can only be opened when signed in; there is no guest case.

## Adding to the timeline (unchanged behaviour)
- R-029 [KC:Adding §1] Clicking a stock video does not add it: it only shows the hint 「Drag a video to the timeline to add it.」
- R-030 [KC:Adding §1] Dragging a stock video to the timeline adds a main clip.
- R-031 [KC:Adding §2] Clicking a stock image adds a PiP at the playhead.
- R-032 [KC:Adding §2] Dragging a stock image to the timeline adds a main clip.
- R-033 [KC:Adding §2] Dragging a stock image to the viewer adds a photo PiP.
- R-034 [KC:Adding §3] Music and sound effects are added with today's rules: the add (+) button puts the item on the timeline.
- R-035 [KC:Adding §4] The first main clip of a project asks for the aspect ratio.
- R-036 [KC:Adding §5] Premium stock items keep today's Premium marks and upgrade prompts (Q-5).
- R-037 [KC:overview; KC:Adding] Items in Recently used and on both See all pages are added with the same rules as items in the library (R-029 – R-034).

## Product rules (domain knowledge, standing input 6)
- R-038 [KB: KP-031, KP-068] After the editor page is reloaded, every Recently used list shows the same items in the same order as before.
- R-039 [KB: KP-029] A Stock audio item playing stops when the user switches between Music and Sound Effects or to another Stock tab.
- R-040 [KB: KP-050, KP-056] The selected Stock tab and the selected Audio tag look selected; hover on a tab, tag or See all looks different from normal.
- R-041 [KB: KP-024] The back arrow of either See all page returns to Stock with the same tab (and Audio tag) selected as before.
- R-042 [KB: KP-034] A Recently used item shows the same thumbnail (video, image) or the same name and duration (audio) as the library item it came from.
- R-043 [KB: KP-060] Durations on stock video thumbnails and audio rows keep seconds at 00–59 (never xx:60).
- R-044 [KB: KP-052] At a 1280 × 720 window, the Stock tabs, Recently used, the library and both See all stay reachable (by scrolling if needed).
- R-045 [KB: KP-028] Resizing the window keeps the selected Stock tab and Audio tag.

## Open questions
- Q-1 [Design not read] The Design Figma (bAifqou7WA06GYoiXisWXk node 922-3293, updated 2026-12-28) and the PM Figma (Cloud P2 S16) are not read in this run, so the exact on-screen wording and capitals of the Recently used heading and See all, the back arrow, the tab and tag look and the panel's theme (Light Mode or not) are not known. Assumption: rows check that each element is present and record its text; the text and look are compared with the Design when it is read (TC-004, TC-016).
- Q-2 [R-009] The spec names the Audio library title only as 「the Music or Sound Effects library title」 and gives no text. Assumption: each tag's library has a title naming its tag and a See all next to it; the row records the exact title (TC-006, TC-007).
- Q-3 [R-007] 「The Image and Audio tabs show the latest 3 items」, and the Audio tab has two Recently used rows (Music, Sound Effects). Assumption: each tag shows its own latest 3 (TC-033, TC-034).
- Q-4 [R-027] 「Recently used handles it the way it does today」: no document says how today's Recently used treats a stock item removed from the library, and the Video Editor has no Recently used today. RD to say what is shown (the item hidden, kept and greyed, or an error when added) and to remove an item on demo for the test. Assumption: none; TC-056 records what shows and any outcome is a Fail (question) until RD answers.
- Q-5 [R-036] 「Premium stock items keep today's Premium marks and upgrade prompts」: which stock items are Premium and what their marks and prompts are is not written (the Knowledge Center's music panel document saw no Premium lock UI). Assumption: the marks and prompts match the released build (production) for the same item on the same kind of account (TC-030).
- Q-6 [R-022, R-023, R-025] Whether the new lists start empty or take over existing recently-used items (Photo Editor's current stock recently-used list, which the Photo Editor spec says was shared by every account; Podcast Studio's music and sound effects) is not said. Assumption: the empty-state rows run on an account and Chrome profile that never added stock in either editor after the build; TC-004 – TC-007 record what each list shows on first open.
- Q-7 [R-019] 「Each list keeps up to 50 items」 does not say what happens on the 51st add. Assumption: the newest goes first and the oldest leaves, so the list stays at 50 (TC-055); a library with fewer than 51 items in a tab leaves the row Blocked.
- Q-8 [R-026] 「Podcast Studio's pins are not shown in the Video Editor」: is only the pin mark hidden, or is a pinned item also not kept at the top? Assumption: no pin mark or pin control in the Video Editor, and its list is newest first whatever Podcast Studio pins (TC-052).
- Q-9 [R-017] Which actions count as 「added to a project」 is not listed: a video click shows only the hint (not an add); an add undone with Undo, or an image drag dropped off the timeline, is not mentioned. Assumption: only a completed add puts the item in Recently used, and an Undo does not remove it; TC-057 records what the list does after Undo.
- Q-10 [R-002, R-014] The spec does not say which tab is selected when Stock opens, nor which tag when the Audio tab opens. Assumption: none; TC-002 and TC-006 record the selected tab and tag and the Design decides.

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | This draft: every requirement above (R-001 – R-045); the build-wait Precondition on every row |

### Entry points
- Primary: a Video Editor project › left rail › Stock (spec 16.1). Section 「Stock panel」 and every other Section run from it.
- No other entry: the spec names none; MyEdit has no toolbar sheet (`product.json` has no `entry_points`). The Photo Editor Stock panel and Podcast Studio share lists with this panel (R-023, R-025) but are their own features' entries, used here only to add items.

### Job states

| Job | Loading | Shown | Failed |
|---|---|---|---|
| Stock library list | n/a (spec silent) | TC-004, TC-005, TC-006, TC-007 | n/a (spec silent; the code-derived current behaviour is no Expected Result) |
| Add to the timeline | n/a (spec silent) | TC-018, TC-019, TC-020, TC-021, TC-022 | n/a (spec silent) |

### Error classes

| Job | Error classes |
|---|---|
| Stock panel | n/a (the spec names no error class) |

### Exit × stage

| Stage | Back arrow | Another Stock tab | Another rail item |
|---|---|---|---|
| Stock panel | n/a (the panel has no back arrow) | TC-011 | n/a (spec silent) |
| Recently used See all page | TC-035, TC-036, TC-037, TC-038 | n/a (spec silent whether the tabs show on the page) | n/a (spec silent) |
| Library See all page | TC-012, TC-013, TC-014, TC-015 | n/a (spec silent whether the tabs show on the page) | n/a (spec silent) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | none: 「Uploads」 is a rail name, nothing is uploaded | The rail read top to bottom | TC-001 |
| R-003 | none: 「upload」 is in the cited spec's name; the clause is that stock media is gone from the other panels | Every other rail panel opened and searched for stock items | TC-003 |
| R-020 | The lists are kept per account in the browser | A second account signed in on the same Chrome profile sees its own lists, then the first account's come back | TC-053 |
| R-021 | No backend keeps the lists | The same account in a second Chrome profile shows no Recently used | TC-054 |
| R-023 | The Image list is one list across Photo Editor and Video Editor | An add in one editor read in the other editor's Recently used | TC-046, TC-047 |
| R-025 | Music and Sound Effects lists are one list across Podcast Studio and Video Editor | An add in one editor read in the other's Recently used | TC-048, TC-049, TC-050, TC-051 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Video tab | TC-018, TC-031 |
| R-004 | Image tab | TC-032 |
| R-004 | Audio tab, Music | TC-033 |
| R-004 | Audio tab, Sound Effects | TC-034 |
| R-008 | Video tab | TC-035 |
| R-008 | Image tab | TC-036 |
| R-008 | Music tag | TC-037 |
| R-008 | Sound Effects tag | TC-038 |
| R-010 | Video tab | TC-012 |
| R-010 | Image tab | TC-013 |
| R-010 | Music tag | TC-014 |
| R-010 | Sound Effects tag | TC-015 |
| R-018 | Video list | TC-039 |
| R-018 | Image list | TC-040 |
| R-018 | Music list | TC-041 |
| R-018 | Sound Effects list | n/a (same rule as Music in the same row type; value check merge) |
| R-022 | Video list | TC-004 |
| R-022 | Image list | TC-005 |
| R-022 | Music list | TC-006 |
| R-022 | Sound Effects list | TC-007 |
| R-034 | Music | TC-022 |
| R-034 | Sound Effects | TC-023 |
| R-035 | First clip a stock video | TC-018 |
| R-035 | First clip a stock image | TC-024 |
| R-037 | From Recently used | TC-025, TC-026, TC-027 |
| R-037 | From the library See all page | TC-028 |
| R-037 | From the Recently used See all page | TC-029 |

### Controls (no inventory.json; traced by hand from board-notes 「Controls (spec-read)」)

| Control | Rows |
|---|---|
| Rail › Stock | TC-002 |
| Tabs Video, Image, Audio | TC-002, TC-004, TC-005, TC-006, TC-016 |
| Tags Music, Sound Effects | TC-006, TC-007, TC-011 |
| Recently used See all | TC-035, TC-036, TC-037, TC-038 |
| Library See all | TC-012, TC-013, TC-014, TC-015 |
| Back arrow (both pages) | TC-012, TC-035 |
| Video thumbnail click / drag | TC-017, TC-018 |
| Image thumbnail click / drag to timeline / drag to viewer | TC-020, TC-019, TC-021 |
| Audio row play / add (+) | TC-010, TC-022 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-024 | R-041 |
| KP-028 | R-045 |
| KP-029 | R-039 |
| KP-031, KP-068 | R-038 |
| KP-033 | R-018 |
| KP-034 | R-042 |
| KP-041 | R-028 |
| KP-050, KP-056 | R-040 |
| KP-052 | R-044 |
| KP-060 | R-043 |
| KP-001, KP-003, KP-004, KP-005 | n/a (no model, prompt or numeric field in the Stock panel) |
| KP-002, KP-006 | n/a (no import or count limit that blocks: the 50-item list is rolling, R-019) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (the panel runs no job) |
| KP-012, KP-014, KP-015, KP-016, KP-017, KP-070 | n/a (no result or download in this UI-only spec) |
| KP-013, KP-069 | n/a (no import of the user's media: stock items only) |
| KP-018, KP-019, KP-020, KP-021, KP-023 | n/a (timeline and canvas editing is unchanged and out of this spec) |
| KP-022, KP-035, KP-048 | n/a (no project hand-over or Open in Editor) |
| KP-025, KP-026, KP-027 | n/a (leaving the editor is not part of this spec) |
| KP-030 | n/a (no template or Inspiration) |
| KP-032, KP-036, KP-037, KP-066, KP-067 | n/a (no library item status, storage or model name) |
| KP-039, KP-040, KP-043, KP-042 | n/a (adding stock charges no credits in the spec; no trial) |
| KP-049 | n/a (the Stock panel is not a MyEdit Agent skill) |
| KP-044, KP-045, KP-046, KP-047 | n/a (one entry, the rail; no menu naming or route limit beyond sign-in, R-028) |
| KP-051, KP-058 | n/a (no dropdown or menu in the panel) |
| KP-053 | n/a (no overlay drawn over the panel's controls in the spec) |
| KP-054, KP-055, KP-057 | n/a (whether the editor is a Light Mode page comes from the Design, not read: Q-1) |
| KP-059 | n/a (the Music / Sound Effects tags switch lists, they do not scroll one list) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (this table runs in Chrome only) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: no new tool card, menu tag, Pricing line or route) |
