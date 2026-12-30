# MCP checkpoints — myedit-biz/photo-editor-v2-add-creations-ui-on-left-panel (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 07:05 (TST) · Test Case creation · draft 20261230-070223
- Agent: Claude Code (spec-agent-v2, automated draft, no human review). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Spec text: the archived get_document copy given with the task (version 2b0d03a64f8a7a148fee1a345ae46c1922203bf6, retrieved 2026-12-30).
- Calls: get_spec_change_log (ok, 1 entry 2026-12-02); list_questions specPath (ok, 0); search_knowledge ×3: Creations panel / AI Generate (ok, 8), Launcher Creations upgrade window / pin / delete (ok, 8), Photos panel add to canvas / small-screen mask (ok, 8); get_document myedit-biz/features/launcher-creations-ui-revamp.md (ok, ready_for_rd 2026-12-28); list_ebugs scope all (refused: permission denied in this session).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-050 from the spec; B04 used only as context for Open questions; Q-1 – Q-19.
- Status: resolved for authoring. Unresolved: Q-1 – Q-19; agent-registered eBugs not listed. Not checked: production; ECL tickets; the B07 Figma (not read in this run).
- Figma: no calls.

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
