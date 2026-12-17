# Product Beautifier (web) — eBug drafts, phase W3 Photo Editor (draft 20261125-121321), MyEdit Biz 1.11.0

**Source:** spec-casebook run `library/myedit-biz/product-beautifier/web/runs/2026-11-25-w3-photo-editor/` — phase W3 (12 rows, Product Beautifier inside Photo Editor) of draft `drafts/20261125-121321` (not yet approved), 2026-11-25 09:52 → 10:12 UTC, on business-demo.myedit.online in the user's Chrome 157.0.8103.79 (Claude in Chrome), Windows 11 Pro 10.0.26300, the test account (Pro Plan). Tally: 7 Pass, 4 Fail, 1 Blocked.

**Filed by:** TENDY_DENG, 2026-11-25, IF3 API on TR261021-0083 (build 11242057) after a recheck with .mp4 recordings — ISS-PBW-4 → MYB261124P0002, ISS-PBW-5 → MYB261124P0003, ISS-PBW3-1 → MYB261124P0004, ISS-PBW3-3 → MYB261124P0005 (see `../2026-11-25-filing/filed_bugcodes.md`). Other entries in this file are not filed.

**Status:** nothing filed, uploaded or commented. Version: the site shows no version; **1.11.0 is assumed** as in the W1 batch (last filed MYB tickets for this feature, 「MyEdit Biz 1.11.0」) — confirm the version, build and TR before filing. `library/myedit-biz/product.json` has no `ecl_product` yet (ask before the first filing). Separate batch from W1 (`../2026-11-25-w1/`); two entries here are the Photo Editor twins of W1 entries (noted on each).

**Dedupe:** checked 2026-11-25 against every eBug on TR261021-0083 (MyEdit Biz v1.11: 327 filed on it, 247 attached for verification), read in the signed-in ECL page. ISS-PBW3-3 is the bug of closed MYB261112P0012 come back, so it is a new card naming that ticket (owner RD); ISS-PBW3-1 and ISS-PBW3-2 have no duplicate. The ECL pool outside this TR was not searched (no `~/.ecl_token`). See `dedupe.txt`.

Rules: reviewer rules 2026-10-21 (one action per Repro step, a Spec Link on every entry with the URL on its own line, an image on every entry, no video); `[AIAgent]`, owner RD for defects; text RD when the spec states it, PM when the sources disagree (user, 2026-11-11). Images are the run's screenshots copied unchanged. The attached text files are measurements read from the page, not app logs (no failed generation, error or charge in these findings).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD or PM.

---

## 1. ISS-PBW3-1 — Photo Editor 「Done」 moves the result to the centre and changes its long side  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-193  ·  **Reproduce:** 1/1  ·  **Verified on:** business-demo 2026-11-25 10:05 UTC

> **QA note — not pasted into eBug.** Project 20261125-2 (1200 × 1200) made by the tool page's 「Open in Editor」 with mug-dust-label.png (1200 × 1200, rebuilt fixture). The layer was dragged off-centre and rotated by hand to centre (406.17, 492.51), angle 33°, long side 1200, read from the editor's fabric canvas objects. Product Beautifier result R5 is 2:3 1K, 832 × 1248. After 「Done」 the result layer has angle 33° (kept, R-185 Pass) but centre (600, 600) — the project centre — and scale 1.0096, i.e. 840 × 1260 (long side 1260, not 1200). Zoom and window were unchanged (0.5675, 1920 × 855). Rule: Knowledge Center Product Beautifier spec, Photo Editor flow step 4 (PM confirmed): 「Done 沿用 Photo Editor AI 工具既有規則：結果取代原本那張圖，位置、角度等設定沿用，長寬比變了時保留較長的那一邊」, and the code-derived Photo Editor AI Tools rule (位置、角度…會沿用；長寬比變了時保留較長的那一邊). Draft R-184 / R-186 Fail, R-174 / R-185 Pass. Main-canvas Undo after Done was not tested (open RD item).

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Photo Editor Done): Result is re-centred and its long side changes
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in Chrome (business-demo.myedit.online), signed in
2. Click 「Product」 under 「Create」 on the Launcher's left side
3. Click the 「Product Beautifier」 card
4. Click 「Choose a file」 in the import window
5. Choose a 1200 x 1200 product photo
6. Click 「Open in Editor」 at the top left of the canvas
7. In the new Photo Editor tab, drag the image layer up and to the left
8. Drag the layer's rotate handle to rotate it about 30 degrees
9. Click 「AI Tools」 in the toolbar
10. Click 「Product Beautifier」
11. Select 「2:3」 in 「Select an aspect ratio」
12. Select 「1K」 in 「Select resolution」
13. Click 「Generate」
14. Wait for the result
15. Click 「Done」
16. Compare the result layer with the original layer

