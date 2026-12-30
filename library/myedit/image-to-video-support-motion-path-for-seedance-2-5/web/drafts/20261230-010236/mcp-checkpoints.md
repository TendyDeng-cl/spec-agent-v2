# MCP checkpoints (append-only)

## 2026-12-30 01:04 +0800 — Test Case authoring (draft 20261230-010236)
- Product and connection: MyEdit, `cl-knowledge-center-myedit` (read-only).
- Environment and build: demo (https://demo.myedit.online); no build with this feature yet (RD just started), build not read.
- Calls:
  - `get_document myedit/product-rules/derived-image-to-video-motion-path.md` → read (code-derived, version 5067c35).
  - `search_knowledge "Image to Video Motion Path Seedance 2.5"` → 8 passages; spec, tool architecture, GA event, question #7c0e15f5a929.
  - `get_spec_change_log myedit/features/image-to-video-support-motion-path-for-seedance-2-5.md` → 3 entries (2026-12-09 ×2, 2026-12-11).
  - `list_specs status=ready_for_rd` → listed (Alpha 2027-01-12, P1, RD Wei Lu, Design not needed).
  - `list_ebugs scope=all` → refused (permission in this run).
  - `get_document myedit/questions/2026/…-7c0e15f5a929.md` → answered 2026-12-11, promoted into the spec.
  - `search_knowledge "Image to Video Seedance 2.5 Flash Pro mode Custom tab duration resolution credits"` → model options and tool architecture (code-derived).
- Unresolved: Seedance 2.5 Motion Path prices (Q-1); modes (Q-2); switching (Q-3); free trial (Q-4); tutorial (Q-5); Agent (Q-6); settings with Motion Path (Q-7); SEO wording (Q-8); open eBugs not listed.
