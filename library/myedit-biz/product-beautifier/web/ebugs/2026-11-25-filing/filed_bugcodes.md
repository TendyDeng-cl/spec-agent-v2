# Product Beautifier (web) — eBugs filed 2026-11-25

Filed by: TENDY_DENG over the IF3 API (`ecl_if3.py create` + `upload`), on TR261021-0083 (MyEdit Biz v1.11), template
23402 「MyEdit_Biz 1.11.0 (2026 November)」, version 1.11.0, build 11242057, Severity 2, BugBelong RD, status BugNeedReview.
User request 2026-11-25: 「re check if these bugs are still reproducible & capture screen recording as .mp4 file, & file the
ebugs」. Each was re-verified on business-demo 11:05–11:26 UTC (`../../runs/2026-11-25-recheck/recheck.json`): all CONFIRMED.
Videos attached on request (`--videos-requested`). No red boxes on the images (no Pillow on this computer).

| BugCode | Draft | Short Description | Reproduce | Attachments |
|---|---|---|---|---|
| [MYB261124P0002](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/MYB261124P0002) | W1 ISS-PBW-4 | MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Generate): Photo beyond 3:1 gets network warning, not the ratio error | 2/2 | 2 jpg, console log, mp4 (51 s) |
| [MYB261124P0003](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/MYB261124P0003) | W1 ISS-PBW-5 | MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Recent Gen): List jumps back to the top after Edit and back | 2/2 | 2 jpg, scroll log, mp4 (24 s) |
| [MYB261124P0004](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/MYB261124P0004) | W3 ISS-PBW3-1 | MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Photo Editor Done): Result is re-centred and its long side changes | 1/1 | 2 jpg, measure log, mp4 (32 s) |
| [MYB261124P0005](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/MYB261124P0005) | W3 ISS-PBW3-3 | MyEdit Biz 1.11.0 - [AIAgent][UI] Product Beautifier (Photo Editor Generating): Progress says images again (was fixed) | 1/1 | jpg, mp4 (32 s) |

Not filed (still drafts): W1 ISS-PBW-6 (assets preview PNG), W3 ISS-PBW3-2 (Photo Editor Recent Gen scroll, twin of MYB261124P0003).
Bugs created over the API carry no OS Language; the web Edit form will ask for one before any later edit.
