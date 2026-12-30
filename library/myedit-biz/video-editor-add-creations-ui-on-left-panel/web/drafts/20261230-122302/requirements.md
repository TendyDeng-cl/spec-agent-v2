# Video Editor: Add 'Creations' UI on Editing Page Left Panel — requirements (web)
Spec: kc-video-editor-add-creations-ui-on-left-panel-20261230-e529e7c.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/video-editor-add-creations-ui-on-left-panel.md`, B14, PM Christine Lin, ready_for_rd, updated
2026-12-28, Jira MB-491, version e529e7c; read 2026-12-30). Text spec only, spec set `specs/2026-12-30`; its Figma links
are not read in this run (Q-12).

**The rows wait for the build.** RD has only just started: the test site (https://business-demo.myedit.online) has no
build with this feature yet. Every row's Precondition begins "The test site runs a build with this feature (confirmed
by QA)"; no row can run before QA confirms such a build.

Tags: [KC] the spec (board `kc-spec`, `extracted/boards/kc-spec.md`; § = the spec's heading, # = its table row);
[Req: REQ-…] the request ledger; [Rule n: …] the coverage rules. Related specs B04, B07, B15 and the code-derived mask
rule are context only (`knowledge-center.md`): where they say more, the difference is an Open question.
Source order: the Biz Design is pending (UJ) and not read, so every row is PM-only (coverage pass 7).
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. MUI is not part of this
draft (REQ-001).

## Entry and rail
- R-001 [KC §Creations Panel #1; §Different from MyEdit 2] The Video Editor left rail lists, top to bottom: Uploads, Creations, Text, Subtitles, Brand Kit, Stickers, Stock, Transitions (Brand Kit right after Subtitles), with Projects at the bottom.
- R-002 [KC §Creations Panel #1] The Video Editor rail has no AI Generate item.
- R-003 [KC intro] The Creations rail item opens the Creations panel with the signed-in user's video and image creations.
- R-004 [KC §Creations Panel #2; §Different from MyEdit 1] The panel has two tabs, Video | Image, with Video first; there is no Audio tab (Q-1: which tab is selected when the panel opens).
- R-005 [KC §Creations Panel #2] Each tab lists that media type's creations from every tool: the Video tab every video creation, the Image tab every image creation.
- R-031 [KC §Creations Panel #12] The Video Editor requires sign-in: there is no guest version of the editor or its Creations panel.

## Made with
- R-006 [KC §Creations Panel #3] The Made with dropdown shows All by default.
- R-007 [KC §Creations Panel #3; §Different from MyEdit 3] After All, the dropdown lists each Business tool that has creations in the current tab, sorted by tool name (A–Z), in the same order as the More list on the Launcher Creations page; a tool with no creations in the current tab is not listed.
- R-008 [KC §Creations Panel #3] Only one tool can be selected at a time: selecting a tool shows only that tool's creations, selecting another replaces it, and there are no tags.

## Sort
- R-009 [KC §Creations Panel #4] The sort options are Created (New-Old), Created (Old-New), Alphabetical (A-Z), Alphabetical (Z-A), with Created (New-Old) the default.
- R-010 [KC §Creations Panel #4] Each sort option orders the listed creations as its name says (by creation time, or by name).
- R-011 [KC §Creations Panel #4] The sort choice is remembered per browser, the same as on the Launcher Creations page: the same browser keeps it when the editor is opened again, another browser does not get it (Q-2: whether it is shared with the Launcher page and between the two tabs).

## Pinned
- R-012 [KC §Creations Panel #5] Pinned creations come first in their own row or rows, then a thin divider, and the other creations start on a new row.
- R-013 [KC §Creations Panel #5] Pins are shared with the Launcher Creations page: a creation pinned or unpinned in one place shows the same in the other.

## Thumbnails
- R-014 [KC §Creations Panel #6] Video creations show as 16:9 thumbnails with their duration.
- R-015 [KC §Creations Panel #6] Image creations show as square thumbnails in three columns.
- R-016 [KC §Creations Panel #6] Hovering a thumbnail shows More and the pin, with More to the left of the pin.
- R-020 [KC §Creations Panel #6] A long tool tag is cut off with …, and hovering it shows the full tool name.

## Search
- R-021 [KC §Creations Panel #7] Search filters the current tab by creation name.
- R-022 [KC §Creations Panel #7] With no match the panel shows "No results found." and "Please try a different search."; the search text is not repeated in the message.

## Info card
- R-017 [KC §Creations Panel #6] More opens an info card with the file name, creation date and time, resolution, and (video only) duration, plus Download and Delete.
- R-018 [KC §Creations Panel #6] Download in the info card downloads the creation.
- R-019 [KC §Creations Panel #6] Delete in the info card shows the same confirmation as on the Launcher Creations page; confirming deletes the creation (Q-3, Q-4).

## Empty states
- R-023 [KC §Creations Panel #8; §Different from MyEdit 4] A Video tab with no creations shows "You don't have any video creations yet" with an Explore AI Video Tools button (Q-6).
- R-024 [KC §Creations Panel #8; §Different from MyEdit 4] An Image tab with no creations shows "You don't have any image creations yet" with an Explore Product Tools button (Q-6).
- R-025 [KC §Creations Panel #8] Explore AI Video Tools and Explore Product Tools each open the Launcher in a new tab; the editor tab stays (Q-5).

## Adding to the timeline
- R-026 [KC §Creations Panel #9] Clicking a thumbnail adds the creation to the timeline, with today's rules (Q-7).
- R-027 [KC §Creations Panel #9] Dragging a thumbnail to the timeline adds the creation, with today's rules.
- R-028 [KC §Creations Panel #9] When the creation is the project's first clip, the editor first asks for the aspect ratio, as today.
- R-046 [KC intro] A creation goes to the timeline directly, without the user downloading it and adding it to Uploads again (Q-8).

## Generating and failed
- R-029 [KC §Creations Panel #10] A creation still generating shows in the panel with today's processing UI (Q-9).
- R-030 [KC §Creations Panel #11] Failed results are not shown in the panel (PM confirmed, 2026-12-02).

## Creations that need an upgrade
- R-032 [KC §Upgrade #1, #2] A creation whose watermark can only be removed by upgrading the plan shows a small premium icon at the top left of its thumbnail, in both tabs; other creations have none.
- R-033 [KC §Upgrade #3] Clicking or dragging such a creation does not add it to the timeline; the upgrade window opens instead.
- R-034 [KC §Upgrade #3] Download in its info card opens the same upgrade window instead of downloading.
- R-035 [KC §Upgrade #3] Pin, Delete and search work on it as on any other creation.
- R-036 [KC §Upgrade #4] The upgrade window is the same window as on the Launcher Creations page, titled "Upgrade to use this creation".
- R-037 [KC §Upgrade #4] "Upgrade now" in the upgrade window opens the subscription window as it does today.
- R-038 [KC §Upgrade #4] Closing the upgrade window leaves the timeline unchanged (Q-11).
- R-039 [KC §Upgrade #4] After upgrading, the premium icon disappears and the creation can be added to the timeline as usual.

## Error handling
- R-040 [KC §Error Handling 1] Adding a creation the Video Editor can't use (for example, an unsupported codec) shows the editor's existing error (Q-13).
- R-041 [KC §Error Handling 2] When the network is fine but the creation's file fails to download, an error dialog appears with "Could not link to server. Check your network connection and then try again." (the Photo Editor Creations panel's dialog), and the timeline doesn't change.
- R-042 [KC §Error Handling 3] When the network is lost, today's "Your network connection was lost." dialog appears.

## Small screens
- R-043 [KC §Scope; §Different from MyEdit 5] With the browser window below 1200 px wide, today's small-screen mask covers the Video Editor.
- R-044 [KC §Scope] With the window 1200 px wide or wider, there is no mask and the panel can be used (Q-10 on exactly 1200 px).
- R-045 [KC §Scope] On a phone or a tablet, today's small-screen mask is shown.

## Open questions
- Q-1 The spec says the tabs are Video | Image "with Video first" but not which tab is selected when the Creations panel opens; the Launcher Creations page (B04) opens on its Image tab. Assumption: the panel opens on the Video tab. R-004; TC-002.
- Q-2 "The choice is remembered per browser, the same as on the Launcher Creations page" does not say whether the panel and the Launcher page share one sort choice, nor whether the panel's Video and Image tabs share it (B04: the Launcher's is shared by both its tabs). Assumption: none; TC-015 records both and any outcome is recorded as Fail (question) for PM. R-011; TC-015.
- Q-3 The spec does not say whether deleting a creation in the panel also removes it from the Launcher Creations page. Assumption: it is the same creation, so it is gone from both. R-019; TC-033.
- Q-4 Delete "shows the same confirmation as on the Launcher Creations page", but neither spec gives that confirmation's text or buttons. Assumption: it offers a way to cancel, and cancelling keeps the creation. R-019; TC-031, TC-032.
- Q-5 The empty-state buttons "open the Launcher in a new tab", but the spec does not say which Launcher page; on the Launcher Creations page (B04) the same buttons open Home scrolled to the category. Assumption: the Launcher opens in a new tab; the page and scroll position are recorded, not judged. R-025; TC-036, TC-037.
- Q-6 The spec does not say whether Made with, Sort and Search are shown on an empty tab (on the Launcher Creations page, B04, they are hidden). Assumption: none; TC-034 and TC-035 record it, not judged. R-023, R-024; TC-034, TC-035.
- Q-7 This spec says a thumbnail is added by click or drag "with today's rules", but the Video Editor Uploads spec (B15) states today's rule for videos as drag only, a click showing "Drag a video to the timeline to add it.". Assumption: this spec wins for its panel: clicking a video creation adds it. R-026; TC-038.
- Q-8 The intro says creations reach the timeline "without downloading and uploading them again", but not whether adding one puts a copy in Uploads. Assumption: Uploads gains no new file. R-046; TC-043.
- Q-9 "Shows today's processing UI" does not say where a generating creation is listed or what it allows (B04 lists generating cards right after the pinned row; they can't be opened, selected or pinned). Assumption: it is shown with the processing UI; its place and what clicking it does are recorded, not judged. R-029; TC-044.
- Q-10 The spec says the mask shows "below 1200 px wide"; the code-derived product rule says 1200 px or less. Assumption: the spec wins, so at exactly 1200 px there is no mask. R-043, R-044; TC-063.
- Q-11 "Closing it leaves the timeline unchanged" does not name how the upgrade window is closed (X, Esc, clicking outside). Assumption: the window's own close control, as on the Launcher Creations page; the other ways are recorded. R-038; TC-054.
- Q-12 The spec's Figma (B14, node 7416-115848, and the index B00) and the MyEdit S14 spec it follows (another product's knowledge base, outside this run's connection) are not read in this run, and the Biz Design is pending: layout, icons and control labels the text does not quote (the Made with control, the sort control, the search field, the info card) are checked against the text only. Assumption: rows quote only the spec's words; they are checked again when the Figma or Design is read. No row: no row can read a Figma file.
- Q-13 How a tester gets a creation the Video Editor can't use (a Business tool result with an unsupported codec) is not stated. Assumption: TC-059 is parked until RD names such a creation. R-040; TC-059.
- Q-14 Which demo account holds creations that need an upgrade (a plan whose results keep a watermark), and whether demo has a test purchase route for the after-upgrade check, is not known. Assumption: TC-046 – TC-057 use such an account once QA names it; TC-058 is parked until a test purchase route exists. R-032, R-039; TC-046, TC-058.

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
| REQ-001 | this draft (all requirements); rows wait for the build (Precondition prefix); no MUI section; Figma not read (Q-12) |

### Job states
Coverage pass 2: rows = jobs the panel runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Add a creation to the timeline | n/a (spec silent) | TC-038, TC-039, TC-040, TC-041 | TC-059, TC-060, TC-061 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice stated) |
| Download from the info card | n/a (spec silent) | TC-029, TC-030 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Delete a creation | n/a (spec silent) | TC-033 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Creation generating in another tool | TC-044 | n/a (spec silent: Q-9) | TC-045 | n/a (runs in another tool) | n/a (runs in another tool) | n/a (runs in another tool) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure causes it lists.

| Job | Unusable file | Download fails, network fine | Network lost |
|---|---|---|---|
| Add by click | TC-059 | TC-060 | TC-061 |
| Add by drag | n/a (the spec does not split errors by gesture; the click rows check them) | n/a (same) | n/a (same) |
| Download from the info card | n/a (not an add) | n/a (spec silent) | n/a (spec silent) |

### Exit × stage
Coverage pass 8: every dialog, card and menu the panel opens × every way out the spec states.

| Stage | Close (X) | Cancel | Esc or click outside |
|---|---|---|---|
| Info card | n/a (spec silent) | n/a (not stated) | n/a (spec silent) |
| Delete confirmation | n/a (spec silent) | TC-032 | n/a (spec silent) |
| Upgrade window | TC-054 | n/a (not stated) | TC-054 |
| Subscription window | TC-053 | n/a (not stated) | n/a (spec silent) |
| Error dialogs (TC-060, TC-061) | n/a (spec silent) | n/a (not stated) | n/a (spec silent) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | the new Creations item sits right after Uploads, and Brand Kit right after Subtitles | the rail read top to bottom | TC-001 |
| R-005 | every tool's creations are listed, not only some | the tab compared with the same tab on the Launcher Creations page | TC-003, TC-004 |
| R-011 | the choice is kept per browser, not carried to another browser | a second Chrome profile signed in to the same account | TC-013, TC-014 |
| R-013 | pins are one shared state | pin in the panel, check the Launcher; unpin on the Launcher, check the panel | TC-018, TC-019 |
| R-030 | a failed result exists but is left out | the failed card on the Launcher Creations page, absent from the panel | TC-045 |
| R-038 | closing the window changes nothing | the timeline before and after | TC-054 |
| R-041 | the timeline doesn't change after the failure | the timeline before and after, request blocked in Chrome DevTools | TC-060 |
| R-046 | no copy goes to Uploads | the Uploads panel before and after adding | TC-043 |

### Variants
Coverage pass 10: one line per tab, gesture, sort option, width and device a rule holds for.

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | Tab=Video | TC-003 |
| R-005 | Tab=Image | TC-004 |
| R-007 | Tab=Video | TC-006 |
| R-007 | Tab=Image | TC-007 |
| R-010 | Sort=Created (New-Old) | TC-009 |
| R-010 | Sort=Created (Old-New) | TC-010 |
| R-010 | Sort=Alphabetical (A-Z) | TC-011 |
| R-010 | Sort=Alphabetical (Z-A) | TC-012 |
| R-012 | Tab=Video | TC-016 |
| R-012 | Tab=Image | TC-017 |
| R-016 | Tab=Video | TC-022 |
| R-016 | Tab=Image | TC-022 |
| R-017 | Tab=Video | TC-027 |
| R-017 | Tab=Image | TC-028 |
| R-018 | Tab=Video | TC-029 |
| R-018 | Tab=Image | TC-030 |
| R-021 | Tab=Video | TC-024 |
| R-021 | Tab=Image | TC-025 |
| R-025 | Tab=Video | TC-036 |
| R-025 | Tab=Image | TC-037 |
| R-026 | Tab=Video | TC-038 |
| R-026 | Tab=Image | TC-040 |
| R-027 | Tab=Video | TC-039 |
| R-027 | Tab=Image | TC-041 |
| R-028 | Gesture=Click | TC-038 |
| R-028 | Gesture=Drag | TC-042 |
| R-032 | Tab=Video | TC-046 |
| R-032 | Tab=Image | TC-047 |
| R-033 | Creation=Needs upgrade | TC-048, TC-049, TC-050, TC-051 |
| R-043 | Width=1199 px | TC-062 |
| R-044 | Width=1200 px | TC-063 |
| R-044 | Width=1201 px | TC-064 |
| R-045 | Device=Phone | TC-065 |
| R-045 | Device=Tablet | TC-066 |

### Combinations
Adding a creation: the tab it is in, the gesture, and whether it needs an upgrade are chosen together.
- Setting Tab: Video, Image
- Setting Gesture: Click, Drag
- Setting Creation: Usable, Needs upgrade
- Not combined: sort, width, device (the order of the list, the window size and the device are not chosen with an add; each has its own rows)

| Combination | Rows |
|---|---|
| Tab=Video · Gesture=Click · Creation=Usable | TC-038 |
| Tab=Video · Gesture=Drag · Creation=Usable | TC-039 |
| Tab=Image · Gesture=Click · Creation=Usable | TC-040 |
| Tab=Image · Gesture=Drag · Creation=Usable | TC-041 |
| Tab=Video · Gesture=Click · Creation=Needs upgrade | TC-048 |
| Tab=Video · Gesture=Drag · Creation=Needs upgrade | TC-049 |
| Tab=Image · Gesture=Click · Creation=Needs upgrade | TC-050 |
| Tab=Image · Gesture=Drag · Creation=Needs upgrade | TC-051 |
