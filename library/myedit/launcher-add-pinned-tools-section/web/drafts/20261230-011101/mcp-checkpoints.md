# MCP checkpoints (append-only)

## 2026-12-30 01:14 +0800 — Test Case authoring (draft 20261230-011101)
- Product and connection: MyEdit, `cl-knowledge-center-myedit` (read-only). Environment: demo (https://demo.myedit.online); no build with this feature yet, so no build read.
- Calls: `get_spec_change_log` (spec path) → 8 entries; `search_knowledge` 「Launcher Pinned Tools pin unpin toast Home Popular Tools」 → 8 passages (spec + derived Popular Tools page); `list_questions` (specPath) → 7 questions, all merged; `search_knowledge` 「Launcher category page … moved to MyEdit Business dialog」 → Redirect Business features spec; `list_specs` ready_for_rd → spec listed (Alpha 2027-01-12, P1); `search_knowledge` 「Cloud P2 Spec Index Pin definition Guest rule」 → only Spec Sources lines (S00 is a Figma page); `list_ebugs` → refused (permission).
- Outcome: the spec text read for this draft is the current version (8140669); no open question on the spec.
- Unresolved: Q-1 – Q-7 in requirements.md; agent-registered eBugs not read.
