# MCP checkpoints — myedit/speech-to-text-ai-clean-up (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 20:43 (Asia/Taipei) · Test Case creation · draft 20261229-204318
- Agent: Claude Code session (spec-agent-v2, REQ-001, no human review). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, site not opened in this stage.
- Calls: get_spec_change_log myedit/features/speech-to-text-ai-clean-up.md (ok, 9 entries, newest 2026-12-28); search_knowledge 「Speech to Text 現行規則：上傳格式與長度限制、Audio Language Not Matched、轉錄扣點、未登入 Generate、範例音檔、下載 txt srt」 (ok, 8 results); list_ebugs scope all open (refused: permission denied in this session); get_document myedit/product-rules/derived-speech-to-text-tool.md (ok, code-derived); list_specs status ready_for_rd (ok, spec listed ready_for_rd, Alpha 2027-01-12); search_knowledge 「credit system insufficient credits purchase dialog shared across tools」 (ok, nothing for this feature); get_document myedit/tech-guides/derived-credit-system.md (ok, code-derived). The spec itself was read from the archived get_document text supplied with the request (version ff30652).
- Returned project: MyEdit on every reply.
- Result: spec ready_for_rd; the current page's field label differs from the spec (Q-2); sample audio refresh question #1d5ce0feb512 still waiting (Q-11); no dialog text for the shared buy-credits dialog.
- Status: resolved for authoring. Unresolved: Q-1 – Q-11; known eBugs not checked (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with the feature, after the run, before each eBug.
