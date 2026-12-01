# Product Beautifier (web) — phase W3 Photo Editor report (ego-lite, 2026-11-26)

Run `runs/2026-11-26-ego-w3-photo-editor/`, draft `drafts/20261125-121321`, plan `runs/RUN-PLAN-20261126-EGO.md`.
business-demo.myedit.online in ego-lite 0.6.3.17 (Chromium) on Windows 11 Pro 10.0.26300, task space 5 「PB ego W3-W2」.
The ego-lite window is small (931 × 594) and not resizable by script, so the viewport was emulated at 1920 × 956;
TC-189…TC-192 used shorter emulated viewports (1920 × 520 and × 390) instead of a shorter window. Signed in throughout.

## Tally

7 Pass · 4 Fail (defect) · 1 Blocked (question) = 12.

## Time

Wall 14 m (12:14 → 12:28 +08), no idle gap.

## Credits and generations

Balance 95029 → 95011 = 18 credits, no outside change. 6 generations (R1–R5, D1; 2:3 1K, 17.5–20.6 s each).
Project 「20261126-2」 created by 「Open in Editor」 (left as is: R5 layer cut out, a copy as background).
6 new Product Beautifier assets (261126_1219…1225, 832 × 1248). Nothing deleted.

## Fail list

| Rows | Seen | Expected | Disposition |
|---|---|---|---|
| TC-187 | 「Generating your images... N%」 | 「Generating your image...」 | defect, cited MYB261124P0005 |
| TC-190 | Recent Gen back at scrollTop 0 after Edit, R3 partly hidden | same scroll position | defect, new draft ISS-PBW3E-1 |
| TC-191 | back at scrollTop 0, hidden R3 stays hidden | scroll just enough to show R3 | defect, new draft ISS-PBW3E-1 |
| TC-193 | 「Done」 puts R5 at (600, 600), long side 1260 | original position (385, 462), long side 1200 | defect, cited MYB261124P0004 |

## Blocked

TC-192 (question): no visible way to deselect a Recent Gen result.

## eBug drafts

`web/ebugs/2026-11-26-ego-w3/`: 1 entry (ISS-PBW3E-1, TC-190/191, RD; related MYB261124P0003), format check 0/0,
review page built. Nothing filed.
