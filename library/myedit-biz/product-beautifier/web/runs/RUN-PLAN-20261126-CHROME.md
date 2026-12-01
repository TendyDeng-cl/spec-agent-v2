# Product Beautifier (MyEdit Business, web) — full run in Chrome, phase by phase (2026-11-26, Chrome)

User, 2026-11-26 14:19 +08: 「Run the Product beautifier case on chrome browser, phase by phase — business-demo.myedit.online
… keep track on the token usage … and the time … trace … report with Total token usage (weekly), total time elapsed,
total token usage (5hr limit)」. The user signed in themselves (14:3x; /en/home signed in, Storage 18.6 GB / 50 GB).
Same table (draft 20261125-121321) and rules as RUN-PLAN-20261125-W.md, copied below with this run's paths.
Differences: run folders `runs/2026-11-26-chrome-*`; trace `runs/2026-11-26-chrome-trace.jsonl`; credits unlimited
(REQ-005, so no generation budget cap but no buying/bonuses/automatic retry); eBug drafts deduped against the 11-25
filings (MYB261124P0002–P0005, MYB261030P0085, MYB261030P0041, MYB261112P0012) and the 11-26 ego drafts — a repeat is
cited, not redrafted. Run folders: w1-round, w3-photo-editor, w4-handoff, w5-quality, w2-gates (all initialised 14:4x).

## Environment
- Origin: https://business-demo.myedit.online (product.json `web.origin`, confirmed 2026-11-25 05:29 UTC).
- Browser: the user's Chrome through Claude in Chrome (`mcp__claude-in-chrome__*`), Windows 11. Viewport ~1568 × 744
  at start (wider than 1200 px; height below 900 — try `resize_window` 1440 × 900 at segment start, record what it is).
  English UI, zoom 100 %, light theme.
- Account: signed in as the user's test account (avatar menu shows it). Never sign out except in W2-b; never type a
  password; if the session is signed out, stop and say so (BLOCKER).
- Fixtures: `C:\Users\user\.casebook\myedit-biz\product-beautifier\fixtures\` (25 files). **Upload from the copy in the
  session scratchpad** (Claude in Chrome refuses the .casebook path, W1-b):
  `C:\Users\user\AppData\Local\Temp\claude\e0316ce4f8b4b61d\27fba470-8a97-4230-b86d-c38e8b3cf9e4\scratchpad\fixtures\`.
  `prompt-800.txt` / `prompt-801.txt` are 800 / 801 「A」 (fixed after W1-b). Rebuilt 2026-11-25 because the
  source tool's set is git-ignored: `mug-dust-label.png` is the dusty "PB MUG 42" mug photo scaled to 1200 × 1200,
  `cosmetic-original.png` a handmade-soap product photo (stand-in for the cosmetic), boundary PNGs/BMPs at the
  manifest's exact pixel sizes, `two-product-frames.gif` 600 × 1200 two frames (mug, soap), EXIF 1/3/6/8 JPEGs that
  show the mug upright when the orientation is honoured. Record "rebuilt fixture" in any result whose verdict depends
  on the exact source image.
- Credit rates (PM 2026-10-30): 1K 3, 2K 6, 4K 6 credits per generation. Budgets (phases.json): W1 ≤ 24 generations /
  93 credits, W3 ≤ 6 / 18, W5 ≤ 1 / 6. A failed submission counts. No automatic retry. Never buy credits or plans,
  never claim bonuses, never delete or rename existing assets.
- Downloads land in Chrome's download folder; move each into `<run dir>/downloads/` and record name, bytes, real
  format (magic bytes) and pixel size.

## Phases, run folders, order
| Order | Phase | Run folder | Segments |
|---|---|---|---|
| 1 | W1 round (175 rows) | `runs/2026-11-26-chrome-w1-round/` | W1-a … W1-j |
| 2 | W3 Photo Editor (12) | `runs/2026-11-26-chrome-w3-photo-editor/` | W3-a |
| 3 | W4 hand-off + Safari (2) | `runs/2026-11-26-chrome-w4-handoff/` | W4-a (needs W1-i tool page), W4-b |
| 4 | W5 manual quality (3) | `runs/2026-11-26-chrome-w5-quality/` | W5-a |
| 5 | W2 gates (8) | `runs/2026-11-26-chrome-w2-gates/` | W2-a, then W2-b last |

Known Blocked before the run (recorded by the segment that owns them, `--as test-data`):
- W2-a (TC-166, TC-167, TC-155 – TC-158): need prepared 0–2-credit accounts (Biz Pro and non-Pro without trial); the
  user gave one account → Blocked unless the account itself shows 0–2 credits.
- W4-b TC-090: macOS Safari; no Mac in this run → Blocked.
- W5 rows are human quality judgments: the segment judges from the result images and records "agent judgment" in
  the result; a row it cannot judge is Inconclusive with the reason.

## Every segment
- Brief: "Resume casebook run <run dir> per library/myedit-biz/product-beautifier/web/runs/RUN-PLAN-20261126-CHROME.md: read the
  plan, run-state.md and `node scripts/run-log.ts <run dir> next`; follow the spec-casebook skill (SKILL.md,
  references/run.md, run-web.md); do exactly segment <id>, record every row, checkpoint, append to the plan's Log, and
  reply with at most 10 lines: tally, credits used, next case, blockers."
- Start: `tabs_context_mcp` (createIfEmpty), a **new tab per source case** (rows' Notes name it), confirm the avatar
  menu shows the test account, read the credit balance, screenshot.
- Record each row right after doing it: `node scripts/run-log.ts <run dir> set <ID> <Pass|Fail|Blocked|Inconclusive>
  "<what was seen, exact on-screen strings>" [--as defect|test-data|observability] screenshots/<file> …`. Screenshots:
  take with `save_to_disk: true`, copy the saved file into `<run dir>/screenshots/<ID>-<n>.jpg`.
- Off-case findings in `<run dir>/observations.md`.
- End: every row of the segment recorded; `run-log.ts <run dir> checkpoint "<state: tab/tool page in use, credits
  before/after, generations used, settings left, anything half-done>"`; close the tabs it opened; append one line to
  this plan's Log.
