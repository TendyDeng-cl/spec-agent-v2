# MCP checkpoints — myedit/photo-editor-v2-add-creations-ui-on-left-panel (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 06:14–06:19 (+0800) · Test Case creation · draft 20261230-061329
- Agent: Claude Code session (spec-agent-v2, REQ-001, no human available). Product: MyEdit. Connection:
  cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, the
  site was not opened in this stage.
- Calls: get_document myedit/features/photo-editor-v2-add-creations-ui-on-left-panel.md (ok, ready_for_rd, version
  01a6b022db9b, same as the spec file; not live, planned v6.1 2027-01-28); get_spec_change_log (ok, 5 entries, newest
  2026-12-28 Design font weight); search_knowledge 「Launcher Creations UI Revamp pin sort tool tag delete confirmation」
  (ok, 8 results); get_document myedit/features/launcher-creations-ui-revamp.md (ok, ready_for_rd 2026-12-22);
  get_document myedit/product-rules/derived-embedded-ai-image-generator.md (ok, code-derived); get_document
  myedit/product-rules/derived-free-plan-feature-gates.md (ok, code-derived); search_knowledge 「Photo Editor V2 left
  panel Projects panel guest sign in Photos panel add to canvas」 (ok, 8 results); list_specs ready_for_rd (ok, the
  feature listed: Alpha 2027-01-12, P1, RD Adrien Guo); list_ebugs scope all (refused: permission denied in this
  session; agent-registered tickets not checked).
- Returned project: MyEdit on every reply.
- Result: the shared Creations page rules (approved spec S04) set R-006, R-007, R-016, R-020, R-023, R-024, R-034;
  code-derived pages only describe today's generator and gates (Notes and fixtures, Q-15); no open KC question on this
  spec.
- Status: resolved for authoring. Unresolved: Q-1 – Q-15; tickets not checked (list_ebugs refused). Next checkpoints:
  Test Case review, before and after the first run, before each eBug.