Result:
The result keeps the angle but jumps to the canvas centre, and its long side becomes 1260 px, not 1200 px.
摘要：Done 套用後結果被移到畫布中央，長邊從 1200 變成 1260，只有角度沿用。
{1.11.0_pbw3_01_before_done.jpg} {1.11.0_pbw3_01_after_done.jpg} {1.11.0_pbw3_01_measure_log.txt}

Expect Result:
The result takes the original image's position and angle and keeps the length of its longer side.
摘要：結果應取代原圖，沿用原圖的位置與角度，長寬比改變時保留原圖較長那一邊的長度。

Note:
Device: PC Windows 11 Pro 10.0.26300 / Chrome 157.0.8103.79
Basis: In-product — measured from the editor's canvas: before Done centre (406, 493), angle 33, long side 1200; after Done centre (600, 600), angle 33, 840 x 1260.
Spec Link: MyEdit Biz Knowledge Center, Product Beautifier spec (User Flow in Photo Editor, step 4: Done keeps position, angle and the longer side) -
https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/product-beautifier.md
Spec Link: MyEdit Biz Knowledge Center, Photo Editor AI Tools (Entry And Exit: Done replaces the image) -
https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-photo-editor-ai-tools.md
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Product-Beautifier-W3_1.11.0_images/01_ISS-PBW3-1/`

---

## 2. ISS-PBW3-2 — Photo Editor Recent Gen list jumps back to the top after Edit and back  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-190, TC-191  ·  **Reproduce:** 2/2  ·  **Verified on:** business-demo 2026-11-25 10:03–10:04 UTC

> **QA note — not pasted into eBug.** One cause, two rules, in the Photo Editor room. The Chrome window is maximized and cannot be resized, so the list was made scrollable with 11 results (R1–R11, 2:3 1K; 2 × 6 grid, view 640 px, content 1018 px). R3 = 9th result (5th row, 684–835 px). TC-190: R3 selected and fully visible at scrollTop 200; 「Edit」 and back to 「Recent Gen」: scrollTop 0 from the first frame, so R3 (visible before) is now completely below the view (a 200 px jump). TC-191: R3 selected but scrolled out of view (scrollTop 0); 「Edit」 and back: the list stays at 0 for 4 s and R3 stays hidden (the smallest scroll that shows it is 195; centring would be the end of the list, 378). Selection and canvas were kept both times (R-169 / R-170 Pass). Rule: Knowledge Center 「切回 Recent Gen」 row (#a4d02cce6992), which says the rule is the same for the standalone tool and the Photo Editor room. **Related:** W1 batch ISS-PBW-5 is the same reset on the standalone tool page; RD may fix both in the shared Recent Gen list — the reviewer may merge the two.

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent] Product Beautifier (Photo Editor Recent Gen): List jumps to the top after Edit and back
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in Chrome (business-demo.myedit.online), signed in
2. Click 「Product」 under 「Create」 on the Launcher's left side
3. Click the 「Product Beautifier」 card
4. Click 「Choose a file」 in the import window
5. Choose a product photo
6. Click 「Open in Editor」 at the top left of the canvas
7. In the new Photo Editor tab, click the image layer
8. Click 「AI Tools」 in the toolbar
9. Click 「Product Beautifier」
10. Select 「1K」 in 「Select resolution」
11. Click 「Generate」
12. Wait for the result
13. Click 「Edit」
14. Repeat steps 11 to 13 until 「Recent Gen」 holds 11 results
15. Click 「Recent Gen」
16. Scroll the list down until the 9th result is fully visible
17. Click the 9th result
18. Click 「Edit」
19. Click 「Recent Gen」
20. Check the list's scroll position

Result:
Recent Gen always comes back at the top: a visible selected result gets hidden, a hidden one stays hidden.
摘要：Photo Editor 小房間切回 Recent Gen 時清單一律回到頂端，選取的結果被捲出畫面、也不會自動捲回。
{1.11.0_pbw3_02_r3_selected.jpg} {1.11.0_pbw3_02_after_return.jpg} {1.11.0_pbw3_02_hidden_not_revealed.jpg} {1.11.0_pbw3_02_scroll_log.txt}

Expect Result:
A visible selected result keeps the scroll position; a hidden one is scrolled just into view.
摘要：選取項目已可見時保留原捲動位置；不在畫面內時捲到剛好完整可見，不置中、不置頂。

Note:
Device: PC Windows 11 Pro 10.0.26300 / Chrome 157.0.8103.79
Related: the same reset happens on the standalone Product Beautifier page (W1 batch, ISS-PBW-5).
Spec Link: MyEdit Biz Knowledge Center, Product Beautifier spec (switching back to Recent Gen, #a4d02cce6992, same rule in Photo Editor) -
https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/product-beautifier.md
Spec Link: [MyEdit Biz] Product Beautifier Figma, Photo Editor - User Flow board -
https://www.figma.com/design/iX0CWAXfDynuI0xjDUzsQO/-MyEdit-Biz--Product-Beautifier?node-id=2093-8583
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Product-Beautifier-W3_1.11.0_images/02_ISS-PBW3-2/`

