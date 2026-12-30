# MCP checkpoints — myedit/creations-uploads-preview-popup-info-revamp (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 01:20 (+0800) · Test Case creation · draft 20261230-012021
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit. Connection: cl-knowledge-center-myedit. Env: demo (https://demo.myedit.online); no build with this feature yet; no site run.
- Spec text: read before this session from the Knowledge Center with get_document (version 61dc199157cc419e72404e21f187dc57c35deef8, retrieved 2026-12-30), given as the spec file.
- Calls: search_knowledge 「Creations & Uploads preview popup info revamp」 (ok, 8: the spec, S06, Editing Service background); get_spec_change_log the spec (ok, 3 entries, newest 2026-12-18); list_ebugs scope all (refused: permission denied in this session); get_document myedit/features/add-open-in-editor-to-creations-uploads.md (ok, ready_for_rd); search_knowledge 「My Library Creations preview popup Use Prompt Use Template new tab」 (ok, 8: derived-my-library product rule and tech guide); list_specs status ready_for_rd (ok: this spec listed, P1, RD Nina Yang, Alpha 2027-01-12); get_document questions/648e1c17866c (refused: path outside the project folder).
- Returned project: MyEdit on every reply.
- Result: R-001 – R-072 from the spec (S06 for the parts it says follow S06); code-derived documents only as context (Q-2, baseline rows).
- Status: resolved for authoring. Unresolved: Q-1 – Q-9. Not checked: open eBugs (list_ebugs refused), production, the Figma S17 boards (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
