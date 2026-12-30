# Photo Editor V2: Add 'Creations' UI on Editing Page Left Panel — requirements (web)
Spec: kc-photo-editor-v2-add-creations-ui-on-left-panel-20261230-01a6b02.md (the Knowledge Center PM spec
`myedit/features/photo-editor-v2-add-creations-ui-on-left-panel.md`, PM Christine Lin, ready_for_rd, updated
2026-12-01, Jira ME-1840, version 01a6b022db9b0d112140fbfbdf8f10d53261dbf5; a text spec, rules only, no screens).

**Waiting for a build.** RD started development on 2026-12-30 and the test site (https://demo.myedit.online) has no
build with this feature yet (KC: not live, planned for v6.1 on 2027-01-28; Alpha 2027-01-12). No row can run until QA
confirms a demo build with the feature: every row's Precondition starts 「The test site runs a build with this feature
(confirmed by QA)」.

Tags: [PM:<board> #n] a rule row of the spec, boards in `specs/2026-12-30/extracted/boards/` (pm-0 goal, sources and
scope; pm-1 Creations panel; pm-2 AI Generate; pm-3 creations that need an upgrade); [KC:S04 <part>] the approved
Launcher: 'Creations' UI Revamp spec, which this spec names for the shared pin, sort, tool tag and delete rules
(`extracted/linked-kc-docs.md`); [KC:log <date>] the spec's change log; [KB: KP-…] product domain knowledge
(`knowledge.md`); [Req: REQ-…] the request ledger.
Design: the spec's Figma links are not read in this analysis and are not owed for this draft (REQ-001); rows quote
the spec's strings and leave looks (icon art, margins) to a later design check.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. Photo Editor means Photo Editor V2 (the
editing page with the left rail). Stock is the panel the spec calls 「Photos（圖庫）」 (renamed Stock by its own spec).
Accounts (fixtures.md): A = a paid account (Creator Pro or Studio Pro) with finished image creations from at least
three tools, video and audio creations too; B = an account with no creations; D = a Free plan account holding a
creation that needs an upgrade. MUI is not part of this draft (REQ-001).

