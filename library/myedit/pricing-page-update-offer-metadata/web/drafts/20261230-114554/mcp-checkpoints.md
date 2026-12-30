# MCP checkpoints — myedit/pricing-page-update-offer-metadata (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 11:47 (+0800) · Test Case creation · draft 20261230-114554
- Agent: Claude Code session (spec-agent-v2, unattended draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, no site access in this stage.
- Spec text: read before this session from the Knowledge Center with get_document (version d331a5f, retrieved 2026-12-30), given as the spec file.
- Calls: get_spec_change_log myedit/features/Pricing Page Update Offer Metadata.md (ok, 2 entries, last 2026-12-25 21:21); search_knowledge 「Pricing 頁 JSON-LD WebApplication offers 價格 結構化資料」 (ok, 8 results; spec + derived-pricing-page); search_knowledge 「Pricing page plan cards Monthly Annual toggle Credit tab pageType=CREDIT prices per locale」 (ok, 8 results; spec + derived-pricing-page + derived-subscription-plans); list_specs status ready_for_rd (ok, output too long to show; not used); list_ebugs scope all (refused: permission denied in this session).
- Returned project: MyEdit on every reply.
- Result: no rule beyond the spec; the code-derived pricing page note is used only for how to reach the Credit tab. Spec status ready_for_rd, planned v6.1 2027-01-28.
- Status: resolved for authoring. Unresolved: Q-1 – Q-7 (requirements.md); open tickets unknown (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with this feature, after the run, before each eBug.
