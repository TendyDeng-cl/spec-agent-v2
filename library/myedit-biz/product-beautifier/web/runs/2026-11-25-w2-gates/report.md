# Product Beautifier (web) — phase W2 gates report

Run `runs/2026-11-25-w2-gates/`, draft `drafts/20261125-121321`, plan `runs/RUN-PLAN-20261125-W.md`. Segment W2-a
recorded at 10:23–10:24 UTC with no browser action. Segment W2-b (sign-out gates) ran 10:30–10:36 UTC in Claude in
Chrome after the user's go-ahead (「Yes, sign out」, one sign-out). This was the run's last segment.

## Tally

2 Pass · 0 Fail · 6 Blocked (test-data) = 8.

## Time

Wall 11 m (10:23:51 → 10:35:14 UTC by run-log): W2-a under 1 m (recording only), W2-b about 6 m.

## Pass

| Row | Evidence |
|---|---|
| TC-168 | Signed out once from the account menu 「Sign out」 on the tool page (10:31 UTC, no confirmation). The page stayed on `/en/solutions/product-beautifier/edit` with the mug image and 1:1, 「1K (1024 × 1024 px)」, Original background, 0/800 instructions kept. 「Generate」 clicked once (10:32:34): the dialog 「Sign in With a CyberLink Account」 opened. Over 30 s there was no progress, the canvas stayed the original and Recent Gen stayed empty. Screenshots TC-168-1…6. |
| TC-169 | Reused TC-168's signed-out state (steps 4–5's sign-out was TC-168's; one sign-out allowed). Signed out, /en/home redirects to / and the tool URL redirects to the landing page `/solutions/product-beautifier`. Uploading mug-dust-label.png there opened the tool with the image loaded. 「Open in Editor」 clicked once (10:34:48): the same sign-in dialog opened. Tabs were the same before and after (2), so no Photo Editor tab opened. Screenshots TC-169-1…4. |

## Fail

None, so no eBug drafts.

## Blocked

| Reason | Rows |
|---|---|
| Needs a prepared 0–2-credit account; the run's only account has about 95,000 credits (Pro Plan Active, 「Credits: 95177」 at 10:22 UTC). TC-166 needs Biz Pro with 0–2 credits; TC-167 non-Pro with no trial and 0–2 credits; TC-155 any 0–2-credit account. The rows forbid changing plan or credits to meet the precondition. | TC-166, TC-167, TC-155 |
| Same reason; these rows depend on TC-155's low-balance tool page | TC-156, TC-157, TC-158 |

## Observations

- Signed out, the tool page header shows a plain person icon, not a 「Sign In」 text label. The landing page and the
  upload 「Processing...」 screen do show a 「Sign In」 button. TC-168 step 13 and TC-169 step 7 checked for that label;
  the verdicts rest on the Expected steps (14 / 8).
- Signed out, the Launcher is not reachable (/en/home redirects to /). The tool URL redirects to the landing page, and
  an upload there opens the signed-out tool.
- Chrome's own autofill filled the account email and a saved password into the sign-in dialog. Nothing was typed or
  submitted; both dialogs were closed with x.

## Credits

0 used, 0 generations. Balance 95177 before the sign-out; it can't be read while signed out.

## Side effects

The browser is left signed out on business-demo.myedit.online: the user signs back in. The run's tab was closed after
logo › Leave, and no assets were created.
