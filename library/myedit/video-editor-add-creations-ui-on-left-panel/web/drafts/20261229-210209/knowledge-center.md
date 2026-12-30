# Knowledge Center — myedit/video-editor-add-creations-ui-on-left-panel (web), draft 20261229-210209

Connection: cl-knowledge-center-myedit (read-only use). Every reply below said 「📌 專案：MyEdit（myedit）」.
Calls are logged in `mcp-checkpoints.md`.

## Sources and authority

| Source | Authority | Used for |
|---|---|---|
| [KC spec] `myedit/features/video-editor-add-creations-ui-on-left-panel.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-add-creations-ui-on-left-panel.md), version a3903ca, ready_for_rd, PM Christine Lin, updated 2026-12-01; KC search marks it 「尚未上線，預計 2027-01-28 隨 v6.1 上線」 | approved spec: sets Expected Results | every requirement |
| [KC#207ac59a3437] answered question (Christine Lin, 2026-12-28), merged into the spec's Error Handle | person's decision: sets Expected Results | R-048, R-049 |
| Spec change log (get_spec_change_log, 5 entries) | record | 2026-12-29 18:03 UJ Huang updated the Design Figma: 「更新 Audio tab 的 audio card 的 pin 和 more 設計」 — after this spec version; Figma not read in this run → Q-12 |
| [KC:uploads] `myedit/features/video-editor-add-upload-ui-on-left-panel.md` › Adding to the Timeline or Viewer (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-add-upload-ui-on-left-panel.md), ready_for_rd, PM confirmed 2026-12-01 | approved spec of the sibling panel: states 「today's」 add rules (video drag only, click shows "Drag a video to the timeline to add it."; image click = PiP at playhead, drag to timeline = main clip, drag to viewer = photo PiP; audio + only, Add / Replace rules; the first main clip asks for the aspect ratio) | R-032 – R-037 read 「照現在的規則」 through it; where it differs from this spec's 「點或拖」 → Q-6, Q-7, Q-8 |
| `myedit/features/launcher-creations-ui-revamp.md` › 需要升級的 creation (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-creations-ui-revamp.md), ready_for_rd | approved spec | confirms the same upgrade dialog strings and that the Photo Editor and Video Editor panels share it (R-046) |
| `myedit/features/photo-editor-v2-add-creations-ui-on-left-panel.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-add-creations-ui-on-left-panel.md), ready_for_rd | approved spec of the twin panel | context only (same pin, sort, search and empty-state rules); no row rests on it |
| `myedit/product-rules/derived-video-editor-adding-main-clips.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-video-editor-adding-main-clips.md), 「自動整理的產品現況，不是 PM 規格」 | not human-confirmed: may not set an Expected Result | context only: today's aspect-ratio dialog title, Confirm / Cancel. Rows say 「today's aspect ratio prompt」 and do not quote it; Cancel → Q-10 |
| `myedit/features/video-editor-change-aspect-ratio.md` (https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-change-aspect-ratio.md), ready_for_rd, 「預計 2027-02-25 隨 v6.2 上線」 | approved spec of a later release | it removes the first-clip aspect ratio dialog in v6.2; this feature ships in v6.1 with today's rule → Q-10 (the row must be updated when v6.2 lands) |
| WebCES FAQ `webces/tech-guides/editor-engine-faq-video-clip-operations.md` (read-only mounted) | technical background | context only for the music Replace / Add dialog (Q-8) |

## What applies

- Spec status `ready_for_rd` (list_specs: Alpha 2027-01-12, Priority P1, RD Ray Chen, Design done, UI owner UJ).
- No conflict between the KC spec and the approved sibling specs on the panel's own rules (pins, sort memory, upgrade
  dialog). The add rules differ in wording (this spec: 「點或拖」 for every type; Uploads spec: video drag only, audio +
  only) → Q-6, Q-7.
- `list_ebugs` was refused in this session (tool permission), so open tickets for the feature are not known: no
  regression rows (rule 3). Not proof of none.
