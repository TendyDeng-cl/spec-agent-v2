# MCP checkpoints — myedit/photo-editor-v2-stock-ui-revamp (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 21:20 TST · Test Case creation · draft 20261229-211546
- Agent: Claude Code (spec-agent-v2), unattended draft. Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with the feature yet; no site run.
- Calls: search_knowledge 「Photo Editor Stock panel Recently used See all」 (ok, 8 sections + 2 related questions); get_spec_change_log myedit/features/photo-editor-v2-stock-ui-revamp.md (ok, 4 entries); list_specs status ready_for_rd (ok, the spec listed: Alpha 2027-01-12, P1); get_document myedit/product-rules/derived-photo-panel-stock-and-uploads.md (ok, code-derived); list_ebugs scope all (refused: permission mode). The spec text itself was retrieved before this session with get_document (version 89a0bb8).
- Returned project: MyEdit on every reply.
- Result: R-001 – R-029 from the spec and its two answered questions; code-derived rules used only as context (Q-2, Q-3, Q-7, Q-9).
- Status: resolved for authoring. Unresolved: Q-1 – Q-11; agent-registered eBugs not listed. Not checked: production; the Figma Design and PM boards (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
