# MCP checkpoints — myedit-biz/image-to-video-remove-create-with-ai (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 12:00 TST · Test Case creation · draft 20261230-115934
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Calls: get_document myedit-biz/features/image-to-video-remove-create-with-ai.md (ok, version e89817c, ready_for_rd, Design not_needed, P1, v2.1 2027-01-28); get_spec_change_log (ok, 3 entries, newest 2026-12-09); list_questions specPath (ok, 0); search_knowledge 「Image to Video Custom tab photo slot Create Image with AI Import a Photo」 (ok, 8); search_knowledge 「Product Video photo upload dialog Create Image with AI」 (ok, 8); get_document myedit-biz/product-rules/derived-image-to-video.md (ok); list_ebugs scope all (refused: session permission).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-014 from the spec; code-derived rules used only for entries and navigation (Q-3, Q-4) and context (Q-5).
- Status: resolved for authoring. Unresolved: Q-1 – Q-5. Not checked: known eBugs (list_ebugs refused); production; the Figma link (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (standing input 7).
