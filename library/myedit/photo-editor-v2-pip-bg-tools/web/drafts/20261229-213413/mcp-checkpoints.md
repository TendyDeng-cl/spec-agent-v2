# MCP checkpoints — myedit/photo-editor-v2-pip-bg-tools (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 21:37 TST · Test Case creation · draft 20261229-213413
- Agent: Claude Code session (spec-agent-v2, unattended new-table draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, so no site access in this stage.
- Spec: the full text was read from the Knowledge Center beforehand (get_document, version d7aacbd, retrieved 2026-12-29) and copied in by new-draft.ts.
- Calls: get_spec_change_log myedit/features/photo-editor-v2-pip-bg-tools.md (ok, 5 entries); list_questions specPath = this spec (ok, 1 listed: #0f75cbf3de3f promoted; 1 more open, not visible); search_knowledge 「Background Removal 獨立工具 預設色 Color 3 格、Blur Degree 1–100 預設 50、處理中畫面與錯誤訊息」 (ok, 8 results); search_knowledge 「AI People Background Styles Recent Gen credits per generation insufficient credits dialog」 (ok, 8 results, context only); search_knowledge 「Photo Editor PiP toolbar AI Tools menu Done Discard small room Undo Redo」 (ok, 8 results); list_specs status ready_for_rd (ok, saved to a file, this spec's row read); list_ebugs scope all open (refused by the session's permission mode, not run).
- Returned project: MyEdit on every reply.
- Result: no rule beyond the spec; code-derived standalone-tool documents kept as context only (knowledge-center.md).
- Status: resolved for authoring. Unresolved: Q-1 – Q-12; open tickets not checked (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run, after the run, before each eBug.
