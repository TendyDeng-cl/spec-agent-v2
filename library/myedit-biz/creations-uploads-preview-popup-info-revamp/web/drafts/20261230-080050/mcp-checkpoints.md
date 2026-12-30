# MCP checkpoints — myedit-biz/creations-uploads-preview-popup-info-revamp (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 08:01 TST · Test Case creation · draft 20261230-080050
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Spec text: read from the KC with get_document before this session (version 5d26295, retrieved 2026-12-30), given as the spec file.
- Calls: get_spec_change_log (ok, 2 entries: 2026-12-03, 2026-12-04); list_questions specPath (ok, 0); list_ebugs scope all open (refused: permission denied in this session); search_knowledge ×3: Creations Uploads preview popup Open in Editor Download B06 (ok, 8); Creations tool tags naming B04 upgrade window expiring (ok, 8); My Library preview Use Prompt delete dialog (ok, 8); get_document features/add-open-in-editor-to-creations-uploads.md (ok, B06); get_document features/launcher-creations-ui-revamp.md (ok, B04).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-058 from the spec, with B04 / B06 for the rules it defers to; code-derived notes used only as context (Q-2, Q-8).
- Status: resolved for authoring. Unresolved: Q-1 – Q-11. Not checked: open eBugs (list_ebugs refused), production, the B17 Figma (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (standing input 7).
