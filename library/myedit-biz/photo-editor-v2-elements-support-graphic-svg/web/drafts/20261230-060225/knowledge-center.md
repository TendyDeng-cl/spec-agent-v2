# Knowledge Center — myedit-biz/photo-editor-v2-elements-support-graphic-svg (web)

Standing input 7, read 2026-12-30 on cl-knowledge-center-myedit-biz (every reply 「📌 專案：MyEdit Biz」). Calls are
logged in `mcp-checkpoints.md`.

| Source | Authority | What applies |
|---|---|---|
| [KC spec](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/photo-editor-v2-elements-support-graphic-svg.md) (ready_for_rd, 2026-12-09, version 610189d) | Approved spec: sets Expected Results | The whole table. |
| [Spec change log](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/photo-editor-v2-elements-support-graphic-svg.md) (get_spec_change_log) | Approved spec history | 2026-12-04 moved from MyEdit, scope set to the three Biz tools, same CMS as MyEdit, paid rule changed to Biz Pro, status → ready_for_rd; 2026-12-09 the MyEdit Design is behaviour only. No change after the spec set's version. |
| list_specs (ready_for_rd) | Board data | P1, Alpha 2027-01-12, RD Neo Shen, due with v2.1 on 2027-01-28. Design shown as 「已完成（UI Owner：Mini），已與 RD Tune」, while the spec says no Biz Design is attached (Q-1). |
| list_questions (specPath) | — | 0 questions linked to the spec. |
| list_ebugs | — | Not checked: the call was refused by the session's permission mode (0 would not prove none anyway). |
| [RD implementation note](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/tech-guides/feature-photo-editor-v2-elements-support-graphic-svg.md) (Neo Shen, 2026-12-28, PR #2970 not merged) | RD's own note on the code, not a PM rule: may not set an Expected Result | (a) Graphics data are read from the CMS of product `MyEditBiz`, which held 0 SVG items on test and production on 2026-12-28, while the spec says Biz uses the same CMS data as MyEdit and names a MyEdit API (Q-2). (b) The colour panel is titled "Color Options" after the Biz Shape fill panel, while the spec names it 「Graphic Colors」 (Q-3). (c) Dragging in the colour picker previews only; one Undo step when the picker closes with a different colour (Q-6). (d) Fixes in the same PR (Recently Used cleared, See All back jumps to top, extra Undo steps in colour panels): not spec, not added. |
| [Photo Editor Element Panel](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/tech-guides/derived-photo-editor-element-panel.md) (code-derived, 「未經人確認」) | Current behaviour only: may not set an Expected Result | Stickers today: search on Enter or the magnifier, a no-match text, Recently Used carousel, cover cards of 9 thumbnails, CMS failure shows only Recently Used and search. Used only to confirm that the rows' "as Stickers" comparisons can be made on the same build. |
| [Editing Service: Photo Editor Elements](https://rdccwebengine.clt.gocyberlink.com/doc/editing-service/tech-guides/editor-feature-to-engine-photo-elements.md) (mounted read-only) | Technical background | Recolour edits one colour list entry per original colour; says MyEdit Biz has no Graphic (today). No row rests on it. |
