# Product Beautifier (web) — eBug drafts, phase W1 round (draft 20261125-121321), MyEdit Biz 1.11.0

**Source:** spec-casebook run `library/myedit-biz/product-beautifier/web/runs/2026-11-25-w1-round/` — phase W1 (175 rows) of draft `drafts/20261125-121321` (not yet approved), 2026-11-25 05:31 → 09:51 UTC, on business-demo.myedit.online in the user's Chrome 157.0.8103.79 (Claude in Chrome), Windows 11 Pro 10.0.26300, the test account (Pro Plan). Tally: 149 Pass, 14 Fail, 12 Blocked.

**Filed by:** TENDY_DENG, 2026-11-25, IF3 API on TR261021-0083 (build 11242057) after a recheck with .mp4 recordings — ISS-PBW-4 → MYB261124P0002, ISS-PBW-5 → MYB261124P0003, ISS-PBW3-1 → MYB261124P0004, ISS-PBW3-3 → MYB261124P0005 (see `../2026-11-25-filing/filed_bugcodes.md`). Other entries in this file are not filed.

**Status:** nothing filed, uploaded or commented. Version: the site shows no version; **1.11.0 is assumed** from the last filed MYB tickets for this feature (MYB261030P0024 / P0039, 「MyEdit Biz 1.11.0」) — confirm the version, build and TR before filing. `library/myedit-biz/product.json` has no `ecl_product` yet (ask before the first filing).

**Dedupe:** checked 2026-11-25 against every eBug on TR261021-0083 (MyEdit Biz v1.11: 327 filed on it, 247 attached for verification), read in the signed-in ECL page; the five closest tickets were opened and read. Two findings are answered by existing tickets and are not filed (see *Cited*); five have no duplicate. The ECL pool outside this TR was not searched (no `~/.ecl_token`). See `dedupe.txt`.

Rules: reviewer rules 2026-10-21 (one action per Repro step, a Spec Link on every entry with the URL on its own line, an image on every entry, the log on failure-related ones, no video); `[AIAgent]`, owner RD for defects; text RD when the spec states it, PM when the sources disagree or none states it (user, 2026-11-11). Images are the run's screenshots copied unchanged (no image library on this computer to draw red boxes). Entries are numbered in case order; trust the ISS-ID.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-PBW-4 — Photo beyond 3:1 gets a network warning instead of Unsupported Aspect Ratio  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-105, TC-106  ·  **Reproduce:** 2/2  ·  **Verified on:** business-demo 2026-11-25 08:46–08:48 UTC

> **QA note — not pasted into eBug.** 3253 × 734 and 734 × 3253 JPGs (≈ 4.43:1) import without complaint (the site-wide import limit is 1:256), the Edit page offers Original 「1K (2144 × 480 px)」 / 「1K (480 × 2144 px)」 and 「Generate」 3. Generate starts a real task (「Generating your image... 5–20%」, Recent Gen placeholder); after 5–8 s of polling the console logs TASK_POLLING_ERROR and the page shows 「Warning」 「Could not link to server. Check your network connection and then try again.」 「OK」. The network was up (other requests answered). 0 credits charged (95300 before and after both). The Figma Error Message Table (2337:3721, 2026-11-08, row 5) defines this case as a generation-stage API 1003 error with 「Unsupported Aspect Ratio」; the Knowledge Center notes the Error Handling table as still open, but a 「check your network」 message on a working network is wrong whatever the final wording, so it is filed (visible defect, user 2026-11-11). The log is the console and page state as the run recorded it (the console was read in the page, not saved as a file).

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Generate): Photo beyond 3:1 gets network warning, not the ratio error
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in Chrome (business-demo.myedit.online), signed in
2. Click 「Product」 under 「Create」 on the Launcher's left side
3. Click the 「Product Beautifier」 card
4. Click 「Choose a file」 in the import window
5. Choose a 3253 x 734 px JPG
6. Keep 「Original」 in 「Select an aspect ratio」
7. Select 「1K」 in 「Select resolution」
8. Click 「Generate」
9. Wait about 10 seconds

Result:
Generation starts, then a 「Warning」 says 「Could not link to server…」 although the network works.
摘要：生成開始後跳出無法連線伺服器的警告，但網路正常。
{1.11.0_pbw04_wide_warning.jpg} {1.11.0_pbw04_tall_warning.jpg} {1.11.0_pbw04_log.txt}

