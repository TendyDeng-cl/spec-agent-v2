# Product Beautifier (MyEdit Business, web) — full run on ego-lite, phase by phase (2026-11-26)

User, 2026-11-26: 「Run the Product beautifier case on ego-lite browser, phase by phase — business-demo.myedit.online …
keep track on the token usage … and the time … trace … report with Total token usage (weekly), total time elapsed,
total token usage (5hr limit)」. The user signed in to the test account in ego-lite themselves (the agent types no
password). Table: draft 20261125-121321 (`web/drafts/20261125-121321/draft.csv`, phases.json), same as the
2026-11-25 Chrome run (`RUN-PLAN-20261125-W.md`, read it for the per-segment rules, fixtures and known Blocked rows).

## Differences from the 2026-11-25 plan
- **Browser driver: ego-lite** (`ego-browser nodejs`, skill `ego-browser`; guide printed by `ego-browser skill`),
  user-requested, replacing Claude in Chrome. TaskSpace "PB ego run 2026-11-26" (id printed in the Log). Each segment
  uses its own task space (`taskSpace("PB ego <segment>")`), a new Page per source case, and `finish({keep: []})` at
  the end. Uploads: `page.setInputFiles` / `waitForFileChooser` with absolute paths straight from
  `C:/Users/user/.casebook/myedit-biz/product-beautifier/fixtures/` (no scratchpad copy needed). Downloads:
  `waitForEvent("download")` + `saveAs("<run dir>/downloads/<name>")`. Screenshots: `page.screenshot({path:
  "<abs run dir>/screenshots/<ID>-<n>.png"})`.
- Run folders: `runs/2026-11-26-ego-w1-round/`, `-w3-photo-editor/`, `-w4-handoff/`, `-w5-quality/`, `-w2-gates/`.
- Credits unlimited (REQ-005); no buying, no bonuses, no automatic retry.
- Trace: `runs/2026-11-26-ego-trace.jsonl` (orchestrator writes usage readings and subagent token/time per segment).
- Nothing is filed; eBug drafts only at each phase wrap-up, deduped against the 2026-11-25 filings
  (MYB261124P0002–P0005, MYB261030P0085, MYB261030P0041, MYB261112P0012) — a repeat is cited, not redrafted.
- If the site is signed out: stop the segment, checkpoint, reply BLOCKER (never sign in).

## Order
W1 (W1-a…W1-j, 175) → W3-a (12) → W4-a, W4-b (2) → W5-a (3) → W2-a, then W2-b last (signs out; leaves browser
signed out).

## Log
- 2026-11-26 10:48 +08 — request received; usage baseline 5-hour 6 %, weekly 73 % (Team seat).
- 2026-11-26 10:55 +08 — user signed in in ego-lite; preflight space 1 shows /en/home signed in (avatar T, Storage 18.5 GB / 50 GB).
- 2026-11-26 10:57 +08 — five run folders initialised (175 / 12 / 2 / 3 / 8 rows).
- 2026-11-26 11:03 +08 — W1-a/b/c done (ego-lite space 2, 10:50–11:03): W1-a 1 Pass, 2 Blocked test-data (TC-171/172 folder not empty); W1-b 36 Pass, 2 Fail (TC-001 card subtitle, cited MYB261030P0085; TC-198 no SEO NEW, --as question, REQ-008 ruling says not needed); W1-c 10 Pass, 3 Fail (TC-017/018/019 「…another photo.」, cited MYB261030P0041); credits 95132 → 95132, 0 generations; stayed signed in; next TC-173 (W1-d).
- 2026-11-26 11:30 +08 — W1-d/e/f done (ego-lite space 3, 11:03–11:30): W1-d 25 Pass (TC-093/096/098 singular 「image」 accepted per REQ-009); W1-e 4 Pass, 3 Blocked test-data (TC-138/177 consent dialog, TC-159 no target list); W1-f 18 Pass, 1 Blocked test-data (TC-141 consent; TC-124 resized via viewport emulation); 0 Fail; credits 95132 → 95101 = 31, 9 generations (8 PB + 1 FLUX.1), 2 downloads; stayed signed in; next TC-010 (W1-g).
- 2026-11-26 12:14 +08 — W1-g/h/i/j done (ego-lite space 4, 11:31–12:11): W1-g 20 Pass; W1-h 2 Pass, 2 Fail (TC-181/182 assets preview Download PNG, new draft); W1-i 25 Pass, 5 Fail (TC-105/106 cited MYB261124P0002, TC-132/133 cited MYB261124P0003; TC-132 run with 14 results after 6 extra 1K generations); W1-j 11 Pass, 5 Blocked test-data (TC-033…037 Notice); credits 95101 → 95029 = 72, 19 generations + 2 failed 0-credit submissions, 15 downloads; W1 phase 153 Pass / 11 Fail / 11 Blocked; report.md and eBug drafts (1 entry, ISS-PBWE-1) in ebugs/2026-11-26-ego-w1/; signed in; next phase W3-a.
- 2026-11-26 12:29 +08 — W3-a + wrap-up done (ego-lite space 5, 12:13–12:29): 7 Pass, 4 Fail (TC-187 cited MYB261124P0005, TC-193 cited MYB261124P0004, TC-190/191 Photo Editor Recent Gen scroll reset → new draft ISS-PBW3E-1), 1 Blocked question (TC-192 no deselect); viewport emulated (1920×956; 1920×520/390 for the short-window steps); credits 95029 → 95011 = 18, 6 generations; project 20261126-2 created; drafts in ebugs/2026-11-26-ego-w3/; signed in; next W4-a.
- 2026-11-26 12:33 +08 — W4 done (12:29–12:33): 2 Blocked (TC-134 question: fresh tool page with 6 results, no visible deselect control; TC-090 test-data: no macOS Safari); 6 generations (2K, 1K pick missed) = 36 credits; no eBug; next W5-a.
- 2026-11-26 12:37 +08 — W5 done (12:33–12:37): 2 Pass (TC-195, TC-196), 1 Inconclusive (TC-194), agent judgment, rebuilt fixture; 1 generation = 6 credits (94975 → 94969); no eBug; next W2-a.
- 2026-11-26 12:41 +08 — W2 done (12:37–12:41): W2-a 6 Blocked test-data (no 0–2-credit account; balance 94969); W2-b TC-168 Pass (one effective sign-out 12:39 via account menu, sign-in dialog on Generate), TC-169 Pass (reused sign-out; Open in Editor → sign-in dialog, no new tab); 0 credits; browser left SIGNED OUT; space 5 finished. Run complete.
