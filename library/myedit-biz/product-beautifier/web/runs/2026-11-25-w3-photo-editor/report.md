# Product Beautifier (web) — phase W3 Photo Editor report

Run `runs/2026-11-25-w3-photo-editor/`, draft `drafts/20261125-121321` (not approved; run on request), plan
`runs/RUN-PLAN-20261125-W.md`. business-demo.myedit.online, the user's Chrome 157.0.8103.79 on Windows 11 Pro
10.0.26300 via Claude in Chrome (every row), window maximized (viewport 1920 × 855 CSS), English, test account
(Pro Plan Active). One segment, W3-a (12 rows), plus this wrap-up.

## Tally

7 Pass · 4 Fail (defect) · 1 Blocked (question) · 0 Not run = 12.

## Time

Wall 0 h 18 m (09:52:55 → 10:11:24 UTC), test 0 h 18 m, idle 0. Segment W3-a 09:52–10:12 UTC; wrap-up (eBug drafts)
afterwards.

## Credits and side effects

| | |
|---|---|
| Balance at start (09:52 UTC) | 95219 |
| Balance at end (10:11 UTC) | 95183 |
| Used | 36 = 12 generations × 3 (all 2:3 1K); no change the run did not cause; Cutout free |
| Generations | R1 (TC-187), R2–R5 (TC-189), R6–R11 (extra, TC-189 step 6: window cannot be resized), D1 (TC-183); 18.3–24.2 s each; none failed |
| Downloads | 0 |
| Project created | Photo Editor cloud project 「20261125-2」 (tool page 「Open in Editor」); left as is. 「20261125」 / 「20261125-1」 untouched |
| Assets created | 12 in My Generated Assets › Product Beautifier (261125_1757, 1759 ×3, 1800 ×2, 1801 ×2, 1802 ×3, 1806); nothing renamed or deleted |
| Session | stayed signed in; no consent dialog, no Notice |

## Fail → eBug drafts (`../../ebugs/2026-11-25-w3/`)

| Rows | On screen | Expected | Evidence | Draft |
|---|---|---|---|---|
| TC-193 | after 「Done」 the R5 layer is at the project centre (600, 600), angle 33°, 840 × 1260 | original position (406, 493), angle 33°, long side 1200 (KC Product Beautifier spec, Photo Editor step 4; Photo Editor AI Tools rule) | screenshots/TC-193-1/2, TC-186-1 | ISS-PBW3-1 RD |
| TC-190, TC-191 | Recent Gen comes back at scrollTop 0: visible R3 (scrollTop 200) gets hidden; hidden R3 is not revealed (195 needed) | keep the position when visible; scroll just into view when hidden (KC #a4d02cce6992, same rule in Photo Editor) | screenshots/TC-189-2, TC-190-1, TC-191-1/2 | ISS-PBW3-2 RD (twin of W1 ISS-PBW-5) |
| TC-187 | 「Generating your images... 0–20%」 (plural) | PM spec 「Generating your image...」; code-derived KC rule says the plural (Q-30) → PM decides | screenshots/TC-187-1 | ISS-PBW3-3 PM (reverse of W1 ISS-PBW-3) |

Format check (`check_ebug_format.py` via `ebug-review.ts`): 0 errors, 0 warnings; review page
`ebugs/2026-11-25-w3/20261125_eBug_review_Product-Beautifier-W3_1.11.0.html`. Nothing filed. Dedupe: ECL not searched
(no ECL token, `ecl_product` unset for `myb`), as in W1 (`dedupe.txt`). Version 1.11.0 assumed as in W1.

## Blocked

| Reason | Rows |
|---|---|
| question — no visible way to deselect a Recent Gen result, so 「no result selected」 (R-173) cannot be reached (second click on the selected item, an empty grid cell and the empty canvas all keep it selected) | TC-192 |

## Pass

TC-185 (AI Tools lists Product Beautifier with Flat Lay and Ghost Mannequin), TC-186 (panel tabs, field order,
defaults Original / 2K / Original, placeholder, no Undo/Redo, Compare disabled on Edit), TC-188 (cloud icon
bottom-right, Compare shows the original, Done enabled), TC-189 (settings kept on Edit after 4 generations), TC-183
(Discard closes at once without a dialog; R5 and D1 in the Product Beautifier folder), TC-200 (background layer: only
AI Replace and AI Removal), TC-201 (after Cutout every AI tool greyed; 「This feature is unavailable after cutout.」,
panel does not open).

## Deviations

- TC-189 step 6: the maximized Chrome window cannot be resized (as W1 TC-124); the list was made scrollable with six
  extra identical generations (R6–R11, 18 credits) instead, so TC-190/191 could tell the minimal (195), centred (378)
  and top (0) positions apart.
- Instructions were set by form input after the computer tool dropped a letter while typing.
- TC-200/TC-201 ran in the run's own project (a duplicate of the R5 layer set as the background).

Details in `observations.md`; every row's text in `results.csv`.