Expect Result:
The 「Unsupported Aspect Ratio」 dialog appears with the spec's message and 「Got it」.
摘要：應顯示「Unsupported Aspect Ratio」對話框與 Got it。
Spec string: 「Supported aspect ratios: 1:3 ~ 3:1. Try choosing another photo.」

Note:
Device: PC Windows 11 Pro 10.0.26300 / Chrome 157.0.8103.79
Spec Link: [MyEdit Biz] Product Beautifier Figma, Error Message Table board (row 5, API 1003, Original beyond 1:3 to 3:1) -
https://www.figma.com/design/iX0CWAXfDynuI0xjDUzsQO/-MyEdit-Biz--Product-Beautifier?node-id=2337-3721
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Product-Beautifier-W1_1.11.0_images/04_ISS-PBW-4/`

---

## 2. ISS-PBW-5 — Recent Gen list jumps back to the top after Edit and back  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-132, TC-133  ·  **Reproduce:** 5/5  ·  **Verified on:** business-demo 2026-11-25 08:5x UTC (TC-133) and 09:36–09:50 UTC (TC-132 rerun)

> **QA note — not pasted into eBug.** One cause, two rules. TC-133 (8 results, 30 px of overflow): list at scrollTop 30 with the selected R04 fully visible; 「Edit」 and back to 「Recent Gen」: scrollTop 0 at 0/100/300/800 ms, the view jumped 30 px (twice). TC-132 rerun (14 results, 2 × 7 grid, 531 px overflow, window not resized): trial A — S = item 9 selected, list scrolled to the top so S was fully below view; after Edit and back the list stayed at scrollTop 0 for 10 s and S stayed hidden (expected about 181 px of scroll). Trial B — S above view at scrollTop 531; it came back at scrollTop 0 (a 531 px jump instead of about 183). Trial C — S visible at scrollTop 300; it came back at 0 and S was cut off by 14 px. Selection and canvas were always kept (R-137 / R-138 Pass). The rule is the Knowledge Center's 「切回 Recent Gen」 row (#a4d02cce6992): keep the scroll position when the selected result is visible; scroll just enough when it is not, never to the centre or top. TC-132 was first Blocked in W1-i (only 30 px of overflow) and rerun after REQ-005 lifted the credit budget (14 generations, 42 credits).

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Recent Gen): List jumps back to the top after Edit and back
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in Chrome (business-demo.myedit.online), signed in
2. Click 「Product」 under 「Create」 on the Launcher's left side
3. Click the 「Product Beautifier」 card
4. Click 「Choose a file」 in the import window
5. Choose a product photo
6. Select 「1K」 in 「Select resolution」
7. Click 「Generate」 once per result until 「Recent Gen」 holds 14 results
8. Scroll the 「Recent Gen」 list down
9. Click a result in the lower half of the list
10. Scroll the 「Recent Gen」 list back to the top so the selected result is out of view
11. Click 「Edit」
12. Click 「Recent Gen」
13. Check the list's scroll position

Result:
Recent Gen always comes back scrolled to the top, so a selected result below the view stays hidden.
摘要：切回 Recent Gen 時清單一律回到頂端，選取的結果看不到。
{1.11.0_pbw05_selected_s.jpg} {1.11.0_pbw05_s_hidden_after_return.jpg} {1.11.0_pbw05_before_edit.jpg} {1.11.0_pbw05_after_return.jpg}

Expect Result:
A hidden selected result is scrolled just into view; a visible one keeps the list's scroll position.
摘要：選取項目不在畫面內時捲到剛好可見，已可見時保持原捲動位置。

Note:
Device: PC Windows 11 Pro 10.0.26300 / Chrome 157.0.8103.79
Spec Link: MyEdit Biz Knowledge Center, Product Beautifier spec (User Flow: switching back to Recent Gen, #a4d02cce6992) -
https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/product-beautifier.md
Spec Link: [MyEdit Biz] Product Beautifier Figma, User Flow - with Additional Instructions - 1 board (Edit and Recent Gen tabs) -
https://www.figma.com/design/iX0CWAXfDynuI0xjDUzsQO/-MyEdit-Biz--Product-Beautifier?node-id=2100-9584
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Product-Beautifier-W1_1.11.0_images/05_ISS-PBW-5/`

---

