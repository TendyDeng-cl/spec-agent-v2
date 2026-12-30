# Knowledge Center — myedit/pricing-page-update-offer-metadata (web), draft 20261230-114554

Standing input 7 (product profile). Connection: `cl-knowledge-center-myedit`, read-only. Every reply named
「📌 專案：MyEdit（myedit）」. Calls are logged in `mcp-checkpoints.md`.

| Source | Authority | What it gives this draft |
|---|---|---|
| [myedit/features/Pricing Page Update Offer Metadata.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/Pricing%20Page%20Update%20Offer%20Metadata.md) (version d331a5f) | Approved PM spec (`ready_for_rd`, PM Miracle, updated 2026-12-25): may set Expected Results | The spec of this draft (R-001 – R-029). |
| Spec change log, same path (2 entries, 2026-12-25 20:58 and 21:21, Miracle Lin) | Approved spec history | 21:21 added the promotion rule (rule 4), the reason of rule 9, rule 10 (shared initial HTML) and acceptance 7; the spec's only open question was decided by PM. Nothing since. Status `ready_for_rd`, planned v6.1 on 2027-01-28 (search result: 「尚未上線」). |
| [myedit/tech-guides/derived-pricing-page.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/derived-pricing-page.md) | Code-derived by the schedule (「未經人確認」): may not set an Expected Result | The page's present structure: Subscription and Credit tabs, the Monthly / Annual switch, `?pageType=CREDIT` opens the Credit tab (other values or none open Subscription), the tab switch does not change the URL, route `/<language>/pricing`. Used only to word Preconditions and Actions (how to reach the tab), never as an expectation. |
| [myedit/product-rules/derived-subscription-plans.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-subscription-plans.md) (Sources part only, via search) | Code-derived, unconfirmed | The card prices come from `PRICING_LABEL`; no price value taken from it. |

Not read: `list_ebugs` was refused in this session (permission), so the agent-registered tickets for this feature are
unknown (0 would not prove none anyway). No TR or build exists yet (RD has just started), so there are no build notes.
