# MCP checkpoints — myedit-biz/ai-marketing-video-promotion-video-ai-voice-clone-remove-premium-only-access (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 02:12 TST · Test Case creation · draft 20261230-021045
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Calls: get_document product-rules/derived-voice-selection-and-voice-clone.md (ok); get_spec_change_log for the spec (ok, 4 entries, 2026-11-27); list_questions specPath (ok, 0); search_knowledge 「AI Marketing Video Promotion Video voice-over Custom voice clone Biz Pro」 (ok, 8); get_document product-rules/derived-ai-video-storyteller.md (ok); list_ebugs scope all (refused: tool permission denied); search_knowledge 「MyEdit Biz subscription plans Free Biz Pro tiers」 (ok, 8). The spec itself was supplied as a file read from the Knowledge Center with get_document (version 21d00b1).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-017 from the spec; code-derived documents used only for navigation and gaps (Q-1 – Q-4).
- Status: resolved for authoring. Unresolved: Q-1 – Q-4; known tickets not read (list_ebugs refused). Not checked: production; the Figma section of the spec (not owed).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
