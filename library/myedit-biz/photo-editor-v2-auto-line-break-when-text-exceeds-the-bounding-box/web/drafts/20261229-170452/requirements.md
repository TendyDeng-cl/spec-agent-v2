# Photo Editor V2: Auto line-break when text exceeds the bounding box — requirements (web)
Spec: kc-photo-editor-v2-auto-line-break-when-text-exceeds-the-bounding-box-20261229-78bc219.md (the MyEdit Biz
Knowledge Center PM spec `myedit-biz/features/photo-editor-v2-auto-line-break-when-text-exceeds-the-bounding-box.md`,
version token 78bc219b7b4ae7ad68722f60f41fcdc520c5397b, PM Erin Chiu, updated 2026-12-01, ready_for_rd, Jira MB-465),
read with get_document on 2026-12-29. Text spec only: the spec has no Figma (「本 Spec 沒有 Figma，以這段討論為準」), so
there is no Design, no control inventory and no arrow list.

**The rows wait for the build.** RD has only just started (2026-12-29): the test site https://business-demo.myedit.online
has no build with this feature yet, so no row can run until QA confirms one. Every row's Precondition begins 「The test
site runs a build with this feature (confirmed by QA)」 (REQ-002).

Tags: [KC:<heading>] a heading of the spec (rule numbers 1-1 – 1-12 as the spec gives them); [Req: REQ-…] the request
ledger. Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo. MUI is not part of this draft (REQ-001).
Widths, heights and positions are in canvas pixels; for vertical text 「width」 is the top-to-bottom length (spec ›
最大寬度). The numbers in the rows are the spec's own examples and the spec's own formulas.

## Scope and modes
- R-001 [KC:兩種排版模式; Req: REQ-001] A newly added text box is in Auto width: the box grows and shrinks with the text length and the text does not wrap by itself.
- R-002 [KC:兩種排版模式] In Auto width, pressing Enter starts a new line (the only line break besides the edge wrap).
- R-003 [KC:User Flow 範圍; KC:換行規則 1-2] While typing horizontal text, when the box grows to the canvas left or right edge it stops growing there and the extra characters wrap to the next line, so the text stays inside the canvas.
- R-004 [KC:換行規則 1-2; KC:什麼時候變成 Fixed width] After wrapping at the canvas edge the box is still Auto width; touching the edge never turns it into Fixed width.
- R-017 [KC:換行規則 1-1] Behaviour follows Canva, not Promeo — NOT TESTABLE: a reference for RD, not an observable rule; the rules below state the behaviour.
- R-051 [KC:適用範圍] Video Editor text is out of scope (a separate item) — NOT TESTABLE: no behaviour is stated for this item.

## Max width while the box is inside the canvas
- R-005 [KC:最大寬度] When typing starts with the box fully inside the canvas, the max width is the width at which the box just touches the nearer canvas edge (the box grows on both sides from its centre). Example: 1080-wide canvas, box centre x = 817 → max width about 2 × (1080 − 817) = 526.
- R-006 [KC:最大寬度] Once the text is longer than the max width, the box stays at the max width, extra characters go to the next line and the line count grows with the text; the box stays Auto width.
- R-007 [KC:換行規則 1-12] When horizontal text wraps, the box grows at the top and the bottom together (its vertical centre stays).
- R-008 [KC:換行規則 1-7] Touching either the left or the right edge triggers the wrap, whatever the alignment: centre-aligned text grows both ways, right-aligned grows to the left, left-aligned grows to the right.
- R-009 [KC:換行規則 1-5] Pasting text follows the same rules as typing: a long paste is many characters at once, wraps at the max width, and the box stays Auto width.
- R-015 [KC:換行規則 1-9; KC:最大寬度] Deleting characters until no wrap is needed returns the box to one line (vertical: one column) and cancels the max width.
- R-016 [KC:最大寬度] The max width is decided again at the next start of typing, from the box's position at that moment.

## Moving the box and changing styles
- R-010 [KC:換行規則 1-3] Dragging finished text to or past the canvas edge does not wrap it; the text can be dragged off the canvas like other PiPs.
- R-011 [KC:換行規則 1-10] A text box moved completely off the canvas is not deleted.
- R-012 [KC:換行規則 1-6] Changing the font size, font, Bold, Spacing or Bullet Points so that the box becomes wider than the canvas does not wrap the text; only typing and pasting trigger the wrap.
- R-052 [KC:換行規則 1-6] A style change on text that has already wrapped at the edge keeps 「the current state」 (維持現況); what the box does then is not stated (Q-5).

