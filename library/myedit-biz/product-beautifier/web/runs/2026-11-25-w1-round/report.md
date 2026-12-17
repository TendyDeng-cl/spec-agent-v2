# Product Beautifier (web) — phase W1 round report

Run `runs/2026-11-25-w1-round/`, draft `drafts/20261125-121321` (not approved; run on request), plan
`runs/RUN-PLAN-20261125-W.md`. business-demo.myedit.online, the user's Chrome 157.0.8103.79 on Windows 11 Pro
10.0.26300 via Claude in Chrome (all segments), window maximized (viewport 1920 × 855–911 CSS), English, test account
(Pro Plan Active). Segments W1-a…W1-j plus the TC-132 rerun (REQ-005).

## Tally

149 Pass · 14 Fail (defect) · 12 Blocked (test-data) · 0 Not run = 175.

## Time

Wall 4 h 17 m (05:34:29 → 09:51:02 UTC), test 3 h 01 m, idle 1 h 16 m (06:01 → 07:16, first sign-out; the second
and third sign-out waits, 07:25 → 07:26 and 09:05 → 09:13, fall inside test time). Test time per segment: W1-a 1 m,
b 14, c 11, d 27, e 19, f 18, g 18, h 6, i 36, j 31 (j includes the TC-132 rerun).

## Tokens

Segment subagents (`subagent_tokens` from each task notification, `../trace.jsonl`; the wrap-up and the orchestrator
are not included): 2,815,047.

| Segment | Tokens | Share |
|---|---:|---:|
| W1-a | 126,964 | 4.5 % |
| W1-b | 257,773 | 9.2 % |
| W1-c | 187,200 | 6.6 % |
| W1-d (stopped) | 138,983 | 4.9 % |
| W1-d resume | 265,933 | 9.4 % |
| W1-e | 253,117 | 9.0 % |
| W1-f | 264,155 | 9.4 % |
| W1-g | 253,010 | 9.0 % |
| W1-h | 168,619 | 6.0 % |
| W1-i | 307,436 | 10.9 % |
| W1-j (not started) | 137,048 | 4.9 % |
| W1-j | 256,985 | 9.1 % |
| TC-132 rerun | 197,824 | 7.0 % |

Usage card (shared account, Team 6.25×, upper bound): 5-hour window 1 went 51 → 57 % (+6 pp); window 2 went
9 → 47 % (+38 pp); weekly went 56 → 65 % (+9 pp). Tokens processed per transcript (cache reads included) are in the
run's final trace report.

## Fail → eBug drafts (`../../ebugs/2026-11-25-w1/`)

