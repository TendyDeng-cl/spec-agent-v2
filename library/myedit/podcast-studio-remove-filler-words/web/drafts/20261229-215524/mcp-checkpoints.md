# MCP checkpoints — myedit/podcast-studio-remove-filler-words (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 21:56 TST · Test Case creation · draft 20261229-215524
- Agent: Claude Code session (spec-agent-v2, REQ-001), unattended. Product: MyEdit. Connection: cl-knowledge-center-myedit. Env: demo (https://demo.myedit.online); no build with this feature yet, no site access in this stage.
- Calls: get_spec_change_log myedit/features/podcast-studio-remove-filler-words.md (ok, 9 entries); list_specs status ready_for_rd (ok, the spec listed, no open questions); search_knowledge 「Podcast Studio Filler Words 移除口頭禪 Remove all Keep Restore」 (ok, 8 results); search_knowledge 「Podcast Studio shared read-only project left rail disabled」 (ok, 8 results); search_knowledge 「Podcast Studio Transcribe credits cancel refund Detect Pause」 (ok, 8 results); search_knowledge 「premium feature upgrade popup Audio Pro Studio Pro Creator Pro crown audio tools」 (ok, 8 results); search_knowledge 「Filler Words credit action ID Transcribe credits」 (ok, no credit table for this feature); list_ebugs scope all (refused by session permissions, not run).
- Returned project: MyEdit on every reply.
- Result: spec read in full (archived copy, version 5a15994); no conflict between the spec and the Knowledge Center; credit amounts not found → Q-1.
- Status: resolved for authoring. Unresolved: Q-1 – Q-12; known eBugs not checked (list_ebugs refused). Not checked: production credits.

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run, after the run, before each eBug (overlay › MyEdit).
