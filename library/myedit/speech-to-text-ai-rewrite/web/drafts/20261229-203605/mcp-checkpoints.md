# MCP checkpoints — myedit/speech-to-text-ai-rewrite (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 20:36 TST · Test Case creation · draft 20261229-203605
- Agent: Claude Code session (spec-agent-v2, REQ-001, no human review in this stage). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with the feature exists yet, so no site access and no build read in this stage.
- Spec text: `myedit/features/speech-to-text-ai-rewrite.md` version 3b77be5e0f6358e3bb42a9cf043bae854d4a15fa, supplied as a file read from the Knowledge Center (get_document, exact text) the same day.
- Calls: get_spec_change_log myedit/features/speech-to-text-ai-rewrite.md (ok, 8 entries, newest 2026-12-28); list_specs status ready_for_rd (ok; the feature is ready_for_rd, Alpha 2027-01-12); search_knowledge 「Speech to Text AI Rewrite Regenerate credits Generate empty state」 (ok, 8 results); get_document myedit/product-rules/derived-speech-to-text-tool.md (ok, code-derived, 未經人確認); search_knowledge 「insufficient credits purchase dialog shared credit system refund failed generation」 (ok, 8 results, code-derived context only); search_knowledge 「MyEdit Agent Feature Routing Table Open Feature Audio Speech to Text Open Speech to Text」 (ok, 8 results); list_ebugs scope all, open (refused by the session's permission mode, not retried).
- Returned project: MyEdit on every reply.
- Result: requirements R-001 – R-087 from the spec; R-088 – R-097 from domain knowledge; Q-4 (language label differs in the code-derived page) added; the rest of the Open questions come from the spec's gaps and its own Open Questions.
- Status: resolved for authoring. Unresolved: Q-1 – Q-12. Not checked: known eBugs (list_ebugs refused); the Figma pages (not read in this run, REQ-001).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with the feature, after the run, before each eBug (overlay › MyEdit).
