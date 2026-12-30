# MCP checkpoints — myedit/video-editor-add-upload-ui-on-left-panel (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 21:26 TST · Test Case creation · draft 20261229-212246
- Agent: Claude Code session (spec-agent-v2, unattended draft run). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, site not opened in this stage.
- Calls: get_spec_change_log myedit/features/video-editor-add-upload-ui-on-left-panel.md (ok, 3 entries); list_questions specPath (ok, 1 listed, 2 open not listed); list_questions id fa3df926b34f (ok, open); list_questions id dc9d027a6031 (ok, open, 1 comment); get_document of both open questions (ok); search_knowledge 「Launcher Uploads page pins sorting delete confirmation Recordings tag empty state strings Drop files here to upload」 (ok, 8 results); get_document myedit/features/launcher-uploads-ui-revamp.md (ok, ready_for_rd 2026-12-08); search_knowledge 「Video Editor upload media formats size limit error dialog storage full current behavior Videos Photos Music panel」 (ok, 8 results); list_specs status ready_for_rd (ok); list_ebugs scope all open (refused by the session's permissions, not run).
- Returned project: MyEdit on every reply.
- Result: two open PM questions on the spec → Q-1 (Audio tab All tag), Q-2 (drag to timeline / viewer). Launcher S05 read as the shared-rule reference (R-031, R-034; Q-3 – Q-5).
- Status: resolved for authoring. Unresolved: Q-1 – Q-8; known eBugs not checked (list_ebugs refused); Design (pending, due 2027-01-05) and Figma not read.

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with the feature, after the run, before each eBug.
