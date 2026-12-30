# MCP checkpoints — myedit/animated-chart-support-reference-image (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 11:07 (TST) · Test Case creation · draft 20261230-110335
- Agent: Claude Code session (spec-agent-v2, automated draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit. Env: demo (https://demo.myedit.online); no build with this feature yet, the site was not opened in this stage.
- Calls: get_spec_change_log myedit/features/animated-chart-support-reference-image.md (ok, 1 entry, 2026-12-16 created); get_document myedit/features/agent-skill-csv-to-chart.md (ok, ready_for_rd 2026-12-16, 8 linked questions, 1 answered not merged: #898c1e75d61a); list_questions specPath = this spec (ok, 0); list_ebugs scope all open (refused: permission denied in this session); search_knowledge 「Animated Chart reference image chart templates IRIS 參考圖」 (ok, 8 results); search_knowledge 「Creative Reel Video Style 選擇 hover 預覽影片 點選後送出 選項收起」 (ok, 8 results); search_knowledge 「Agent 輸入框 上傳圖片 縮圖 叉叉移除 支援格式 張數上限」 (ok, 8 results); list_specs status ready_for_rd (ok; this spec: Christine Lin 2026-12-16, Alpha 2027-01-12, P1, RD HenryYH Hsieh, Design not needed); search_knowledge 「Animated Chart Agent current behavior templates chart style derived-agent-animated-chart」 (ok, 8 results).
- Returned project: MyEdit on every reply.
- Result: the spec is ready_for_rd with no linked questions and no change since 2026-12-16; the original Animated Chart spec and the Creative Reel Video Style rule are read as linked specs (R-003, R-016, R-019, R-023, R-024). No KC source states the template count, the credit cost or what follows the IRIS error replies.
- Status: resolved for authoring. Unresolved: Q-1 – Q-9. Not checked: open eBugs (list_ebugs refused; ECL not queried).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with the feature, after the run, before each eBug.
