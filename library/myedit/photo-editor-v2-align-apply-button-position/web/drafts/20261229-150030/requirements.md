# Photo Editor V2: Align 'Apply' button position — requirements (web)
Spec: kc-photo-editor-v2-align-apply-button-position-20261229-548aff4.md (the Knowledge Center spec
`myedit/features/photo-editor-v2-align-apply-button-position.md`, version 548aff4, ready_for_rd, PM Erin Chiu, updated
2026-12-07, Jira ME-1870, Design not needed; read 2026-12-29).

**Waiting for the build.** RD has only just started: the test site https://demo.myedit.online has no build with this
feature yet (2026-12-29). Every row waits for one; each Precondition starts with 「The test site runs a build with this
feature (confirmed by QA)」. The Knowledge Center says the feature is planned for v6.1 (2027-01-28).

Tags: [Spec › <table> › <item>] a row of the spec's tables (board notes: `specs/2026-12-29/extracted/board-notes.md`);
[KC: <doc>] a Knowledge Center document (authority in `knowledge-center.md`); [KB: KP-…] product domain knowledge.
Figma: the spec's PM Spec Board (node 4442-1960) is not read in this run and not owed (run brief); no Design exists
(Design not needed), so every row is written from the spec text and every quoted string is the spec's own.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. MUI is not part of this draft.
Editors: 「Photo Editor V2」 is the primary entry (the full table); AI Magic Designer and Create from Scratch get a UI
pass each (pass 12).

## Scope
- R-001 [Spec › Mask、Crop/Rotate › 適用工具] The change applies to Photo Editor V2, AI Magic Designer and Create from Scratch together, which share one toolbar (PM, 2026-12-04).

