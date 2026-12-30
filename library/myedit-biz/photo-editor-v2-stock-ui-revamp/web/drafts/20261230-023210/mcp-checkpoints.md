# MCP checkpoints — myedit-biz/photo-editor-v2-stock-ui-revamp (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 02:33 TST · Test Case creation · draft 20261230-023210
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Calls: get_document myedit-biz/features/photo-editor-v2-stock-ui-revamp.md (ok, version 5f2b225, ready_for_rd, Design pending); get_spec_change_log same path (ok, 3 entries, newest 2026-12-22); list_specs status ready_for_rd (ok, the spec listed, Alpha 2027-01-12, RD Jack Chen); search_knowledge ×4: Stock panel / Recently used / See all (ok, 8); Photo Stock premium mark / upgrade prompt (ok, 8); small-screen mask 1200 px (ok, 8); Design from Scratch / AI Product Post entry (ok, 8); get_document myedit-biz/tech-guides/derived-photo-editor-side-panels.md (ok, code-derived); list_ebugs scope all (refused: permission denied in this session).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-035 from the spec; code-derived documents only as context (Q-1, Q-2, Q-5).
- Status: resolved for authoring. Unresolved: Q-1 – Q-11. Not checked: production; ECL tickets (list_ebugs refused); Figma B09 (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
