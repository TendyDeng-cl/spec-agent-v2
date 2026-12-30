# MCP checkpoints — myedit-biz/photo-editor-v2-photo-edit-by-chat (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 02:57 (TST) · Test Case creation · draft 20261230-025715
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Spec text: archived get_document copy given with the task (version f6b7034, retrieved 2026-12-30), not fetched again.
- Calls: get_spec_change_log myedit-biz/features/photo-editor-v2-photo-edit-by-chat.md (ok, 3 entries); list_questions specPath (ok, 1: #ceddb545a537 promoted); list_ebugs scope all (refused by session permissions, not run); search_knowledge ×4: Photo Editor V2 AI Tools Done / Discard / Show Original (ok, 8); Agent Photo Edit by Chat credits per model (ok, 8: no price numbers); AI Replace inappropriate content (ok, 8); cloud storage limit before generate (ok, 8); get_document myedit-biz/product-rules/derived-photo-editor-ai-tools.md (ok); get_document myedit/product-rules/derived-photo-edit-by-chat-conversation-flow.md (refused: outside the project's folder).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-071 from the spec; code-derived rules used only as context (Q-3, Q-10); Q-11 from the Launcher Creations spec.
- Status: resolved for authoring. Unresolved: Q-1 – Q-18. Not checked: agent-registered eBugs (list_ebugs refused); ECL tickets; the MyEdit reference documents; the Biz Design (not drawn yet); production.
- Figma: none (the spec has no Figma link; not owed in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the first run on a build with this feature, before each eBug: fresh stage-specific searches (analysis.md standing input 7), and list_ebugs once permitted.
