# Knowledge Center — myedit/photo-editor-v2-align-apply-button-position (web), draft 20261229-150030

Standing input 7 (product profile). Connection: cl-knowledge-center-myedit, read-only. Every reply returned
「📌 專案：MyEdit（myedit）」. Calls are logged in `mcp-checkpoints.md`.

## Spec and status
- `myedit/features/photo-editor-v2-align-apply-button-position.md` — spec_status `ready_for_rd` (PM 已確認，RD 可開工),
  owner Erin Chiu, updated 2026-12-07, Jira ME-1870, Design not_needed, priority P1 (product board), not live yet:
  planned 2027-01-28 with v6.1. Version 548aff4955ec3d3917e9b794eb9ed2601b0cbabb, the same text as the spec set.
  Authority: approved spec (sets Expected Results).
  https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-align-apply-button-position.md
- Change log (4 entries, newest first): 2026-12-07 15:55 and 15:49 (Erin Chiu) the panel X wording, removed on Mask
  and Crop/Rotate; 2026-12-07 15:36 (Christine Lin) the X changed from 「equals Discard」 to removed, as in Video Editor,
  only Done or Discard leave the mode (answer #b7cf155da9fa); 2026-12-04 12:30 (Erin Chiu) first version: Apply → Done /
  Discard, scope of three editors, Extend More moved. No change after 2026-12-07; the spec set holds the newest text.
- Questions linked to the spec: 0 (list_questions specPath). No open question on the spec.
- Answered question #b7cf155da9fa (promoted into the spec): the X of the Mask and Crop/Rotate panels is removed in both
  editors. Authority: a person's decision, already in the spec text.

## Related sources (context; authority noted)
| Source | What it says | Authority | Use in this draft |
|---|---|---|---|
| `myedit/product-rules/derived-editor-item-topbar-settings.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-editor-item-topbar-settings.md) | Photo Editor, AI Magic Designer, Create from Scratch share one button set; Crop/Rotate shows for a photo, a colour block and a photo background; Mask for a photo and a colour block. Embedded AI tools: Done grey on entry until a result, Discard leaves with no dialog. | Code-derived (自動整理的產品現況，不是 PM 規格) | Variants only (which layers have Crop/Rotate and Mask: TC-013, TC-014, TC-015); never an Expected Result on its own |
| `myedit/product-rules/derived-photo-editor-embedded-enhance.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-photo-editor-embedded-enhance.md) | Embedded Enhance: Discard and Done, no Cancel; Done cannot be pressed before a result. | Code-derived | The reference look and place of Done / Discard (TC-002); its 「Done disabled until a result」 is not carried over (Q-3) |
| `myedit/tech-guides/derived-base-feature-editor-tool.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/derived-base-feature-editor-tool.md) | Since 2026-12-08 (#5788) the code hides 「Apply」 in the three editors and draws a Mask / Crop top bar with Done / Discard (Done locked while a Mask selection is loading), removes the panel X, and puts Extend More in the middle of the canvas's bottom bar when AI Expand has a result (disabled while generating) in all three editors; 「Apply」 stays only in the classic Photo Editor. | Code-derived, not confirmed by a person | Context: the three-editor Extend More (Entry sections, pass 12 asserts the primary) and the classic editor (Q-2); the Mask-loading lock is in Not added. The test site has no build with the feature (brief), so nothing is confirmed on the site. |
| `myedit/product-rules/derived-ai-extender-generation-rules.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-ai-extender-generation-rules.md) | Recent Gen tab shows results with compare and Extend More; switching back to the Edit tab shows the original with the extend frame; embedded AI Extender makes 1 image per press since 2026-12-04. | Code-derived | The Edit tab is how a row brings the canvas back to no result (TC-027); one image per press sets how many presses TC-026 needs |
| `myedit/product-rules/derived-video-editor-clip-crop.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-video-editor-clip-crop.md) | Video Editor Crop/Rotate and Mask: Done, Discard or Esc leave; no panel X since 2026-12-17; 「Photo Editor 的側欄不受影響」. | Code-derived | Esc in Photo Editor V2 is not in the spec (Q-1, TC-008) |
| `myedit/features/video-editor-photo-pip-mask.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-photo-pip-mask.md) | Video Editor Mask: Done applies and leaves, Discard; X removed; Photo Editor V2 will also remove the X (#b7cf155da9fa). | Approved spec of another feature | Agrees with this spec; no row |
| Question #f5e3e4865824 (promoted) | AI Magic Designer new entry goes to MyEdit Business; older AI Magic Designer projects still open in MyEdit. Classic Photo Editor = Launcher 「照片加文字」 (basic tools). | Answered question (context) | Entry › AI Magic Designer precondition (a saved project), classic editor path (TC-040) |
| `myedit/tech-guides/feature-photo-editor-v2-top-menu-dialog.md` | Projects opened from My Projects open at /ai-design-generator/edit/<uuid> (AI Magic Designer) by default. | RD decision record (context) | How the AI Magic Designer entry is reached |

## Not found
- list_ebugs was refused in this session (permission denied, don't-ask mode): open tickets for the feature were not read
  (rule 3, standing input 2). No regression rows; to be pulled before the first run.
- No KC rule on the Esc key, on Done before any change, or on the classic Photo Editor for this feature (Q-1 – Q-3).