## 3. ISS-PBW-6 — My Generated Assets preview Download saves a PNG, not a JPG  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-181, TC-182  ·  **Reproduce:** 2/2  ·  **Verified on:** business-demo 2026-11-25 08:42–08:43 UTC

> **QA note — not pasted into eBug.** Two assets: A = 261125_1635 (never renamed, the toaster example) and B = 261125_1614 renamed by the run to TC030_B_20261109. Their preview 「Download」 saved myedit_business_261125_1635.png (1,375,707 B) and myedit_business_TC030_B_20261109.png (1,085,225 B): real PNG (89 50 4E 47), 1024 × 1024. The names are right (myedit_business_<current name>, renamed name used, no download time); only the format is wrong. The tool page's Download of A gave myedit_business_product_beautifier_1125163603.jpg, a real JPEG (FF D8 FF). Basis: the MyEdit Naming Convention sheet (Biz - File Name, column G 「File format (download from Cloud)」 = JPG for Product Beautifier; column F name rule), the source of the draft's R-147 / R-148; the Knowledge Center's real-JPEG rule (#e19e6cd6d411) covers the tool page. The attached text is the file check, not an app log.

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (My Generated Assets): Preview Download saves a PNG, not a JPG
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in Chrome (business-demo.myedit.online), signed in
2. Click 「My Generated Assets」 on the Launcher's left side
3. Click the 「Image」 tab
4. Click the 「Product Beautifier」 album
5. Click a result
6. Click 「Download」 in the preview
7. Check the downloaded file

Result:
The file is myedit_business_261125_1635.png, a real PNG; the tool page gives a JPEG for the same result.
摘要：素材預覽下載得到 PNG 檔（.png），不是 JPG。
{1.11.0_pbw06_asset_preview.jpg} {1.11.0_pbw06_filecheck_log.txt}

Expect Result:
The download is a real JPEG named myedit_business_<current name>.jpg.
摘要：應下載真正的 JPEG，檔名為 myedit_business_<名稱>.jpg。