## Rail and entry
- R-001 [PM:pm-1-creations-panel #1] Signed in, the Photo Editor left rail lists, from the top: Uploads, Creations, AI Generate, Text, Elements, Stock, Background; Projects sits at the bottom of the rail.
- R-002 [PM:pm-2-ai-generate #1] 「AI Generate」 sits directly below Creations in the rail.
- R-003 [PM:pm-0-goal-sources-scope Scope] Photo Editor is desktop only (no phone version) — NOT TESTABLE: a scope statement; this table runs desktop Chrome only and there is no phone Photo Editor to check.
- R-004 [PM:pm-1-creations-panel #1] The Creations panel lists image creations only: the account's video and audio creations are not in it.

## Thumbnails
- R-005 [PM:pm-1-creations-panel #6] Each thumbnail shows its tool tag at its bottom left, and no name shows under the thumbnail.
- R-006 [PM:pm-1-creations-panel #6; KC:S04 entry 4] A tool name too long for its tag is cut with 「…」; hovering the tag shows the full tool name.
- R-007 [KC:S04 Tool tags 9] Image Enhancer and AI Removal creations carry the tag of their kind, as on the Creations page: 「AI Removal」 or 「Generative AI Removal」, 「Image Enhancer」 or 「Generative AI Enhance」 (Q-1).

## Made with
- R-008 [PM:pm-1-creations-panel #2] The 「Made with」 dropdown is set to All when the panel opens.
- R-009 [PM:pm-1-creations-panel #2] Its options are All, then every tool that has image creations, by tool name A–Z, in the same order as the More list of the Creations page (Q-13).
- R-010 [PM:pm-1-creations-panel #2] Only one option is chosen at a time: choosing another tool replaces the choice; there are no tag chips and no multiple choice.
- R-011 [PM:pm-1-creations-panel #2] Choosing a tool lists only that tool's image creations; All lists every image creation.
- R-012 [PM:pm-1-creations-panel #2] A tool whose last image creation is deleted is no longer an option (it has no image creations left).
- R-013 [PM:pm-1-creations-panel #1, #2] A tool with only video or audio creations is not an option.

## Sort
- R-014 [PM:pm-1-creations-panel #3] The sort options are, in this order: Created (New-Old), the default, Created (Old-New), Alphabetical (A-Z), Alphabetical (Z-A).
- R-015 [PM:pm-1-creations-panel #3] Each sort option orders the list: by creation time newest first, oldest first, by name A–Z, by name Z–A.
- R-016 [PM:pm-1-creations-panel #3; KC:S04 Pin and sort 3] The chosen sort is kept in the browser, not the account: it is still chosen after a reload, and another browser profile signed in to the same account opens with the default.
- R-017 [PM:pm-1-creations-panel #3] The sort is kept 「like the Creations page」; whether the panel and the Creations page share one remembered choice is not stated (Q-2).

## Pin
- R-018 [PM:pm-1-creations-panel #5] Hovering a thumbnail shows More and pin at its top right, More to the left of pin.
- R-019 [PM:pm-1-creations-panel #4, #5] Clicking pin pins the creation: pinned creations come first in their own row, then a thin divider, and the other creations start on a new row.
- R-020 [KC:S04 Pin and sort 1] The pinned row carries no 「Pinned」 label.
- R-021 [PM:pm-1-creations-panel #5] Clicking pin on a pinned creation unpins it: it leaves the pinned row and goes back to its place in the sorted list.
- R-022 [PM:pm-1-creations-panel #4] Pins are the same list as the Creations page: a creation pinned in the panel shows pinned on the Creations page, and one pinned on the Creations page shows pinned in the panel.
- R-023 [KC:S04 Pin and sort 1] With a Made with tool chosen or a search typed, the pinned creations that match still come first.
- R-024 [KC:S04 Pin and sort 2] Pinned and unpinned creations are each sorted by the chosen sort.
- R-025 [PM:pm-1-creations-panel #4] When the pinned creations do not fit in one row they take more rows, and the divider follows the last pinned row.

## Search
- R-026 [PM:pm-1-creations-panel #7] Search filters the list by creation name.
- R-027 [PM:pm-1-creations-panel #7] When no creation matches, the panel shows 「No results found.」 and 「Please try a different search.」.
- R-028 [PM:pm-1-creations-panel #2, #7] Search and the chosen Made with tool apply together (Q-3).

## Info card (More)
- R-029 [PM:pm-1-creations-panel #5] More opens an info card with the creation's file name, creation date and time, and resolution, and the buttons Download and Delete.
- R-030 [PM:pm-1-creations-panel #5] Download on the info card downloads the creation (Q-5).
- R-031 [PM:pm-1-creations-panel #5] Delete on the info card shows the same delete confirmation as the Creations page.
- R-032 [PM:pm-1-creations-panel #5] Confirming the deletion removes the creation from the panel and from the Creations page.
- R-033 [PM:pm-1-creations-panel #5] Cancelling the confirmation keeps the creation.
- R-034 [KC:S04 Output Format] A new creation's name is set when its job is submitted: with no source it is 「{Tool name}_{YYMMDD}_{HHMM}」 (e.g. 「AI Image Generator_261123_1037」), and several results of one Generate get 「-1」, 「-2」… after it.

## Adding to the canvas
- R-035 [PM:pm-1-creations-panel #9] Clicking a thumbnail adds the creation to the canvas, the same way clicking a photo in the Stock panel does.
- R-036 [PM:pm-1-creations-panel #9] Dragging a thumbnail onto the canvas adds the creation, the same way dragging a photo from the Stock panel does.

## Generating and failed creations
- R-037 [PM:pm-1-creations-panel #10] A creation still generating shows in the panel with the editor's existing processing look (Q-6).
- R-038 [PM:pm-1-creations-panel #11] Failed results are not shown in the panel.

## No creations
- R-039 [PM:pm-1-creations-panel #8] With no image creations, the panel shows 「You don’t have any image creations yet」 and a blue 「Explore Image Tools」 button (Q-8).
- R-040 [PM:pm-1-creations-panel #8] 「Explore Image Tools」 opens the Launcher in a new tab; the editor tab stays as it was (Q-7).
- R-041 [KC:log 2026-12-28 Design] 「You don’t have any image creations yet」 is in regular weight, not bold.

## Signed out
- R-042 [PM:pm-1-creations-panel #12; KB: KP-041] Signed out, the Creations panel needs sign-in, the same way the Projects panel does: it asks for sign-in and lists no creations.

## AI Generate
- R-043 [PM:pm-2-ai-generate #2] AI Generate opens the AI Image Generator panel with model, prompt, aspect ratio, credits and Generate.
- R-044 [PM:pm-2-ai-generate #2] Its settings are the same as the current embedded AI Image Generator (Q-14).
- R-045 [PM:pm-2-ai-generate #4] The panel keeps the Edit and Recent Gen tabs.
- R-046 [PM:pm-2-ai-generate #4] After Generate the panel switches to Recent Gen, as the embedded generator does today.
- R-047 [PM:pm-2-ai-generate #4] A result can be added to the canvas from Recent Gen.
- R-048 [PM:pm-2-ai-generate #3, #4] The result is saved to Creations with the tool tag 「AI Image Generator」 and also appears in the Creations panel.
- R-049 [PM:pm-2-ai-generate #3] The new result comes first in the Creations panel and can be added to the canvas from there (Q-9).
- R-050 [PM:pm-2-ai-generate #2; KB: KP-039, KP-040, KP-043] With enough credits no shortage dialog shows, Generate charges the credits the panel shows, and the balance shown updates without a reload.

## Creations that need an upgrade
- R-051 [PM:pm-3-upgrade-creations #1] A creation needs an upgrade when its watermark goes only with a plan upgrade: one that My Library cannot preview or download on the account's plan (e.g. a Free plan); on a plan that removes the watermark (Creator Pro, Studio Pro) the same kind of creation is a normal one.
- R-052 [PM:pm-3-upgrade-creations #2] Its thumbnail carries a small premium icon at the top left (final look by Design).
- R-053 [PM:pm-3-upgrade-creations #3] Clicking it adds nothing to the canvas and opens the upgrade dialog.
- R-054 [PM:pm-3-upgrade-creations #3] Dragging it onto the canvas adds nothing and opens the upgrade dialog.
- R-055 [PM:pm-3-upgrade-creations #3] Download on its info card opens the same upgrade dialog and downloads nothing.
- R-056 [PM:pm-3-upgrade-creations #3] Pin, Delete and search work on it as on any creation.
- R-057 [PM:pm-3-upgrade-creations #4] The upgrade dialog shows the title 「Upgrade to use this creation」, the text 「This creation has a watermark on your current plan. Upgrade to use it without a watermark and unlock all premium features.」 and the button 「Upgrade now」.
- R-058 [PM:pm-3-upgrade-creations #4] 「Upgrade now」 opens the subscription dialog, as upgrade buttons do today.
- R-059 [PM:pm-3-upgrade-creations #4] Closing the upgrade dialog leaves the canvas unchanged.
- R-060 [PM:pm-3-upgrade-creations #4] After an upgrade the premium icon is gone and the creation adds to the canvas normally.
- R-061 [PM:pm-3-upgrade-creations #4] The Creations page and Video Editor use the same dialog — NOT TESTABLE here: a rule for those features' tables.
- R-062 [KC:S04 upgrade 6] Image Enhancer (Classic) results of an account without Creator Pro / Studio Pro are normal creations while the account has free downloads left, and need an upgrade once its 3 free downloads are used (Q-12).

## Product rules (domain knowledge, standing input 6)
From `library/myedit/knowledge/` (`knowledge.md`, 73 entries). They apply where the spec is silent; applicability per rule: *Domain rules* below.
- R-063 [KB: KP-031, KP-068] A pin set in the panel is still there after a reload.
- R-064 [KB: KP-034] The info card's file name, date and resolution belong to the thumbnail's creation (the same name as on the Creations page, the resolution of the image).
- R-065 [KB: KP-012, KP-014, KP-017] The downloaded file shows the same image as the thumbnail, its extension matches its format, and a second download of the same creation gives the same image.
- R-066 [KB: KP-013] A creation added to the canvas shows in the same orientation as its thumbnail.
- R-067 [KB: KP-020] A creation renamed on the Creations page shows its new name on the panel's info card and is found by search under the new name.
- R-068 [KB: KP-050, KP-056] The chosen Made with option and sort option show as chosen, and a pinned creation's pin looks different from an unpinned one's.
- R-069 [KB: KP-051, KP-058] Opening the sort menu closes the Made with dropdown and the reverse; each opens beside its control without covering it and shows every option or scrolls to it.
- R-070 [KB: KP-052, KP-053, KP-028] At a 1280 × 720 window and at 150 % zoom the panel, its controls and the thumbnails stay reachable (scrolling if needed), and resizing the window keeps the chosen Made with, sort and search.
- R-071 [KB: KP-007, KP-008, KP-032] A creation generating in the panel ends as a finished thumbnail; it never stays processing.
- R-072 [KB: KP-036, KP-067] With the account's cloud storage full, an AI Generate result is not added to Creations (checked after a reload); generating itself is not blocked.
- R-073 [KB: KP-001] Switching the model in the AI Generate panel updates the options and limits shown to the new model's, before Generate.
- R-074 [KB: KP-003] At the prompt's length limit the panel shows the limit state and never sends text over the limit silently.

## Open questions
- Q-1 The spec says each thumbnail shows its tool tag but not whether the panel splits Image Enhancer and AI Removal in two tags each, as the Creations page does (「AI Removal」 / 「Generative AI Removal」, 「Image Enhancer」 / 「Generative AI Enhance」), on the thumbnails and as Made with options. For PM. Assumption: the panel uses the same split names. R-007, TC-006.
- Q-2 The sort is 「remembered in the browser, like the Creations page」: is it one choice shared with the Creations page (changing one changes the other), or the panel's own? For PM. No assumption: TC-020 records what the panel and the Creations page show after each is changed. R-017, TC-020.
- Q-3 Search in the panel: with a Made with tool chosen, does it search only that tool's creations? Is it case-insensitive and does part of a name match? Does it find creations not scrolled into view yet (the Creations page searches all)? For PM. Assumption: search applies within the chosen tool; case and partial matching are recorded. R-028, TC-031.
- Q-4 How is a search cleared in the panel (an × or emptying the field), and are the search text, the Made with choice and the scroll position kept when the user switches to another rail panel and back? For PM. No assumption: TC-032 records it. TC-032.
- Q-5 What file name and format does Download on the info card give (the creation's name, an extension)? For PM. No assumption: TC-034 records the downloaded file's name and format. R-030, TC-034.
- Q-6 A creation still generating, in the panel: where does it sit (the Creations page puts it after the pinned row, first in the list), can it be clicked, dragged, pinned or opened with More, and does it turn into a finished thumbnail without reopening the panel? For PM. No assumption: TC-042 and TC-043 record it. R-037, R-071, TC-042, TC-043.
- Q-7 「Explore Image Tools」 opens 「the Launcher」 in a new tab: Launcher Home, or the Image Tools page (the Creations page's button opens the Image tools category)? For PM. No assumption: TC-046 records the page. R-040, TC-046.
- Q-8 With no image creations, are Made with, sort and search hidden, as the Creations page hides its tag row, sort and search when a tab is empty? For PM. No assumption: TC-045 records it. R-039, TC-045.
- Q-9 The AI Generate result 「comes first」 in the Creations panel: also with Created (Old-New) or Alphabetical chosen, and before pinned creations or after them? For PM. Assumption: first under the default sort, after the pinned row (TC-056); TC-058 records the other sorts. R-049, TC-056, TC-058.
- Q-10 Signed out, what does AI Generate do: does the panel open, and does Generate ask for sign-in? For PM. No assumption: TC-060 records it. R-043, TC-060.
- Q-11 If the user leaves the AI Generate panel while it generates (another rail item), does the job go on, does the result reach Recent Gen and the Creations panel, and which tab shows on return? For PM. No assumption: TC-059 records it. R-048, TC-059.
- Q-12 Does the Creations page rule for Image Enhancer (Classic) (an upgrade-needed creation only after the account's 3 free downloads are used) also hold in the panel? For PM. Assumption: yes, the panel uses the same definition. R-062, TC-071.
- Q-13 Does Made with list a tool whose only image creations are still generating (on the Creations page a tool's tag appears as soon as a job is submitted)? For PM. No assumption: TC-011 records it. R-009, TC-011.
- Q-14 「Settings the same as the current embedded generator」: the only description of today's embedded generator is a code-derived Knowledge Center page (no Stable Diffusion, default model Nano Banana 3, 1, 2 or 4 images, default 2), not confirmed by PM; and the spec does not say whether the Stock panel keeps its own AI Image Generator entry to compare with. For PM. Assumption: the AI Generate panel matches the embedded generator on the same build; differences are recorded for PM. R-044, TC-050.

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 (this draft: web table from the KC spec, no Figma, no MUI, rows wait for a build) | R-001 – R-074 |

### Job states

| Job | Start/loading | Success | Failure | Leave and return | Done notice |
|---|---|---|---|---|---|
| AI Generate (panel) | TC-053 | TC-054, TC-056 | n/a (spec silent on failure; a failed generation cannot be forced on demo; failed results stay out of the panel, TC-044) | TC-059 | n/a (spec silent) |
| Creation generated by another tool, seen in the panel | TC-042 | TC-043 | TC-044 | TC-043 | n/a (spec silent) |

### Error classes

| Job | Error classes |
|---|---|
| AI Generate (panel) | n/a (the spec names no error class or error message; failures cannot be forced on demo) |
| Adding a creation to the canvas | n/a (the spec names no error; the upgrade dialog is a rule, not an error: TC-064 – TC-066) |

### Exit × stage

| Stage | Switch to another rail panel | Close or cancel |
|---|---|---|
| Creations list with a search and a Made with choice | TC-032 | n/a (the spec gives the panel no close control) |
| Delete confirmation open | n/a (a dialog over the editor; the rail is not reachable) | TC-036 |
| Upgrade dialog open | n/a (a dialog over the editor; the rail is not reachable) | TC-068 |
| AI Generate generating | TC-059 | n/a (the spec names no Stop) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | Projects sits at the bottom, apart from the items above it (Uploads … Background) | The rail read from top to bottom, the gap before Projects | TC-001 |
| R-004 | Video and audio creations are left out | Searching a video creation's name in the panel; the account with only video creations shows the empty state | TC-003, TC-047 |
| R-016 | The sort is kept per browser, not per account | A second Chrome profile signed in to the same account | TC-018, TC-019 |
| R-022 | Pins are one list with the Creations page | The Creations page read after pinning in the panel, and the reverse | TC-026 |
| R-034 | The name is set at submit, not when the result is saved | The info card name's date and time against the time Generate was clicked | TC-057 |
| R-038 | Failed results are left out | Searching the failed creation's name in the panel | TC-044 |
| R-059 | The canvas is unchanged after closing | The layer list before the click and after closing | TC-068 |
| R-072 | A result made with full storage is not saved | The Creations panel after a reload | TC-061 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-015 | Sort=Created (New-Old) | TC-013 |
| R-015 | Sort=Created (Old-New) | TC-014 |
| R-015 | Sort=Alphabetical (A-Z) | TC-015 |
| R-015 | Sort=Alphabetical (Z-A) | TC-016 |
| R-011 | Made with=All | TC-002, TC-013 |
| R-011 | Made with=one tool | TC-008, TC-017 |
| R-035 | click a thumbnail | TC-039 |
| R-036 | drag a thumbnail | TC-040, TC-041 |
| R-047 | click a result in Recent Gen | TC-054 |
| R-047 | drag a result from Recent Gen | TC-055 |
| R-051 | Free plan account: premium icon, upgrade dialog | TC-062, TC-064 |
| R-051 | Creator Pro / Studio Pro account: no icon, adds normally | TC-063 |
| R-039 | account with no creations at all | TC-045 |
| R-039 | account with only video creations | TC-047 |
| R-007 | 「AI Removal」 | TC-006 |
| R-007 | 「Generative AI Removal」 | TC-006 |
| R-007 | 「Image Enhancer」 | TC-006 |
| R-007 | 「Generative AI Enhance」 | TC-006 |
| R-062 | Classic result with free downloads left: no icon | TC-071 |
| R-062 | Classic result after the 3 free downloads: icon, upgrade dialog | TC-071 |

### Combinations
- Setting Made with: All, one tool
- Setting Sort: Created (New-Old), Created (Old-New), Alphabetical (A-Z), Alphabetical (Z-A)

| Combination | Rows |
|---|---|
| Made with=All · Sort=Created (New-Old) | TC-013 |
| Made with=All · Sort=Created (Old-New) | TC-014 |
| Made with=All · Sort=Alphabetical (A-Z) | TC-015 |
| Made with=All · Sort=Alphabetical (Z-A) | TC-016 |
| Made with=one tool · Sort=Created (New-Old) | TC-017 |
| Made with=one tool · Sort=Created (Old-New) | TC-017 |
| Made with=one tool · Sort=Alphabetical (A-Z) | TC-017 |
| Made with=one tool · Sort=Alphabetical (Z-A) | TC-017 |

### Flow arrows walked by existing rows
None: a text spec draws no arrows (no `arrows.json`).

### Domain rules
| Entry | Requirements |
|---|---|
| KP-001 | R-073 |
| KP-002 | n/a (the spec lists no count- or size-limited input for AI Generate; reference images are not named) |
| KP-003 | R-074 |
| KP-004, KP-005 | n/a (no numeric field or stepper) |
| KP-006 | n/a (the panel imports no files) |
| KP-007, KP-008, KP-032 | R-071 |
| KP-009 | n/a (no cancel of a job in the spec) |
| KP-010 | n/a (a failed generation cannot be forced on demo; failed results stay out of the panel, R-038) |
| KP-011 | n/a (nothing in the panel replaces a running job's input) |
| KP-012, KP-014, KP-017 | R-065 |
| KP-013 | R-066 (KP-069's upload method is for imports, n/a here) |
| KP-015, KP-016 | n/a (images only, no audio or duration) |
| KP-018, KP-019, KP-021, KP-022, KP-023 | n/a (canvas object editing is not this feature) |
| KP-020 | R-067 |
| KP-024, KP-030, KP-035 | n/a (no multi-step flow, template or project reopening in the panel) |
| KP-025, KP-026, KP-027 | n/a (the panel holds no unsaved input; the editor's leave rules are not this feature) |
| KP-028 | R-070 |
| KP-029 | n/a (no media playback) |
| KP-031, KP-068 | R-063 |
| KP-033 | n/a (results save themselves) |
| KP-034 | R-064 |
| KP-036, KP-067 | R-072 |
| KP-037 | n/a (the info card shows name, date and resolution only, no model name) |
| KP-039, KP-040, KP-043 | R-050 |
| KP-041 | R-042 |
| KP-042 | n/a (no free trial in the spec) |
| KP-044 | R-040 |
| KP-045, KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (no new tool or tool name; panels inside an existing editor) |
| KP-046 | n/a (no route of its own) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor in the panel) |
| KP-049 | n/a (not a MyEdit Agent skill) |
| KP-050, KP-056 | R-068 |
| KP-051, KP-058 | R-069 |
| KP-052, KP-053 | R-070 |
| KP-054, KP-055, KP-057 | n/a (the spec does not say Photo Editor is a Light Mode page) |
| KP-059 | n/a (a dropdown, not category chips) |
| KP-060 | n/a (no time codes) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft, REQ-001) |
| KP-064 | n/a (this table runs in Chrome only, run-web.md) |
| KP-066 | n/a (AI Generate makes an image, not a project) |
| KP-069 | n/a (no import in the panel) |
| KP-070 | Q-5 (the download name is not specified) |