## Box already touching or past the edge
- R-013 [KC:換行規則 1-8; KC:最大寬度] When typing starts with the box already touching or past a canvas edge, the max width is the canvas length minus 10% of the canvas short side on each side, whatever the position and font size: 1080×1080 → 1080 − 2 × 108 = 864; 1920×1080 horizontal → 1920 − 2 × 108 = 1704; 1080×1920 vertical → 1920 − 2 × 108 = 1704.
- R-014 [KC:換行規則 1-8] The part of the box that was outside the canvas stays outside after wrapping; the box is not pulled back in.

## Vertical text
- R-018 [KC:適用範圍; KC:最大寬度] Vertical text (Direction = Vertical) follows the same rules: typing until the box touches the canvas top or bottom edge wraps to the next column, and the box stays Auto width.
- R-019 [KC:換行規則 1-12] When vertical text wraps, the box grows on the left and the right together (its horizontal centre stays).

## Fixed width
- R-021 [KC:什麼時候變成 Fixed width] Dragging the text box's left or right side handle turns it into Fixed width at once, at the dragged width (Q-1).
- R-023 [KC:換行規則 1-4] Narrowing the box with a side handle rewraps the text to the new width.
- R-024 [KC:換行規則 1-4] Once the box is narrower than a single character, the text no longer rewraps; the box can still be narrowed but the layout no longer changes.
- R-025 [KC:兩種排版模式] In Fixed width, text longer than the width wraps to the next line and more text only makes the box taller.
- R-026 [KC:什麼時候變成 Fixed width] A rotated text box turns into Fixed width when its text is edited after the rotation, at the width it had when editing starts.
- R-027 [KC:什麼時候變成 Fixed width] Rotating that box back to 0° keeps it Fixed width.
- R-028 [KC:什麼時候變成 Fixed width] Vertical text is not counted as rotated; vertical text given an extra rotation (for example 30°) is, and turns into Fixed width when edited.
- R-029 [KC:什麼時候變成 Fixed width; KC:換行規則 1-9] Fixed width is one-way (only Undo returns it): deleting characters keeps the width and only the height follows the line count.

## Direction switch
- R-031 [KC:直書／橫書切換] Switching Direction turns the box around its centre: width and height swap.
- R-032 [KC:直書／橫書切換] The mode is kept: Auto width stays Auto width, Fixed width stays Fixed width.
- R-033 [KC:直書／橫書切換] Switching an Auto width box does not wrap it: one line stays one line (vertical: one column), and text wrapped at the edge becomes one line again.
- R-034 [KC:直書／橫書切換] A Fixed width box keeps its length: horizontal width 1000 becomes vertical height 1000.
- R-035 [KC:直書／橫書切換] When the switched box goes past the canvas, the whole box moves back inside; only the position changes, the length and the text layout do not, and the new direction's edges do not wrap it. Example (1080×1080): one line at the bottom, width 848, vertical range 960–1033 → vertical height 848, range 572–1420 → moved up to 232–1080, height still 848.
- R-036 [KC:直書／橫書切換] A box longer than the canvas, which cannot fit however it is pushed, is aligned to its start side (horizontal: left edge; vertical: top edge); its length is not shortened and the excess stays outside. Example: Fixed width 1300 horizontal → vertical: Fixed width, height 1300, top on the canvas top, 220 past the bottom.
- R-037 [KC:直書／橫書切換] Apart from this, the switch triggers no rule: the edge wrap applies again only at the next typing or edit.
- R-038 [KC:直書／橫書切換] Example: text wrapped into 3 lines at the right edge → vertical → horizontal: it is one line again, moved left so its right side is exactly on the canvas right edge, and still Auto width.

## Undo and Redo
- R-039 [KC:Undo／Redo] Undo and Redo return exactly to the stored state (mode, width, break positions, line count, position) and are not new operations: no rule above is applied by them.
- R-040 [KC:Undo／Redo] Fixed width can be undone back to Auto width.
- R-041 [KC:Undo／Redo] Text wrapped into 3 lines at the edge → switched to vertical → Undo restores the original 3 lines, and Undo / Redo never push the box as a direction switch does.
- R-042 [KC:Undo／Redo] Redo after that Undo returns the switched state exactly, at the position it had after the switch.

## Project
- R-043 [KC:換行規則 1-11] The break positions are saved in the project; reopening the project shows the text wrapped the same way.

