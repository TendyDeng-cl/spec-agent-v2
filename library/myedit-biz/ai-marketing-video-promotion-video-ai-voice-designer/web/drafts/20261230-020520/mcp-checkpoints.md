# MCP checkpoints — myedit-biz/ai-marketing-video-promotion-video-ai-voice-designer (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 02:05 TST · Test Case creation · draft 20261230-020520
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Calls: get_spec_change_log for the spec (ok, 2 entries, 2026-12-02); search_knowledge 「AI Marketing Video Promotion Video Voice-over AI Voice Designer」 (ok, 8); list_questions specPath (ok, 0); list_ebugs scope all (refused by the session's permissions, not run); get_document product-rules/derived-voice-selection-and-voice-clone.md (ok); get_document features/ai-marketing-video-promotion-video-ai-voice-clone-remove-premium-only-access.md (ok); search_knowledge 「AI Voice Designer credits」 (ok, 8, no price stated). The spec itself was read from the archived get_document text (version 54243b83f5f7ba7471e95258d6b1209190feed72). list_specs not called (status taken from the spec's own header and the change log: ready_for_rd).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-009 from the spec; code-derived documents used only as context (Q-3, Q-4).
- Status: resolved for authoring. Unresolved: Q-1 – Q-7. Not checked: open tickets (list_ebugs refused), production, the Figma link (not owed in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