| Rows | On screen | Expected | Evidence | Draft |
|---|---|---|---|---|
| TC-001 | card subtitle 「Turn snapshots into studio-ready product shots」 | 「Turn a Phone Snapshot into a Catalogue Photo」 (Figma 2108:9870, KC Goal) | screenshots/TC-001-1.jpg | ISS-PBW-1 RD |
| TC-017/018/019 | 「Minimum image size: 300 x 300 pixels. Try choosing another photo.」 | row/KC 「…a different photo.」; Figma table and PM table 2026-10-30 「another photo」 → sources disagree (Q-29) | TC-017-1, TC-018-1, TC-019-1 | ISS-PBW-2 PM |
| TC-093/096/098 | 「Generating your image... 15/20/26%」 | 「Generating your images...」 + % (Figma 2093:9520) | TC-093-1/2/3, TC-096-1, TC-098-1…5 | ISS-PBW-3 RD |
| TC-105/106 | Generate starts, then 「Warning」 「Could not link to server. Check your network connection and then try again.」 「OK」; TASK_POLLING_ERROR; 0 credits | 「Unsupported Aspect Ratio」 「Supported aspect ratios: 1:3 ~ 3:1. Try choosing another photo.」 「Got it」 (Figma 2337:3721 row 5) | TC-105-1/2, TC-106-1/2 | ISS-PBW-4 RD |
| TC-132/133 | Recent Gen returns at scrollTop 0 (30 → 0; rerun: S below view stays hidden, S above shown only by a 531 px jump); selection and canvas kept | scroll just enough for a hidden S; keep position for a visible S (KC #a4d02cce6992) | TC-133-1/2, TC-132-rerun-1…5 | ISS-PBW-5 RD |
| TC-181/182 | myedit_business_261125_1635.png (1,375,707 B), myedit_business_TC030_B_20261109.png (1,085,225 B), real PNG, 1024²; names right | myedit_business_<name>.jpg, real JPEG (naming sheet G = JPG) | TC-181-1, TC-182-1/2, downloads/*.png | ISS-PBW-6 RD |
| TC-198 | SEO page has no 「NEW」; only the top Product menu does | page marks NEW (KC); no board draws where → PM | TC-198-1/2 | ISS-PBW-7 PM |

Format check (`check_ebug_format.py`): 0 errors, 0 warnings. Nothing filed. Dedupe: ECL not searched (no ECL token,
`ecl_product` not set for `myb`); the MyEdit Biz Knowledge Center shows no duplicate (`dedupe.txt`). Version 1.11.0
assumed from the last filed MYB tickets (no TR or build named).

## Blocked

| Reason | Rows |
|---|---|
| 「Replace Image」 needs biometric data-processing consent 「Allow Data Processing for Better Experience」 (user's decision) | TC-138, TC-141, TC-177 |
| Import Notice never appears (already off before the run; nothing cleared) | TC-033…TC-037 |
| Product Beautifier folder not empty (246 assets; nothing deleted) | TC-171, TC-172 |
| Chrome window maximized, cannot be resized | TC-124 |
| Spec gap: no image-continue target list | TC-159 |

TC-132: Blocked in W1-i (budget, 30 px overflow); Fail after the REQ-005 rerun.

## Credits

| Span | Balance | Spent |
|---|---|---|
| Run start | 95451 | — |
| W1-a…c | 95451 | 0 |
| First sign-out pause 06:01–07:15 | 95451 → 95346 | 105 outside the run (shared account) |
| W1-d restart → TC-132 rerun end | 95346 → 95219 | 127 by the run |

By segment: W1-d 18 (4 generations), e 10 (4), f 3 (1), g 15 (5), h 0, i 39 (8 generations plus 2 failed
submissions at 0 credits), j 0, TC-132 rerun 42 (14). Total 36 generations. The W1 budget (24/93) ran out after W1-i
and was lifted by REQ-005.

## Run-environment findings

- **Three sign-outs the agent did not cause:** ≈06:00 (after TC-026), ≈07:24 (8 min after sign-in, after TC-173) and
  09:05 UTC (before W1-j). Each time /en/home redirected to / 「Sign In」. Probably another sign-in on the shared
  account (105 credits were spent elsewhere); unverified. The run waited for the user each time.
- **Claude in Chrome screenshot timeouts** (captureScreenshot 30 s): every page of a tab after it opened My Generated
  Assets (W1-d), a tool tab after an upload (W1-e), and every tool page after an upload (W1-j). Those rows were judged
  from page text and DOM.
- `file_upload` refuses the `.casebook` path (fixtures were uploaded from a scratchpad copy) and files over 10.4 MB
  (50 MB BMPs were set as in-page copies).

## Side effects

- Photo Editor projects 「20261125」 (W1-d) and 「20261125-1」 (W1-f), unsaved.
- Asset 261125_1614 renamed to TC030_B_20261109 (TC-182).
- 36 run results stay in My Generated Assets, including the 14 extra TC-132 results; nothing deleted.
- No setting changed.
- Tab 812830088 kept for W4-a.

## Knowledge

Inbox has 0 open items and no observation names an entry, so no knowledge subagent ran.
