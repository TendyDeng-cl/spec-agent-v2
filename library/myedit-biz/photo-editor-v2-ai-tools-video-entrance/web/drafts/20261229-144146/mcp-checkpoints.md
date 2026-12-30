# MCP checkpoints — myedit-biz/photo-editor-v2-ai-tools-video-entrance (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 14:43 TST · Test Case creation · draft 20261229-144146
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Calls: get_spec_change_log myedit-biz/features/photo-editor-v2-ai-tools-video-entrance.md (ok, 4 entries, newest 2026-12-11); get_document product-rules/derived-photo-editor-ai-tools.md (ok); get_document product-rules/derived-image-to-video.md (ok); list_questions specPath (ok, 1: #c835ce2165a2 merged); search_knowledge ×3: video entrance / selection dialog (ok, 8); pop-up blocked prompt (ok, 8); Top Menu Use Photo / continue editing (ok, 8); list_specs ready_for_rd (ok: spec listed, Erin Chiu 2026-12-11, Alpha 2027-01-12, P2, RD Wei Lu); list_ebugs scope all (refused: permission denied in this session).
- Spec text: read before this session from the Knowledge Center (version f4dae64, the task's spec file).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-033 from the spec; code-derived rules used only as context (Q-2, Q-6, Q-7); Q-1 – Q-12.
- Status: resolved for authoring. Unresolved: Q-1 – Q-12; tickets not read (list_ebugs refused). Not checked: production; the spec's Figma files (not part of this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
