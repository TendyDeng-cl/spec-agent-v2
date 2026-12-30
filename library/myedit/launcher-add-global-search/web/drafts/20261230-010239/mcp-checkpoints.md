# MCP checkpoints — myedit/launcher-add-global-search (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 01:03 TST · Test Case creation · draft 20261230-010239
- Agent: Claude Code session (spec-agent-v2, unattended draft run, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read only). Env: demo (https://demo.myedit.online); no build with this feature yet, so no site access and no build read in this stage.
- Calls: get_spec_change_log myedit/features/launcher-add-global-search.md, limit 10 (ok, newest 2026-12-22); search_knowledge 「Launcher Global Search 全域搜尋 header 搜尋列 Recent searches Recommended for you」 (ok, 8 results, mostly this spec); search_knowledge 「Launcher Direct Top Menu Feature Links to Editing Pages Instead of SEO Pages /edit 介紹頁 Guest 1200px」 (ok, 8 results); search_knowledge 「Launcher Guest Access 未登入 Launcher 規則 Pinned Tools Popular Tools」 (ok, 8 results); list_specs status ready_for_rd (ok, this spec listed: Alpha 2027-01-12, P1, RD Nina Yang, Design ready); list_ebugs scope all open (refused in this session: not run).
- Returned project: MyEdit on every reply.
- Result: the spec copy is current (version 6b0dde9, change log to 2026-12-22); the Top Menu /edit and Guest Access specs confirm R-072 – R-075 and R-089; a comment on #c113bdb8b109 gives Q-10.
- Status: resolved for authoring. Unresolved: Q-2 (PM open item), Q-3 – Q-13; open eBugs not checked (list_ebugs not available); Figma not read (Q-1).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with this feature, after the run, before each eBug.