- Phase's last segment adds the phase wrap-up: `run-log.ts <run dir> summary` and `time`, `report.md` in the run
  folder (tally, Fail list with evidence, Blocked by reason, credits), eBug drafts for Fails per
  `references/ebugs.md` (drafts and review page only, nothing filed).
- The orchestrator reads the usage card (`get_usage`) at each segment start and end, logs it with `usage-log.ts`
  and appends start/end, subagent id and tokens to `runs/2026-11-26-chrome-trace.jsonl`; runs `run-watchdog.ts` beside each segment.

## Log
- 2026-11-26 14:20 +08 — request received; baseline 5-hour 28 %, weekly 77 % (Team).
- 2026-11-26 14:24 +08 — user signed in in Chrome; five run folders initialised (175/12/2/3/8).
- 2026-11-26 14:38 +08 � W1-a/b/c done (Chrome, 14:25�14:38): W1-a 1 Pass, 2 Blocked test-data (TC-171/172 folder not empty, newest 261126_1235); W1-b 36 Pass, 2 Fail (TC-001 subtitle, cited MYB261030P0085; TC-198 --as question, REQ-008); W1-c 10 Pass, 3 Fail (TC-017/018/019, cited MYB261030P0041); credits 94949 -> 94949, 0 generations; stayed signed in; viewport 1568�698 (resize to 1440�900 not applied); 5 tool tabs left open (leave guard refused close); next TC-173 (W1-d).
- 2026-11-26 14:49 +08 � W1-d stopped (Chrome, 14:39�14:49): 17 Pass (TC-173 � TC-098; TC-093/096/098 singular ?image? per REQ-009), 0 Fail; 3 generations, credits 94949 -> 94934 = 15; 2 downloads (1024�, 2048� JPEG); BLOCKER: app routes (/en/home, /en/assets/...) render blank after leaving the tool page, landing page avatar menu shows only Account/Sign out (no credits) � session may be partly signed out; not signed out by the agent; W1-e/W1-f not started; next TC-174.
- 2026-11-26 15:54 +08 — W1-d resumed and W1-e/f done (Chrome, 15:35–15:54): five leftover tool tabs left via 「Do you want to leave the room?」 › Leave and closed, app pages render again after the user's re-sign-in; W1-d 8 Pass (TC-174 … TC-028); W1-e 4 Pass, 3 Blocked test-data (TC-138/177 consent, TC-159 no target list); W1-f 17 Pass, 2 Blocked test-data (TC-124 window resize, TC-141 consent); 0 Fail; 5 generations (PB 1K ×4, FLUX.1 ×1), credits 94934 → 94921 = 13; 0 downloads; never more than one tool tab open; stayed signed in; next TC-010 (W1-g).
- 2026-11-26 16:38 +08 — W1-g/h/i/j done and W1 wrapped up (Chrome, 15:55–16:37): W1-g 20 Pass (5 PB 1K gens, 5 JPEG downloads); W1-h 2 Pass, 2 Fail (TC-181/182 preview Download PNG, cited ego draft ISS-PBWE-1; run-made 261126_1606 renamed TC030_B_20261109); W1-i 26 Pass, 4 Fail (TC-105/106 cited MYB261124P0002, TC-132/133 cited MYB261124P0003 with 14 results after 6 extra 1K gens); W1-j 11 Pass, 5 Blocked test-data (TC-033…037 Notice); this session credits 94921 → 94849 = 72, 19 generations + 2 failed 0-credit; W1 phase 152 Pass / 11 Fail / 12 Blocked, credits 94949 → 94849 = 100, 17 downloads; report.md NOT written (subagent file-write guard refused it; content returned to orchestrator); no new Fail → no eBug drafts; one tool tab at a time, each left via Leave; signed in; next phase W3-a.
- 2026-11-26 16:38 +08 — W1 report.md written by the orchestrator (subagent write was refused); next W3-a.
- 2026-11-26 16:45 +08 — W3-a BLOCKED before TC-185 (Chrome, 16:38–16:45): closing the PB tab after Open in Editor dropped the Claude tab group; Photo Editor tab (project 002b474c…) left open outside the group, agent cannot close it; user must close it; 0 generations/credits; next TC-185. Lesson: open the editor's tab inside the group (keep a spare group tab) before closing the PB tab.
- 2026-11-26 16:53 +08 — W3-a done and W3 wrapped up (Chrome, 16:41–16:53): 7 Pass, 2 Fail (TC-187 plural 「Generating your images...」 cited MYB261124P0005; TC-193 result re-centred cited MYB261124P0004), 3 Blocked (TC-190/191 test-data: maximized window not resizable so Recent Gen never scrolls, ego draft ISS-PBW3E-1 stands; TC-192 question: no deselect); 6 generations (1K), credits 94849 → 94831 = 18; 0 downloads; editor opened inside the tab group, spare tab kept, each tool tab left via Leave; no new Fail → no eBug drafts; report.md not written (orchestrator); next phase W4-a.
- 2026-11-26 16:56 +08 — W4 done (Chrome, 16:52–16:56): 2 Blocked (TC-134 question: fresh tool page with result, no deselect control, re-click keeps selection; TC-090 test-data: no macOS Safari); 1 generation (R1, 1K) = 3 credits (94831 → 94828); no eBug; next W5-a.
- 2026-11-26 17:00 +08 — W5 done (Chrome, 16:56–17:00): 2 Pass (TC-195, TC-196), 1 Inconclusive (TC-194 observability: marks read as print, no studio light / three-quarter view), agent judgment, rebuilt fixture; 2 generations (R2 1K, cosmetic 2K) = 9 credits (94828 → 94819); 1 download myedit_business_product_beautifier_1126165906.jpg (2048²) moved to run downloads/; no eBug; next W2-a.
- 2026-11-26 17:04 +08 — W2 done (Chrome, 17:00–17:04): W2-a 6 Blocked test-data (balance 94819, no 0–2-credit account); W2-b TC-168 Pass (one sign-out 17:01 via account menu, Generate → sign-in dialog, no result in 30 s), TC-169 Pass (reused sign-out; Open in Editor → sign-in dialog, no new tab); 0 credits; browser left SIGNED OUT; spare tab 812831870 kept. Run complete; no new Fail → no eBug drafts; report.md not written (orchestrator).
- 2026-11-26 17:02 +08 — run complete; reports for W4/W5/W2 written by the orchestrator; usage report in comparisons/2026-11-26_chrome-run-token-trace.html.