## Auto Line Break off
- R-044 [KC:Auto Line Break 關閉時] With the web app's Auto Line Break setting off, dragging the left or right side handle scales the text horizontally and does not make it Fixed width (Q-1, Q-2).
- R-045 [KC:Auto Line Break 關閉時] With the setting off, editing rotated text and typing to the canvas edge neither wrap nor make the box Fixed width (Q-2).
- R-046 [KC:Auto Line Break 關閉時] With the setting off, a direction switch does not push the box (Q-2).
- R-047 [KC:Auto Line Break 關閉時] With the setting off, text that was already Fixed width or wrapped at the edge keeps its look until its text is changed; at that change it becomes normal Auto width around its centre. Entering editing and leaving without changing the text is not a change (Q-2).
- R-048 [KC:Auto Line Break 關閉時] With the setting off, Undo / Redo still return exactly to the stored state (Q-2).

## Other editors
- R-049 [KC:適用範圍] The same rules apply in AI Product Post (the same editor, PM 2026-11-30).
- R-050 [KC:適用範圍] The same rules apply in Design from Scratch (Marketplace Design) (the same editor, PM 2026-11-30).

## Open questions
- Q-1 Side handles on a MyEdit Biz text box. The spec makes the left and right side handles the main way into Fixed width (and, with the setting off, a horizontal scale). The Knowledge Center's code-derived page (`product-rules/derived-photo-editor-text-auto-line-break.md`, 「未經人確認」, read 2026-12-29) says a Biz text box has only the four corner handles and the rotate handle, no side handles. Will this feature add left and right side handles to text in MyEdit Biz? Assumption: yes, the build shows a left and a right side handle on a text box. R-021, R-023, R-024, R-040, R-044; TC-027, TC-028, TC-029, TC-030, TC-031, TC-043, TC-048. Ask PM / RD.
- Q-2 Where is the Auto Line Break setting? The spec describes behaviour 「when the web app's Auto Line Break setting is off」 but names no place for it; the code-derived page says there is no setting a user can turn off. Is it a user-facing option (where), or an internal switch only, and how can QA turn it off on the test site? Assumption: RD gives QA a way to turn it off; until then the rows wait. R-044 – R-048; TC-048 – TC-053. Ask RD.
- Q-3 A box exactly touching the edge (not past it). The spec (rule 1-8, 最大寬度) uses the fixed formula (canvas − 2 × 10% short side) for a box 「touching or past」 the edge. The code-derived page says a box only touching the edge (within 2 px) keeps the width at which it touched the edge, and only a box more than 2 px past the edge uses the formula. Which is right? Assumption: the spec (touching → 864 on 1080×1080). R-013, R-037; TC-023, TC-041. Ask PM.
- Q-4 Direction switch of a one-line Auto width box longer than the canvas. The spec says the switch never wraps Auto width text and a box longer than the canvas is aligned to its start side with the excess outside. The code-derived page says such a line is rewrapped at the fixed max width (canvas − 2 × 10% short side) when it is longer than the canvas in the new direction. Which is right? Assumption: the spec (one column, top-aligned, excess below). R-033, R-036; TC-042. Ask PM.
- Q-5 Style change on text already wrapped at the edge. Rule 1-6 says size, font, Bold, Spacing and Bullet Points changes do not trigger the wrap and keep 「the current state」, but does not say what text that has already wrapped at the edge does: keep wrapping at its earlier width (more lines when the size grows; the code-derived page says so), or grow wider than the canvas? Assumption: none; the row records which happens, and either outcome is recorded as a Fail (question) for PM, not a pass. R-052; TC-018. Ask PM.
- Q-6 「Spacing」 in rule 1-6. The text toolbar has Letter Spacing and Line Spacing (Batch Editor Add Text: 「沿用 Photo Editor V2」). Does 「Spacing」 mean both? Assumption: both; the row changes each and expects no wrap. R-012; TC-016. Ask PM.

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft: every requirement above (R-001 cites it); no MUI section |
| REQ-002 | run entry: every row's first Precondition line (no requirement) |

### Domain rules
- None apply: `knowledge.md` lists 0 entries for this feature (no CyberLink or MyEdit Biz knowledge entries yet).

### Knowledge Center (standing input 7)
Source log: `knowledge-center.md` and `mcp-checkpoints.md` in this draft. The feature spec is PM-approved
(ready_for_rd) and sets every expected result. The code-derived page `product-rules/derived-photo-editor-text-auto-line-break.md`
and the Editing Service tech guides are 「未經人確認」 context only: they raised Q-1 – Q-5 and no expected result rests on them.

