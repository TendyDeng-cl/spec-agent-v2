# W1 round — Product Beautifier web, Chrome run 2026-11-26

Driver: Claude in Chrome. Phase time 14:26–16:37 +08 (paused ~14:50–15:35 for a broken session: leftover tool tabs blanked every app page until the user closed them and signed in again; observations.md).

## Tally
175 rows: 152 Pass, 11 Fail, 12 Blocked (all test-data).

| Segment | Pass | Fail | Blocked |
|---|---|---|---|
| W1-a | 1 | 0 | 2 |
| W1-b | 36 | 2 | 0 |
| W1-c | 10 | 3 | 0 |
| W1-d | 25 | 0 | 0 |
| W1-e | 4 | 0 | 3 |
| W1-f | 17 | 0 | 2 |
| W1-g | 20 | 0 | 0 |
| W1-h | 2 | 2 | 0 |
| W1-i | 26 | 4 | 0 |
| W1-j | 11 | 0 | 5 |

## Fails (all cited, none new)
- TC-001 card subtitle — MYB261030P0085.
- TC-198 no SEO 「NEW」 — question; REQ-008 ruling says not needed (row update, not eBug).
- TC-017/018/019 「…Try choosing another photo.」 — MYB261030P0041.
- TC-181/182 album preview Download saves PNG — ego draft ISS-PBWE-1 (ebugs/2026-11-26-ego-w1/).
- TC-105/106 「Could not link to server」 instead of 「Unsupported Aspect Ratio」 — MYB261124P0002.
- TC-132/133 Recent Gen scroll resets after Edit and back — MYB261124P0003.

## Blocked (test-data)
TC-171/172 folder not empty; TC-138/177/141 biometric consent not given; TC-159 no target list; TC-124 window cannot be resized; TC-033…037 Notice never shown (「Don't show again」 kept on the account).

## Credits and files
94949 → 94849 = 100 credits, 27 generations (+2 failed 0-credit submissions), 17 downloads (15 JPEG at exact RD sizes, 2 album-preview PNG). No eBug drafts (every Fail cited). Asset 261126_1606 renamed TC030_B_20261109 for TC-030.
