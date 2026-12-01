# Product Beautifier (web) — eBug drafts, phase W1 round on ego-lite (draft 20261125-121321), MyEdit Biz 1.11.0

**Source:** spec-casebook run `library/myedit-biz/product-beautifier/web/runs/2026-11-26-ego-w1-round/` — phase W1 (175 rows), 2026-11-26 10:50 → 12:11 +08, business-demo.myedit.online in ego-lite (Chromium) on Windows 11 Pro 10.0.26300, the test account (Pro Plan). Tally: 153 Pass, 11 Fail, 11 Blocked.

**Status:** nothing filed, uploaded or commented. Version 1.11.0 assumed (as in the 2026-11-25 batch); confirm the build and TR before filing.

**Dedupe:** against the 2026-11-25 filings (MYB261124P0002–P0005) and the cited tickets MYB261030P0085, MYB261030P0041, MYB261112P0012. Every Fail except TC-181/182 repeats one of them and is cited below. TC-181/182 was drafted on 2026-11-25 (ISS-PBW-6) but never filed; it is drafted again here with today's evidence. ECL pool not searched again (no ECL token on this computer).

Rules: reviewer rules 2026-10-21 (one action per Repro step, a Spec Link on every entry with the URL on its own line, an image on every entry, the log on failure-related ones, no video); `[AIAgent]`, owner RD for defects.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-PBWE-1 — My Generated Assets preview Download saves a PNG, not a JPG  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-181, TC-182  ·  **Reproduce:** 2/2  ·  **Verified on:** business-demo 2026-11-26 11:45–11:49 +08

> **QA note — not pasted into eBug.** A = 261126_1142 (never renamed, the toaster example made by TC-104) and B = TC030_B_20261109 (renamed on 2026-11-25). Their preview 「Download」 saved myedit_business_261126_1142.png (1,348,180 B) and myedit_business_TC030_B_20261109.png (1,085,225 B): real PNG, 1024 × 1024. Names are right; only the format is wrong. The tool page's Download of A gave myedit_business_product_beautifier_1126114303.jpg, a real JPEG. Same finding as the 2026-11-25 draft ISS-PBW-6 (not filed). Basis: MyEdit Naming Convention sheet, Biz - File Name, column G = JPG.

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (My Generated Assets): Preview Download saves a PNG, not a JPG
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in a Chromium browser (business-demo.myedit.online), signed in
2. Click 「My Generated Assets」 on the Launcher's left side
3. Click the 「Image」 tab
4. Click the 「Product Beautifier」 album
5. Click a result
6. Click 「Download」 in the preview
7. Check the downloaded file

Result:
The file is myedit_business_261126_1142.png, a real PNG; the tool page gives a JPEG for the same result.
摘要：素材預覽下載得到 PNG 檔（.png），不是 JPG。
{1.11.0_pbwe01_asset_preview.png} {1.11.0_pbwe01_filecheck_log.txt}

Expect Result:
The download is a real JPEG named myedit_business_<current name>.jpg.
摘要：應下載真正的 JPEG，檔名為 myedit_business_<名稱>.jpg。

Note:
Device: PC Windows 11 Pro 10.0.26300 / ego-lite 0.6.3.17 (Chromium)
Related: MYB261030P0086 (closed) fixed the same name and JPEG rule for the tool page's Download only; this is the My Generated Assets preview.
Spec Link: MyEdit Naming Convention sheet, Biz - File Name (F name rule, G File format download from Cloud = JPG) -
https://docs.google.com/spreadsheets/d/11jmaTCJic14LhQ3iRGd9vnq5DAOWVtJ2vQi40pExfpA/edit?gid=438274524#gid=438274524&range=F2:F30
Spec Link: [MyEdit Biz] Product Beautifier Figma, My Generated Assets - 3 board (result preview Download) -
https://www.figma.com/design/iX0CWAXfDynuI0xjDUzsQO/-MyEdit-Biz--Product-Beautifier?node-id=2093-9529
<Claude Reviewed>
```

**Images:** `20261126_eBug_drafts_Product-Beautifier-W1-ego_1.11.0_images/01_ISS-PBWE-1/`

---

## Cited (answered by an existing ticket, not drafted)

| Rows | What | Ticket |
|---|---|---|
| TC-001 | Card subtitle 「Turn snapshots into studio-ready product shots」 | MYB261030P0085 (row out of date) |
| TC-017, TC-018, TC-019 | 「… Try choosing another photo.」 | MYB261030P0041 (row out of date) |
| TC-105, TC-106 | Beyond-3:1 photo gets 「Warning」 「Could not link to server…」, not Unsupported Aspect Ratio; 0 credits | MYB261124P0002 |
| TC-132, TC-133 | Recent Gen list back at scrollTop 0 after Edit and back | MYB261124P0003 |

## Not raised

| Item | Why |
|---|---|
| TC-198 (no NEW on the SEO page) | User ruling REQ-008: not needed; recorded --as question |
| TC-033…037, TC-171/172, TC-138/141/177, TC-159 | Blocked test-data (Notice off, folder not empty, biometric consent, no target list) |
| Obs.: AI Product Post and AI Marketing Post share a Launcher thumbnail and hover video | Other tools, info only |

## Reconciliation

11 Fail − cited TC-001, TC-017/018/019, TC-105/106, TC-132/133 (8) − not raised TC-198 (1) = 2 rows (TC-181, TC-182), merged into **1 entry**.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | cited: MYB261030P0085 |
| TC-017, TC-018, TC-019 | Fail | defect | cited: MYB261030P0041 |
| TC-105, TC-106 | Fail | defect | cited: MYB261124P0002 |
| TC-132, TC-133 | Fail | defect | cited: MYB261124P0003 |
| TC-181, TC-182 | Fail | defect | 1. ISS-PBWE-1 (RD) |
| TC-198 | Fail | question | not raised: REQ-008 ruling |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1 |
