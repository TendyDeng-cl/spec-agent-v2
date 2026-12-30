# MCP checkpoints — myedit-biz/video-editor-add-upload-ui-on-left-panel (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 07:30 +0800 · Test Case creation · draft 20261230-072951
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz, read-only. Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Calls: list_specs status ready_for_rd (ok; this spec ready_for_rd, 2026-12-28, RD Zakk Kuo, Design pending UJ, Alpha 2027-01-12); get_spec_change_log for the spec (ok, 4 entries); search_knowledge ×4: Launcher Uploads B05 pins / sorting / delete / empty / drop (ok, 8); Video Editor left panel / drag hint / small-screen mask (ok, 8); audio + existing rules #0cb6eab69c92 (ok, 8); small-screen mask / storage-full dialog (ok, 8); get_document features/launcher-uploads-ui-revamp.md (ok); get_document questions/0cb6eab69c92.md (no such document); list_ebugs scope all (refused: permission denied in this run).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-053 from the spec; B05 used only where the spec says it is shared; code-derived pages only for Q-5, Q-6, Q-16.
- Status: resolved for authoring. Unresolved: Q-1 – Q-18; open tickets not read (list_ebugs refused). Not checked: production; the Design (not drawn); the Figma boards (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the first run on a build with the feature, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
