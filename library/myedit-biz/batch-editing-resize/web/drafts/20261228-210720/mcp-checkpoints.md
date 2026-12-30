# MCP checkpoints — myedit-biz/batch-editing-resize (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-28 21:09 TST · Test Case creation · draft 20261228-210720
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Spec text: given as a file read straight from the Knowledge Center (get_document, version 2ff9d595985cf5a2ae9e729837ad7eec9884b929, retrieved 2026-12-28).
- Calls: get_spec_change_log myedit-biz/features/batch-editing-resize.md (ok, 5 entries, newest 2026-12-18); list_specs status ready_for_rd (ok, Batch Editing: Resize listed, ready_for_rd, Design in progress due 12/31); list_questions specPath (ok, 3, all merged); search_knowledge ×3: Crop/Rotate Marketplace / icons / Free watermark (ok, 8); Batch Editor upload limits and dialogs (ok, 8); Crop/Rotate Marketplace order and resolutions (ok, 8). list_ebugs scope all: refused (permission in this session).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-087 from the spec; Crop/Rotate spec agrees with the Marketplace list and Free rules; code-derived documents used only as context (Q-4, Q-10, Q-12).
- Status: resolved for authoring. Unresolved: Q-1 – Q-16. Not checked: agent-registered eBugs (list_ebugs refused), ECL tickets, production, the Design (not drawn yet), the spec's Figma boards (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (standing input 7).
