# MCP checkpoints — myedit-biz/video-tools-auto-resize-reference-images (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 12:07 (TST) · Test Case creation · draft 20261230-120724
- Agent: Claude Code (spec-agent-v2), no human review before the draft. Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Spec: read from the archived get_document text supplied with the task (KC version 19f314566cb67470d9ee762e941d31f20e477c40, ready_for_rd).
- Calls: get_document derived-ai-video-generator-settings.md (ok), derived-video-edit-by-chat.md (ok), features/ai-image-generator-auto-resize-reference-images.md (ok); get_spec_change_log (ok, 8 entries); list_questions specPath (ok, 3 listed, 4 open not listed to this caller); list_questions id ×3 (#f2a1a04d5a18, #92ef1fd115d8, #2506af4dfd5a: open, no answers); get_document of those three questions (ok); search_knowledge ×1 (ok, 8 sections + 3 history questions, incl. #61b51920cabb); list_ebugs scope all open (refused: no permission in this session).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-034 from the spec and its merged answers; per-model limits from the code-derived documents the spec cites (Q-1).
- Status: resolved for authoring. Unresolved: Q-1 – Q-13. Not checked: known eBugs (list_ebugs refused), production, the site itself (no build).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7), and list_ebugs once it is allowed.
