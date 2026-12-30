# Photo Editor V2: Support multi-element selection (range select, move, rotate, resize) — requirements (web)
Spec: kc-photo-editor-v2-support-multi-element-selection-20261229-2524e9a.md (Knowledge Center `myedit/features/photo-editor-v2-support-multi-element-selection.md`, version 2524e9a, spec_status ready_for_rd, updated 2026-12-08, Jira ME-1883, PM Erin Chiu, design: not_needed)

**Every row waits for the build.** RD started development on 2026-12-29 and the test site (https://demo.myedit.online)
has no build with this feature yet (Knowledge Center: planned for v6.1, 2027-01-28, Alpha 2027-01-12). Every row's
Precondition starts 「The test site runs a build with this feature (confirmed by QA)」; until QA confirms such a build,
every row is Blocked (test-data), not Fail.

Sources and limits of this draft: the spec is a text spec from the Knowledge Center (board `kc-spec`, one block per
spec line). Its two Figma PM links (version A node 4366-153, version B node 4366-329) were not read in this run and
are not owed by it, so no UI wording beyond the spec's own words is expected anywhere: buttons the spec names only in
Chinese (字型 = font, 字級 = font size) are located by role and position, never by an English label. The spec has no
Design (design: not_needed), so every row is PM-only by nature. Knowledge Center findings: `knowledge-center.md`; calls
made: `mcp-checkpoints.md`. MUI is not part of this draft. `[PM: kc-spec <heading>]` cites the spec line under that
heading.

Terms used in the rows: **color block** = 色塊, **sticker** = 貼圖, **shape** = 形狀, **Graphic** = Graphic (SVG),
**Title Template** = 文字範本, **layer 1** = the top layer (the spec's own numbering), **version A / B** = the two
toolbar versions of R-002.

## Scope and versions
- R-001 [PM: kc-spec 適用範圍] Multi-select works in Photo Editor V2, AI Magic Designer and Create from Scratch, which share one toolbar.
- R-002 [PM: kc-spec 版本] Before Text Opacity (spec 「Photo Editor: Add opacity setting for text」) is live the multi-select toolbar follows version A; after it is live, version B.
- R-003 [PM: kc-spec 可以一起多選的物件] Images, color blocks, stickers, shapes, Graphics (SVG), texts and Title Templates can be selected together.
- R-004 [PM: kc-spec 可以一起多選的物件] A Graphic behaves like a sticker in a multi-selection.
- R-005 [PM: kc-spec 可以一起多選的物件] A Title Template joins a multi-selection as a whole group.
- R-006 [PM: kc-spec 不能一起多選] The background (an image or a solid colour) cannot be selected together with other objects.
- R-007 [PM: kc-spec Toolbar 右側] During a multi-selection the toolbar's right side still shows 「Resize」 and the layer panel toggle.

## Selecting
- R-008 [PM: kc-spec 框選] Pressing and dragging on the canvas draws a selection box that selects the objects it covers.
- R-009 [PM: kc-spec 框選] A drag that starts on the background is also a box selection, including when the background covers the whole canvas.
- R-010 [PM: kc-spec 框選] An object the box touches only in part is selected; it need not be fully enclosed.
- R-011 [PM: kc-spec Shift 點選] Shift + click on an object adds it to the selection.
- R-012 [PM: kc-spec Shift 點選] Shift + click on an object already selected removes it from the selection.
- R-013 [PM: kc-spec 文字編輯中 Shift 點選] While a text is being edited, Shift + click on another canvas object first ends the text editing and selects that text and the clicked object together as a multi-selection.
- R-014 [PM: kc-spec 圖層面板] In the layer panel, Shift + click selects a whole range (click layer 1, Shift + click layer 4: layers 1–4 are selected).
- R-015 [PM: kc-spec 圖層面板] In the layer panel, Ctrl + click (Cmd + click on macOS) adds one layer to the selection or removes it.
- R-016 [PM: kc-spec 圖層面板] On the canvas, Shift + click still adds only the clicked object (no range).
- R-017 [PM: kc-spec 圖層面板] The layer panel marks every selected layer.
- R-018 [PM: kc-spec Ctrl／Cmd + A] Ctrl + A (Cmd + A on macOS) selects every object on the canvas except the background.
- R-019 [PM: kc-spec 文字範本內的元素] After one element inside a Title Template is selected, Shift + click on another element of the same template leaves the selection unchanged.

## Toolbar: one kind of object
- R-020 [PM: kc-spec 只有文字] Version A, texts only: the toolbar shows, left to right, the font control, the font size control, 「Color」, 「Bold」, 「Italics」, 「Effect」, 「Direction」, 「Alignment」, 「Spacing」, 「Order」.
- R-021 [PM: kc-spec 只有文字] Version B, texts only: the toolbar shows, left to right, the font control, the font size control, 「Color」, 「Bold」, 「Italics」, 「Underline」, 「Strikethrough」, 「Bullet Points」, 「Effect」, 「Direction」, 「Alignment」, 「Spacing」, 「Opacity」, 「Order」.
- R-022 [PM: kc-spec 只有文字; 版本 A / B note] The texts-only multi-select toolbar is the same as the single-text toolbar on the same build: 「Underline」, 「Strikethrough」 and 「Bullet Points」 join it when their own specs go live, and in version B 「Opacity」 has the same place and behaviour as for a single text.
- R-023 [PM: kc-spec 只有圖片、色塊、貼圖、形狀或 Graphic] Only images, color blocks, stickers, shapes or Graphics, even when all are the same kind: the toolbar shows only 「Opacity」 and 「Order」 (different from a single selection), in both versions.
- R-024 [PM: kc-spec 任何調整都一次套用] Any adjustment applies at once to every selected object (three texts, 「Bold」: all three become bold).

## Toolbar: mixed kinds
- R-025 [PM: kc-spec 不含文字] Two or more of image, color block, sticker, shape and Graphic, no text: the toolbar shows 「Opacity」 and 「Order」, in both versions.
- R-026 [PM: kc-spec 含文字] Version A, a text plus one or more of image, color block, sticker, shape, Graphic: the toolbar shows only 「Order」.
- R-027 [PM: kc-spec 含文字] Version B, a text plus one or more of image, color block, sticker, shape, Graphic: the toolbar shows 「Opacity」 and 「Order」.

## Toolbar: Title Templates in the selection
- R-028 [PM: kc-spec 只有文字範本] Only Title Templates (one or more): the toolbar shows 「Opacity」 and 「Order」, in both versions.
- R-029 [PM: kc-spec 文字範本＋文字] A Title Template plus a text: the toolbar shows 「Opacity」 and 「Order」, in both versions.
- R-030 [PM: kc-spec 文字範本＋圖片…] A Title Template plus images, color blocks, stickers, shapes or Graphics: the toolbar shows 「Opacity」 and 「Order」, in both versions.
- R-031 [PM: kc-spec 選取裡只要有整組的文字範本] Whenever the selection holds a whole Title Template, the toolbar shows only 「Opacity」 and 「Order」 and no text buttons.
- R-032 [PM: kc-spec 版本 A 選「文字範本＋文字」] Version A, a Title Template plus a text, adjusting 「Opacity」: the template and the text both take the same Opacity value.

## Multi-selected texts: font size
- R-033 [PM: kc-spec 字級欄顯示] When the selected texts have different sizes, the font size field shows 「--」.
- R-034 [PM: kc-spec 字級欄顯示] When the selected texts all have the same size, the font size field shows that value.
- R-035 [PM: kc-spec 按 + / −] Each press of + adds 1 to every selected text's size, keeping their differences (12 and 24 become 13 and 25), not a proportional scale.
- R-036 [PM: kc-spec 按 + / −] Each press of − subtracts 1 from every selected text's size.
- R-037 [PM: kc-spec 按 + / −] A text already at the lower limit stays at it when − is pressed while the others go on (minimum and 24: the minimum stays, 24 becomes 23).
- R-038 [PM: kc-spec 按 + / −] A text already at the upper limit stays at it when + is pressed while the others go on.
- R-039 [PM: kc-spec 輸入數值或從下拉選單選大小] Typing a size gives every selected text that same size.
- R-040 [PM: kc-spec 輸入數值或從下拉選單選大小] Picking a size from the font size dropdown gives every selected text that same size.
- R-041 [KB: KP-005] When every selected text is at the lower limit, − is disabled and changes nothing; when every one is at the upper limit, + is disabled and changes nothing.
- R-042 [KB: KP-004] A typed size outside the allowed range is rejected or set to the nearest limit for every selected text, never to the opposite limit.

## Settings that differ, toggles, alignment, Effect and Spacing
- R-043 [PM: kc-spec 數值不同時的顯示] When the selected objects' settings differ (font, Spacing, Effect, Opacity and the like), the buttons and the side panel show the settings of the object on the top layer.
- R-044 [PM: kc-spec 調整 Opacity] Dragging the Opacity control gives every selected object the same Opacity value.
- R-045 [PM: kc-spec 調整 Opacity] Typing an Opacity value gives every selected object the same Opacity value.
- R-046 [PM: kc-spec 開關型按鈕] A toggle button (「Bold」, 「Italics」 and the like) shows the state of the text on the top layer.
- R-047 [PM: kc-spec 開關型按鈕] When the top text has the toggle applied, one click removes it from every selected text.
- R-048 [PM: kc-spec 開關型按鈕] When the top text does not have the toggle applied, one click applies it to every selected text.
- R-049 [PM: kc-spec Alignment] One click on 「Alignment」 sets every selected text to the alignment that follows the top text's alignment in the cycle centre → right → left (top text centred: all become right-aligned).
- R-050 [PM: kc-spec 特效與 Spacing 的數值] When the selected texts' Effect settings differ, changing one Effect value gives every selected text the top text's whole Effect settings.
- R-051 [PM: kc-spec 特效與 Spacing 的數值] When the selected texts' Spacing settings differ, changing one Spacing value gives every selected text the top text's whole Spacing settings.

## Order
- R-052 [PM: kc-spec Order] 「Bring Forward」 first gathers the selected objects together (their order kept) and moves the block above the first unselected object above it (select 1 and 4: they become 1 and 2; select 3 and 5: they become 2 and 3).
- R-053 [PM: kc-spec Order; KB: KP-050] When the selected objects are already one block on the top layers, 「Bring Forward」 is disabled and clicking it changes nothing.
- R-054 [PM: kc-spec Order] 「Send Backward」 works the same way in the opposite direction (exact results: Q-1).
- R-055 [PM: kc-spec Order] 「Bring to Front」 and 「Send to Back」 move the block to the top layers or to the bottom layers just above the background, keeping its order.
- R-056 [PM: kc-spec Order] Order moves never skip objects that do not overlap the selection: one click moves one layer, as for a single object.
- R-073 [KB: KP-020] After a multi-select change, the canvas, the toolbar and side panel, and the layer panel all show the same latest state (layer order, values).

## Undo and Redo
- R-057 [PM: kc-spec Undo／Redo] One adjustment of a multi-selection is one Undo step.
- R-058 [PM: kc-spec Undo／Redo] Undo and Redo do not change the current selection (two texts' size changed, an image selected, Undo: the sizes return and the image stays selected).
- R-059 [PM: kc-spec Undo／Redo] An object that Undo removes is taken out of the selection.

## Floating menu, keys and right-click menu
- R-060 [PM: kc-spec Floating menu] The Floating menu is not shown for a multi-selection; it shows only when a single object is selected.
- R-061 [PM: kc-spec Delete 鍵] The Delete key deletes every selected object.
- R-062 [PM: kc-spec 複製、貼上] Ctrl + C and Ctrl + V (Cmd on macOS) copy and paste every selected object at once.
- R-063 [PM: kc-spec 右鍵選單] Right-click on a multi-selection opens a menu with only 「Copy」, 「Paste」, 「Duplicate」, 「Delete」, 「Bring to Front」, 「Bring Forward」, 「Send Backward」, 「Send to Back」.
- R-064 [PM: kc-spec 右鍵選單] Each item of that right-click menu acts on every selected object.

## Move, rotate, resize together
- R-065 [PM: kc-spec 一起縮放] Dragging a corner of the selection box scales the whole group proportionally, and texts' font sizes change with it.
- R-066 [PM: kc-spec 一起縮放] When any object reaches its minimum size while shrinking, the whole group stops and the proportions between the objects stay unchanged.
- R-067 [PM: kc-spec 一起移動] Dragging any selected object moves the whole group, keeping the objects' relative positions.
- R-068 [PM: kc-spec 一起旋轉] The group rotates around the centre of the selection box, the box turns with it and every object turns by the same angle.
- R-069 [PM: kc-spec 一起旋轉] The angle hint works as for a single object: it shows how far the group turned in this rotation and starts from 0° again after the objects are selected again.

## Version B: text Opacity
- R-070 [PM: kc-spec 版本 B：文字 Opacity] In version B a text's 「Opacity」 sits after 「Spacing」 and before 「Order」.
- R-071 [PM: kc-spec 版本 B：文字 Opacity; KC: photo-editor-add-opacity-setting-for-text] The legacy Photo Editor does not show 「Opacity」 for a text.
- R-072 [PM: kc-spec 版本 B：文字 Opacity] A text's Opacity does not affect its Shadow, Glow, Neon or Backdrop effect (known limitation, kept).

## Persistence and hit testing (domain rules)
- R-074 [KB: KP-035, KP-068] Changes made to a multi-selection (position, rotation, size, Opacity, order) are still there after the project is reopened.
- R-075 [KB: KP-018] Where objects overlap, Shift + click adds the object under the pointer (the top one there), never another overlapping object.

## Open questions
- Q-1 「Send Backward」 for a multi-selection: the spec says only 「方向相反」 (the opposite of 「Bring Forward」) and gives examples for 「Bring Forward」 alone. The rows mirror those examples on five layers. Assumption: select layers 2 and 5 → they become 4 and 5; select layers 1 and 3 → they become 3 and 4; a block already on the bottom layers (just above the background) disables 「Send Backward」. R-054; TC-076, TC-077, TC-078, TC-098.
- Q-2 Which toolbar version the first build will have: the Knowledge Center plans Text Opacity for v5.12 (2026-12-30) and this feature for v6.1 (2027-01-28), so a build with multi-select may never be in version A, and the version A rows could then never run. Should the version A rows be retired once Text Opacity is live, or kept for an environment without it? Assumption: each row runs only on a build of its version and is Blocked (test-data) otherwise. R-002, R-020, R-026, R-032; TC-022, TC-033, TC-034, TC-039, TC-042.
- Q-3 Underline, Strikethrough and Bullet Points each have their own spec and launch date; the spec says they join the multi-text toolbar when they go live but gives no dates. Assumption: the multi-text toolbar always shows exactly the single-text toolbar's buttons of the same build; the Underline and Strikethrough rows run only on a build where the single-text toolbar has them. R-021, R-022; TC-023, TC-024, TC-067, TC-068.
- Q-4 Shift + click on the background while objects are selected: the spec says the background cannot be selected together with other objects, but not what happens instead (the click is ignored and the selection stays, or the background alone becomes selected). The row asserts only that background and objects are never selected together and records the rest as a question. R-006; TC-015.
- Q-5 How a multi-selection ends: the spec does not say whether a click on an empty part of the canvas, a click on the background or the Esc key clears it. The row records what each does; any outcome is recorded as Fail (question) for PM, not a pass. R-008; TC-018.
- Q-6 Copies made by Ctrl + V, 「Paste」 or 「Duplicate」 of a multi-selection: the spec does not say where they are placed or which objects are selected afterwards. The rows check only that every selected object is copied once and the originals stay; they record the placement and selection. R-062, R-064; TC-091, TC-093, TC-094.
- Q-7 The font size limits: the spec says a text at the upper or lower limit stops there but gives no values (a Knowledge Center engine note not confirmed by a person says the minimum depends on the canvas width). Assumption: the limits are those of a single text on the same canvas; the rows reach them by pressing + or − on a single text until the value stops changing and record the value. R-037, R-038, R-041, R-042; TC-047, TC-048, TC-051, TC-052, TC-053.

## Added 2026-12-29 — coverage passes and standing inputs

### Job states
The feature starts no async job (no generation, upload or export): every edit is a local canvas change.

| Job | Start/loading | Success | Failure | Retry | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|
| Multi-select edits | n/a (no job: local canvas edit) | n/a (no job: each edit row checks its own result) | n/a (spec silent: no failure state) | n/a (no job) | n/a (no job) | TC-105 | n/a (no wait: edits are immediate) | n/a (no job) |

### Error classes
| Job | Error classes |
|---|---|
| Multi-select edits | n/a (the spec names no error class or error message) |

### Exit × stage
| Stage | Reload or reopen the project | Click outside the selection or Esc |
|---|---|---|
| Objects multi-selected after edits | TC-105 | TC-018 |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-057 | one adjustment is one history step (not shown on screen) | one Undo click after the adjustment brings every object back at once, and Redo re-applies it | TC-100, TC-101, TC-102 |
| R-074 | edits are kept in the saved project | reopening the project (reload the editor page, or open it again from My Projects) and comparing with screenshots taken before | TC-105 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-002 | Version A (single-text toolbar without 「Opacity」) | TC-022, TC-033, TC-034, TC-039, TC-042 |
| R-002 | Version B (single-text toolbar with 「Opacity」) | TC-023, TC-035, TC-036, TC-040, TC-071, TC-072 |
| R-006 | image background | TC-002, TC-014 |
| R-006 | solid colour background | TC-003 |
| R-023 | images only | TC-025 |
| R-023 | color blocks only | TC-026 |
| R-023 | stickers only | TC-027 |
| R-023 | shapes only | TC-028 |
| R-023 | Graphics only | TC-029 |
| R-028 | one Title Template | TC-037 |
| R-028 | two Title Templates | TC-038 |
| R-029 | version A | TC-039 |
| R-029 | version B | TC-040 |
| R-044 | Opacity by dragging | TC-069 |
| R-045 | Opacity by typing | TC-070, TC-036 |
| R-047 | 「Bold」 | TC-059 |
| R-047 | 「Italics」 | TC-060 |
| R-048 | 「Bold」 | TC-030 |
| R-048 | 「Italics」 | TC-061 |
| R-048 | 「Underline」 (when live) | TC-067 |
| R-048 | 「Strikethrough」 (when live) | TC-068 |
| R-049 | top text centred → all right | TC-062 |
| R-049 | top text right → all left | TC-063 |
| R-049 | top text left → all centred | TC-064 |
| R-065 | bottom-right corner outward | TC-086 |
| R-065 | top-left corner inward | TC-087 |
| R-065 | top-right corner outward and bottom-left corner inward | TC-088 |
| R-067 | dragging a non-text object | TC-082 |
| R-067 | dragging a text | TC-083 |
| R-072 | Shadow | TC-071 |
| R-072 | Glow | TC-071 |
| R-072 | Neon | TC-071 |
| R-072 | Backdrop | TC-071 |
| R-015 | Cmd + click on macOS | n/a (the run machine is Windows desktop Chrome; Ctrl + click rows TC-012, TC-013) |
| R-018 | Cmd + A on macOS | n/a (the run machine is Windows desktop Chrome; Ctrl + A row TC-014) |
| R-062 | Cmd + C / V on macOS | n/a (the run machine is Windows desktop Chrome; Ctrl + C / V row TC-091) |

### Combinations
- Not combined: version, object kind, toggle, corner (the version is the build's, not a user choice; the others are separate rules, each checked on its own)

### Entry points
`node scripts/entry-points.ts` was not run: `library/myedit/product.json` has no `entry_points` toolbar sheet (that sheet is for app editor toolbars). Entries come from the spec (R-001) and the Knowledge Center (`myedit/tech-guides/feature-photo-editor-v2-top-menu-dialog.md`, question #20b5996215b5: the three tools open the same Photo Editor editing page).

| Entry | Source | Platforms | Section |
|---|---|---|---|
| Photo Editor V2 › editing page (primary) | spec 適用範圍 | web | every Section except the two Entry Sections |
| AI Magic Designer › editing page (a design opened from My Projects or after choosing a design) | spec 適用範圍; KC top-menu-dialog tech guide | web | Entry › AI Magic Designer |
| Launcher › Create from Scratch › choose a size or template › editing page | spec 適用範圍; KC top-menu-dialog tech guide | web | Entry › Create from Scratch |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-004 | R-042 |
| KP-005 | R-041 |
| KP-018 | R-075 |
| KP-020 | R-073 |
| KP-035, KP-068 | R-074 |
| KP-050 | R-053 |
| KP-001, KP-002, KP-003 | n/a (no model, prompt, input count or file limit in this feature) |
| KP-006, KP-013, KP-069 | n/a (no import in this feature; objects are added with the editor's existing tools) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (no async job) |
| KP-012, KP-014, KP-015, KP-016, KP-017, KP-070 | n/a (no download or export rule in this feature) |
| KP-019, KP-023, KP-029, KP-060 | n/a (no timeline, playhead or media playback) |
| KP-021 | n/a (no text wrapping rule in this feature; group resize scales text, R-065) |
| KP-022, KP-048 | n/a (no hand-over to another editor) |
| KP-024, KP-030 | n/a (no multi-step flow or template replacement in this feature) |
| KP-025, KP-026, KP-027 | n/a (leaving the editor is not changed by this feature) |
| KP-028 | n/a (a selection is not a setting or entered data; window resizing is not changed by this feature) |
| KP-031, KP-032, KP-033, KP-034, KP-036, KP-037 | n/a (no library or history item is made by this feature; project reopen is R-074) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (no credits, trial or account-limited action) |
| KP-044, KP-045, KP-046, KP-047, KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool and no new menu entry or route; entries are the existing editors, R-001) |
| KP-049 | n/a (not a MyEdit Agent skill) |
| KP-051, KP-053, KP-058 | n/a (no new menu group, overlay or dropdown beyond the existing toolbar; the right-click menu content is R-063) |
| KP-052 | n/a (narrow-window behaviour of the toolbar is not stated by this spec) |
| KP-054, KP-055, KP-056, KP-057 | n/a (no Design for this feature, design: not_needed; no look to compare) |
| KP-059 | n/a (no category chips) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (the table is for desktop Chrome only) |
| KP-066, KP-067 | n/a (no storage-full rule in this feature) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-075 (the whole draft; build wait and Precondition opening as asked) |
