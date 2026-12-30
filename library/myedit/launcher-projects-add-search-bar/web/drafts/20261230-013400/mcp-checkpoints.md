# MCP checkpoints — myedit/launcher-projects-add-search-bar (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 01:34 (+0800) · Test Case creation · draft 20261230-013400
- Agent: Claude Code session (spec-agent-v2, REQ-001, unattended). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo https://demo.myedit.online, no build with the feature yet; no site access in this stage.
- Calls: search_knowledge 「Launcher Projects search bar 搜尋欄 My Projects 改名 Projects」 (ok, 8 results); list_specs status ready_for_rd (ok; the spec is ready_for_rd, Alpha 2027-01-12, P1); get_spec_change_log myedit/features/launcher-projects-add-search-bar.md (ok, 9 entries, newest 2026-12-17); list_ebugs scope all (refused: permission denied in this session); search_knowledge 「My Projects page tabs sort New Project Launcher sidebar」 (ok, 8 results); search_knowledge 「Podcast demo project card 建立示範專案 Projects 分頁」 (ok, 8 results); get_document myedit/product-rules/derived-my-projects.md (ok, version 303df5c, code-derived).
- Returned project: MyEdit on every reply.
- Result: the spec file matches the KC spec (version 190b3ec); the KC change log adds a Design responsive update of 2026-12-11 → Q-7; code-derived pages used only for fixtures and places; Q-4 noted from the RD tech guide without an expected result.
- Status: resolved for authoring. Unresolved: Q-1 – Q-7; open eBugs not checked (list_ebugs refused). Not checked: Figma (not read, REQ-001), the SharePoint illustration (Q-3).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with the feature, after the run, before each eBug (overlay › MyEdit).
