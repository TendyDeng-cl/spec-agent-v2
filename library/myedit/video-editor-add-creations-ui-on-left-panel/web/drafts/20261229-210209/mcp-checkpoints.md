# MCP checkpoints — myedit/video-editor-add-creations-ui-on-left-panel (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 21:02 TST · Test Case creation · draft 20261229-210209
- Agent: Claude Code session (spec-agent-v2, unattended draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit. Env: demo (https://demo.myedit.online); no build with this feature yet, site not opened in this stage.
- Spec read beforehand from the Knowledge Center (get_document, exact text) at version a3903ca831647db7ba67b8cb60dc214749fccba2.
- Calls: get_spec_change_log myedit/features/video-editor-add-creations-ui-on-left-panel.md (ok, 5 entries; newest 2026-12-29 18:03 Design update of the Audio card's pin and More); search_knowledge 「Video Editor Creations panel left rail Made with sort pin More info card」 (ok, 8 results); search_knowledge 「Launcher Creations UI Revamp pin sort Delete confirmation dialog text」 (ok, 8 results); search_knowledge 「Video Editor add first clip aspect ratio prompt; add audio replaces music track confirmation」 (ok, 8 results); list_specs status ready_for_rd (ok; this spec ready_for_rd, Alpha 2027-01-12, P1); list_ebugs scope all open (refused: tool permission denied in this session).
- Returned project: MyEdit on every reply.
- Result: knowledge-center.md; Q-6 – Q-8 (add rules vs the Uploads panel spec), Q-10 (aspect-ratio prompt, v6.2 removes it), Q-12 (Design update after this spec version).
- Status: resolved for authoring. Unresolved: Q-1 – Q-15; open eBugs not listed (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (once a build with the feature is on demo), after the run, before each eBug.
