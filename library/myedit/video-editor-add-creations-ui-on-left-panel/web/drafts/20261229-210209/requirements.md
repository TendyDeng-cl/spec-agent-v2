# Video Editor: Add 'Creations' UI on Editing Page Left Panel — requirements (web)
Spec: kc-video-editor-add-creations-ui-on-left-panel-20261229-a3903ca.md (the Knowledge Center spec
`myedit/features/video-editor-add-creations-ui-on-left-panel.md`, version a3903ca831647db7ba67b8cb60dc214749fccba2, PM
Christine Lin, ready_for_rd, updated 2026-12-01, Jira ME-1845, read 2026-12-29 straight from the Knowledge Center).

**Every row waits for a build.** RD has only just started this feature: the test site https://demo.myedit.online has no
build with it yet (2026-12-29). Every row's Precondition begins 「The test site runs a build with this feature (confirmed
by QA)」; no row runs until QA confirms such a build is on demo (read the build from `version.json` on every segment).

Tags: [PM:<board> #n] the spec's own tables, one board per table in `specs/2026-12-29/extracted/boards/` (kc-1-user-flow:
User Flow; kc-2-upgrade: 需要升級的 creation; kc-3-errors: Error Handle; kc-4-scope-questions: Scope); [KC#<id>] an
answered Knowledge Center question; [KC:S15] the approved sibling spec `video-editor-add-upload-ui-on-left-panel.md`
(PM-confirmed 2026-12-01), read only for what this spec calls 「照現在的規則」 (today's add rules); [KB: KP-…] product
domain knowledge (`knowledge.md`). Sources and their authority: `knowledge-center.md`.
Figma: the spec's Design and PM Figma links are not read in this run and are not owed (task scope). Rows quote only the
spec's own strings; layouts the spec leaves to Design (icon look, card layout) are checked only as far as the spec words
them. The Design file was updated on 2026-12-29 18:03, after this spec version (Q-12).
Platform: web, desktop Chrome at 1440 × 900 on https://demo.myedit.online. MUI is not part of this draft.

Test accounts used by the rows (each its own Chrome profile, `web-account.ts`; no address is written here):
- **Account A**: video, image and audio creations from at least two tools each, at least one tool name long enough to be
  cut with …, no creation needing an upgrade.
- **Account B**: a plan on which at least one video, one image and one audio creation needs an upgrade to remove the
  watermark (today: creations My Library cannot preview or download on that plan), plus creations that do not.
- **Account C**: no creations at all.

## Rail and access
- R-001 [PM:kc-1-user-flow #1; KB: KP-045] The Video Editor's left rail lists, in this order, Uploads, Creations, Text, Subtitles, Stickers, Stock, Transitions, with Projects at the bottom.
- R-002 [PM:kc-1-user-flow #1] The Video Editor's rail has no AI Generate.
- R-003 [PM:kc-1-user-flow #12; KB: KP-041] A guest (signed out) needs to sign in to use Creations, the same as the current Projects panel.

## Tabs and lists
- R-004 [PM:kc-1-user-flow #2] The Creations panel has the tabs Video, Image and Audio, in that order (Video first). Which tab is selected when the panel opens is not stated (Q-1).
- R-005 [PM:kc-1-user-flow #2] Each tab lists every tool's creations of that type (video, image or audio), and only that type.
- R-006 [PM:kc-1-user-flow #6] Video tab: each creation is a 16:9 thumbnail with its duration.
- R-007 [PM:kc-1-user-flow #6] Image tab: square thumbnails in three columns.
- R-008 [PM:kc-1-user-flow #6] Audio tab: one row per creation, with its name, tool, duration, a play control and an add control.
- R-009 [PM:kc-1-user-flow #6] A tool tag too long for its space is cut with …; hovering it shows the full tool name.
- R-010 [PM:kc-1-user-flow #6] The play control of an audio row plays that creation.
- R-011 [KB: KP-029] An audio creation playing in the panel stops when the user switches tab or plays another audio row; it never keeps playing in the background.
- R-012 [PM:kc-1-user-flow #10; KB: KP-032] A creation still being generated shows today's processing look in the panel; once it finishes it shows as a normal creation (latest status). Whether it can be added while processing is not stated (Q-9).
- R-013 [PM:kc-1-user-flow #11] Failed results are not shown in the panel (PM 2026-12-01, same as Photo Editor).
- R-014 [KB: KP-060] Durations shown in the panel keep seconds at 00–59 and carry 60 s to the minute, never xx:60.

## Made with
- R-015 [PM:kc-1-user-flow #3] The Made with dropdown offers All (the default), then each tool that has a creation in the current tab, ordered by tool name A–Z.
- R-016 [PM:kc-1-user-flow #3] Choosing a tool in Made with lists only that tool's creations; one choice at a time (choosing another replaces it), and no tag is added for the choice.
- R-017 [KB: KP-051, KP-058] Only one of the Made with and sort menus is open at a time; each opens against its selector without covering it, with every option visible or scrollable.

## Sort
- R-018 [PM:kc-1-user-flow #4] The sort menu offers, in this order, 「Created (New-Old)」 (the default), 「Created (Old-New)」, 「Alphabetical (A-Z)」 and 「Alphabetical (Z-A)」, and each orders the tab's creations accordingly.
- R-019 [PM:kc-1-user-flow #4] The chosen sort is remembered in the browser, the same as on the Creations page: it is still chosen after a reload (whether the panel and the Creations page share one value: Q-3).

## Pin
- R-020 [PM:kc-1-user-flow #6] Hovering a creation shows More and pin, More to the left of pin.
- R-021 [PM:kc-1-user-flow #5; KB: KP-050] Pin pins the creation: pinned creations come first in their own row (or rows), then a thin divider, and the other creations start on a new row; pin on a pinned creation unpins it; the pin control's look matches its state.
- R-022 [PM:kc-1-user-flow #5; KB: KP-020] The panel's pins are the Creations page's pins: a creation pinned or unpinned in one shows the same in the other.

## Search
- R-023 [PM:kc-1-user-flow #7] Search filters the current tab by creation name.
- R-024 [PM:kc-1-user-flow #7] A search with no match shows 「No results found.」 and 「Please try a different search.」 (existing strings).

## More info card
- R-025 [PM:kc-1-user-flow #6; KB: KP-034] More opens an info card with the creation's file name, creation date and time, and its resolution (video, image) or duration (video, audio), with Download and Delete; the values name the same creation as the Creations page.
- R-026 [PM:kc-1-user-flow #6; KB: KP-012, KP-014, KP-070] Download on the info card downloads the creation: the file matches the creation (content, duration, aspect) and its extension matches its encoding. The file name is not stated (Q-11).
- R-027 [PM:kc-1-user-flow #6] Delete on the info card shows the same delete confirmation as the Creations page; confirming deletes the creation, cancelling keeps it.

## Empty tabs
- R-028 [PM:kc-1-user-flow #8] A Video tab with no creation shows 「You don’t have any video creations yet」 with a blue 「Explore Video Tools」 button.
- R-029 [PM:kc-1-user-flow #8] An Image tab with no creation shows 「You don’t have any image creations yet」 with a blue 「Explore Image Tools」 button.
- R-030 [PM:kc-1-user-flow #8] An Audio tab with no creation shows 「You don’t have any audio creations yet」 with a blue 「Explore Audio Tools」 button.
- R-031 [PM:kc-1-user-flow #8; KB: KP-044] Each Explore button opens the Launcher in a new browser tab; the editor stays open in its own tab (which Launcher page: Q-15).

## Add to the timeline
- R-032 [PM:kc-1-user-flow #9; KC:S15] Clicking an image creation adds it by today's rule: a PiP at the playhead.
- R-033 [PM:kc-1-user-flow #9; KC:S15] Dragging an image creation to the timeline adds it as a main clip; dragging it to the viewer adds a photo PiP (today's rules).
- R-034 [PM:kc-1-user-flow #9; KC:S15] Dragging a video creation to the timeline adds it as a main clip (today's rule). What clicking a video creation does: Q-6.
- R-035 [PM:kc-1-user-flow #8 (Audio row "加入"), #9; KC:S15] The add control of an audio row adds the creation at the playhead (today's rule). Whether audio can also be dragged: Q-7.
- R-036 [PM:kc-1-user-flow #9; KC:S15] Adding the first main clip of a project from the panel first asks for the aspect ratio (today's prompt); the clip is added after it is confirmed (Cancel: Q-10).
- R-037 [PM:kc-1-user-flow #9] Adding an audio creation where music already is replaces the current music track after a confirmation (which dialog, and its other answers: Q-8).
- R-053 [KB: KP-035] A project with a creation added from the panel reopens with that clip loaded (no blank or missing clip).

## Creations that need an upgrade
- R-038 [PM:kc-2-upgrade #1] A creation needs an upgrade when its watermark is removed only by upgrading the plan (the creations My Library today cannot preview or download on the user's plan).
- R-039 [PM:kc-2-upgrade #2] On every tab such a creation carries a small premium icon at the top-left of its thumbnail; on the Audio tab the icon is on the row (final look by Design: Q-14). Other creations have no icon.
- R-040 [PM:kc-2-upgrade #3; KB: KP-041] Clicking or dragging such a creation (the add control for audio) adds nothing to the timeline and opens the upgrade dialog instead.
- R-041 [PM:kc-2-upgrade #3] Download on such a creation's info card opens the same upgrade dialog and downloads nothing.
- R-042 [PM:kc-2-upgrade #3] Pin, Delete and search work on such a creation as on any other.
- R-043 [PM:kc-2-upgrade #4] The upgrade dialog's title is 「Upgrade to use this creation」, its text 「This creation has a watermark on your current plan. Upgrade to use it without a watermark and unlock all premium features.」, and its 「Upgrade now」 button opens today's subscription dialog.
- R-044 [PM:kc-2-upgrade #4] Closing the upgrade dialog leaves the timeline unchanged.
- R-045 [PM:kc-2-upgrade #4] After the user upgrades, the icon is gone and the creation adds to the timeline as usual.
- R-046 [PM:kc-2-upgrade #4] The panel's upgrade dialog is the one the Creations page and Photo Editor use (PM 2026-12-01).

## Errors
- R-047 [PM:kc-3-errors #1; KB: KP-006] Adding a creation the Video Editor cannot use (e.g. an unsupported codec) shows the editor's existing error, and the panel does not hang in a processing state. (The spec states the same for the Uploads panel's files; that panel is another feature's table.)
- R-048 [PM:kc-3-errors #2; KC#207ac59a3437; KB: KP-010] When the network works but the creation's file fails to download, an error dialog shows 「Could not link to server. Check your network connection and then try again.」 (the Photo Editor Creations panel's dialog); the timeline is unchanged and the page does not reload.
- R-049 [PM:kc-3-errors #3; KC#207ac59a3437] When the network is lost while adding, the existing 「Your network connection was lost.」 dialog shows.

## Scope
- R-050 [PM:kc-4-scope-questions] Desktop only: the Video Editor does not support phones. — NOT TESTABLE: a scope statement; this feature adds no phone behaviour to observe (the editor's own phone block belongs to the editor).

## Kept state
- R-051 [KB: KP-028] Switching to another rail panel and back to Creations keeps the tab, the Made with choice, the sort and the search (the spec defines no reset).
- R-052 [KB: KP-068, KP-031] Pins and deletions made in the panel still hold after a page reload.

## Open questions
- Q-1 (PM) Which tab is selected when the Creations panel opens, the first time and after it was left on another tab? The spec only says Video comes first. Assumption: the Video tab is selected the first time. R-004; TC-003.
- Q-2 (PM) What happens to the Made with choice when the user switches tab (the tool list differs per tab)? The spec is silent; nothing is assumed: TC-019 records the Made with value and the list, and any outcome is recorded as a Fail (question) for PM. R-015; TC-019.
- Q-3 (PM) 「記在瀏覽器，跟 Creations 頁一樣」: is the panel's sort one value shared with the Launcher Creations page, or remembered separately in the same way? Assumption: remembered after a reload (TC-024); TC-025 records whether the Creations page shows the panel's choice. R-019; TC-024, TC-025.
- Q-4 (PM) Do the pinned creations follow the chosen sort among themselves, or keep the order they were pinned in? The spec is silent; TC-031 records the order under two sorts, any outcome a Fail (question) for PM. R-021; TC-031.
- Q-5 (PM) Is the search text kept when the user switches tab, and does a search combine with the Made with choice? The spec says only that search filters the current tab. Assumption: search filters within the current Made with choice; TC-036 records the tab switch. R-023; TC-036.
- Q-6 (PM) Clicking a video creation: this spec says 「點或拖」 for adding, while the approved Uploads panel spec (today's rule) says video is drag only and clicking shows "Drag a video to the timeline to add it." Assumption: today's rule (the hint, nothing added); TC-054 records any other outcome as a Fail (question). R-034; TC-054.
- Q-7 (PM) Can an audio creation be dragged to the timeline? This spec says 「點或拖」; the Uploads panel spec says audio is added with + only and cannot be dragged. Assumption: the add control only; TC-060 records what a drag does. R-035; TC-060.
- Q-8 (PM) 「音訊確認後取代目前的音樂軌」: does adding audio always ask and replace, or follow today's rule (an Add / Replace choice when the playhead is on a music clip and the new audio fits after it, a replace confirmation otherwise)? What does cancelling the confirmation do? Assumption: a confirmation shows and confirming replaces the overlapped music; TC-059 records which dialog shows and its other answers. R-037; TC-059.
- Q-9 (PM) Can a creation still being generated be clicked or dragged onto the timeline, and what happens? The spec says only that it shows today's processing look. Nothing is assumed: TC-013 records the outcome, any outcome a Fail (question). R-012; TC-013.
- Q-10 (PM) The first-clip aspect ratio prompt: what does Cancel (or closing it) do when the clip comes from the Creations panel? And the approved spec "Video Editor: Change Aspect Ratio" (v6.2, 2027-02-25) removes this prompt; this feature ships in v6.1 with today's prompt. Assumption: Cancel adds nothing; TC-052 records it. R-036; TC-051, TC-052.
- Q-11 (PM) What is the downloaded file's name (prefix, date-time, extension) for each type? The spec does not say (KP-070). TC-040 – TC-042 record the names. R-026; TC-040, TC-041, TC-042.
- Q-12 (Design) The Design Figma was updated on 2026-12-29 18:03 (UJ Huang: 「更新 Audio tab 的 audio card 的 pin 和 more 設計」), after this spec version; the Figma is not read in this run. Where are pin and More on an audio row now, and does hover still show them with More to the left of pin? Assumption: as the spec says (hover, More left of pin); TC-027 records the placement. R-020; TC-027.
- Q-13 (PM) Deleting from the panel a creation that is already on the timeline: does the clip stay, go missing, or is the user warned? The spec is silent; TC-045 records the outcome, any outcome a Fail (question). R-027; TC-045.
- Q-14 (Design) The premium icon on an audio row (「音訊壓在那一列」, final UI by Design): where on the row? Assumption: at the row's left, like the thumbnails' top-left; TC-064 records the place. R-039; TC-064.
- Q-15 (PM) Which Launcher page do the Explore Video / Image / Audio Tools buttons open (Home, or the tools of that type)? The spec says only 「在新分頁開 Launcher」. TC-049 and TC-050 record the page. R-031; TC-049, TC-050.

## Added 2026-12-29 — coverage passes and standing inputs

### Job states

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Add a creation to the timeline | n/a (spec silent on a loading state while the file downloads) | TC-051, TC-053, TC-055, TC-056, TC-057, TC-058, TC-059 | TC-077, TC-078, TC-079, TC-080 | n/a (spec silent on retry) | n/a (spec silent) | n/a (spec gives no time; rule 2 wait thresholds apply in the run) | n/a (the clip on the timeline is the result) |
| Download from the info card | n/a (spec silent) | TC-040, TC-041, TC-042 | n/a (spec defines no download failure for the card) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (browser download) |
| Delete from the info card | TC-043 | TC-044 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (the creation leaves the list) |
| Creation being generated (shown in the panel) | TC-012 | TC-012 | TC-014 | n/a (retry belongs to the generating tool) | n/a (generation runs in the tool's own page) | n/a (tool's job) | n/a (spec silent) |

### Error classes

| Job | Media the editor cannot use | Download fails, network up | Network lost |
|---|---|---|---|
| Add a creation to the timeline | TC-077 | TC-078, TC-079 | TC-080 |
| Download from the info card | n/a (spec names no error class for Download) | n/a (spec names none) | n/a (spec names none) |

### Exit × stage

| Stage | Close / Cancel | Switch to another rail panel | Reload the page |
|---|---|---|---|
| Panel open with a tab, filter, sort or search set | n/a (the panel has no close control in the spec) | TC-081 | TC-024 |
| Info card open | n/a (spec silent on closing the card) | n/a (spec silent) | n/a (spec silent) |
| Delete confirmation open | TC-043 | n/a (modal dialog) | n/a (spec silent) |
| Upgrade dialog open | TC-070 | n/a (modal dialog) | n/a (spec silent) |
| Aspect ratio prompt open | TC-052 | n/a (modal dialog) | n/a (spec silent) |
| Audio replace confirmation open | TC-059 | n/a (modal dialog) | n/a (spec silent) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | none: 「Uploads」 is a rail name read on screen | the rail itself | TC-001 |
| R-013 | failed results are filtered out of the panel | a result shown as failed on the Launcher Creations page is absent from the panel | TC-014 |
| R-019 | the sort is stored in the browser | reload, then read the sort | TC-024, TC-025 |
| R-022 | pins are one shared store with the Creations page | pin in the panel, read the Launcher Creations page, and back | TC-032 |
| R-047 | none for this panel: the Uploads panel's files fall under the same rule in that feature's table | the editor's error on screen | TC-077 |
| R-048 | the file download failing while the network works (server error) | Chrome DevTools request blocking on the creation's file request, network otherwise up | TC-078, TC-079 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Tab=Video | TC-003, TC-004 |
| R-004 | Tab=Image | TC-005 |
| R-004 | Tab=Audio | TC-006 |
| R-018 | Sort=Created (New-Old) | TC-021, TC-022, TC-023 |
| R-018 | Sort=Created (Old-New) | TC-021, TC-022, TC-023 |
| R-018 | Sort=Alphabetical (A-Z) | TC-021, TC-022, TC-023 |
| R-018 | Sort=Alphabetical (Z-A) | TC-021, TC-022, TC-023 |
| R-015 | Made with list on the Video tab | TC-015 |
| R-015 | Made with list on the Image tab | TC-016 |
| R-015 | Made with list on the Audio tab | TC-017 |
| R-020 | hover on a video or image thumbnail | TC-026 |
| R-020 | hover on an audio row | TC-027 |
| R-025 | info card of a video | TC-037 |
| R-025 | info card of an image | TC-038 |
| R-025 | info card of an audio | TC-039 |
| R-026 | download a video | TC-040 |
| R-026 | download an image | TC-041 |
| R-026 | download an audio | TC-042 |
| R-031 | Explore Video Tools | TC-049 |
| R-031 | Explore Image Tools, Explore Audio Tools | TC-050 |
| R-039 | icon on the Video tab | TC-062 |
| R-039 | icon on the Image tab | TC-063 |
| R-039 | icon on the Audio tab | TC-064 |
| R-040 | drag a video | TC-065 |
| R-040 | click a video | TC-066 |
| R-040 | click an image | TC-067 |
| R-040 | drag an image | TC-068 |
| R-040 | add an audio | TC-069 |
| R-048 | an image clicked | TC-078 |
| R-048 | an audio added | TC-079 |

### Combinations
- Setting Tab: Video, Image, Audio
- Setting Sort: Created (New-Old), Created (Old-New), Alphabetical (A-Z), Alphabetical (Z-A)
- Not combined: made with, search (their values are the account's own tools and names, read at run time; each tab's sort row runs with Made with All and no search, and TC-018 and TC-034 check them on one tab)

| Combination | Rows |
|---|---|
| Tab=Video · Sort=Created (New-Old) | TC-021 |
| Tab=Video · Sort=Created (Old-New) | TC-021 |
| Tab=Video · Sort=Alphabetical (A-Z) | TC-021 |
| Tab=Video · Sort=Alphabetical (Z-A) | TC-021 |
| Tab=Image · Sort=Created (New-Old) | TC-022 |
| Tab=Image · Sort=Created (Old-New) | TC-022 |
| Tab=Image · Sort=Alphabetical (A-Z) | TC-022 |
| Tab=Image · Sort=Alphabetical (Z-A) | TC-022 |
| Tab=Audio · Sort=Created (New-Old) | TC-023 |
| Tab=Audio · Sort=Created (Old-New) | TC-023 |
| Tab=Audio · Sort=Alphabetical (A-Z) | TC-023 |
| Tab=Audio · Sort=Alphabetical (Z-A) | TC-023 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-001, KP-002, KP-003, KP-004, KP-005 | n/a (the panel has no model, prompt, numeric field or input limit) |
| KP-006 | R-047 |
| KP-007, KP-008, KP-009 | n/a (the panel starts no job; generation progress belongs to the generating tool; R-012 covers the processing look) |
| KP-010 | R-048 |
| KP-011 | n/a (no job runs in the panel; deleting a creation already on the timeline is Q-13) |
| KP-012, KP-014 | R-026 |
| KP-013, KP-069 | n/a (creations are made by MyEdit tools, not imported files with EXIF or container rotation) |
| KP-015, KP-016, KP-017 | n/a (the panel generates and exports nothing) |
| KP-018, KP-019, KP-021, KP-022, KP-023 | n/a (timeline selection, text and playback are the editor's, not this panel's) |
| KP-020 | R-022 |
| KP-024, KP-030 | n/a (no multi-step flow or template in the panel) |
| KP-025, KP-026, KP-027 | n/a (the panel holds no unsaved input; the editor's leave rules are not part of this feature) |
| KP-028 | R-051 |
| KP-029 | R-011 |
| KP-031, KP-068 | R-052 |
| KP-032 | R-012 |
| KP-033, KP-036, KP-066, KP-067 | n/a (the panel saves no new file; storage-full rules belong to the generating tools) |
| KP-034 | R-025 |
| KP-035 | R-053 |
| KP-037 | n/a (the info card shows no model name in the spec) |
| KP-039, KP-040, KP-042, KP-043 | n/a (no credit charge or trial in the panel) |
| KP-041 | R-003, R-040 |
| KP-044 | R-031 |
| KP-045 | R-001 |
| KP-046 | n/a (desktop-only route rules belong to the editor; R-050 not testable here) |
| KP-047, KP-048, KP-049 | n/a (no nested submenu, Open in Editor or Agent skill in this feature) |
| KP-050 | R-021 |
| KP-051, KP-058 | R-017 |
| KP-052, KP-053 | n/a (Figma not read in this run: the panel's narrow-window layout and the info card's place are not defined; checked when the Design is read) |
| KP-054, KP-055, KP-057 | n/a (the spec does not say the Video Editor is a Light Mode page) |
| KP-056 | n/a (hover and selected looks come from the Design, not read in this run; R-020 and R-021 check what the spec words) |
| KP-059 | n/a (the tabs are not category chips over one scrolling list) |
| KP-060 | R-014 |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (desktop Chrome only in this draft) |
| KP-070 | R-026 (file name: Q-11) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (a panel in an existing editor, not a new tool) |

### Knowledge to park

Kept here, inside this feature, for the person who reviews the draft: this run writes nothing outside the feature's
folder, so the fact is not in the product's knowledge inbox. Park it with `knowledge.ts myedit/video-editor-add-creations-ui-on-left-panel inbox add`
at the review if it should be kept.
- From the Knowledge Center (search_knowledge, 2026-12-29): the approved spec 「Video Editor: Change Aspect Ratio」
  (v6.2, planned 2027-02-25) removes the first-clip aspect ratio prompt; until then adding the first main clip from any
  editor panel asks for the aspect ratio. TC-051 and TC-052 are to be updated when it lands (Q-10).

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-053 (the draft itself; every row's Precondition begins with the build line) |
