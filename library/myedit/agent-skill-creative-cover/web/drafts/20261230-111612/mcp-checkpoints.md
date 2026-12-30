# MCP checkpoints — myedit/agent-skill-creative-cover (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 11:16 TST · Test Case creation · draft 20261230-111612
- Agent: Claude Code session (spec-agent-v2, unattended draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit. Env: demo (https://demo.myedit.online); no build with the feature yet, site not opened in this stage.
- Calls: get_spec_change_log myedit/features/agent-skill-creative-cover.md (ok, 6 entries, newest 2026-12-29 14:50 ready_for_rd); list_questions specPath agent-skill-creative-cover (ok, 0 visible, 1 pending hidden); search_knowledge 「Agent Skill Creative Cover 影片封面 標題語言 Skills 下拉」 (ok, 8); get_document agent-skill-ux-improvement.md (ok); get_document agent-skill-collapsible-skill-guide.md (ok); get_document launcher-creations-ui-revamp.md (ok); search_knowledge 「MyEdit Agent 每則訊息扣 1 credit 生成失敗退點 image processing 卡片 image preview popup Open in Editor Download」 (ok, 8); search_knowledge 「MyEdit Agent Skills dropdown NEW tag order skill selection upload files rules」 (ok, 8); search_knowledge 「MyEdit Agent attachment limits video size format per message upload block」 (ok, 8); list_ebugs scope all (refused by session permissions, not run).
- Returned project: MyEdit on every reply.
- Result: shared rules R-005, R-008, R-009, R-015 – R-020, R-050, R-073 added from approved specs; Q-5, Q-7, Q-8, Q-11 from differences with approved or code-derived sources.
- Status: resolved for authoring. Unresolved: Q-1 – Q-12; open tickets not checked (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (the build with the feature), after the run, before each eBug.
