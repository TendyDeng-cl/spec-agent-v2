# Pricing Page: Update Offer Metadata — requirements (web)
Spec: kc-pricing-page-update-offer-metadata-20261230-d331a5f.md — the Knowledge Center PM spec
`myedit/features/Pricing Page Update Offer Metadata.md` (PM Miracle, `ready_for_rd`, updated 2026-12-25, Jira ME-1937,
planned v6.1 on 2027-01-28), version d331a5f, read word for word on 2026-12-30. Design: `not_needed`; the spec has no
Figma link, so nothing is owed from Figma.

**Waiting for the build.** RD has only just started (2026-12-30): the test site https://demo.myedit.online has no build
with this feature yet. Every row waits for a build that QA confirms carries it, and every row's Precondition begins
with that confirmation. Until then the site still shows the old single `0.00` Offer, and every row would fail.

Tags: [KC §<part>] a part of the spec (`Output Format` rule n, `Offer 欄位`, `Offer 名稱`, `價格`, `範例`, `驗收` n);
boards `kc-1` … `kc-8` in `specs/2026-12-30/extracted/boards/` hold its lines. Knowledge Center calls: `knowledge-center.md`
and `mcp-checkpoints.md` in this draft.
Platform: web, desktop Chrome at 1440 × 900, MyEdit demo. "Rendered JSON-LD" = the `application/ld+json` block whose
`@type` is `WebApplication`, read from the page after JavaScript has run (DevTools › Elements, or the run tool's page
read). "Initial HTML" = the page's HTML as first served, without running JavaScript (view-source:, or a plain HTTP GET).

## Pages
- R-001 [KC §Output Format 1] The new Offers are output on `/{locale}/pricing` in 10 locales: en, de, es, fr, it, jp, kr, cn, tw, br.

## Offers on the Pricing page (rendered JSON-LD)
- R-002 [KC §Output Format 2; §驗收 1; §Goal] `WebApplication` has exactly six Offers, in this order: Audio Pro annual, Audio Pro monthly, Creator Pro annual, Creator Pro monthly, Studio Pro annual, Studio Pro monthly.
- R-003 [KC §Offer 欄位] Each Offer has `@type` `Offer` and `availability` `https://schema.org/InStock`.
- R-004 [KC §驗收 1] Each Offer has exactly one `price` and one `priceCurrency`.
- R-005 [KC §Offer 欄位] Each Offer's `priceSpecification` has `@type` `UnitPriceSpecification`, and its `price` and `priceCurrency` equal the Offer's own.
- R-006 [KC §Offer 欄位] `priceSpecification.billingDuration` is `P1Y` on the annual Offers and `P1M` on the monthly Offers.
- R-007 [KC §Offer 欄位] Each Offer's `url` is the locale's Pricing URL, for example `https://myedit.online/jp/pricing` (Q-2: the host on the demo site).
- R-008 [KC §Offer 欄位; §Offer 名稱; §範例; KB: KP-062] Each Offer's `name` is `{plan name} ({billing period})` with the locale's words, exactly: en 「Audio Pro」 「Creator Pro」 「Studio Pro」 / 「Annual」 「Monthly」; de 「Audio Pro」 「Creator Pro」 「Studio Pro」 / 「Jährlich」 「Monatlich」; es 「Audio Pro」 「Creador Pro」 「Studio Pro」 / 「Anual」 「Mensual」; fr 「Audio Pro」 「Créateur Pro」 「Studio Pro」 / 「Annuel」 「Mensuel」; it 「Audio Pro」 「Creator Pro」 「Studio Pro」 / 「Annuale」 「Mensile」; jp 「オーディオ Pro」 「クリエイター Pro」 「スタジオ Pro」 / 「12 か月」 「1 か月」; kr 「오디오 프로」 「크리에이터 프로」 「스튜디오 프로」 / 「연간」 「월간」; tw 「音訊 Pro」 「創作者 Pro」 「工作室 Pro」 / 「年繳」 「月繳」; cn 「音频 Pro」 「创作者 Pro」 「工作室 Pro」 / 「年缴」 「月缴」; br 「Audio Pro」 「Criador Pro」 「Studio Pro」 / 「Anual」 「Mensal」 (en example: 「Audio Pro (Annual)」).
- R-009 [KC §Output Format 5; §Offer 欄位] An annual Offer's `price` is the one-year total, never the monthly average (en Audio Pro `72.00`, not `6.00`); a monthly Offer's `price` is the monthly amount.
- R-010 [KC §Output Format 6] `price` holds only the number: no currency symbol and no thousands separator; JPY and KRW have no decimals, every other currency has two decimals.
- R-011 [KC §Output Format 7; §價格] Each page uses one currency, as an ISO 4217 code: en `USD`; de, es, fr, it `EUR`; jp `JPY`; kr `KRW`; tw `TWD`; cn `CNY` (never `RMB`); br `BRL`.
- R-012 [KC §價格] The prices (AP annual, AP monthly, CP annual, CP monthly, SP annual, SP monthly) are: en USD 72.00, 14.00, 96.00, 18.00, 120.00, 22.00; de / es / fr / it EUR 72.00, 14.00, 96.00, 18.00, 120.00, 22.00; jp JPY 10200, 1980, 13800, 2540, 16800, 3100; kr KRW 94800, 18000, 126000, 23100, 154800, 28800; tw TWD 2160.00, 420.00, 2880.00, 540.00, 3840.00, 700.00; cn CNY 468.00, 98.00, 648.00, 124.00, 828.00, 155.00; br BRL 348.00, 69.00, 468.00, 88.00, 588.00, 110.00 (Q-3).
- R-013 [KC §驗收 2; §Goal] The Pricing page's JSON-LD has no Offer priced `0.00` and no `RMB` anywhere.

