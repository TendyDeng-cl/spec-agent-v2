# MCP checkpoints — myedit/video-editor-video-effect (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-28 20:28 TST · Test Case creation · draft 20261228-202705
- Agent: Claude Code (spec-agent-v2, unattended draft run). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet.
- Calls: get_spec_change_log myedit/features/video-editor-video-effect.md (7 entries, ok); search_knowledge ×2 (8 passages each, ok); list_questions specPath video-editor-video-effect (1, #dcaae94883e6 promoted); get_document myedit/product-rules/derived-video-editor-transition-effects.md (ok); list_ebugs scope all → refused by session permissions (not run).
- Spec text: read from the Knowledge Center by the requester before this run (version db4469948bda, retrieved 2026-12-28), given as the spec file.
- Returned project: MyEdit on every reply.
- Result: R-001 – R-093 written; Q-1 – Q-21 open.
- Status: resolved for authoring. Unresolved: Q-1 – Q-21; ticket list not read (list_ebugs refused); Figma and the template list not read.

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (build with the feature on demo), after the run, before each eBug.
