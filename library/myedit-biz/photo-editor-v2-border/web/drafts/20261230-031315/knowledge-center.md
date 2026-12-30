# Knowledge Center — myedit-biz/photo-editor-v2-border (web), draft 20261230-031315

Standing input 7 (analysis.md, product profile): each source is marked by its authority. Only an approved spec or a
person's decision sets an expected result; code-derived documents and search summaries are context. Connection:
cl-knowledge-center-myedit-biz; every reply said 「📌 專案：MyEdit Biz（myedit-biz）」. The MyEdit connection was not used.

| Source | Authority | Used for |
|---|---|---|
| [features/photo-editor-v2-border.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/photo-editor-v2-border.md) (version d049e62, archived in `specs/2026-12-30/`) | PM spec, ready_for_rd, updated 2026-12-09, PM Erin Chiu, Jira MB-501; Design pending (UI Owner Mini, 「待與 RD Tune」); search marks it 「尚未上線，預計 2027-01-28 隨 v2.1 上線」; RD Nina Yang | every requirement R-001 – R-042 |
| Spec change log (get_spec_change_log) | record of PM edits | 2026-12-04 moved from MyEdit (scope changed to Biz Photo Editor V2, AI Product Post, Design from Scratch; Border after Mask, before Corner; Thickness 0–10 integer as Biz Shape Outline), 2026-12-04 set ready_for_rd, 2026-12-09 MyEdit Design marked as behaviour reference only (no change after that) |
| list_questions (specPath photo-editor-v2-border) | question queue | 0 questions linked to the spec |
| list_specs (ready_for_rd) | spec status list | the spec is ready_for_rd (Alpha 2027-01-12, P1); nothing to flag in update-plan.md |
| Question #5045759e2628 (search result, 「已統整」) | PM proposal sent to Design, 2026-11-06 | context only: Thickness with a 0.1 step and a minimum above 0 was proposed for Shape Outline and Photo Border; the newer spec text (PM 2026-12-04) keeps 0–10 integers, so the rows follow the spec and Q-4 asks about Thickness 0 |
| [product-rules / tech-guides derived-photo-editor-element-panel.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/tech-guides/derived-photo-editor-element-panel.md) › Shape Side Panels (search result) | code-derived by schedule, 「自動整理的產品現況，不是 PM 規格」 | context: Biz Shape Outline today has colour (「無」 disables the outline), Thickness 0–10 step 1, Blur 0–100, Opacity 0–100; never an expected result |
| Editing Service FAQs (read-only mount, search results): photo border defaults, image opacity vs border, crop mode hides border, undo/redo, copy/paste/duplicate | code-derived, MyEdit's own panel (「只有 MyEdit 有這個面板」, 「MyEdit Biz 沒有照片邊框」) | context only: told the passes what to vary (Q-3 Undo, Q-7 photo Opacity, Q-8 Crop/Rotate mode); no row asserts them |
| list_ebugs | — | refused in this session (permission not granted); open agent-registered tickets were not checked (rule 3 owed at review) |

Not settled by the Knowledge Center: Q-1 – Q-12 (requirements.md). No question was sent to PM (ask_question only when
the user asks).
