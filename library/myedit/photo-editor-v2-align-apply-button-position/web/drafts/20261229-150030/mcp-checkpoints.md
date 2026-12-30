# MCP checkpoints — myedit/photo-editor-v2-align-apply-button-position (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 15:01 TST (Asia/Taipei) · Test Case creation · draft 20261229-150030
- Agent: Claude Code session (spec-agent-v2, automated draft run, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature on the site yet, site not opened in this stage.
- Calls: get_document myedit/features/photo-editor-v2-align-apply-button-position.md (ok, ready_for_rd, version 548aff4, not live, planned 2027-01-28 v6.1); get_spec_change_log (ok, 4 entries, newest 2026-12-07); list_questions specPath (ok, 0); search_knowledge 「Photo Editor V2 Mask Crop/Rotate Apply Done Discard 工具列」 (ok, 8); search_knowledge 「Photo Editor AI Extender Extend More Recent Gen」 (ok, 8); search_knowledge 「Photo Editor Enhance Done Discard top toolbar」 (ok, 8); search_knowledge 「AI Magic Designer Create from Scratch Photo Editor V2 shared toolbar Mask Crop entry」 (ok, 8); list_ebugs scope all (refused: permission denied in this session).
- Returned project: MyEdit on every reply.
- Result: spec text identical to the spec set; X removal confirmed by #b7cf155da9fa (in the spec). Code-derived docs used for variants and context only (knowledge-center.md). Q-1 (Esc), Q-2 (classic Photo Editor), Q-3 (Done before any change) opened.
- Status: resolved for authoring. Unresolved: Q-1 – Q-3; open eBugs not read (list_ebugs refused); Figma PM board not read (brief).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (with a build that has the feature), after the run, before each eBug (overlay › MyEdit).