---

## 3. ISS-PBW3-3 — Photo Editor progress text is plural again: regression of closed MYB261112P0012  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-187  ·  **Reproduce:** 1/1 (12 generations, all plural)  ·  **Verified on:** business-demo 2026-11-25 09:57–10:07 UTC

> **QA note — not pasted into eBug.** All 12 Photo Editor generations showed 「Generating your images... N%」 (plural) in the progress dialog. The wording is settled: MYB261112P0012 ([AIAgent][Spec Update][RT] Photo Editor (Product Beautifier / Ghost Mannequin / Flat Lay): Progress says images instead of image, TR261021-0083) expected 「Generating your image...」, was fixed by RD (PR 2401, build 1.11.0-11182029) and closed after a verify PASS on 2026-11-21 (QR261121-0001). MYB261030P0022 (same text, Product Beautifier only) is closed too. The plural is back on today's demo build, so under the team rule (*Dedupe per OS*: a closed ticket whose bug is back is a new card naming it) this is a new RD entry, not a PM question; open question Q-30 of the draft is answered by that ticket. The draft's earlier PM wording (owner PM, 「PM decides」) was replaced after the TR dedupe on 2026-11-25. Not commented on the closed tickets (team rule). The standalone tool page also shows the singular, which the user confirmed as expected (one image per generation, REQ-009), so both rooms should read 「Generating your image...」.

**Short Description:**

```
MyEdit Biz 1.11.0 - [AIAgent][UI] Product Beautifier (Photo Editor Generating): Progress says images again (was fixed)
```

**Description:**

```
Repro Steps:
1. Launch MyEdit Business in Chrome (business-demo.myedit.online), signed in
2. Click 「Product」 under 「Create」 on the Launcher's left side
3. Click the 「Product Beautifier」 card
4. Click 「Choose a file」 in the import window
5. Choose a product photo
6. Click 「Open in Editor」 at the top left of the canvas
7. In the new Photo Editor tab, click the image layer
8. Click 「AI Tools」 in the toolbar
9. Click 「Product Beautifier」
10. Click 「Generate」
11. Read the progress text on the canvas

Result:
The progress dialog reads 「Generating your images... 20%」 (plural) again, after MYB261112P0012 was fixed and closed.
摘要：Photo Editor 小房間生成中又顯示複數 images，MYB261112P0012 已修正關閉後再次出現。
{1.11.0_pbw3_03_generating_text.jpg}

Expect Result:
The progress text is 「Generating your image...」, as MYB261112P0012 settled and verified on 1.11.0-11182029.
摘要：生成中文案應為單數「Generating your image...」（MYB261112P0012 已確認並驗證）。
Spec string: 「Generating your image...」

[AI Recommendation]
Progress: Generating your image... 20%

Note:
Device: PC Windows 11 Pro 10.0.26300 / Chrome 157.0.8103.79
Related: regression of MYB261112P0012 (closed 2026-11-21, verify PASS on 1.11.0-11182029); same text as closed MYB261030P0022.
Spec Link: MyEdit Biz Knowledge Center, Photo Editor V2: Product Beautifier (User Flow step 3: progress box text) -
https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/photo-editor-v2-product-beautifier.md
<Claude Reviewed>
```

**Images:** `20261125_eBug_drafts_Product-Beautifier-W3_1.11.0_images/03_ISS-PBW3-3/`

---

## Not raised

| Item | Result | Why |
|---|---|---|
| TC-192 | Blocked (question) | No visible way to deselect a Recent Gen result (second click on the selected thumbnail, an empty grid cell and the empty canvas all keep it selected), so the 「no result selected」 rule (R-173) could not be reached. The row says Blocked in that case. Candidate PM question on request: is a no-selection state reachable in Recent Gen at all? |

## Reconciliation against the run

4 Fail (all defect), 1 Blocked (question), 7 Pass, 0 Not run; observations in `observations.md`.

| Step | Count | Running total |
|---|---|---|
| Fail rows | 4 | 4 |
| → merged: TC-190/191 one scroll reset | −1 | **3 entries** |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-193 | Fail | defect | 1. ISS-PBW3-1 (RD) |
| TC-190, TC-191 | Fail | defect | 2. ISS-PBW3-2 (RD) |
| TC-187 | Fail | defect | 3. ISS-PBW3-3 (RD, regression of MYB261112P0012) |
| TC-192 | Blocked | question | not raised (see above) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3 |

### Filing order

1, 2, 3 (ISS-PBW3-1, ISS-PBW3-2, ISS-PBW3-3): RD behaviour defects first, then the RD text regression.
