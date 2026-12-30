# Knowledge Center — myedit/photo-editor-v2-pip-bg-tools (web), draft 20261229-213413

Standing input 7 (product profile), done the myedit-qa-knowledge way: each source is marked by its authority. Only an
approved spec, an answered question or a person's decision sets an Expected Result; code-derived documents and search
summaries are context. Connection: cl-knowledge-center-myedit; every reply said 「📌 專案：MyEdit（myedit）」.

| Source | Authority | Says | Used for |
|---|---|---|---|
| [myedit/features/photo-editor-v2-pip-bg-tools.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-pip-bg-tools.md), version d7aacbd | PM spec, `ready_for_rd` (PM 已確認，RD 可開工), updated 2026-12-24, PM Erin Chiu, Jira ME-872, Priority P1, not released yet (planned 2027-01-28 with v6.1) | The whole feature | R-001 – R-078 |
| Same spec › Pricing Plan Differences | marked **TBD** by PM (tentative rules, final behaviour due 2026-12-18, still TBD on 2026-12-24) | Tentative tier rules | R-068 – R-078, assumptions of Q-1 – Q-4 |
| get_spec_change_log (5 entries) | record of PM edits | 2026-12-14 spec created and set ready_for_rd; 2026-12-14 tentative pricing; 2026-12-24 Color default colours follow Background Removal (#0f75cbf3de3f) | confirms the newest rules are in version d7aacbd |
| [Question #0f75cbf3de3f](https://rdccwebengine.clt.gocyberlink.com/questions/0f75cbf3de3f) | answered by Design (Mini Chiang, 2026-12-24), promoted into the spec | With no usage history the main panel's three Color cells show the standalone Background Removal's default colours; Figma 02-6 white / pink / skin are not the defaults | R-030 |
| Question #7de9db16876b | open, assigned to Web Commerce (listed on the spec, text not readable to this account) | Old Image Plan users: Creator Pro / Studio Pro or free? | Q-4 |
| list_specs (ready_for_rd) | board data | Alpha 2027-01-12, RD Austin Huang, 1 open question (Web Commerce) | status only; only this spec's row was read from the saved list |
| [derived-background-removal-preview-panel-controls.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-background-removal-preview-panel-controls.md) | code-derived (自動整理的產品現況，不是 PM 規格) | Standalone Background Removal: blur slider 1–100, default 50; colour row shows recently used colours; See All rules | context only; the spec states 1–100 / 50 itself (R-055) |
| [derived-credit-packs-and-consumption.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-credit-packs-and-consumption.md) | code-derived | Pricing-page text for AI People Background 「2 Credits per 4 images」 | context only: rows compare the charge with the standalone AI People Background on the same build, never a fixed number (Q-3, Q-10) |
| Editing Service read-only mount: Photo Editor Undo / Redo notes | code-derived, another knowledge base | Undo restores product snapshots and re-fits the canvas | context only |
| list_ebugs | not called: the tool was refused in this session's permission mode | — | open tickets not checked (rule 3 regression rows: none added) |

Not settled by the Knowledge Center: Q-1 – Q-12 (requirements.md › Open questions).

## To park at the wrap-up

This unattended draft writes only inside the feature's folder, so the fact below is kept here instead of in the
product's knowledge inbox (`library/myedit/knowledge/inbox.md`). Whoever approves the draft parks it with
`node scripts/knowledge.ts myedit/photo-editor-v2-pip-bg-tools inbox add "…" --from "…"` and has the domain-knowledge
skill process it.

- From derived-background-removal-preview-panel-controls.md (code-derived, not a PM spec): the standalone Background
  Removal's blur slider 1–100 (default 50) maps to a blur radius 5.0–25.0, and its colour row shows the three most
  recently used colours, with See All judged on the full palette. Context for the BG Tools Blur and Color rows; not an
  expected result.