## Same data as the plan cards
- R-014 [KC §Output Format 4; §驗收 1] The Offers' plan names and prices match what the page's plan cards show after switching Monthly / Annual: monthly Offers against the Monthly cards, annual Offers against the one-year total of the Annual cards (Q-3).
- R-015 [KC §Output Format 4] During a promotion the Offers' prices equal the prices the plan cards show; a discount code entered only at checkout does not change them (Q-4, Q-7).
- R-016 [KC §Output Format 4] The Offers read the same price and plan-name data as the plan cards, nothing hard-coded, so a later price change moves the Offers with the cards — NOT TESTABLE: QA cannot change plan prices on the site; observed indirectly through R-014 and R-015.

## Unchanged by view or account
- R-017 [KC §Output Format 3; §驗收 3] Switching Monthly / Annual leaves the six Offers unchanged.
- R-018 [KC §Output Format 3; §驗收 3] Switching to the Credit tab leaves the six Offers unchanged (the Credit tab's credit packs never become Offers, §Out of scope).
- R-019 [KC §Output Format 3] The Pricing page opened on the Credit tab with `?pageType=CREDIT` outputs the same six Offers.
- R-020 [KC §Output Format 3; §驗收 3] Signed in or signed out, the page outputs the same six Offers, including after signing in on the Pricing page itself.
- R-021 [KC §Output Format 3] The plan the account holds (Free, Audio Pro, Creator Pro, Studio Pro) does not change the six Offers.

## Switching language
- R-022 [KC §Output Format 8; §驗收 4] Switching the site language on the Pricing page changes the six Offers' prices, currency and `url` to the new locale's values, and their names to the new locale's names (R-008), with none of the old locale's Offers left.

## Leaving the Pricing page
- R-023 [KC §Output Format 9] Moving in-site from the Pricing page to another page restores that page's own Offers; the six Pricing Offers are not left on it.
- R-024 [KC §驗收 4] Reached from the Pricing page, a tool page's Offers are the same as when the tool page is opened directly.
- R-025 [KC §Output Format 1, 2] Coming back to the Pricing page (browser Back) the page outputs the six Offers of its locale again (R-002 holds on every arrival at the Pricing page).

## Initial HTML without JavaScript
- R-026 [KC §Output Format 10; §驗收 7] The shared initial HTML of the Pricing page, a tool `/edit` page and the Launcher has no `offers` in `WebApplication` (none of the six currencies, no `0.00`, no `RMB`).
- R-027 [KC §Output Format 10; §Out of scope] Other pages' Offers after JavaScript (a tool page) are unchanged by this feature (Q-5).

## Validation tools
- R-028 [KC §驗收 5] The Schema Markup Validator (https://validator.schema.org/) reports no syntax error for the Pricing page's JSON-LD, and each Offer's amount and currency read there match R-012 and R-011.
- R-029 [KC §驗收 6] In Google's Rich Results Test, a notice that `aggregateRating` or `review` is missing is the expected result, and the JSON-LD adds no rating (Q-6).

## Out of scope (no rows; spec §Out of scope)
Visible page content (plan cards, compare table, FAQ, H1); `Organization`, `FAQPage` and every `WebApplication` field
except `offers`; credit pack prices; tool and other pages' Offers after JavaScript (beyond R-024, R-027); Pricing
pre-rendering; the MyEdit Business Pricing page.

## Open questions
- Q-1 [R-002, R-008, R-012] The spec links the full JSON of every locale (「MyEdit Pricing Offer JSON-LD」, a claude.ai artifact) that could not be opened here; the rows use the spec's own name and price tables and the en example. Assumption: the linked JSON says the same as the tables. No row: the link itself cannot be opened by a row; PM to put the JSON into the Knowledge Center or confirm the tables are complete.
- Q-2 [R-007] The spec's `url` example is the production host (`https://myedit.online/jp/pricing`). On the demo site the rows read `url` and check the path `/{locale}/pricing`; which host demo should output is not stated. Assumption: the path decides the pass; the host is recorded for RD (TC-001 – TC-010).
- Q-3 [R-012, R-014] The spec gives fixed price and name tables and also says the Offers follow the plan cards' data. Whether the demo site's plan cards carry the same prices and names as the tables is not stated. Assumption: they do; where the demo cards, the tables and the Offers differ, the row records all three as a Fail (question) (TC-001 – TC-020).
- Q-4 [R-015] Checking the promotion rule needs a promotion running on the demo site; nothing says how to start one there. Assumption: the row waits for RD to provide one (TC-021, parked).
- Q-5 [R-027] "Other pages' Offers after JavaScript stay unchanged" needs a reference. Assumption: production (https://myedit.online), while it still runs the build before this feature, is the reference for the same tool page (TC-041).
- Q-6 [R-029] The spec names only the missing `aggregateRating` / `review` notice as expected in the Rich Results Test; it does not say whether any other warning or error is acceptable. Assumption: any other item is recorded as a Fail (question) for PM (TC-045).
- Q-7 [R-015] When a plan card shows both an original (struck-through) price and a promotion price, the spec says the Offers follow 「the price the card shows」 but not which of the two. Assumption: the promotion price, the one a buyer pays before any checkout code (TC-021).

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-029 (this draft) |

### Job states

| Job | Initial HTML | After JavaScript | View or account change | Language switch | Leaving the page |
|---|---|---|---|---|---|
| Pricing page Offers | TC-037, TC-038 | TC-001 – TC-010 | TC-022 – TC-029 | TC-030 – TC-032 | TC-033 – TC-036 |

### Error classes

| Class | Row |
|---|---|
| Any error class | n/a (the spec names no error state: the Offers are static page data with no job, failure or retry) |

### Exit × stage

| Stage | In-site link to a tool page | In-site link to another page | Browser Back to Pricing |
|---|---|---|---|
| Pricing, Subscription tab | TC-033 | TC-034 | TC-035 |
| Pricing, Credit tab | TC-036 | n/a (the rule is the same for every in-site exit; TC-034 covers the non-tool page from Subscription) | n/a (the Credit tab opened by URL returns the same page; TC-035 covers Back) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-002 | The whole Offer list is not shown on screen | The rendered JSON-LD read from the page | TC-001 – TC-010 |
| R-016 | The Offers read the cards' data, nothing hard-coded | The Offers compared with the cards in each locale and during a promotion | TC-011 – TC-021 |
| R-015 | A checkout-only discount code is not counted | The Offers read during a promotion, compared with the card price before checkout | TC-021 |
| R-023 | The six Offers are not left behind after leaving | The tool page's and the other page's JSON-LD after an in-site move, compared with a direct open | TC-033, TC-034, TC-036 |
| R-026 | Crawlers that run no JavaScript see no `offers` | The initial HTML fetched without JavaScript | TC-037 – TC-040 |
| R-027 | Other pages' rendered Offers stay as before | The tool page's rendered JSON-LD on demo compared with production | TC-041 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | en (USD) | TC-001, TC-011 |
| R-001 | de (EUR) | TC-002, TC-012 |
| R-001 | es (EUR) | TC-003, TC-013 |
| R-001 | fr (EUR) | TC-004, TC-014 |
| R-001 | it (EUR) | TC-005, TC-015 |
| R-001 | jp (JPY, no decimals) | TC-006, TC-016 |
| R-001 | kr (KRW, no decimals) | TC-007, TC-017 |
| R-001 | cn (CNY) | TC-008, TC-018 |
| R-001 | tw (TWD) | TC-009, TC-019 |
| R-001 | br (BRL) | TC-010, TC-020 |
| R-021 | Free account | TC-026 |
| R-021 | Audio Pro account | TC-027 |
| R-021 | Creator Pro account | TC-028 |
| R-021 | Studio Pro account | TC-029 |
| R-022 | en to jp (currency and decimals change) | TC-030 |
| R-022 | jp to cn (CNY, not RMB) | TC-031 |
| R-022 | de to fr (same currency, names and URL change) | TC-032 |
| R-026 | Pricing initial HTML, en | TC-037 |
| R-026 | Pricing initial HTML, cn | TC-038 |
| R-026 | Tool /edit initial HTML | TC-039 |
| R-026 | Launcher initial HTML | TC-040 |
| R-028 | en (USD, two decimals) | TC-042 |
| R-028 | jp (JPY, no decimals) | TC-043 |
| R-028 | cn (CNY) | TC-044 |

### Combinations
- Not combined: view, account, locale (the spec states each factor leaves the Offers unchanged on its own, rule 3; each gets its own row, and the cross product adds no rule)

### Domain rules
- Cited: KP-062 (R-008: the Offer names are the locale's exact words, never a raw key or an English default).
- n/a, no input, upload, job or generation on the Pricing page's metadata: KP-001, KP-002, KP-003, KP-004, KP-005, KP-006, KP-007, KP-008, KP-009, KP-010, KP-011.
- n/a, no result, download or media: KP-012, KP-013, KP-014, KP-015, KP-016, KP-017, KP-069, KP-070.
- n/a, no editor, timeline or canvas: KP-018, KP-019, KP-020, KP-021, KP-022, KP-023, KP-035, KP-048.
- n/a, no multi-step flow, unsaved input or template: KP-024, KP-025, KP-026, KP-027, KP-030.
- n/a, the visible page layout is out of scope (spec §Out of scope): KP-028, KP-047, KP-050, KP-051, KP-052, KP-053, KP-054, KP-055, KP-056, KP-057, KP-058, KP-059, KP-061, KP-063.
- n/a, no playback: KP-029. n/a, no time code: KP-060.
- n/a, nothing saved to a library or cloud: KP-031, KP-032, KP-033, KP-034, KP-036, KP-037, KP-066, KP-067, KP-068.
- n/a, no credit charge or purchase is made (credit packs are out of scope): KP-039, KP-040, KP-043.
- n/a, no restricted action, trial or route limit (R-020, R-021 check the account states the spec names): KP-041, KP-042, KP-046.
- n/a, no new entry, tool or menu: KP-044, KP-045, KP-049, KP-071, KP-072, KP-073, KP-074, KP-075.
- n/a, this table runs in desktop Chrome only (task scope, run-web.md): KP-064.
