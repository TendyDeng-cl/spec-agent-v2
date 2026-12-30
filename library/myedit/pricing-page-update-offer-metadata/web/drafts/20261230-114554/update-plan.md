# Update plan — myedit/pricing-page-update-offer-metadata / web: new table → draft 20261230-114554

New table (no approved version). Spec: Knowledge Center `myedit/features/Pricing Page Update Offer Metadata.md`,
version d331a5f, `ready_for_rd` (PM Miracle, updated 2026-12-25; planned v6.1, 2027-01-28). Draft written without
human review (REQ-001); a person reviews it on the review page.

**The rows wait for a build.** RD started on 2026-12-30; demo has no build with the feature yet. Every row's
Precondition starts with 「The test site runs a build with this feature (confirmed by QA)」.

## Summary
- 29 requirements (R-016 not testable), 45 rows: 12 P1, 31 P2, 2 P3. 7 Open questions (Q-1 – Q-7).
- Sections: Offers per locale (10), Offers match the plan cards (11), Offers unchanged by view or account (8),
  Switching language (3), Leaving the Pricing page (4), Initial HTML without JavaScript (5), Validation tools (4).

## Not added (value check)
- Cross product of billing view × tab × account × locale: not added — rule 3 states each factor leaves the Offers
  unchanged on its own; one row per factor (TC-022 – TC-029) on en, plus every locale's own read (TC-001 – TC-010).
- Invariance rows (view, tab, account) in the nine other locales: merge — the same rule; each locale's values are read
  in TC-001 – TC-010 and their cards in TC-011 – TC-020.
- Schema Markup Validator in all 10 locales: merge — the validator checks syntax; amounts per locale are read in
  TC-001 – TC-010. Kept one row per price format: USD (TC-042), JPY no decimals (TC-043), CNY (TC-044).
- A later price change carried into the Offers (R-016): not testable — QA cannot change plan prices; observed through
  TC-011 – TC-021.
- Out-of-scope items (visible cards, compare table, FAQ, H1, `Organization`, `FAQPage`, other `WebApplication`
  fields, credit pack prices, pre-rendering, MyEdit Business Pricing): drop — spec §Out of scope.
- Rich Results Test in other locales: drop — the spec states only the rating notice; one row (TC-045).
- MUI: not part of this draft (task scope).
- Parked (kept, Blocked until the fixture exists): TC-021 needs a promotion on demo (Q-4); TC-027 – TC-029 need test
  accounts on Audio Pro, Creator Pro and Studio Pro; TC-041 needs production still on the build before v6.1.

## PM-only rows
- All rows are from the PM spec; design status `not_needed` (no Design frame owed).

## Questions for PM
- Q-1 The linked per-locale JSON (claude.ai artifact) could not be opened; please put it in the Knowledge Center or confirm the spec tables are complete.
- Q-6 Rich Results Test: is any warning or error besides the missing `aggregateRating` / `review` acceptable?
- Q-7 A promotion card showing both an original and a promotion price: which one do the Offers carry?

## Questions for RD
- Q-2 Which host should `url` carry on the demo site (production `https://myedit.online/…` or the demo host)?
- Q-3 Do the demo plan cards carry the spec's prices and plan names?
- Q-4 How can a promotion be run on demo to check rule 4?
- Q-5 Is production before v6.1 the right reference for "other pages' Offers unchanged"?

## Questions for you
- None beyond the Open questions; the draft needs a reviewer's pass on the review page before it becomes the table.
