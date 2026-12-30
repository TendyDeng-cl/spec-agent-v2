# MCP checkpoints — myedit-biz/project-support-batch-delete (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 07:52 TST · Test Case creation · draft 20261230-074928
- Agent: Claude Code (spec-agent-v2), unattended run. Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Spec text: read from the brief's archived KC copy (get_document, version e97a6a25e0a2bf0aa56fe7b0be28cc917cd77972).
- Calls: search_knowledge 「Projects page batch delete multi-select」 (ok, 8); list_specs status all (ok: ready_for_rd, 2026-12-07, Alpha 2027-01-12, Design 設計中 Mini); get_spec_change_log project-support-batch-delete.md (ok, 3 entries); list_ebugs scope all open (denied: tool permission in this session); get_document product-rules/derived-my-projects-page.md (ok, code-derived); search_knowledge 「My Library multi-select Deleting progress Selecting items delete error dialog」 (ok, 8); search_knowledge 「small-screen mask below 1200 px Projects page」 (ok, 8).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-042 from the spec; code-derived documents used only to word Open questions (Q-2, Q-4, Q-9, Q-12).
- Status: resolved for authoring. Unresolved: Q-1 – Q-13. Not checked: eBug list (denied), production, the Figma boards (not owed), the MyEdit S13 spec (other connection).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
