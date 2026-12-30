# MCP checkpoints — myedit-biz/creations-uploads-multi-select-batch-download (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 07:19 TST · Test Case creation · draft 20261230-071850
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with this feature yet; no site run.
- Spec: read before this session straight from the Knowledge Center (get_document, version token c25fa4d68bd1c62bc7131d2bc50c966e75eed1fa, spec_status ready_for_rd), given as the spec file.
- Calls: get_spec_change_log (ok, 4 entries, newest 2026-12-28 16:10); list_questions specPath (ok, 0); list_ebugs scope all (refused: no permission in this session); search_knowledge ×6: multi-select batch download ZIP (ok, 8); Creations single download / upgrade / premium icon (ok, 8); storage full locked download (ok, 8); My Library multi-select delete (ok, 8); small-screen mask 1200 px (ok, 8); Creations tool tags / Uploads tabs (ok, 8).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-061 from the spec; approved B04 / B05 specs used for page context and one title (R-051); code-derived documents used only to find gaps (Q-2, Q-3, Q-13).
- Status: resolved for authoring. Unresolved: Q-1 – Q-15. Not checked: known eBugs (list_ebugs refused), production, list_specs (status taken from the spec header), Figma, the MyEdit S12 spec.

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
