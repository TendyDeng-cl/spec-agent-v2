# MCP checkpoints — myedit/character-motion-swap-add-new-model-kling-3-0-scail-2 (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 22:16 TST · Test Case creation · draft 20261229-221229
- Agent: Claude Code (spec-agent-v2, unattended draft). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet; no site run.
- Spec text: read before this session with get_document (version 615ce0ec5fa83ba238791962bd0f31be3769c295), supplied as the spec file.
- Calls: get_spec_change_log (ok, 9 entries, newest 2026-12-29 18:39); search_knowledge ×3: current upload limits and error dialogs (ok, 8); Preview Popup Info Revamp Model row (ok, 8); Motion Swap limits photo 200px / ratio 3 / 2 – 30 s / 200 MB / Trimmer (ok, 8); list_questions specPath (ok, 2 answered and promoted; 2 open not listed to this caller); list_specs ready_for_rd (ok, Spec P1, Alpha 2027-01-12, RD Wei Lu, 2 open for Web Commerce); get_document product-rules/derived-motion-swap-mode-rules.md (ok); get_document tech-guides/derived-motion-swap-tool-ui.md (ok); list_ebugs scope all (refused: session permission).
- Returned project: MyEdit on every reply.
- Result: R-001 – R-062 from the spec; code-derived documents used as context only (Q-2, Q-8).
- Status: resolved for authoring. Unresolved: Q-1 – Q-15. Not checked: eBugs (list_ebugs refused), production, the Figma files, the MX spec.

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
