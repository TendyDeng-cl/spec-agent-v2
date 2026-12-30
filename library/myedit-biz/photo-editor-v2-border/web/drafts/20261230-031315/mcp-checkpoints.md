# MCP checkpoints — myedit-biz/photo-editor-v2-border (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 03:13 +0800 · Test Case creation · draft 20261230-031315
- Agent: Claude Code (spec-agent-v2, unattended draft run). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with the feature yet (RD started MB-501).
- Spec: features/photo-editor-v2-border.md, version d049e62c5a03e56718b04110fbe41ab4861a3e2e, read with get_document and handed to this run as a file (archived in specs/2026-12-30/).
- Calls: get_spec_change_log photo-editor-v2-border (4 entries, ok); search_knowledge 「Photo Editor V2 Border 邊框 Toolbar Color Thickness Blur Opacity」 (8), 「Shape Outline 面板 Recently Used 色盤 None 數值輸入 超出範圍」 (8), 「Photo Editor Undo Redo Duplicate Copy Paste 圖層面板縮圖 Export 專案儲存」 (8); list_questions specPath photo-editor-v2-border (0); list_specs status ready_for_rd (132, the spec among them); list_ebugs scope all → refused (permission not granted in this session).
- Returned project: MyEdit Biz on every reply.
- Figma: not read in this run (the request says the links are not owed).
- Result: R-001 – R-042 written; Q-1 – Q-12 open.
- Status: resolved for authoring. Unresolved: Q-1 – Q-12; agent-registered eBugs not listed (list_ebugs refused); ECL tickets and the TR's RD Note not checked (no build yet).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run, after the run, before each eBug (expectation gate, overlay › MyEdit).
