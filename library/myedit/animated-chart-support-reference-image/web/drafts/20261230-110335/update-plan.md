# Update plan — myedit/animated-chart-support-reference-image / web: new table → draft 20261230-110335

A new table: 40 rows (TC-001 – TC-040), every row `Change` = `new`, from the Knowledge Center text spec (version
ba88f31, ready_for_rd). **The rows wait for the build:** demo has no build with this feature yet (2026-12-30); every
Precondition starts 「The test site runs a build with this feature (confirmed by QA)」.

Spec status: `ready_for_rd` (PM Christine Lin, 2026-12-16; Alpha 2027-01-12; KC: release with v6.1, 2027-01-28). No
Knowledge Center question is linked to it; its change log has one entry (created 2026-12-16).

## Not added (value check)
- The spec's Figma frames (rules 15909-43197, copy table 15877-43195): older / not read — not read in this run and not owed (run brief); the rows quote the KC text, which repeats the changed copy. A Figma read may add copy the KC table does not list.
- MUI rows: drop — MUI is not part of this draft (run brief).
- Failure-mail row (R-038): park — a failed generation cannot be forced on demo; marked NOT TESTABLE.
- My Library failure card › retry entry (original spec): park — needs a failed generation.
- The reply wording of each error case: drop — the spec says the reply is 「whatever it is then」; the rows check that IRIS tells the user and that no popup shows, not the words.
- The topic search behaviour (IRIS asking about the topic, the data and sources it lists): drop — not part of this change; the only source is a code-derived KC page (not confirmed).
- Mobile layout of the chart templates: drop — this table is desktop Chrome (run brief) and the spec states no mobile rule for the templates.
- Regression rows from open eBugs: not added — `list_ebugs` was refused in this session and ECL was not queried; to be checked before the first run.
- Generation time 「about 5–7 minutes」 is a soft target: TC-017 records the time; a longer wait is reported, not failed alone.

## Questions for PM
- Q-2 What follows when the user picks one of two images.
- Q-3 What follows an unsupported-format reply.
- Q-4 What follows an image with no CSV or topic.
- Q-5 What IRIS confirms for a topic plus an image.
- Q-6 The credit cost (the original spec gives no number).
- Q-8 How the user gives their own image at the template step.
- Q-9 How the style match is judged.

## Questions for RD
- Q-1 The template count and content (kick-off document).
- Q-7 Where QA can see the image after the 768 px resize.

## Questions for you
- None that stop the draft. Fixtures (requirements.md › Fixtures) need to be made before the first run, and an account with an empty Animated Chart folder for TC-040.
