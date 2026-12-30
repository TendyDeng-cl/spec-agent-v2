# MCP checkpoints — myedit-biz/photo-editor-v2-auto-line-break-when-text-exceeds-the-bounding-box (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 17:06 +0800 · Test Case creation · draft 20261229-170452
- Agent: Claude Code (spec-agent-v2, automated draft, no human review in the run). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (business-demo.myedit.online); no build with this feature yet.
- Spec text: read from the Knowledge Center before the run (get_document, version token 78bc219b7b4ae7ad68722f60f41fcdc520c5397b), given as the spec file.
- Calls: get_spec_change_log (spec; 5 entries, latest 2026-12-01); search_knowledge 「Photo Editor V2 文字 Auto Line Break 自動換行 文字框 畫布邊緣 Auto width Fixed width」 (8); list_questions specPath = the spec (0); list_ebugs scope all open (refused: permission denied in this session); get_document product-rules/derived-photo-editor-text-auto-line-break.md (ok, 「未經人確認」); list_specs status ready_for_rd (the spec listed: ready_for_rd, Alpha 2027-01-12, P2); search_knowledge 「Photo Editor V2 text toolbar Direction vertical horizontal Add Text rotate handle canvas size project save reopen」 (8).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-052 written; Q-1 – Q-6 open.
- Status: resolved for authoring. Unresolved: Q-1 – Q-6; agent-registered eBugs not listed (refused call); ECL tickets not checked; no Testing Request RD Note (no build).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run, after the run, before each eBug (overlay › MyEdit).
