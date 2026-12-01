# Product Beautifier (web) — phase W1 round report (ego-lite, 2026-11-26)

Run `runs/2026-11-26-ego-w1-round/`, draft `drafts/20261125-121321`, plan `runs/RUN-PLAN-20261126-EGO.md` (rules from
`RUN-PLAN-20261125-W.md`). business-demo.myedit.online in ego-lite 0.6.3.17 (Chromium) on Windows 11 Pro 10.0.26300,
viewport 1920 × 956 CSS (not resizable by script; TC-124 used viewport emulation), English, test account (Pro Plan).
Segments W1-a…W1-j in ego task spaces 2, 3 and 4. Stayed signed in throughout.

## Tally

153 Pass · 11 Fail (10 defect, 1 question) · 11 Blocked (test-data) · 0 Not run = 175.

| Segment | Rows | Pass | Fail | Blocked |
|---|---:|---:|---:|---:|
| W1-a | 3 | 1 | 0 | 2 |
| W1-b | 38 | 36 | 2 | 0 |
| W1-c | 13 | 10 | 3 | 0 |
| W1-d | 25 | 25 | 0 | 0 |
| W1-e | 7 | 4 | 0 | 3 |
| W1-f | 19 | 18 | 0 | 1 |
| W1-g | 20 | 20 | 0 | 0 |
| W1-h | 4 | 2 | 2 | 0 |
| W1-i | 30 | 25 | 5 | 0 |
| W1-j | 16 | 11 | 0 | 5 |

## Time

Wall 1 h 20 m (10:50:43 → 12:10:54 +08), no idle gap. Test time per segment: a 0 m, b 8, c 4, d 10, e 7, f 10,
g 14, h 6, i 13, j 9 (`run-log.ts time`).

## Credits and generations

Balance 95132 → 95029 = 103 credits, no outside change. 28 generations: W1-d/e/f 9 (8 PB + 1 FLUX.1, 31 credits),
W1-g 5 (PB 1:1 1K, 15), W1-i 14 (R01–R08 = 39, plus 6 × 1K = 18 to overflow Recent Gen for TC-132), plus 2 failed
submissions (TC-105/106, 0 credits). Downloads: 17 in `downloads/` (tool page: all real JPEG at the RD table size;
My Generated Assets preview: 2 PNG).

## Fail list

| Rows | Seen | Expected | Evidence | Disposition |
|---|---|---|---|---|
| TC-001 | card subtitle 「Turn snapshots into studio-ready product shots」 | 「Turn a Phone Snapshot into a Catalogue Photo」 | W1-b screenshots | cited MYB261030P0085 (row out of date) |
| TC-198 | SEO page has no 「NEW」 | NEW mark | W1-b screenshots | question; REQ-008 says not needed |
| TC-017/018/019 | 「… Try choosing another photo.」 | 「… a different photo.」 | W1-c screenshots | cited MYB261030P0041 (row out of date) |
| TC-181/182 | preview Download → myedit_business_261126_1142.png (1,348,180 B), myedit_business_TC030_B_20261109.png (1,085,225 B), real PNG 1024² | myedit_business_<name>.jpg, real JPEG | TC-179-2, TC-181-1, TC-182-0/1, downloads/TC-181_*, TC-182_* | **new draft ISS-PBWE-1** (2026-11-25 ISS-PBW-6 never filed) |
| TC-105/106 | Generate starts, then 「Warning」 「Could not link to server. Check your network connection and then try again.」 「OK」; 0 credits | 「Unsupported Aspect Ratio」 dialog | TC-105-1/2, TC-106-1/2 | cited MYB261124P0002 |
| TC-132/133 | Recent Gen list back at scrollTop 0 after Edit and back (430 → 0; 240 → 0), selection kept | just-enough scroll / keep position | TC-132-1/2/3, TC-133-1/2 | cited MYB261124P0003 |

## Blocked by reason (all test-data)

- Product Beautifier folder not empty: TC-171, TC-172 (nothing deleted).
- 「Replace Image」 asks for the biometric 「Allow Data Processing for Better Experience」 consent (not given): TC-138, TC-177, TC-141.
- No complete image-continue target list: TC-159.
- Import Notice never appears on this account: TC-033, TC-034, TC-035, TC-036, TC-037.

## eBug drafts

`../../ebugs/2026-11-26-ego-w1/`: 1 entry (ISS-PBWE-1, RD, S3), review page
`20261126_eBug_review_Product-Beautifier-W1-ego_1.11.0.html`; `check_ebug_format.py` 0 errors / 0 warnings
(`verify_ebug_drafts.py` flags the naming-sheet and Figma Spec Link labels as unknown sheets, same labels as the
2026-11-25 batch). Nothing filed.

## Off-case observations

`observations.md`: Launcher 「AI Product Post」 and 「AI Marketing Post」 share one thumbnail and hover video.
