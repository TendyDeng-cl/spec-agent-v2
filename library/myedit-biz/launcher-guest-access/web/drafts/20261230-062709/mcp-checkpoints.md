# MCP checkpoints — myedit-biz/launcher-guest-access (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 06:28 TST · Test Case creation · draft 20261230-062709
- Agent: Claude Code (spec-agent-v2), unattended draft. Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz. Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Spec text: read before this session straight from the Knowledge Center with get_document (version c6bc9f23e073cc2f4f27ec261d72792ab421679c), given as the spec file.
- Calls: get_spec_change_log myedit-biz/features/launcher-guest-access.md (ok, 3 entries, last 2026-12-01); list_questions id da2678e6a523 (ok, closed, no answer); search_knowledge 「Launcher guest access 未登入 瀏覽 Launcher 登入 dialog」 (ok, 8); get_document product-rules/derived-sign-in-dialog.md (ok); get_document questions/2026/2026-12-08-launcher-guest-access-上線後-global-search--f65e849157d8.md (ok, answered and promoted); list_specs status ready_for_rd (ok, this spec listed: Alpha 2027-01-12, P1, RD Rock Chen, Design not needed); search_knowledge 「Launcher small screen mask 1200 px header Sign In button account menu」 (ok, 8); list_ebugs scope all (refused by the session's permissions: not run).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-058 from the spec; code-derived documents used only as context (Q-3, Q-4, Q-7); Q-2 from the closed question.
- Status: resolved for authoring. Unresolved: Q-1 – Q-8. Not checked: open eBugs (list_ebugs refused), production, the MyEdit Figma reference (not owed).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
