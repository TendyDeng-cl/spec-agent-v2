# MCP checkpoints — myedit/video-editor-stock-ui-revamp (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 21:04 (Asia/Taipei) · Test Case creation · draft 20261229-210356
- Agent: Claude Code session (spec-agent-v2, unattended draft). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online), no build with the feature yet; no site access in this stage.
- Calls: get_spec_change_log myedit/features/video-editor-stock-ui-revamp.md (ok, 7 entries, newest 2026-12-28 Design-only); search_knowledge 「Video Editor Stock panel Recently used stock videos images audio Music Sound Effects」 (ok, 8 results); list_specs status ready_for_rd (ok; spec ready_for_rd, Alpha 2027-01-12, P1); get_document myedit/product-rules/derived-video-editor-video-panel.md (ok, code-derived); get_document myedit/product-rules/derived-video-editor-music-panel.md (ok, code-derived); get_document myedit/features/photo-editor-v2-stock-ui-revamp.md (ok, ready_for_rd); search_knowledge 「Recently used stock item removed from library how it is handled today」 (ok, nothing on today's handling); search_knowledge 「Video Editor Photos panel stock photos premium mark upgrade click adds PiP at playhead」 (ok); search_knowledge 「Video Editor left rail Uploads Creations Text Subtitles Stickers Transitions Projects」 (ok); list_ebugs scope all (refused: permission denied in this session).
- Returned project: MyEdit on every reply.
- Result: spec text matches the copied version afc6577; shared rules from S09 (Image list) and S15 (rail) agree; Video as PiP (v6.2, need_rd_check) noted for TC-017 / TC-025; nothing found on today's removed-item handling (Q-4) or Premium marks (Q-5).
- Status: resolved for authoring. Unresolved: Q-1 – Q-10; open eBugs not checked (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (build with the feature confirmed by QA), after the run, before each eBug.
