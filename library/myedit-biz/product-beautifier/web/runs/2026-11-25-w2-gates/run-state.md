# Run state — W2 Prepared sessions: low balance, then sign-out gates

Table: library/myedit-biz/product-beautifier/web/drafts/20261125-121321/draft.csv
Started: 2026-11-25T10:16:39.325Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-11-25T10:23:52.697Z · next TC-168 (W2-b)
{"Blocked":6,"Not run":2}

W2-a done (no browser action): TC-166, TC-167, TC-155, TC-156, TC-157, TC-158 Blocked test-data - needs a prepared 0-2-credit account; the only account (tendy_deng@cyberlink.com, Pro Plan Active) has 95177 credits (read 10:22 UTC in W5). 0 generations, 0 credits. W2-b (TC-168, TC-169 sign-out) NOT run, left Not run: waits for the user's sign-out go-ahead.

### 2026-11-25T10:35:37.654Z · all recorded
{"Blocked":6,"Pass":2}

W2-b done (Claude in Chrome, 10:30-10:36 UTC): TC-168 Pass, TC-169 Pass. One sign-out (account menu 「Sign out」, 10:31 UTC, after reading 「Credits: 95177」); TC-169 reused that signed-out state (one-way state rule), no second sign-out. Generate and Open in Editor each opened 「Sign in With a CyberLink Account」 and nothing else (no progress, no result, no new tab). 0 generations, 0 credits (95177 before sign-out; after not readable while signed out). Both sign-in dialogs closed with x, nothing typed or submitted. Browser LEFT SIGNED OUT: the user signs back in. Own tab 812830179 left via logo > Leave and closed; 812829806 untouched (its page still says /en/home but was not reloaded). Run complete: all 8 rows recorded.
