# MCP checkpoints (append-only)

## 2026-12-30 12:05 +0800 — analysis (new table draft 20261230-120320)
- Product / connection: myedit-biz / `cl-knowledge-center-myedit-biz`, read-only.
- Environment and build: demo (https://business-demo.myedit.online); no build with this feature yet (RD has just started), build not read.
- Calls:
  - `search_knowledge` 「EU AI Act AI label next to MyEdit Business logo tooltip」 → the spec (Goal, User Flow, Spec Sources), marked 尚未上線 (v2.1, 2027-01-28); text equals the spec copy 3da0cf7.
  - `get_spec_change_log` on the spec → 2 entries of 2026-12-29 (created; ready_for_rd with the phone, launch, Global Search and Legal additions).
  - `list_ebugs` (scope all) → refused (permission denied in this session); known tickets not read.
  - `search_knowledge` 「MyEdit Business supported UI languages list」 → only an AI-extracted meeting slide (9 languages); not authoritative.
  - `search_knowledge` 「Launcher: Add Global Search left menu search bar」 → launcher-add-global-search spec: Search field on every Launcher page (list of 10 pages), not on tool pages or editors.
  - `list_specs` status ready_for_rd → this spec: Alpha 2027-01-12, P1, Design 設計中 (Mini), 2 questions not sent.
- Unresolved: SEO Team launch timing (Q-1), Global Search Launcher design (Q-2), UI design of the label (Q-3), supported languages (Q-4), phone coverage (Q-5), region fixture (Q-6), known eBugs (list_ebugs refused).
