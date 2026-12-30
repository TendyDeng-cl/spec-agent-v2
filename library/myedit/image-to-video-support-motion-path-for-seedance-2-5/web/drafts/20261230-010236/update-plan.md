# Update plan — myedit/image-to-video-support-motion-path-for-seedance-2-5 / web: new table → draft 20261230-010236

New table (no approved version), 34 rows, every row `new`. Spec status in the Knowledge Center: `ready_for_rd`
(PM confirmed, 2026-12-09). The rows wait for a demo build with the feature (none yet; RD just started).

## Not added (value check)
- Figma 「-> Motion Path Spec」 page and node 836-7298: older / park — not read in this run (not owed); the existing Motion Path behaviour is checked as parity with Seedance 2.0 instead of against the Figma, so no row quotes Figma text.
- Exact texts, slider range, chip sentences and warning copy from the code-derived Motion Path page: drop as expected values — the page is 「未經人確認」 and may not set an Expected Result (profile, standing input 7); the rows compare with Seedance 2.0 on the same build.
- Ordinary Seedance 2.5 per-second rates in question #7c0e15f5a929's text (9 / 30 credits per second): drop — RD's question text, not a ruling, and stage values; the Motion Path price is Q-1 (TC-027).
- Output resolution per mode (Flash 720p, Pro 1080p, from RD's question and a code-derived page): drop — not stated by the spec; TC-020 – TC-023 do not assert it.
- GA event `ai_model` value for a Seedance 2.5 Motion Path generation: drop — not stated by the spec and not visible in the app.
- Mobile-web layout of the Motion Path card: drop — this table is desktop Chrome only (REQ-001).
- MUI (other site languages): not part of this draft (REQ-001).
- Server-busy and connection failures of a Motion Path generation: drop — cannot be forced on demo; the content-check failure is parked as TC-029.
- Regression rows from open eBugs: none — `list_ebugs` was refused in this run, so open tickets were not read (rule 3); re-check before the first run.
- R-080 (the feature's reason): not testable.

## Questions for PM
- Q-1 Seedance 2.5 Motion Path prices per mode, audio and duration (action ID not yet opened) — TC-027, TC-020 – TC-023.
- Q-2 Do both Flash and Pro offer Motion Path? — TC-001, TC-002, TC-020 – TC-023.
- Q-3 What happens to the toggle and a confirmed path on switching model or mode? — TC-017 – TC-019.
- Q-4 Can a Seedance 2.5 Motion Path generation use the one free trial? — TC-028.
- Q-5 Do the intro bubble and tutorial show again on Seedance 2.5 after being seen on Seedance 2.0? — TC-005, TC-006.
- Q-6 Which model does the AI Agent's Motion Path button preselect now? — TC-032.
- Q-7 Does Motion Path limit Seedance 2.5's durations, aspect ratios or prompt length? — TC-034.
- Q-8 Which wording does the SEO page take, and in which languages? — TC-033.

## Questions for you
- Confirm a demo build with the feature before any run; until then every row is Not run.