## Crop/Rotate and Mask modes
- R-002 [Spec › Mask、Crop/Rotate › 現況, 改版] In Crop/Rotate mode there is no 「Apply」 button below the canvas.
- R-003 [Spec › Mask、Crop/Rotate › 現況, 改版] In Mask mode there is no 「Apply」 button below the canvas.
- R-004 [Spec › Mask、Crop/Rotate › 改版, 按鈕文案] In Crop/Rotate mode the toolbar above the canvas shows 「Done」 and 「Discard」, in the way the Photo Editor's Enhance tool shows them.
- R-005 [Spec › Mask、Crop/Rotate › 改版, 按鈕文案] In Mask mode the toolbar above the canvas shows 「Done」 and 「Discard」, in the way the Photo Editor's Enhance tool shows them.
- R-006 [Spec › Mask、Crop/Rotate › Done] In Crop/Rotate mode, 「Done」 applies this session's changes and leaves the tool.
- R-007 [Spec › Mask、Crop/Rotate › Done] In Mask mode, 「Done」 applies this session's changes and leaves the tool.
- R-008 [Spec › Mask、Crop/Rotate › Discard] In Crop/Rotate mode, 「Discard」 drops this session's changes and leaves the tool.
- R-009 [Spec › Mask、Crop/Rotate › Discard] In Mask mode, 「Discard」 drops this session's changes and leaves the tool.
- R-010 [Spec › Mask、Crop/Rotate › 左側面板右上角的 X; KC #b7cf155da9fa] The Crop/Rotate left panel has no X at its top right.
- R-011 [Spec › Mask、Crop/Rotate › 左側面板右上角的 X; KC #b7cf155da9fa] The Mask left panel has no X at its top right.

## Other actions in the mode
- R-012 [Spec › Mask、Crop/Rotate › 模式中的其他操作] In Crop/Rotate or Mask mode another layer cannot be clicked (selected), as before the change.
- R-013 [Spec › Mask、Crop/Rotate › 模式中的其他操作] In Crop/Rotate or Mask mode another tool cannot be clicked (opened), as before the change.
- R-014 [Spec › Mask、Crop/Rotate › 模式中的其他操作] In Crop/Rotate or Mask mode a menu cannot be clicked (opened), as before the change.
- R-015 [Spec › Mask、Crop/Rotate › 模式中的其他操作; KC #b7cf155da9fa] Only 「Done」 or 「Discard」 leave Crop/Rotate or Mask mode (Q-1 for the Esc key).

## AI Extender (embedded in Photo Editor)
- R-020 [Spec › AI Extender › 現況, 改版] The Recent Gen thumbnails no longer show 「Extend More」.
- R-021 [Spec › AI Extender › 改版, 按鈕文案] 「Extend More」 sits at the bottom centre of the canvas, in the same place as in the Feature Room AI Extender.
- R-022 [Spec › AI Extender › 點擊行為] Clicking 「Extend More」 behaves as before: it continues extending from the image now on the canvas.
- R-023 [Spec › AI Extender › 什麼時候出現] 「Extend More」 shows only while the canvas shows a generated result; before any generation it is not shown.
- R-024 [Spec › AI Extender › 什麼時候出現] While a generation runs, 「Extend More」 cannot be pressed.

## Product rules (domain knowledge, standing input 6)
- R-030 [KB: KP-052, KP-053] At a 1280 × 720 window, 「Done」 and 「Discard」 in Crop/Rotate mode and 「Extend More」 on the canvas stay visible and usable (by scrolling if needed), not covered by another element.
- R-031 [KB: KP-050, KP-056] While 「Extend More」 cannot be pressed it looks disabled, and clicking it starts nothing.

## Open questions
- Q-1 [R-015] The spec says only 「Done」 or 「Discard」 leave Crop/Rotate and Mask mode, but does not say what the keyboard Esc key does there. In Video Editor's photo Crop/Rotate and Mask, Esc leaves like Discard (KC, code-derived). Should Esc in Photo Editor V2 leave like Discard, or do nothing? No assumption: TC-008 records what Esc does in each mode, and any outcome is recorded as a Fail (question) for PM.
- Q-2 [R-001] The spec names Photo Editor V2, AI Magic Designer and Create from Scratch; it does not mention the classic Photo Editor (Launcher basic tools, 「照片加文字」). Does the classic Photo Editor keep 「Apply」 below the canvas in Crop/Rotate? Assumption: the classic editor is unchanged and keeps 「Apply」 (KC code-derived notes say the same). TC-040.
- Q-3 [R-006, R-007] The spec says Done and Discard work 「as Photo Editor's Enhance does」; in Enhance, Done cannot be pressed until there is a result. In Crop/Rotate or Mask mode with no change made yet, can 「Done」 be pressed (leaving with the layer unchanged), or is it disabled until something changes? Assumption: 「Done」 can be pressed at once and leaves the mode with the layer unchanged. TC-016.

## Added 2026-12-29 — coverage passes and standing inputs

### Entry points
No toolbar sheet for MyEdit (`entry-points.ts myedit`: product.json has no entry_points.sheet_id). Entries from the spec and the Knowledge Center:
- primary: Photo Editor V2 › select a layer › 「Crop/Rotate」 or 「Mask」 in the layer toolbar; Photo Editor V2 › select a photo layer › AI Tools › AI Extender (spec; KC derived-editor-item-topbar-settings). Web. Sections: Crop/Rotate mode, Mask mode, Other actions in the mode, Layer variants, AI Extender (embedded), Layout.
- AI Magic Designer › a saved AI Magic Designer project opened from My Projects (/ai-design-generator/edit/<uuid>; new AI Magic Designer projects start in MyEdit Business, KC #f5e3e4865824) › the same toolbar (spec R-001). Web. Section: Entry › AI Magic Designer.
- Create from Scratch › choose an aspect ratio › add a photo › the same toolbar (spec R-001). Web. Section: Entry › Create from Scratch.
- Not an entry of this feature: the classic Photo Editor (Q-2, TC-040).

### Job states

| Job | Not started | Generating | Done | Failed |
|---|---|---|---|---|
| AI Extender first generation | TC-020 | TC-021 | TC-022 | n/a (spec silent: generation behaviour unchanged by this spec) |
| Extend More generation | TC-022 | TC-025 | TC-024 | n/a (spec silent: click behaviour unchanged) |

### Error classes

| Job | Any error class |
|---|---|
| AI Extender first generation | n/a (the spec names no error class; generation is unchanged by this spec) |
| Extend More generation | n/a (the spec names no error class; click behaviour unchanged) |

### Exit × stage

| Stage | Done | Discard | Esc | Panel X |
|---|---|---|---|---|
| Crop/Rotate, changed | TC-003 | TC-004 | TC-008 | TC-001 (no X) |
| Crop/Rotate, no change | TC-016 | n/a (nothing to drop; leaving without a change is TC-016) | TC-008 | TC-001 (no X) |
| Mask, changed | TC-010 | TC-011 | TC-008 | TC-009 (no X) |
| Mask, no change | n/a (Done before a change is asked once, on Crop/Rotate: Q-3, TC-016) | n/a (nothing to drop) | TC-008 | TC-009 (no X) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-008 | Discard leaves the layer exactly as before the mode | The layer's crop and angle compared with a screenshot taken before entering | TC-004 |
| R-009 | Discard leaves no mask shape on the layer | The layer's outline compared with a screenshot taken before entering | TC-011 |
| R-015 | No way out other than Done or Discard | Clicking another layer, another tool and a menu, and pressing Esc, while in the mode | TC-005, TC-006, TC-007, TC-008, TC-012 |
| R-022 | The extension starts from the image on the canvas, not from another Recent Gen result | A second result put on the canvas from Recent Gen before Extend More | TC-026 |
| R-023 | Hidden whenever the canvas shows no result, not only before the first generation | The canvas back on the original (Edit tab) after a result | TC-027 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Crop/Rotate on a photo layer | TC-001 |
| R-004 | Crop/Rotate on a photo background | TC-013 |
| R-004 | Crop/Rotate on a colour block | TC-014 |
| R-005 | Mask on a photo layer | TC-009 |
| R-005 | Mask on a colour block | TC-015 |
| R-001 | Photo Editor V2 (primary) | TC-001, TC-003, TC-009, TC-022 |
| R-001 | AI Magic Designer | TC-030, TC-031, TC-032 |
| R-001 | Create from Scratch | TC-033, TC-034, TC-035 |

Layer types come from the KC code-derived toolbar list (Crop/Rotate: photo, colour block, photo background; Mask: photo,
colour block); the rule for each comes from the spec. Not combined: editor, layer type (an editor's UI pass uses a photo
layer only, pass 12).

### Domain rules

| Entry | Requirements |
|---|---|
| KP-050, KP-056 | R-031 |
| KP-052, KP-053 | R-030 |
| KP-001, KP-003, KP-004, KP-005, KP-016 | n/a (no model, prompt, numeric field, stepper or duration in this change) |
| KP-002, KP-006, KP-036, KP-066, KP-067 | n/a (no import, limit or storage rule in this change) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (the AI Extender job is unchanged by this spec, R-022; only the button place and when it shows change) |
| KP-012, KP-013, KP-014, KP-015, KP-017, KP-069, KP-070 | n/a (no download, export, orientation or audio in this change) |
| KP-018, KP-019, KP-020, KP-021 | n/a (selection in the mode is blocked by the spec, R-012; no timeline or text editing) |
| KP-022, KP-024, KP-030, KP-033, KP-035 | n/a (no project hand-over, multi-step flow, template or save action in this change) |
| KP-023, KP-029, KP-060 | n/a (no media playback or timecode) |
| KP-025, KP-026, KP-027 | n/a (leaving the editor is not changed; leaving the mode is R-006 – R-009, R-015) |
| KP-028 | n/a (no setting to keep across a resize; the layout check is R-030) |
| KP-031, KP-032, KP-034, KP-037, KP-068 | n/a (no library or history item changes) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (credits for AI Extender are unchanged and not stated by this spec) |
| KP-044, KP-045, KP-046, KP-047, KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (no new tool, menu, route, card or name) |
| KP-048, KP-049 | n/a (no Open in Editor or Agent skill) |
| KP-051, KP-058, KP-059 | n/a (no dropdown, menu group or chip in this change) |
| KP-054, KP-055, KP-057 | n/a (no Design: colours are not set by this spec; Done / Discard follow the Enhance look, R-004, R-005) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (this table runs in Chrome only, run-web.md) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-015, R-020 – R-024, R-030, R-031 |
