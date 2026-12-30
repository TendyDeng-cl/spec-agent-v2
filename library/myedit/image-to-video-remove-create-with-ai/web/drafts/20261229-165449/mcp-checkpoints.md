# MCP checkpoints — myedit/image-to-video-remove-create-with-ai (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 16:55 +0800 · Test Case creation · draft 20261229-165449
- Agent: Claude Code session (spec-agent-v2, automated draft without human review). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only use). Env: demo (https://demo.myedit.online); no build with the feature yet, site not opened in this stage.
- Calls: search_knowledge 「Image to Video Custom 分頁 Create Image with AI Import a Photo」 (ok, 8 results); list_specs status all (ok; this spec ready_for_rd, Alpha 2027-01-12, P1, RD Eric Chou); get_spec_change_log for the spec (ok, 2 entries, 2026-12-01); list_ebugs scope all (refused: no permission in this session); get_document the spec (ok, version 41f1123, not yet live, planned v6.1 2027-01-28); get_document derived-image-to-video-auxiliary-input-settings.md (ok, code-derived, unconfirmed); list_questions specPath the spec (ok, 0); search_knowledge 「Image to Video Custom tab photo upload Import a Photo Replace hover mobile crop」 (ok, 8 results).
- Returned project: MyEdit on every reply.
- Result: R-001 – R-006 from the spec; R-007 from the spec's 「整個拿掉」 at the phone-width layout (Q-4). Code-derived page used only for Q-2 and Q-4; the import-source spec for Q-3.
- Status: resolved for authoring. Unresolved: Q-1 – Q-4 (PM). Not checked: registered eBugs (list_ebugs refused), Jira ME-1843, the Figma node 827-742.

## Next checkpoints (to record when they happen)
- Test Case review, before the first run (on a build with the feature), after the run, before each eBug.
