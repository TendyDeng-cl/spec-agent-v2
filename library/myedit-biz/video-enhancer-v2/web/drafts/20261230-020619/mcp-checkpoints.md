# MCP checkpoints — Video Enhancer V2 (web), draft 20261230-020619

Append-only. One entry per stage.

## 2026-12-30 02:06:31 +0800 — Test Case authoring (new draft)
- Product and connection: MyEdit Biz, `cl-knowledge-center-myedit-biz` (read-only). Every reply showed 「📌 專案：MyEdit Biz（myedit-biz）」.
- Environment and build: demo, https://business-demo.myedit.online — no build with this feature yet (RD just started); build not read.
- Calls and outcome:
  - `list_specs` (all): Video Enhancer V2 is `ready_for_rd`, PM Phoebe Chang, updated 2026-12-16, no pending questions.
  - `get_spec_change_log` (`myedit-biz/features/video-enhancer-v2.md`): 8 entries, newest 2026-12-16 17:32; nothing newer than the version read.
  - `list_questions` (specPath = the spec): 2 questions, both closed without answer (#29f701c5bb02, #5cf43cfd95fb).
  - `search_knowledge` 「Video Enhancer V2 MyEdit Biz」: the spec's sections; a closed Photo Editor V2 style question (not relevant).
  - `search_knowledge` 「VideoEnhanceV2 credits per second action id」: the spec's pricing section and the code-derived `derived-video-enhancer.md`; no rate table.
  - `search_knowledge` 「Trim Video dialog video tools Replace Video」: code-derived Trim Video dialog pages.
  - `search_knowledge` 「Rounded Seconds video results credits display」: Rounded Seconds spec (agrees).
  - `search_knowledge` 「Creations Video long task card tool tag failed generation refund」: MB-478 Creations spec, My Library derived page, failed long-task delete spec; nothing on refunds.
  - `get_document` `myedit-biz/tech-guides/derived-video-enhancer.md`: old unrouted Video Enhancer in the code (Q-15).
  - `get_document` `myedit/credit-actions/videoenhancev2.md`: refused (another project's path, by design).
  - `list_ebugs` (all, open): refused by the session's permission mode; not retried.
- Unresolved: per-second credit rates (Q-1); the old-code conflict (Q-15); agent-registered eBugs not listed.
- Not done at this stage (later stages repeat their own search): Test Case review, before and after a run, before each eBug.
