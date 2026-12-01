# Product Beautifier (web) — eBug drafts, phase W3 Photo Editor on ego-lite (draft 20261125-121321), MyEdit Biz 1.11.0

**Source:** spec-casebook run `library/myedit-biz/product-beautifier/web/runs/2026-11-26-ego-w3-photo-editor/` — phase W3 (12 rows), 2026-11-26 12:14 → 12:28 +08, business-demo.myedit.online in ego-lite (Chromium) on Windows 11 Pro 10.0.26300, the test account (Pro Plan). Tally: 7 Pass, 4 Fail, 1 Blocked.

**Status:** nothing filed, uploaded or commented. Version 1.11.0 assumed (as in the 2026-11-25 batch); confirm the build and TR before filing.

**Dedupe:** against the 2026-11-25 filings (MYB261124P0002–P0005) and MYB261030P0085 / P0041 / MYB261112P0012. TC-187 repeats MYB261124P0005 and TC-193 repeats MYB261124P0004 (cited). TC-190/191 was drafted on 2026-11-25 (ISS-PBW3-2) but never filed; MYB261124P0003 is the same reset on the standalone tool page, so the reviewer may merge it there. ECL pool not searched again (no ECL token on this computer).

Rules: reviewer rules 2026-10-21 (one action per Repro step, a Spec Link on every entry with the URL on its own line, an image on every entry, the log on failure-related ones, no video); `[AIAgent]`, owner RD for defects.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-PBW3E-1 — Photo Editor Recent Gen list jumps back to the top after Edit and back  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-190, TC-191  ·  **Reproduce:** 2/2  ·  **Verified on:** business-demo 2026-11-26 12:22–12:23 +08

> **QA note — not pasted into eBug.** ego-lite's window cannot be resized by script, so the viewport was emulated shorter (1920 × 520, then 1920 × 390) to make 5 results scroll. TC-190: R3 selected, fully visible at scrollTop 60; 「Edit」 and back: scrollTop 0, R3's bottom now hidden. TC-191: R3 scrolled out of view (scrollTop 342); 「Edit」 and back: scrollTop 0, R3 still hidden (smallest showing scroll 159). Selection and canvas kept both times. Same finding as 2026-11-25 ISS-PBW3-2 (not filed). Related: MYB261124P0003 (standalone tool page).

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Photo Editor Recent Gen): List jumps to the top after Edit and back
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in a Chromium browser (business-demo.myedit.online), signed in
2. Click 「Product」 under 「Create」 on the Launcher's left side
3. Click the 「Product Beautifier」 card
4. Click 「Choose a file」 in the import window
5. Choose a product photo
6. Click 「Open in Editor」 at the top of the canvas
7. In the new Photo Editor tab, click the image layer
8. Click 「AI Tools」 in the toolbar
9. Click 「Product Beautifier」
10. Select 「1K」 in 「Select resolution」
11. Click 「Generate」
12. Wait for the result
13. Click 「Edit」
14. Repeat steps 11 to 13 until 「Recent Gen」 holds 5 results
15. Make the browser window short enough that the result list scrolls
16. Click 「Recent Gen」
17. Click the 3rd result
18. Scroll the list down a little, keeping the 3rd result fully visible
19. Click 「Edit」
20. Click 「Recent Gen」
21. Check the list's scroll position

Result:
Recent Gen always comes back at the top: a visible selected result gets hidden, a hidden one stays hidden.
摘要：Photo Editor 小房間切回 Recent Gen 時清單一律回到頂端，選取的結果被捲出畫面、也不會自動捲回。
{1.11.0_pbw3e01_r3_selected.png} {1.11.0_pbw3e01_after_return.png} {1.11.0_pbw3e01_hidden_not_revealed.png} {1.11.0_pbw3e01_scroll_log.txt}

Expect Result:
A visible selected result keeps the scroll position; a hidden one is scrolled just into view.
摘要：選取項目已可見時保留原捲動位置；不在畫面內時捲到剛好完整可見，不置中、不置頂。

Note:
Device: PC Windows 11 Pro 10.0.26300 / ego-lite 0.6.3.17 (Chromium)
Related: MYB261124P0003 is the same reset on the standalone Product Beautifier page.
Spec Link: MyEdit Biz Knowledge Center, Product Beautifier spec (switching back to Recent Gen, #a4d02cce6992, same rule in Photo Editor) -
https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/product-beautifier.md
Spec Link: [MyEdit Biz] Product Beautifier Figma, Photo Editor - User Flow board -
https://www.figma.com/design/iX0CWAXfDynuI0xjDUzsQO/-MyEdit-Biz--Product-Beautifier?node-id=2093-8583
<Claude Reviewed>
```

**Images:** `20261126_eBug_drafts_Product-Beautifier-W3-ego_1.11.0_images/01_ISS-PBW3E-1/`

---

## Cited (answered by an existing ticket, not drafted)

| Rows | What | Ticket |
|---|---|---|
| TC-187 | Photo Editor progress 「Generating your images... N%」 (plural) | MYB261124P0005 |
| TC-193 | 「Done」 re-centres the result at (600, 600) and makes the long side 1260, not 1200 | MYB261124P0004 |

## Not raised

| Item | Why |
|---|---|
| TC-192 | Blocked question: no visible way to deselect a result |
