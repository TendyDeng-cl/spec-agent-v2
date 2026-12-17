# Product Beautifier (web) — phase W4 hand-off + Safari report

Run `runs/2026-11-25-w4-handoff/`, draft `drafts/20261125-121321` (run on request), plan `runs/RUN-PLAN-20261125-W.md`.
business-demo.myedit.online, the user's Chrome on Windows 11 via Claude in Chrome. Test account (Pro Plan Active).
Segments W4-a and W4-b, 10:17–10:20 UTC.

## Tally

0 Pass · 0 Fail · 2 Blocked (1 question, 1 test-data) · 0 Not run = 2.

## Time

Wall 2 m (10:17:51 → 10:19:24 UTC), test time 2 m, idle 0.

## Fail

None, so no eBug drafts.

## Blocked

| Reason | Rows |
|---|---|
| Question for PM: there is no visible way to deselect a result in Recent Gen, and the row Note says Blocked in that case. Tab 812830088 was the kept W1-i tool page with no reload, still signed in, with 「Recent Gen」 open and the 8 matrix results R08…R01; R04 (1248×832) selected, list at scrollTop 0 (654/684). The panel has no control besides the thumbnails. Clicking the selected R04 again kept it selected, and so did a click on the empty canvas beside the image. Same finding as W3 TC-192. Steps 3–6 not run. Evidence: screenshots/TC-134-1.jpg, TC-134-2.jpg | TC-134 |
| Test-data: no macOS Safari in this run (Windows Chrome only; Playwright WebKit does not count) | TC-090 |

## Credits

95183 → 95183: 0 generations, 0 credits. Balance read in a freshly loaded /en/home avatar menu
(screenshots/_W4-end-balance.jpg). The kept tab's own menu showed a stale 「Credits: 95261」 cached from W1-i. Nothing
changed that the run did not cause.

## Side effects

- Tab 812830088 closed: Chrome showed the in-app 「Do you want to leave the room?」 dialog, 「Leave」 chosen, the tab
  then reached /en/home still signed in.
- Nothing generated, renamed or deleted; no setting changed.

## Findings (observations)

- A long-lived tool tab's avatar menu keeps showing the balance from when the page loaded: 95261 here while the
  account had 95183.
