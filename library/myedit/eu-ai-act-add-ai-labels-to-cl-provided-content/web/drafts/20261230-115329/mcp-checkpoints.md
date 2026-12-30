# MCP checkpoints — myedit/eu-ai-act-add-ai-labels-to-cl-provided-content (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 11:54 TST · Test Case creation · draft 20261230-115329
- Agent: Claude Code session (spec-agent-v2, automated draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, site not opened in this stage.
- Calls: get_spec_change_log myedit/features/eu-ai-act-add-ai-labels-to-cl-provided-content.md (ok, 3 entries, newest 2026-12-29 17:39); search_knowledge 「EU AI Act AI label tooltip next to MyEdit logo header」 (ok, the spec's own sections); list_questions specPath = the spec (ok, 0); search_knowledge 「MyEdit supported UI languages list」 (ok, context only: meeting slide); search_knowledge 「MyEdit header logo Launcher tool room editor mobile layout 600px」 (ok, context only: derived-user-menu, code-derived); list_ebugs scope all (refused: no permission in this session).
- Returned project: MyEdit on every reply.
- Result: no rule beyond the spec; Q-5 (mobile width) and Q-8 (language list) note the context sources.
- Status: resolved for authoring. Unresolved: Q-1 – Q-8; eBug registry not read.

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (once a build with the feature is on the test site), after the run, before each eBug.
