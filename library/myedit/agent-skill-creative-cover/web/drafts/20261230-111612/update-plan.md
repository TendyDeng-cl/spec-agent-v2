# Update plan — myedit/agent-skill-creative-cover / web: new table → draft 20261230-111612

New table (no approved version). Spec: Knowledge Center `myedit/features/agent-skill-creative-cover.md`, version
9f6189d, spec_status ready_for_rd (2026-12-29). Rows wait for a demo build with the feature (none on 2026-12-30).
84 rows, all `new`: P1 17, P2 46, P3 21. Open questions Q-1 – Q-12 (`requirements.md`).

## Not added (value check)
- Mobile site (the spec ships PC and mobile; mobile keeps the Agent chat flow): out of platform scope — this table is desktop Chrome (task brief); a mobile-web pass would be its own request.
- MUI: not part of this draft (task brief). The UI-language rows TC-056 – TC-064 only check that the Creative Cover strings are not raw keys or blank and record the text (Q-10).
- Next-step suggestions after the cover (R-053, decided by IRIS): drop — the spec states no content to check.
- Inappropriate content (R-071, existing moderation): drop — the moderation rules are not part of this spec and no expected result can be written from it.
- "The whole image is regenerated, unmentioned parts may change slightly" (KC Rev): drop as its own row — a characterization with no pass/fail; R-058 rows check the new cover and the kept old one.
- Creations sort, pin, card actions, tag row and search for Creative Cover cards: not added — they follow `launcher-creations-ui-revamp.md` unchanged, which is its own feature; TC-047 checks the card, tag and name this spec sets.
- Skills dropdown (i) tooltip and the Skills bubble's first showing: not added — shared, unchanged rules; only the rule that a new skill does not bring the bubble back is checked (TC-003).
- 「View tutorial & examples ↗」 on the guide card: not added — another spec (`agent-skills-add-view-tutorial-examples-link-to-the-skill-guide.md`) lists Creative Cover's SEO page as 「待補 / 網址待確認」, so there is no URL to expect.
- A link that opens the Agent with Creative Cover selected: not added — its name is undecided (Q-4).
- Cover price and Pricing table entry: not added as expected values — the spec states no price (Q-2); TC-018 and TC-055 record the charge.
- Ticket regression rows (rule 3): none — `list_ebugs` was refused by this session's permissions and the feature has no build yet; re-check before the first run.
- Parked, kept in the table: TC-042 (needs the test account's mailbox), TC-077 (needs a generation-failure fixture from RD), TC-078 (needs a storage-full account; never created by filling an account).

## Spec status
- ready_for_rd (「PM 已確認，RD 可開工」, 2026-12-29 14:50); not live, planned 2027-01-28 with v6.1. One spec question pending with RD (KC #325cace18140, H.265 → Q-1).

## Questions for PM
- Q-1 (after RD), Q-2, Q-5, Q-6, Q-7, Q-8, Q-9, Q-10 — see `requirements.md` › Open questions.

## Questions for you
- Q-12: the RD "Creative Cover Kickoff 1222" slides could not be opened in this run; someone with access should read them for engine limits.
- Q-3, Q-11 for RD; Q-4 for Marketing.
