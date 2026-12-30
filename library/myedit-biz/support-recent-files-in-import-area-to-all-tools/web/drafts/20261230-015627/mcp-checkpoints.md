# MCP checkpoints — myedit-biz/support-recent-files-in-import-area-to-all-tools (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 01:56 TST · Test Case creation · draft 20261230-015627
- Agent: Claude Code (spec-agent-v2, automated run, no human review during it). Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Calls: get_document myedit-biz/features/support-recent-files-in-import-area-to-all-tools.md (ok, ready_for_rd, version 69f87c1, same as the spec file; not live, v2.1 2027-01-28; Design pending, due 2027-01-05; P1); get_spec_change_log (ok, 3 entries, 2026-12-02); search_knowledge ×5: Recent row / See all (ok, 8); Choose from Cloud B10 (ok, 8); upgrade window B04 (ok, 8); Try with an example samples (ok, 8); small-screen mask / Launcher popup buttons (ok, 8); list_ebugs scope all (refused: permission denied in this session).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-039 from the spec; B10 and B04 as context (Q-6, Q-8, Q-10); derived-file-select-dialog (code-derived) only for fixture choice.
- Status: resolved for authoring. Unresolved: Q-1 – Q-11; open eBugs unknown (list_ebugs refused). Not checked: the B11 Figma and the MyEdit S11 spec (not read in this run); production.

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
