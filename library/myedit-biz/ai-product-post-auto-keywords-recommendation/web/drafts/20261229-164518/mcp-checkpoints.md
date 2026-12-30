# MCP checkpoints — myedit-biz/ai-product-post-auto-keywords-recommendation (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 16:47 +0800 · Test Case creation · draft 20261229-164518
- Agent: Claude Code (spec-agent-v2), unattended RD-start run. Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Calls: get_spec_change_log myedit-biz/features/ai-product-post-auto-keywords-recommendation.md (ok, 8 entries, newest 2026-12-14 13:55 Erin Chiu); search_knowledge ×3: keywords field 150 / Product Information (ok, 8); Explore Popular Ideas Try prompt replace dialog (ok, 8); keywords counter at limit / template language Standard (ok, 8); list_questions specPath (ok, 3, all promoted); list_specs status ready_for_rd (ok, the spec listed: P2, Alpha 2027-01-12, 1 undispatched question); list_ebugs scope all (refused: permission denied in this session).
- Spec text: read before this run with get_document (version token 387d1965237cfc39127695539d20864f8b5291b3), file given as the spec.
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-047 from the spec; code-derived rules used only as context (Q-6, Q-7, Q-10).
- Status: resolved for authoring. Unresolved: Q-1 – Q-11. Not checked: known eBugs (list_ebugs refused); production; Figma (not read, not owed).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