Note:
Device: PC Windows 11 Pro 10.0.26300 / Chrome 157.0.8103.79
Related: MYB261030P0086 (closed) fixed the same name and JPEG rule for the tool page's Download only; this is the My Generated Assets preview.
Spec Link: MyEdit Naming Convention sheet, Biz - File Name (F name rule, G File format download from Cloud = JPG) -
https://docs.google.com/spreadsheets/d/11jmaTCJic14LhQ3iRGd9vnq5DAOWVtJ2vQi40pExfpA/edit?gid=438274524#gid=438274524&range=F2:F30
Spec Link: [MyEdit Biz] Product Beautifier Figma, My Generated Assets - 3 board (result preview Download) -
https://www.figma.com/design/iX0CWAXfDynuI0xjDUzsQO/-MyEdit-Biz--Product-Beautifier?node-id=2093-9529
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Product-Beautifier-W1_1.11.0_images/06_ISS-PBW-6/`

---

## Cited (answered by an existing ticket, not filed)

| Item | What | Ticket | Why not filed |
|---|---|---|---|
| ISS-PBW-1 (TC-001) | Launcher card subtitle 「Turn snapshots into studio-ready product shots」 | MYB261030P0085 (Close, verified 2026-11-09 on 1.11.0-11060839) | That ticket asked for this exact subtitle from the MX spec (「Turn snapshots into studio-ready product shots.」) and RD implemented it. The app is right; TC-001's expected tagline (Figma 2108:9870 / KC Goal) is out of date and the row should be updated. |
| ISS-PBW-2 (TC-017, TC-018, TC-019) | Minimum-size dialog 「… Try choosing another photo.」 | MYB261030P0041 (TRCreated, fix in 1.11.0-11201913, attached to the TR as Not yet verified) | The ticket settles the spec wording as 「Try choosing another photo.」 (RD fixed it to that; the 11/19 verify failed only because it still read 「a different photo」). The app now shows the spec wording, so TC-017–019's expected 「a different photo」 (KC) is out of date. No comment on the ticket (team rule). |

## Not raised (for the record)

| Item | What | Why |
|---|---|---|
| ISS-PBW-3 (TC-093, TC-096, TC-098) | Standalone canvas reads 「Generating your image... N%」 (singular); the Figma User Flow board (2093:9520) says 「images」 | User ruling 2026-11-25 (REQ-009): the singular is expected because one image is generated at a time. Not a bug; the rows' expected text to be updated on the next draft. |
| ISS-PBW-7 (TC-198) | SEO page /solutions/product-beautifier shows no 「NEW」 mark (only the top 「Product」 menu does) | User ruling 2026-11-25 (REQ-008): 「no need NEW mark」 on the SEO page — the top-menu badge is enough. Not a bug; TC-198's expected result to be updated on the next draft. |
| TC-171, TC-172 | Empty Product Beautifier folder and its 「Start New Design」 | Blocked test-data: the account's folder holds 246 assets; nothing deleted |
| TC-033 … TC-037 | Import 「Notice」, its areas, 「Don't show again」, 「Got It」 | Blocked test-data: the Notice never appears on this account/browser (turned off before the run); nothing cleared |
| TC-138, TC-141, TC-177 | Replace Image and the asset kept after it | Blocked test-data: 「Replace Image」 asks for the biometric 「Allow Data Processing for Better Experience」 consent, which the agent may not give |
| TC-124 | Zoom returns to Fit after a window resize | Blocked test-data: the Chrome window is maximized and cannot be resized by the run |
| TC-159 | Image-continue targets exclude reference-only tools | Blocked test-data: no complete image-continue target list in the spec set (spec gap) |
| Obs. W1-b | SEO hero 「Turn a Phone Snapshot into a Product Photo」; SEO format list order and Step 1 omitting GIF / BMP; red 800/800 counter; custom-colour picker has no confirm control | No spec states the SEO wording or these behaviours; information for PM, not drafted |
| Obs. W1-d | 4K result R3 showed a thin dark line along its left edge on the canvas | Not checked in a file; for the W5 manual quality review |
| Obs. W1-d / W1-f | 「Open in Editor」 creates Photo Editor projects 「20261125」 / 「20261125-1」 | Expected side effect of the control; recorded in report.md |
| Obs. W1-e | AI Image Generator button 「Generate」 (row TC-162 said 「Generate Images」) | TC-162 passed on the tool; another tool's label, not drafted |
| Obs. W1-c / W1-d / W1-j | Sign-outs at ≈06:00, 07:24, 09:05 UTC; Chrome screenshot timeouts | Run environment (shared account, extension), not app defects; in report.md |

## Reconciliation against the run

14 Fail (all defect), 12 Blocked (all test-data), 0 Not run; observations in `observations.md`.

| Step | Count | Running total |
|---|---|---|
| Fail rows | 14 | 14 |
| → merged: TC-017/018/019 one wording question | −2 | 12 |
| → merged: TC-093/096/098 one progress text | −2 | 10 |
| → merged: TC-105/106 one aspect-ratio defect (wide and tall) | −1 | 9 |
| → merged: TC-132/133 one scroll reset | −1 | 8 |
| → merged: TC-181/182 one download format | −1 | 7 |
| → cited, not filed: ISS-PBW-1 (MYB261030P0085), ISS-PBW-2 (MYB261030P0041) | −2 | 5 |
| → not raised: ISS-PBW-7 (user ruling: no NEW mark needed on the SEO page) | −1 | 4 |
| → not raised: ISS-PBW-3 (user ruling: singular expected, one image per generation) | −1 | **3 entries** |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | cited: MYB261030P0085 (row out of date) |
| TC-017, TC-018, TC-019 | Fail | defect | cited: MYB261030P0041 (row out of date) |
| TC-093, TC-096, TC-098 | Fail | defect | not raised: user ruling, singular expected (row out of date) |
| TC-105, TC-106 | Fail | defect | 1. ISS-PBW-4 (RD) |
| TC-132, TC-133 | Fail | defect | 2. ISS-PBW-5 (RD) |
| TC-181, TC-182 | Fail | defect | 3. ISS-PBW-6 (RD) |
| TC-198 | Fail | defect | not raised: user ruling, no NEW mark needed (row out of date) |
| TC-171, TC-172 | Blocked | test-data | not raised: folder not empty |
| TC-033, TC-034, TC-035, TC-036, TC-037 | Blocked | test-data | not raised: Notice already off |
| TC-138, TC-141, TC-177 | Blocked | test-data | not raised: data-processing consent |
| TC-124 | Blocked | test-data | not raised: window maximized |
| TC-159 | Blocked | test-data | not raised: spec gap |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3 |

### Filing order

1, 3, 2 (ISS-PBW-4, ISS-PBW-6, ISS-PBW-5): RD behaviour defects.
