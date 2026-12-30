# MCP checkpoints — myedit/ai-mini-drama-support-seedance-2-5-draft-mode (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 11:27 TST · Test Case creation · draft 20261230-112643
- Agent: Claude Code session (spec-agent-v2, unattended draft; nobody available for questions). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo https://demo.myedit.online, no build with this feature yet (RD just started); no site access in this stage.
- Spec: myedit/features/ai-mini-drama-support-seedance-2-5-draft-mode.md, version c771b3df61b21be765a01ea98a994d10548b077c, read through get_document before this session (the spec-set file).
- Calls: search_knowledge 「AI Mini Drama Seedance 2.5 Draft mode Finalize」 (ok, 8 results, all this spec); get_spec_change_log (ok, 2 entries, both 2026-12-17); list_questions specPath (ok, 0 visible; list_specs says 2 open PM questions); list_ebugs scope all (refused: permission denied in this session); search_knowledge 「AI Mini Drama Video Production Export Video Regenerate All credits refund」 (ok, 8 results: parent spec ai-mini-drama.md, two derived documents, WebCES context); list_specs status ready_for_rd (ok; the spec: 待答 2 (PM 2), Alpha 2027-01-12, Design in progress).
- Returned project: MyEdit on every reply.
- Result: R-001 – R-083 from the spec; R-055, R-066 lean on the parent spec's excerpts; Q-1 (spec's own RD question), Q-2 (KC question #8c318f999ae0), Q-3 (no credit amounts anywhere).
- Status: resolved for authoring. Unresolved: Q-1 – Q-13; eBugs not checked (list_ebugs refused); the second open PM question on the spec is not visible to this account.

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (once a build with the feature is on demo), after the run, before each eBug (overlay › MyEdit).
