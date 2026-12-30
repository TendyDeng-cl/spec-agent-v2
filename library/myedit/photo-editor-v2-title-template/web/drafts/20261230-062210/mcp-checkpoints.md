# MCP checkpoints — myedit/photo-editor-v2-title-template (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 06:22 – 06:26 (+0800) · Test Case creation · draft 20261230-062210
- Agent: Claude Code session (spec-agent-v2, unattended draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, so no site access or build read in this stage.
- Calls: list_specs status ready_for_rd (ok; the spec listed: Erin Chiu, 2026-12-28, Alpha 2027-01-12, P1, RD Joseph Chen, Design ready); get_spec_change_log myedit/features/photo-editor-v2-title-template.md (ok, 12 entries); search_knowledge 「Photo Editor V2 Title Template 組合型範本 文字 Graphic shape 兩層選取」 (ok, 8 results); list_questions specPath the spec (ok, 3 answered and merged); get_document myedit/product-rules/derived-title-template-panel.md (ok, code-derived); search_knowledge 「Photo Editor Text panel premium text template upgrade dialog non-Premium」 (ok, 8 results); search_knowledge 「Photo Editor V2 multi-select title template Shift select toolbar」 (ok, 8 results); list_ebugs scope all (refused: permission denied in this session).
- Returned project: MyEdit on every reply.
- Result: requirements R-001 – R-067 written from the spec and its merged answers; Q-1 from the draft spec 「Try with watermark before buy」 (paid assets without the upgrade dialog); Q-9 from the Text Opacity dependency named by the multi-select spec.
- Status: resolved for authoring. Unresolved: Q-1 – Q-9 (PM). Not checked: agent-registered eBugs (list_ebugs refused); Figma (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run (build read from version.json, list_ebugs), after the run, before each eBug.
