# Photo Editor V2: Title Template — requirements (web)
Spec: kc-photo-editor-v2-title-template-20261230-2418b0c.md — the Knowledge Center spec
`myedit/features/photo-editor-v2-title-template.md` (PM Erin Chiu, ready_for_rd, updated 2026-12-28, version 2418b0c,
Jira ME-585), read straight from the Knowledge Center with its three answered questions (REQ-001).

**The rows wait for the build.** RD has only just started; https://demo.myedit.online has no build with this feature yet.
Every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」; nothing here has been
seen on a site.

Tags: [KC: <heading>] a section of the spec (its Chinese heading), with (Step n) where the spec cites its User Flow step;
[KC#<id>] one of its answered questions; [KB: KP-…] product domain knowledge (standing input 6); [Req: REQ-…] the
request ledger. Source log: `knowledge-center.md`, `mcp-checkpoints.md`.
Figma: the spec's PM spec, User Flow (Steps 1–15) and Design links are not read in this run, by instruction; rows quote
only the strings the text spec gives (「Promotion」, 「Sale」, 「Rotate」, toolbar and menu item names). The text spec is
the only source, so no Design/PM conflict rule applies.
Platform: web, desktop Chrome at 1440 × 900 on demo (en) unless a row says otherwise. "Combo template" below means a
combo Title Template (組合型 Title Template): a pre-designed text + Graphic shape. "Element" means its text or its
Graphic shape. A plain text template (Basic, Daily, Simple) is "an existing text template".
Primary entry: Photo Editor V2; AI Magic Designer and Create from Scratch share the feature and get their own UI pass
(*Entry points*).

## Scope and template data
- R-001 [KC: 適用範圍] A combo template is a pre-designed 「text + Graphic shape」; added to the canvas it is one object with one layer.
- R-002 [KC: 適用範圍 (PM 2026-12-08)] Existing text templates (Basic, Daily, Simple) keep today's selection behaviour; the two-level selection of this spec applies only to combo templates.
- R-003 [KC: 適用範圍; KB: KP-044] Photo Editor V2, AI Magic Designer and Create from Scratch share the feature: each shows the combo templates in its Text panel and adds and selects them by the same rules.
- R-004 [KC: CMS 資料 (PM 2026-12-11)] The Photo Editor Text panel newly shows two categories, 「Promotion」 and 「Sale」, which hold the combo templates.
- R-005 [KC: CMS 資料; KC#7497cc24f2af] No combo template appears in the Basic, Daily or Simple category.
- R-006 [KC: 適用範圍, CMS 資料 (PM 2026-12-08, 2026-12-11); KC#a8a966dd7044] Video Editor's Text panel shows neither 「Promotion」 nor 「Sale」 and no combo template.
- R-007 [KC: 適用範圍 (含 Recently Used); KC#a8a966dd7044 RD note] Video Editor's Recently Used lists no combo template, also right after one was added in Photo Editor in the same browser visit.
- R-008 [KC: CMS 資料; KC#7497cc24f2af] A build without this feature (the current live version) reading the same template data shows only Basic, Daily, Simple and Recently Used in the Text panel, and its Recently Used lists templates of those three categories only.
- R-009 [KC: CMS 資料 字幕類功能; KC#7497cc24f2af] Video Editor subtitles, AI Video Storyteller and AI Mini Drama never offer a combo template (a 「Promotion」 or 「Sale」 template) for the user to choose.
- R-010 [KC: CMS 資料 排序] The order of the categories, and of the templates in each category, follows the CMS settings — NOT TESTABLE: the CMS settings are not visible from the site and this table has no CMS access; the rows record the order seen.
- R-011 [KC: CMS 資料] The combo templates use CMS type `mgt` with content version 5.0 — NOT TESTABLE: CMS data setup, not visible in the app.
- R-012 [KC: 適用範圍] MyEdit Biz clones the feature later — NOT TESTABLE: not part of the MyEdit web table.

## Adding a combo template
- R-013 [KC: 新增 Title Template (Step 1)] Clicking a combo template thumbnail in the Text panel adds it to the canvas.
- R-014 [KC: 新增 Title Template] Its default position and size follow today's rule for a text template added from the Text panel.
- R-015 [KC: 新增 Title Template (Step 2)] Once added, the whole template is selected (not an element inside it) and the toolbar shows Opacity, Order.
- R-016 [KC: 新增 Title Template] A new Title Template layer is added and is the selected layer; the Layer panel does not expand it into its elements.
- R-017 [KC: 新增 Title Template 付費範本 (PM 2026-12-08); KB: KP-041] Paid combo templates stay visible to a non-Premium account, and clicking one opens the upgrade dialog; a Premium account adds it like any other (Q-1).
- R-018 [KC: 新增 Title Template Recently Used (PM 2026-12-08)] An added combo template is recorded in the Photo Editor Text panel's Recently Used.

## Hover and selection
- R-019 [KC: Hover 與選取 (Step 3)] With nothing selected, hovering the template shows a hover frame around the whole group and the Move cursor.
- R-020 [KC: Hover 與選取 (Step 3)] With nothing selected, hovering the text or the Graphic shape shows no hover frame for that element.
- R-021 [KC: Hover 與選取 (Step 4)] With nothing selected, a click on the template (its text or its Graphic shape) selects the whole group.
- R-022 [KC: Hover 與選取 (Step 5–6)] With the whole group selected, hovering the group shows the Move cursor.
- R-023 [KC: Hover 與選取 (Step 5–6)] With the whole group selected, hovering the text shows a hover frame around the text while the group selection box stays.
- R-024 [KC: Hover 與選取 (Step 5–6)] With the whole group selected, hovering the Graphic shape shows a hover frame around it while the group selection box stays.
- R-025 [KC: Hover 與選取 (Step 7–8); KB: KP-018] With the whole group selected, clicking the text selects the text.
- R-026 [KC: Hover 與選取 (Step 7–8); KB: KP-018] With the whole group selected, clicking the Graphic shape selects the Graphic shape.
- R-027 [KC: Hover 與選取] While an element is selected, the Layer panel keeps the Title Template layer selected.

## Canvas controls after selection
- R-028 [KC: 選取後的畫布控制項; KB: KP-053] With the whole group selected the canvas shows the group selection box, a Floating menu (Duplicate, Delete, More) and the Rotate button, and none of them covers the toolbar.
- R-029 [KC: 選取後的畫布控制項] Floating menu › Duplicate acts on the whole group: it adds a copy of the whole template (text and Graphic shape).
- R-030 [KC: 選取後的畫布控制項] Floating menu › Delete acts on the whole group: the whole template and its layer are removed.
- R-031 [KC: 選取後的畫布控制項] Floating menu › More acts on the whole group (its items are not listed, Q-3).
- R-032 [KC: 選取後的畫布控制項] The whole group can be moved and scaled as one: the text and the Graphic shape follow together.
- R-033 [KC: 選取後的畫布控制項] With an element selected the canvas shows only that element's selection box and Rotate button: no group selection box and no Floating menu.
- R-034 [KC: 選取後的畫布控制項] A selected element can be moved and scaled on its own; the other element does not move or change size.
- R-035 [KC: 選取後的畫布控制項 移動範圍; KC#a53be8cc2313] An element's move is not limited: it can go anywhere, fully outside the template's original area, and the group selection box grows to enclose every element.
- R-036 [KC#a53be8cc2313 (reason: the user can Undo)] Undo after an element move puts the element back where it was.
- R-037 [KC: 選取後的畫布控制項 (PM 2026-12-08)] With an element selected, the Delete key does nothing.
- R-038 [KC: 選取後的畫布控制項 (PM 2026-12-08)] With an element selected, a right-click does nothing.
- R-039 [KC: 選取後的畫布控制項 (PM 2026-12-08)] With an element selected, Ctrl + C (Windows) or Cmd + C (Mac) does nothing: a following paste adds nothing.

## Editing text
- R-040 [KC: 編輯文字 (Step 9–10)] With nothing selected or the whole group selected, double-clicking the text opens that text for editing with the word under the double-click selected (the spec's example: 「DEAL」).
- R-041 [KC: 編輯文字 (Step 9–10)] In text editing the toolbar switches to the in-template text toolbar (R-054).
- R-042 [KC: 編輯文字 (Step 9–10)] Typing replaces the selected word.
- R-043 [KC: 編輯文字 (PM 2026-12-08); KB: KP-021] When the text gets longer the Graphic shape does not grow, and the text stays visible.

## Rotation
- R-044 [KC: 旋轉 (Step 13); KC: 選取後的畫布控制項] Dragging the whole group's Rotate button rotates the whole group.
- R-045 [KC: 旋轉 (Step 13)] Hovering the whole group's Rotate button shows the 「Rotate」 tooltip.
- R-046 [KC: 旋轉 (Step 13–15)] While a Rotate button is dragged (group, text or Graphic shape) the Rotate button is hidden, only the rotate cursor shows, and the angle shows live at the cursor's bottom right, within -180° to 180°.
- R-047 [KC: 旋轉 (Step 14)] Rotating the text turns only the text; the Graphic shape does not move.
- R-048 [KC: 旋轉 (Step 15)] Rotating the Graphic shape turns only the Graphic shape; the text does not move.

## Deselecting
- R-049 [KC: 取消選取 (Step 11–12)] With the whole group, the text or the Graphic shape selected, clicking an empty part of the canvas deselects: no selection box or control on the canvas, the toolbar returns to its no-object state and no layer is selected.

## Multi-selection
- R-050 [KC: 與其他物件多選] With one element selected, Shift-clicking the other element of the same template leaves the selection unchanged.
- R-051 [KC: 與其他物件多選; multi-select spec] A combo template joins a multi-selection as a whole group, together with text, images and other objects.
- R-052 [KC: 與其他物件多選 (PM 2026-12-08)] Whenever a selection holds a whole combo template (templates only, a template with text, a template with another object) the toolbar shows only Opacity, Order.

## Toolbar
- R-053 [KC: Toolbar] With the whole group selected the toolbar shows Opacity, Order from left to right, acting on the whole group.
- R-054 [KC: Toolbar] With the text selected the toolbar shows, from left to right, Font, Size, Color, Bold, Italics, Underline, Strikethrough, Effect, Direction, Alignment, Spacing, Opacity, and no Bullet Points or Order; each works as in today's Text toolbar.
- R-055 [KC: Toolbar] With the Graphic shape selected the toolbar shows Border, Opacity, Flip from left to right, and no Graphic Color or Order.
- R-056 [KC: Toolbar] The Graphic shape's Border works as today's Border.
- R-057 [KC: Toolbar] Only the whole group has Order: it moves the whole template as one layer.
- R-058 [KC: Toolbar] The text and the Graphic shape each take their own Opacity.
- R-059 [KC: Toolbar] Setting the whole group's Opacity overrides the elements' own values: every element takes the same value.
- R-060 [KC: Toolbar; KB: KP-052] Opacity works as today; when the window narrows, toolbar items fold into More from the end of the toolbar, as today, and stay reachable there.
- R-061 [KC: Toolbar] The Graphic shape's Flip flips the Graphic shape.

## Product rules (domain knowledge, standing input 6)
From `library/myedit/knowledge/` (KP-001 – KP-075). They apply where the spec is silent; applicability: *Domain rules*.
- R-062 [KB: KP-020] After an edit to an element (Opacity, a text style), the canvas and the toolbar show the same latest value when the element is selected again.
- R-063 [KB: KP-050, KP-056] Hover frames and selection boxes look distinct from each other, and a text toolbar toggle (Bold) shows the state the selected text really has.
- R-064 [KB: KP-051, KP-058] Opening the Order menu closes the Opacity control and the reverse; each opens beside its toolbar button without covering it.
- R-065 [KB: KP-028] Resizing the window keeps the current selection and the values set on the template.
- R-066 [KB: KP-031, KP-035, KP-068] A project saved with a combo template, reloaded and reopened, still holds the template as one object with one layer and the edits made to its elements.
- R-067 [KB: KP-021] Text made longer in a combo template stays readable inside its object (it wraps or its box grows), and the other objects on the canvas do not move.

## Open questions
- Q-1 [R-017] The spec (PM 2026-12-08) keeps today's rule: a non-Premium account sees paid combo templates and gets the upgrade dialog on click. The Knowledge Center's draft spec 「Photo Editor V2: Premium content and feature change to 'Try with watermark before buy'」 (PM still confirming, also v6.1) would let signed-in free users add paid assets straight to the canvas with no upgrade dialog. Which applies to paid combo templates in v6.1? Assumption: this spec's rule, the upgrade dialog (TC-007, TC-008).
- Q-2 [R-025, R-026] The spec defines hover and click with nothing selected and with the whole group selected, but not with one element selected: does clicking the other element of the same template select it directly, select the whole group again, or do nothing? No assumption: TC-017 records what happens.
- Q-3 [R-031] The Floating menu's More acts on the whole group, but its items for a combo template are not listed. Which items does it hold? Assumption: today's More items for an object, each acting on the whole template (TC-022).
- Q-4 [R-058, R-059] After the text and the Graphic shape get different Opacity values, what does the whole group's Opacity control show when the group is selected? No assumption: TC-060 records the value shown.
- Q-5 [R-046] The angle shows 「live」 during rotation, with no allowed delay. Assumption: no visible lag; the readout keeps up with the cursor during the whole drag (TC-044, TC-046, TC-047).
- Q-6 [R-045] The 「Rotate」 tooltip is stated for the whole group's Rotate button only; for the text and the Graphic shape the spec repeats only the cursor and the angle. Does hovering an element's Rotate button show 「Rotate」 too? No assumption: TC-079 records it.
- Q-7 [R-040] Double-clicking the text is defined; double-clicking the Graphic shape is not. What does it do? No assumption: TC-080 records it.
- Q-8 [R-049] Clicking an empty part of the canvas deselects the group, the text or the shape; the spec does not say what it does while the text is being edited (leave editing and deselect, or leave editing only). No assumption: TC-081 records it.
- Q-9 [R-054, R-058] The in-template text toolbar lists Opacity, but text Opacity comes from the separate spec 「Photo Editor: Add opacity setting for text」 (the multi-select spec has a version A before it ships and B after). If a build carries this feature without text Opacity, should the in-template text toolbar still show Opacity? Assumption: yes, as this spec lists it (TC-051, TC-058).

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-067 (this draft; every row begins with the build precondition) |

### Job states
| Job | Start / loading | Success | Failure | Retry | Leave and return |
|---|---|---|---|---|---|
| Add a combo template | n/a (spec silent on loading) | TC-003 | n/a (spec names no failure) | n/a (spec names no failure) | n/a (spec silent) |

### Error classes
| Job | Error class |
|---|---|
| Add a combo template | n/a (the spec names no error class) |

### Exit × stage
| Stage | Click an empty part of the canvas |
|---|---|
| Whole template selected | TC-048 |
| Text selected | TC-049 |
| Graphic shape selected | TC-050 |
| Text being edited | TC-081 (Q-8) |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-005 | Combo templates are kept out of the existing categories | Every thumbnail of Basic, Daily and Simple read, none is a combo template | TC-002 |
| R-007 | The shared Recently Used of one browser visit does not carry a combo template into Video Editor | Video Editor's Recently Used read right after adding a combo template in Photo Editor in the same visit | TC-070 |
| R-008 | A build without the feature hides the new categories even with the same template data | The Text panel and Recently Used of a build without the feature | TC-074 |
| R-009 | Subtitle tools never list the new categories' templates | The template choice of each subtitle tool read in full | TC-071, TC-072, TC-073 |
| R-021 | A click on an element with nothing selected selects the group, not the element | The selection box and toolbar after clicking the text, then the Graphic shape | TC-011, TC-012 |
| R-027 | The layer selection stays on the template while an element is selected | The Layer panel read with the element selected | TC-015, TC-016 |
| R-037 | The Delete key removes nothing | The element and the layer list after the key | TC-032, TC-033 |
| R-039 | Copy copies nothing | A paste after Ctrl + C or Cmd + C adds no object and no layer | TC-036, TC-037, TC-038 |
| R-043 | The Graphic shape keeps its size when the text grows | The Graphic shape's size before and after the longer text | TC-042 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-003 | Photo Editor V2 (primary entry) | TC-001, TC-003 |
| R-003 | AI Magic Designer | TC-075, TC-076 |
| R-003 | Create from Scratch | TC-077, TC-078 |
| R-017 | non-Premium account | TC-007 |
| R-017 | Premium account | TC-008 |
| R-021 | Click on the text | TC-011 |
| R-021 | Click on the Graphic shape | TC-012 |
| R-037 | Text selected | TC-032 |
| R-037 | Graphic shape selected | TC-033 |
| R-038 | Text selected | TC-034 |
| R-038 | Graphic shape selected | TC-035 |
| R-039 | Ctrl + C, text selected | TC-036 |
| R-039 | Ctrl + C, Graphic shape selected | TC-037 |
| R-039 | Cmd + C on a Mac | TC-038 |
| R-040 | Nothing selected | TC-039 |
| R-040 | Whole group selected | TC-040 |
| R-046 | Whole group | TC-044, TC-045 |
| R-046 | Text | TC-046 |
| R-046 | Graphic shape | TC-047 |
| R-049 | From the whole group | TC-048 |
| R-049 | From the text | TC-049 |
| R-049 | From the Graphic shape | TC-050 |
| R-050 | Text selected, Shift-click the Graphic shape | TC-063 |
| R-050 | Graphic shape selected, Shift-click the text | TC-064 |
| R-052 | Template with an image | TC-065 |
| R-052 | Template with a text object | TC-066 |
| R-052 | Two templates only | TC-067 |
| R-009 | Video Editor subtitles | TC-071 |
| R-009 | AI Video Storyteller | TC-072 |
| R-009 | AI Mini Drama | TC-073 |

### Entry points
- Photo Editor V2: primary entry, the full table.
- AI Magic Designer: UI pass TC-075 (landing in the Text panel, add, toolbar, layer), TC-076 (element selection, text editing, deselect).
- Create from Scratch: UI pass TC-077, TC-078 (as above).
- How each editor is reached is not in the spec set; the rows name the editor only.

### Domain rules
| Entry | Requirements |
|---|---|
| KP-018 | R-025, R-026 |
| KP-020 | R-062 |
| KP-021 | R-043, R-067 |
| KP-028 | R-065 |
| KP-031, KP-035, KP-068 | R-066 |
| KP-041 | R-017 |
| KP-044 | R-003 |
| KP-050, KP-056 | R-063 |
| KP-051, KP-058 | R-064 |
| KP-052 | R-060 |
| KP-053 | R-028 |
| KP-001 | n/a (no model choice) |
| KP-002 | n/a (the spec states no limit; element moves are explicitly unlimited, R-035) |
| KP-003 | n/a (no prompt) |
| KP-004 | n/a (no numeric range is stated; Opacity works as today) |
| KP-005 | n/a (no stepper is stated) |
| KP-006 | n/a (no file import) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (no async job) |
| KP-012, KP-013, KP-014, KP-015, KP-016, KP-017 | n/a (no download, media import or generated result in this feature) |
| KP-019, KP-023, KP-029, KP-060 | n/a (no playhead, timeline, playback or timecode) |
| KP-022 | n/a (no generated project handed to another editor) |
| KP-024 | n/a (no multi-step flow) |
| KP-025, KP-026, KP-027 | n/a (the editor's leave flow is unchanged by this spec) |
| KP-030 | n/a (adding a combo template adds an object and overwrites nothing) |
| KP-032, KP-033, KP-034, KP-036, KP-037 | n/a (no library result) |
| KP-039, KP-040, KP-042, KP-043 | n/a (no credits or trial) |
| KP-045, KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool, menu item, route or tool card) |
| KP-046 | n/a (no route-limited flow) |
| KP-047 | n/a (no nested submenu is stated) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | n/a (not an Agent skill) |
| KP-054, KP-055, KP-057 | n/a (the spec does not say the editor is a Light Mode page; Design not read) |
| KP-059 | n/a (how the categories are shown, chips or list, is not in the spec) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (Chrome only, run-web.md) |
| KP-066, KP-067 | n/a (no storage-dependent step) |
| KP-069, KP-070 | n/a (no import or download) |
