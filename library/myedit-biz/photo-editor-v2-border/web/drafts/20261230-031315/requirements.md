# Photo Editor V2: Border — requirements (web)
Spec: kc-photo-editor-v2-border-20261230-d049e62.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/photo-editor-v2-border.md`, version d049e62, PM Erin Chiu, updated 2026-12-09, ready_for_rd,
Jira MB-501, read with get_document on 2026-12-30). A text spec: no boards, no OCR, no arrows. Its Figma links (the
MyEdit 「(施工中)Photo Editor V2: Border」 page, PM Spec, User Flow v2, Components) are not read in this run and are not
owed (REQ-001); the spec itself says the MyEdit Design is a behaviour reference only and the MyEdit Biz Design is not
attached yet (Design status pending, UI Owner Mini).

**The rows wait for the build.** RD has only just started (MB-501). The test site https://business-demo.myedit.online
has no build with this feature yet, so no row can run until QA confirms a build carries it; every row's Precondition
starts 「The test site runs a build with this feature (confirmed by QA)」.

Tags: [KC:flow] spec › User Flow, [KC:scope] › 適用範圍, [KC:open] › 開啟與關閉面板, [KC:panel] › 面板項目,
[KC:rules] › 設定與記憶規則, [KC:output] › Output Format, [KC:input] › Input Format; [Req: REQ-…] the request ledger.
Every row is PM-only (coverage pass 7: no MyEdit Biz Design frame yet). On-screen strings are quoted only where the
spec gives them; colours, icons and layout are not judged until the Biz Design arrives (Q-1).
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo. MUI: not part of this draft (REQ-001).

## Toolbar, entry and panel
- R-001 [KC:flow] With a Photo selected, the toolbar reads 「Replace」, 「AI Tools」, 「Enhance」, 「Text Lift」, 「Cutout」, 「Crop/Rotate」, 「Mask」, 「Border」, 「Corner」, 「Adjust」, 「Drop Shadow」, 「Opacity」, 「Flip」, 「Order」 in this order: 「Border」 directly after 「Mask」 and before 「Corner」.
- R-002 [KC:flow; KC:open] Clicking 「Border」 opens the Border panel on the left, and the toolbar's 「Border」 shows as selected.
- R-003 [KC:flow] The Border panel's settings are 「Color」, 「Thickness」, 「Blur」 and 「Opacity」; the border has one type only (Outline): the panel offers no other border type.
- R-004 [KC:flow] Every Border change shows live on the canvas (Viewer).
- R-005 [KC:scope] Border is on the shared image toolbar of Photo Editor V2, AI Product Post and Design from Scratch (Marketplace Design) (PM 2026-12-04).
- R-006 [KC:scope] Only ordinary images take a border: the canvas background (an image) and a colour block (色塊) get no Border (PM 2026-11-10) (Q-5).
- R-042 [KC:flow; KC:rules] The border is drawn the Engine's current Photo-border way and need not look like a Shape Outline — NOT TESTABLE: no reference look is given; R-035 checks the stated position.

## First open and defaults
- R-007 [KC:open] The first click on 「Border」 for a Photo applies the default border at once: white, Thickness 3, Blur 0, Opacity 100; the Photo shows the border immediately.
- R-008 [KC:input] The defaults are Color white, 「Thickness」 3, 「Blur」 0, 「Opacity」 100, and the panel shows them after the first open.

## Closing the panel
- R-009 [KC:open] Clicking 「X」 at the panel's top right closes the Border panel: the left side returns to the panel shown before Border was opened, the Photo stays selected and the toolbar still shows the Photo tools.
- R-010 [KC:open] Clicking an empty area of the screen closes the Border panel and the left side returns to the panel shown before Border was opened (as Photo Editor does today); whether the Photo stays selected depends on where the click lands (not asserted).
- R-011 [KC:open] With the panel open, selecting another Photo closes the Border panel and returns to the earlier panel; the newly selected Photo does not get the default border (PM 2026-11-10).
- R-012 [KC:open] With the panel open, clicking the toolbar's 「Border」 again closes the panel, as Shape's Outline side panel does (PM 2026-11-10).

## Color menu
- R-013 [KC:panel] Clicking the 「Color」 swatch opens the colour menu, holding a Recently Used group and the Default palette.
- R-014 [KC:panel] Clicking outside the colour menu collapses it; the collapsed swatch shows the colour now applied.
- R-015 [KC:panel] The first cell of Recently Used, 「+」, opens the Color picker, where a colour can be picked by dragging or by typing a HEX value.
- R-016 [KC:panel] After 「+」, Recently Used lists the recently used colours, the newest first, at most 5.
- R-017 [KC:panel] Recently Used is shared with Shape 「Outline」: a colour used in either place shows in both (PM 2026-11-10).
- R-018 [KC:panel] Clicking a colour swatch moves that colour to the front of Recently Used; clicking a colour inside Recently Used only selects it and does not change the order (PM 2026-11-10) (Q-10).
- R-019 [KC:panel] The Default palette is the same as Shape 「Outline」's; 「None」 is its first cell; the colour now applied shows as selected.
- R-020 [KC:panel] When the window becomes narrower, the colour dropdown collapses by itself (as Biz's Shape Outline) (Q-9).
- R-021 [KC:rules] Choosing a colour (Default palette, Recently Used or Color picker) applies it to the Photo at once and adds it to Recently Used (shared with Shape Outline); a custom colour becomes the first of Recently Used.

## Thickness, Blur and Opacity
- R-022 [KC:panel] 「Thickness」, 「Blur」 and 「Opacity」 each have a slider and a number box, set by dragging or by typing; with Color 「None」 they still show and can be changed.
- R-023 [KC:input] 「Thickness」 ranges 0–10, 「Blur」 0–100, 「Opacity」 0–100; every value is an integer and no decimals are shown (as Biz's Shape Outline, PM 2026-12-04) (Q-2, Q-4).
- R-024 [KC:input] A typed value above the range becomes the maximum (as the existing behaviour) (Q-2).

## None and remembered values
- R-025 [KC:rules] Choosing 「None」 removes the Photo's border; 「Thickness」, 「Blur」 and 「Opacity」 keep their values, still show and are not disabled.
- R-026 [KC:rules] Changing 「Thickness」, 「Blur」 or 「Opacity」 while Color is 「None」 only remembers the values: the colour stays 「None」 and the Photo shows no border.
- R-027 [KC:rules] Choosing a colour after 「None」 draws the border with the values this Photo remembers, including those changed while it was 「None」.
- R-028 [KC:rules] Each Photo remembers its own settings (「None」 included); Photos do not affect each other.
- R-029 [KC:rules] Clicking 「Border」 again on a Photo whose colour is 「None」 keeps 「None」 and does not apply the default border again; the values show as last set.

## Border with other photo tools
- R-030 [KC:rules] A Photo that went through Cutout can still take a border (as Promeo), drawn along its shape.
- R-031 [KC:rules] On a Photo with a Mask, the border follows the Mask shape, not the original rectangle (PM 2026-11-10).
- R-032 [KC:rules] Replacing the image with 「Replace」 keeps this Photo's border settings (PM 2026-11-10).
- R-033 [KC:rules] An AI Tools result (AI Replace, Enhance and the like) made with Done keeps this Photo's border settings (PM 2026-11-10) (Q-11).
- R-034 [KC:rules] With Drop Shadow also applied, the shadow includes the border (as a Shape's Outline + Drop Shadow) (PM 2026-11-10).
- R-035 [KC:rules] The border is drawn all round the outside of the photo and does not cover the photo's content; on a masked or cut-out photo it follows the shape (PM 2026-11-11).
- R-036 [KC:rules] Resizing the photo keeps the border thickness fixed (PM 2026-11-11) (Q-12).

## Layers, copies, project and export
- R-037 [KC:output] The Layer panel thumbnail shows the photo with its border.
- R-038 [KC:output] A Duplicate of the Photo has the same border settings.
- R-039 [KC:output] A Copy & Paste of the Photo has the same border settings.
- R-040 [KC:output] Saving the project and opening it again keeps the border settings, 「None」 and the remembered values included.
- R-041 [KC:output] The exported image shows the border.

## Open questions
- Q-1 (Design) No MyEdit Biz Design is attached yet (Design status pending); the spec takes behaviour from the MyEdit Design and the panel's look from Biz's current Shape Outline panel, but colours, icons, group headings and layout are not given for Biz. Assumption: rows check the setting names the spec gives (「Color」, 「Thickness」, 「Blur」, 「Opacity」, 「None」, 「+」, 「X」) and the behaviour, compare the panel with the Shape Outline panel, and judge no colour, icon or heading text. R-003, R-019, TC-002, TC-022.
- Q-2 (PM) Typed values the spec does not cover. It says a value above the range becomes the maximum and every value is an integer, but not what a value below 0 (e.g. -1) or a decimal (e.g. 2.5) becomes. Assumption: none; TC-031 records what each box shows and the canvas does, and any outcome is recorded as a Fail (question) for PM. R-023, R-024, TC-031.
- Q-3 (PM) Undo and Redo. The spec gives no Undo / Redo rule for Border (the first open applying the default border, a colour change, 「None」, a slider drag, a typed value). Assumption: none; TC-045 records what one Undo and one Redo do after each, and any outcome is recorded as a Fail (question) for PM. R-007, R-021, R-025, TC-045.
- Q-4 (PM) Thickness 0 with a colour chosen. The range is 0–10 (PM 2026-12-04), while a Knowledge Center question (#5045759e2628, 2026-11-06) proposed a minimum above 0 so that an applied border is always visible. What should the canvas and the colour show at Thickness 0? Assumption: 0 can be set and the colour stays chosen (not 「None」); TC-024 records whether any border shows at 0. R-023, TC-024.
- Q-5 (PM) Which objects are 「色塊」 (colour block) and the 「畫布背景（圖片）」? Assumption: a background set to an image and a background set to a colour, each selected on the canvas, show no 「Border」 in their toolbar. R-006, TC-003, TC-004.
- Q-6 (PM) Live preview while dragging. The spec says every change shows live on the Viewer but gives no allowed delay. Assumption: no visible lag; the border on the canvas keeps up with the knob during the drag. R-004, TC-007.
- Q-7 (PM) The Photo's own 「Opacity」 tool and the border. The spec does not say whether the Photo's 「Opacity」 (toolbar) also fades its border. Assumption: none; TC-046 records it, and any outcome is recorded as a Fail (question) for PM. R-001, TC-046.
- Q-8 (PM) Border with 「Crop/Rotate」 and 「Corner」. The spec states Mask and Cutout (the border follows the shape) but not what the border does while in Crop/Rotate, after a crop, or with rounded corners from 「Corner」. Assumption: none; TC-047 and TC-048 record it, and any outcome is recorded as a Fail (question) for PM. R-035, TC-047, TC-048.
- Q-9 (Design) The colour dropdown collapses 「when the window becomes narrower」: at what width, and does any narrowing collapse it? Assumption: narrowing the window from 1440 to 1024 px wide with the menu open collapses it. R-020, TC-023.
- Q-10 (PM) Recently Used order. 「點色票時該色移到最前面」 does not say which swatches count (the Default palette, the Color picker) or whether 「None」 enters Recently Used. Assumption: clicking a Default palette colour that is already in Recently Used moves it to the front; whether 「None」 is added is recorded, not judged. R-018, TC-018, TC-032.
- Q-11 (PM) Which 「Enhance」 does R-033 mean: the toolbar's own 「Enhance」, an item inside 「AI Tools」, or both? Assumption: both keep the border; TC-042 checks the toolbar 「Enhance」 and TC-041 an 「AI Tools」 result (AI Replace). R-033, TC-041, TC-042.
- Q-12 (PM) 「縮放時的邊框粗細固定不變」: resizing the photo object, zooming the canvas view, or both? Assumption: resizing the photo with its corner handle keeps the border the same on-screen thickness; TC-044 also records canvas zoom. R-036, TC-044.

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft: every requirement above (Precondition line, no MUI, Open questions for what the spec leaves open) |

### Domain rules
- None apply: `knowledge.md` lists 0 entries for myedit-biz/photo-editor-v2-border (no CyberLink or MyEdit Biz knowledge entries yet).

### Knowledge Center (standing input 7)
Source log: `knowledge-center.md` and `mcp-checkpoints.md` in this draft. The spec is PM-approved (ready_for_rd); the
code-derived Shape Outline and Editing Service documents are context only (they shaped Q-3, Q-4, Q-7, Q-8), never an
expected result. `list_ebugs` was refused in this session: agent-registered tickets were not checked.

### Job states

| Job | Start / processing | Done | Failure | Leave and return |
|---|---|---|---|---|
| AI Tools result (AI Replace) on a bordered photo | TC-041 | TC-041 | n/a (AI Replace failures belong to that tool; the spec names none here) | n/a (spec silent) |
| Enhance on a bordered photo | TC-042 | TC-042 | n/a (Enhance failures belong to that tool; the spec names none here) | n/a (spec silent) |
| Export of a bordered photo | TC-054 | TC-054, TC-057, TC-060 | n/a (export failure is the export feature's) | TC-052, TC-053 (project reopened) |

### Error classes

| Job | Error copy and refund |
|---|---|
| Border settings | n/a (local edits: the spec names no error, no credit and no server job) |

### Exit × stage

| Stage | 「X」 | Empty area | Another Photo | 「Border」 again |
|---|---|---|---|---|
| Panel open, a colour applied | TC-008 | TC-009 | TC-010 | TC-011 |
| Panel open, Color 「None」 | TC-035 | n/a (one close rule for every state, R-010; TC-009 checks it) | TC-037 | n/a (one close rule for every state, R-012; TC-011 checks it) |
| Colour menu open | n/a (a click outside the menu collapses it first, R-014: TC-013) | TC-013 | n/a (a click outside the menu collapses it first: TC-013) | n/a (a click outside the menu collapses it first: TC-013) |
| Color picker open | n/a (spec silent on closing the picker; TC-016 closes it with Enter after typing HEX) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-017 | Recently Used is one shared history with Shape Outline | Picking a colour in one panel and opening the other panel's colour menu | TC-020, TC-021 |
| R-026 | Values changed under 「None」 are remembered though nothing shows | Choosing a colour afterwards: the border is drawn with the changed values | TC-033, TC-034 |
| R-028 | Settings are stored per Photo | Switching between two Photos and reopening each panel | TC-036, TC-037 |
| R-040 | 「None」 and the remembered values are saved with the project | Reopening the project, then choosing a colour on the 「None」 Photo | TC-053 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | Photo Editor V2 (primary) | TC-001 – TC-054 |
| R-005 | AI Product Post | TC-055, TC-056, TC-057 |
| R-005 | Design from Scratch (Marketplace Design) | TC-058, TC-059, TC-060 |
| R-006 | canvas background image | TC-003 |
| R-006 | colour block | TC-004 |
| R-021 | colour from the Default palette | TC-014 |
| R-021 | colour from Recently Used | TC-017 |
| R-021 | colour from the Color picker by dragging | TC-015 |
| R-021 | colour from the Color picker by HEX | TC-016 |
| R-023 | Thickness at 0 and 10 | TC-024 |
| R-023 | Blur at 0 and 100 | TC-025 |
| R-023 | Opacity at 0 and 100 | TC-026 |
| R-024 | Thickness above 10 | TC-028 |
| R-024 | Blur above 100 | TC-029 |
| R-024 | Opacity above 100 | TC-030 |
| R-033 | AI Tools › AI Replace | TC-041 |
| R-033 | 「Enhance」 | TC-042 |
| R-035 | plain photo | TC-006 |
| R-035 | masked photo | TC-039 |
| R-035 | cut-out photo | TC-038 |
| R-038 | Duplicate | TC-050 |
| R-039 | Copy & Paste | TC-051 |

### Entry points
`entry-points.ts myedit-biz` has no toolbar sheet (product.json has no `entry_points.sheet_id`); the entries come from
the spec's 適用範圍 (PM 2026-12-04):
- primary: Photo Editor V2 › select an ordinary Photo › toolbar 「Border」 (spec User Flow) — Sections 「Toolbar, entry and panel」 to 「Layers, copies, project and export」.
- AI Product Post › its editing canvas › select an ordinary Photo › 「Border」 (spec 適用範圍) — Section 「Entry › AI Product Post」 (UI pass).
- Design from Scratch (Marketplace Design) › select an ordinary Photo › 「Border」 (spec 適用範圍) — Section 「Entry › Design from Scratch」 (UI pass).
The spec says the three share one image toolbar, so the UI passes assert the primary behaviour (pass 12, *When the spec is silent*).

### Controls (pass 11)
A text spec has no `inventory.json`; every control the spec names is traced by hand:
- Toolbar 「Border」: TC-002 (open), TC-011 (close); toolbar order: TC-001.
- Panel 「X」: TC-008; empty-area close: TC-009.
- 「Color」 swatch: TC-012; click outside the menu: TC-013; Default palette colour: TC-014; 「None」: TC-032; Recently Used colour: TC-017; 「+」 and the Color picker drag: TC-015; HEX box: TC-016 (dismissed by Enter).
- 「Thickness」, 「Blur」, 「Opacity」 sliders: TC-024, TC-025, TC-026; number boxes: TC-027 – TC-031 (dismissed by Enter).
- Other entries: every control once in TC-056 and TC-059.
- Not this feature's: the other toolbar tools except where a row uses them (Cutout, Mask, Replace, AI Tools, Enhance, Drop Shadow, Opacity, Crop/Rotate, Corner), the Layer panel, Export: other features.

### Build checks
- None yet: no build or TR RD Note exists for MB-501; read it when the build is posted (standing input 3).
