# MCP checkpoints (append-only)

## 2026-12-30 07:42 +0800 — analysis (new table draft)
- Product and connection: MyEdit Biz, `cl-knowledge-center-myedit-biz` (every reply said 「📌 專案：MyEdit Biz（myedit-biz）」).
- Environment and build: demo, https://business-demo.myedit.online; no build with this feature yet (RD just started), so no build read.
- Calls:
  - `get_spec_change_log` myedit-biz/features/launcher-add-global-search.md → 8 entries, 2026-12-02 – 2026-12-15; the newest (2026-12-15) matches the spec text read (version 86f5e5f).
  - `search_knowledge` 「Launcher Global Search」 → only the spec itself and Launcher: Add Pinned Tools Section (Recommended picks from pinned tools); spec marked 尚未上線, planned with v2.1 on 2027-01-28.
  - `list_questions` specPath=launcher-add-global-search → 1 question, #f65e849157d8 (guests), answered and merged into the spec (Edge Cases 5).
  - `search_knowledge` 「Launcher Guest Access MB-470 status sign-in」 → launcher-guest-access.md ready_for_rd, 尚未上線 (v2.1, 2027-01-28); not live on the test site yet.
  - `search_knowledge` 「Business Agent leave room dialog」 → myedit-business-agent.md (approved) and derived-launcher-agent.md (未經人確認) describe the existing dialog title 「Do you want to leave the room?」 with Cancel / Leave; their body texts differ from each other.
  - `list_specs` status=ready_for_rd → this spec: ready_for_rd, PM Christine Lin, updated 2026-12-15, no open questions, Alpha 2027-01-12, Design in progress (UI Owner Mini, due 01/05).
  - `list_ebugs` scope=all → refused by this session's permissions (not run); no ticket list was read.
- Unresolved: open tickets for the feature not listed (`list_ebugs` refused; it lists only agent-registered tickets anyway); the keyword Google Sheet and the Figma boards B01 / B00 were not read.
