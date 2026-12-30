# MCP checkpoints — myedit/project-support-batch-delete (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 01:42 TST · Test Case creation · draft 20261230-013908
- Agent: Claude Code session (spec-agent-v2, unattended draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with the feature yet, site not opened in this stage.
- Calls: get_spec_change_log myedit/features/project-support-batch-delete.md (ok, 5 entries); search_knowledge 「Projects 頁 多選 批次刪除 Project Support Batch Delete」 (ok, 8); search_knowledge 「My Library 多選 刪除 Deleting... Selecting... {count} items Select All 錯誤對話框」 (ok, 8); list_ebugs scope all open (refused: tool permission in this session); list_specs ready_for_rd (ok; this spec P1, Alpha 2027-01-12); search_knowledge 「Launcher Projects page tabs search bar storage usage single project delete More menu」 (ok, 8); get_document myedit/tech-guides/feature-project-support-batch-delete.md (ok); get_document myedit/features/launcher-projects-add-search-bar.md (ok).
- Returned project: MyEdit on every reply.
- Result: spec version 915db2c is the newest (last change 2026-12-08); RD notes differ from the spec on Select All while loading and on other project types open elsewhere → Q-3, Q-10; closed unanswered questions → Q-6, Q-8, Q-9.
- Status: resolved for authoring. Unresolved: Q-1 – Q-10; eBug registry not read (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with the feature, after the run, before each eBug.