### Job states

| Job | Start / processing | Done | Failure | Leave and return |
|---|---|---|---|---|
| Layout of a text box (local editing) | n/a (instant local layout, no job or wait) | n/a (no job) | n/a (spec names no failure) | TC-047 (project reopened) |

### Error classes

| Job | Error copy and refund |
|---|---|
| Layout of a text box | n/a (local editing: no server job, no credit, no error stated) |

### Exit × stage

| Stage | Leave the editor and reopen the project |
|---|---|
| Text wrapped, Fixed width or vertical | TC-047 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-004 | The box stays Auto width after the edge wrap (the mode is not shown) | Deleting characters: the box shrinks back to one line, which a Fixed width box would not do | TC-006, TC-010 |
| R-026 | Fixed width starts only when editing starts, not on the rotation itself | Typing after the rotation: the box stops widening and wraps at the width it had | TC-032 |
| R-032 | The mode is kept across the switch (not shown) | Typing after the switch: Auto width grows, Fixed width wraps at its kept length | TC-035, TC-038 |
| R-039 | Undo / Redo apply no rule (no push, no rewrap) | Positions and line counts compared with the screenshots taken before | TC-044, TC-045, TC-046 |
| R-043 | Break positions are saved in the project | Reopening the project from My Projects | TC-047 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | right edge nearer, centre x 817 | TC-003 |
| R-005 | left edge nearer, centre x 300 | TC-007 |
| R-008 | centre-aligned | TC-003 |
| R-008 | left-aligned | TC-008 |
| R-008 | right-aligned | TC-009 |
| R-012 | font size | TC-013 |
| R-012 | font | TC-014 |
| R-012 | Bold | TC-015 |
| R-012 | Spacing | TC-016 |
| R-012 | Bullet Points | TC-017 |
| R-013 | 1080×1080 horizontal, past the right edge | TC-019 |
| R-013 | 1080×1080 horizontal, past the left edge, larger font size | TC-020 |
| R-013 | 1920×1080 horizontal | TC-021 |
| R-013 | 1080×1920 vertical | TC-022 |
| R-013 | exactly touching the edge | TC-023 |
| R-015 | horizontal | TC-006 |
| R-015 | vertical | TC-026 |
| R-021 | right side handle | TC-027 |
| R-021 | left side handle | TC-028 |
| R-036 | horizontal to vertical (top-aligned) | TC-039 |
| R-036 | vertical to horizontal (left-aligned) | TC-040 |
| R-043 | Auto width wrapped at the edge | TC-047 |
| R-043 | Fixed width | TC-047 |
| R-043 | vertical wrapped | TC-047 |

### Entry points
- primary: Photo Editor V2 › a text element on the canvas (spec › 適用範圍); every Section except the two below.
- AI Product Post › its editor › a text element (spec › 適用範圍, PM 2026-11-30): Section 「Entry › AI Product Post」, TC-054, TC-055.
- Design from Scratch (Marketplace Design) › its editor › a text element (spec › 適用範圍, PM 2026-11-30): Section 「Entry › Design from Scratch」, TC-056, TC-057.
- No toolbar sheet for MyEdit Biz (`entry-points.ts`: no `entry_points.sheet_id`); the spec names these three, and the other two assert the primary behaviour (pass 12, *When the spec is silent*).

### Controls (pass 11)
The spec has no Figma and no drawn screens, so there is no `inventory.json` or `control-trace.json`; every control the
text names is traced by hand:
- Typing in a text box: TC-001 – TC-009; Enter: TC-002; paste (Ctrl+V): TC-010, TC-046; delete (Backspace): TC-006, TC-026, TC-030; leaving editing (click outside the box): TC-001, TC-051.
- Dragging the box: TC-011, TC-012; right side handle: TC-027; left side handle: TC-028; rotate handle: TC-032, TC-033, TC-034.
- Alignment (left / centre / right): TC-003, TC-008, TC-009; font size: TC-013; font: TC-014; Bold: TC-015; Letter Spacing and Line Spacing: TC-016; Bullet Points: TC-017.
- Direction (Horizontal / Vertical): TC-022, TC-024, TC-035 – TC-042; Undo: TC-043, TC-044, TC-046, TC-053; Redo: TC-045, TC-046, TC-053.
- Auto Line Break setting: TC-048 – TC-053 (its place is Q-2).

### Build checks
- None: the site has no build with this feature yet (REQ-002); read the Testing Request's RD Note when one is posted (standing input 3).
