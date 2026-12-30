# MCP checkpoints — myedit-biz/photo-editor-v2-uploads-ui-revamp (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 07:04 TST · Test Case creation · draft 20261230-070417
- Agent: Claude Code (spec-agent-v2), unattended draft. Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Calls: get_document myedit-biz/features/photo-editor-v2-uploads-ui-revamp.md (ok, ready_for_rd, version 6782ed4, same as the spec file); get_spec_change_log (ok, 3 entries, latest 2026-12-28); list_questions specPath (ok, 0); list_ebugs scope all (refused: permission denied in this session); list_specs ready_for_rd (ok, the spec listed: Alpha 2027-01-12, P1, RD Lucas Wang, Design pending); search_knowledge ×5: Photo Editor V2 Uploads panel (ok, 8); Launcher Uploads delete / pin / drag and drop (ok, 8); upload limits and error dialog (ok, 8); small-screen mask 1200 px (ok, 8); logo leave-the-room dialog (ok, 8); get_document myedit-biz/features/launcher-uploads-ui-revamp.md (ok, ready_for_rd 2026-12-08).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-041 from the spec; code-derived documents used as context only (Q-2, Q-11, Q-12).
- Status: resolved for authoring. Unresolved: Q-1 – Q-15; eBug registry not read (list_ebugs refused). Not checked: production; the Biz Design and Figma (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (standing input 7).
