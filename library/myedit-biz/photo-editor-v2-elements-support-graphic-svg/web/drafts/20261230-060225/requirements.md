# Photo Editor V2: Elements support Graphic (SVG) — requirements (web)
Spec: kc-photo-editor-v2-elements-support-graphic-svg-20261230-610189d.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/photo-editor-v2-elements-support-graphic-svg.md`, PM Erin Chiu, ready_for_rd, updated 2026-12-09,
Jira MB-502, moved from the MyEdit spec on 2026-12-04; version 610189d015b85d6c353fd3526fd48c5a3565d851, read straight
from the Knowledge Center on 2026-12-30). Text spec set `specs/2026-12-30`, no PDF, no Figma read.

**The rows wait for the build.** RD has only just started (PR not merged on 2026-12-28); the test site
https://business-demo.myedit.online has no build with this feature yet. Every row's Precondition begins with "The test
site runs a build with this feature (confirmed by QA)" (REQ-001), and nothing here has been seen on the site.

Tags: [KC] the KC spec (board `kc-spec`, one line per table row, `specs/2026-12-30/extracted/boards/kc-spec.md`);
[Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: the spec says no MyEdit Biz Design is attached yet and the MyEdit Figma it links is for behaviour only
(colours, icons and layout do not apply to Biz). Every row is therefore PM-only (Notes 「PM-only: no Design frame yet」,
coverage pass 7) and quotes only strings the spec gives (Q-1). The Figma PM board the spec links is not read in this
run and not owed (REQ-001).
"As Stickers" rules: where the spec says a Graphics behaviour is the same as Stickers (layout, search, no-result text,
default size, toolbar controls, small menu, upgrade prompt, Recently Used rules), the row checks it against the
Stickers tab of the same build, side by side, because the spec gives no value of its own.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo (https://business-demo.myedit.online) unless a row says
otherwise. Primary entry: Photo Editor V2; AI Product Post and Design from Scratch get a UI pass each (pass 12).
MUI: not part of this draft (REQ-002).

## Scope
- R-001 [KC 適用範圍] Photo Editor V2, AI Product Post and Design from Scratch (Marketplace Design) share one Elements panel: the Graphics tab, the Shapes sub-tabs, adding a graphic and its Graphic Color toolbar work the same in all three.
- R-002 [KC 適用範圍; Goal] MyEdit Biz has no mobile version of this feature. — NOT TESTABLE: a scope statement; this is the desktop Chrome table and the spec states nothing a phone would show.

## Elements tabs
- R-003 [KC Elements 選單架構] The Elements tabs are 「Stickers」, 「Graphics」 and 「Shapes」; 「Color Board」 is no longer a tab of its own (Q-4 for the order).
- R-004 [KC Elements 選單架構] The 「Stickers」 tab keeps its current content.
- R-005 [KC Elements 選單架構] Inside 「Shapes」, sub-tabs 「Basic Shapes」 and 「Color Board」 switch between the two (Q-4 for which opens first).
- R-006 [KC Elements 選單架構] The 「Basic Shapes」 sub-tab keeps the current Shapes content.
- R-007 [KC Elements 選單架構] The 「Color Board」 sub-tab keeps the current Color Board content.

## Graphics tab
- R-008 [KC Graphics tab 版面] The 「Graphics」 tab has the same layout as the 「Stickers」 tab.
- R-009 [KC Graphics tab 分類; Input Format 素材] Graphics categories are shown as cover cards, each with 9 graphic thumbnails and the category name.
- R-010 [KC Graphics tab 分類] Clicking a cover card opens that category's full list (second level).
- R-011 [KC Graphics tab 分類] The back button at the top left of a category's full list returns to 「Graphics」.
- R-012 [KC Graphics tab 排序; Input Format 分類] Category names and category order follow CMS, as the API returns them; nothing is fixed in the front end, and Biz shows the same CMS data as MyEdit (demo API https://genesis-test.cyberlink.com/service/MyEdit/All/All/Web/SVG_content/contents?lang=en_US&contentVer=1.0&sindex=1&eindex=1000) (Q-2).
- R-013 [KC Graphics tab 排序; Input Format 素材] The graphics of a category and their order follow CMS: the cover card's 9 thumbnails, the category list order and each category's full list order.

## Graphics search
- R-014 [KC Graphics tab 搜尋; Input Format 搜尋關鍵字] Search matches each graphic's search keyword defined in CMS.
- R-015 [KC Graphics tab 搜尋] Search runs only on Enter or a click on the search icon, as in Stickers.
- R-016 [KC Graphics tab 搜尋] A search with no match shows the same fixed text as a Stickers search with no match.

## Paid graphics and plans
- R-017 [KC Graphics tab Premium 標示; Input Format Free／Paid; Pricing] The Premium mark shows on a graphic's thumbnail according to its CMS Free / Paid setting: a paid graphic shows it to anyone who is not Biz Pro; a free graphic shows none.
- R-018 [KC Pricing 付費 Graphic] A signed-in user without Biz Pro who clicks a paid graphic gets the upgrade prompt (as Biz Stickers) and nothing is added to the canvas.
- R-019 [KC Pricing 付費 Graphic] A signed-in user without Biz Pro who drags a paid graphic onto the canvas gets the upgrade prompt and nothing is added.
- R-020 [KC Pricing 付費 Graphic] A signed-out user who clicks or drags a paid graphic is asked to sign in first (as Biz Stickers), and nothing is added.
- R-021 [KC Pricing 付費 Graphic] A Biz Pro user sees no Premium mark on paid graphics and adds them like any graphic.

## Recently Used (Graphics)
- R-022 [KC Graphics tab Recently Used] A graphic once added appears in 「Recently Used」 at the top of 「Graphics」.
- R-023 [KC Graphics tab Recently Used] With no graphic added yet, the 「Recently Used」 section is not shown.
- R-024 [KC Graphics tab Recently Used] 「See All」 opens the full Recently Used list.
- R-025 [KC Graphics tab Recently Used] The Graphics Recently Used order, how long it is kept and its maximum count are the same as the existing Photo Editor Recently Used (Q-9).
- R-026 [KC Graphics tab Recently Used] Graphics and Stickers keep their own Recently Used lists: a graphic never appears in the Stickers list, a sticker never in the Graphics list.

## CMS failure
- R-027 [KC Graphics tab CMS 載入失敗] When the CMS fails to load, 「Graphics」 shows only Recently Used and the search, and the screen is not blocked (as Stickers).

## Add to canvas
- R-028 [KC 加入畫布 點選素材] Clicking a graphic adds it at the centre of the canvas, selected.
- R-029 [KC 加入畫布 拖曳素材] Dragging a graphic onto the canvas adds it where it is dropped.
- R-030 [KC 加入畫布 預設大小] A graphic is added at the same default size as a sticker.

## Graphic toolbar
- R-031 [KC 加入畫布 工具列] With a graphic selected, the toolbar shows 「Graphic Color」, 「Opacity」, 「Flip」 and 「Order」, in that order.
- R-032 [KC 加入畫布 工具列] The graphic toolbar offers no 「Border」 and no 「Shadow」.
- R-033 [KC 加入畫布 工具列] 「Opacity」 works on a graphic as it does on a sticker.
- R-034 [KC 加入畫布 工具列] 「Flip」 works on a graphic as it does on a sticker.
- R-035 [KC 加入畫布 工具列] 「Order」 works on a graphic as it does on a sticker.
- R-036 [KC 加入畫布 畫布上的小選單] The small menu on the canvas for a graphic is the same as for a sticker.

## Graphic Color
- R-037 [KC Graphic Color 色塊] 「Graphic Color」 shows one swatch per colour of the graphic, at most 5; one swatch stands for every region of the graphic in that colour.
- R-038 [KC Graphic Color 色塊] A graphic of more than 5 colours is not handled by the front end. — NOT TESTABLE: CMS keeps every graphic to 5 colours or fewer when it is listed, so no such graphic reaches the site.
- R-039 [KC Graphic Color 色塊] Hovering a swatch shows the tooltip 「Change color of graphics」.
- R-040 [KC 點選色塊] Clicking a swatch shows it selected and switches the left side to the second level 「Graphic Colors」, with 「Recently Used」 (including the add-colour cell that opens the colour picker) and 「Default」 (Q-3).
- R-041 [KC 點選色塊] When the swatch's current colour is in 「Default」, that colour is shown selected there.
- R-042 [KC 點選色塊] When the current colour is not in 「Default」 (for example the graphic's original colour), no colour is selected in the panel and only the toolbar swatch shows the colour.
- R-043 [KC 面板開著時點另一個色塊] With 「Graphic Colors」 open, clicking another swatch switches the panel to editing that swatch.
- R-044 [KC 關閉面板] Clicking 「X」 closes 「Graphic Colors」 and returns the left side to what it showed before the panel opened.
- R-045 [KC 關閉面板] Deselecting the graphic also closes 「Graphic Colors」 (Q-7 for selecting another graphic).
- R-046 [KC 點選顏色] Clicking a colour applies it at once to every region of the graphic that the swatch stands for.
- R-047 [KC 點選顏色] After the click the selection in the panel moves to the new colour.
- R-048 [KC 點選顏色] The toolbar swatch updates to the new colour.
- R-049 [KC 點選顏色] An applied colour is added to the 「Recently Used」 of 「Graphic Colors」: at most 5 colours shown, the most recently used first (Q-8).
- R-050 [KC 點選顏色] The 「Graphic Colors」 Recently Used is a list of its own: colours applied to a graphic do not appear in the Recently Used of Shape fill, Outline / Border, text colour or background colour, and theirs do not appear in it.
- R-051 [KC 點選顏色] The first cell 「+」 of 「Recently Used」 opens the colour picker (Q-6).
- R-052 [KC 改成與另一色塊同色] When one swatch is changed to the same colour as another, the two swatches stay separate and each can still be changed on its own.

## Undo, layers, save and export
- R-053 [KC 其他規則 變色範圍] Every Graphic from CMS supports colour change.
- R-054 [KC 其他規則 Undo／Redo] Each colour applied is one Undo / Redo step.
- R-055 [KC 其他規則 反映位置] The layer thumbnail shows the changed colours.
- R-056 [KC 其他規則 反映位置] A project saved and opened again shows the changed colours.
- R-057 [KC 其他規則 反映位置] The exported image shows the changed colours.

## Open questions
- Q-1 There is no MyEdit Biz Design for this feature: the spec (2026-12-09) says the Biz Design is not attached yet and the MyEdit Figma is for behaviour only (colours, icons and layout do not apply), while the Knowledge Center's spec list shows the Design as 「已完成（UI Owner：Mini），已與 RD Tune」. Which Biz Design is the reference for the look, icons and any on-screen text the spec does not give? Assumption: the rows quote only the spec's own strings and judge no look; they are checked again when a Biz Design is attached (coverage pass 7). Ask PM / Design. All rows; TC-001, TC-034.
- Q-2 Where the Graphics come from on Biz: the spec says Biz shows the same CMS data as MyEdit and names a MyEdit demo API (`…/MyEdit/All/All/Web/SVG_content/…`); RD's implementation note (2026-12-28) reads the CMS of product MyEditBiz, which held no SVG graphics on test or production that day, so the Graphics tab would be empty. Assumption: the Graphics tab lists the categories and graphics of the spec's API, in its order; an empty Graphics tab is recorded as a Fail (question). Ask PM / RD. R-012, R-013; TC-008.
- Q-3 The panel title: the spec names the second level 「Graphic Colors」; RD's implementation note titles the panel "Color Options", after the Biz Shape fill panel. Assumption: the panel reads 「Graphic Colors」 as the spec says; another title is recorded as a Fail (question). Ask PM / Design. R-040; TC-034.
- Q-4 The spec lists the tabs as Stickers, Graphics, Shapes, and the Shapes sub-tabs as Basic Shapes / Color Board, but says neither that this is the order on screen nor which sub-tab opens first. Assumption: tabs in the order Stickers, Graphics, Shapes; sub-tabs Basic Shapes, Color Board, with Basic Shapes open first; any other order or default is recorded for PM, not failed. Ask PM. R-003, R-005; TC-001, TC-003.
- Q-5 The sign-in rule is stated only for paid graphics. What happens when a signed-out user clicks or drags a free graphic is not stated. Assumption: none; the row records whether the graphic is added or sign-in is asked, and the outcome goes to PM as a Fail (question), not a pass. Ask PM. R-017; TC-059.
- Q-6 Colours chosen in the colour picker (opened by 「+」): the spec says each colour applied is one Undo step, but not whether moving through the picker applies colours step by step or once when the picker closes, nor when such a colour enters Recently Used. Assumption: one Undo step and one Recently Used entry per colour the user ends on; what the app does is recorded. Ask PM. R-051, R-054; TC-042.
- Q-7 With 「Graphic Colors」 open, selecting a different graphic on the canvas (not deselecting) is not stated: does the panel close, stay on the old graphic, or switch to the new graphic's swatch? Assumption: none; the row records what happens and the outcome goes to PM as a Fail (question). Ask PM. R-045; TC-047.
- Q-8 The 「Graphic Colors」 Recently Used: the spec makes it its own list but does not say whether it is shared by all graphics, kept after a page reload, or shared between the three tools. Assumption: one list for all graphics, kept after a reload, the same in the three tools; what the app does is recorded. Ask PM. R-049; TC-046.
- Q-9 「排序、保存與數量上限同既有 Photo Editor」 gives no number and no reference list. Assumption: the reference is the Stickers Recently Used of the same build (order, kept after reload, maximum count), compared side by side. Ask PM. R-025; TC-013, TC-014, TC-015.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. No product rule beyond the spec sets an Expected Result;
RD's implementation note and the code-derived documents only show where the spec leaves a gap or disagrees (Q-2, Q-3,
Q-6). Spec status ready_for_rd.

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries exist) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (all requirements); the build note at the top; every row's Precondition |
| REQ-002 | MUI not part of this draft: no MUI section (update-plan › Not added) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Load Graphics categories (CMS) | n/a (spec silent) | TC-006, TC-007, TC-008 | TC-022 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice stated) |
| Search Graphics | n/a (spec silent) | TC-019, TC-020 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-021 |
| Add a graphic to the canvas | n/a (spec silent) | TC-023, TC-024 | n/a (spec silent) | n/a (spec silent) | n/a (instant) | n/a (spec silent) | n/a (no notice stated) |
| Apply a colour | n/a (instant) | TC-036 | n/a (spec silent) | n/a (spec silent) | n/a (instant) | n/a (instant) | n/a (no notice stated) |
| Save and reopen the project | n/a (spec silent) | TC-050 | n/a (spec silent) | n/a (spec silent) | TC-050 | n/a (spec silent) | n/a (spec silent) |
| Export | n/a (spec silent) | TC-051 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure cases it states.

| Job | CMS load failure | No search match |
|---|---|---|
| Load Graphics categories (CMS) | TC-022 | n/a (not a search) |
| Search Graphics | n/a (spec silent) | TC-021 |

### Exit × stage
Coverage pass 8: every panel or list the feature opens × every way out the spec states.

| Stage | X or back | Deselect the graphic | Esc or click outside |
|---|---|---|---|
| Graphic Colors panel | TC-039 | TC-040 | n/a (spec silent) |
| Category full list | TC-010 | n/a (no graphic involved) | n/a (spec silent) |
| Recently Used full list (See All) | n/a (spec silent: no way back stated) | n/a (no graphic involved) | n/a (spec silent) |
| Colour picker | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Upgrade prompt | n/a (as Biz Stickers, not stated) | n/a (no graphic added) | n/a (spec silent) |
| Sign-in prompt | n/a (as Biz Stickers, not stated) | n/a (no graphic added) | n/a (spec silent) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-012 | category names and order come from CMS, the same data as MyEdit | the spec's API response (en_US) opened in Chrome beside the Graphics tab | TC-008 |
| R-013 | graphic order comes from CMS | the API response's order beside the category's full list | TC-008, TC-009 |
| R-014 | search matches the CMS keyword, not the visible name | a keyword taken from the API response that is not part of the graphic's name | TC-019 |
| R-017 | the Premium mark follows the CMS Free / Paid flag | the flag of a few graphics in the API response beside their thumbnails | TC-052 |
| R-026 | the two Recently Used lists are kept apart | both lists read after adding one sticker and one graphic | TC-017 |
| R-027 | a CMS failure | the CMS request blocked in Chrome DevTools (Network › Block request URL) before the editor opens | TC-022 |
| R-050 | the colour history is a separate list | the Recently Used of Shape fill, Outline, text colour and background colour opened after applying graphic colours | TC-043 |
| R-056 | the colours are kept in the saved project | the project closed and opened again from its saved copy | TC-050 |

### Variants
Coverage pass 10: one line per plan the rule names (Plan is the only setting, so no Combinations grid); colour counts
and entries are listed for reading only.

| Requirement | Variant | Rows |
|---|---|---|
| R-017 | Plan=Signed out | TC-055 |
| R-017 | Plan=Free | TC-052 |
| R-017 | Plan=Pro | TC-058 |
| R-021 | Plan=Pro | TC-058 |
| R-021 | Plan=Free | TC-052 |
| R-037 | a graphic of 5 colours | TC-031 |
| R-037 | a graphic of 1 colour | TC-032 |
| R-001 | Photo Editor V2 (primary entry) | TC-001 |
| R-001 | AI Product Post | TC-061, TC-062 |
| R-001 | Design from Scratch | TC-063, TC-064 |

### Entry points
Coverage pass 12: the full table runs from Photo Editor V2; each other tool that shares the Elements panel gets a UI
pass in its own Section (the Graphics tab, one graphic added and recoloured, the Shapes sub-tabs).

| Entry | Section | Rows |
|---|---|---|
| Photo Editor V2 | all other Sections | TC-001 – TC-060 |
| AI Product Post | Entry: AI Product Post | TC-061, TC-062 |
| Design from Scratch (Marketplace Design) | Entry: Design from Scratch | TC-063, TC-064 |

### Flow arrows walked by existing rows
None: the spec set is text and draws no arrows (`arrows.json` is empty).
