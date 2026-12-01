# Product Beautifier (web) — run fixtures

What a run needs and cannot be committed (run-web.md). Check it before the first segment.

## Browser and environment
- PC web browser only (no phone, tablet or desktop app; REQ-004). Driver: Claude in Chrome, else Chrome CDP, else Playwright.
- Chrome on Windows or macOS, window at least 1440 × 900, zoom 100 %, English UI.
- Origin: `library/myedit-biz/product.json` › `web.origin` (business-demo by default; confirm the environment and build before the run).
- TC-BIZPB-SAFARI rows: macOS Safari on a 2× display, run with the user.

## Accounts (the user prepares and signs in; the agent never types a password)
- W1, W3, W4, W5: the signed-in MyEdit Business test account with enough credits for the run budget (W1 at most 24 generations / 93 credits; W3 18; W5 6).
- W1-a: the account's Product Beautifier folder in My Generated Assets is empty (else only that row is Blocked; nothing is deleted).
- W2-a: Biz Pro with 0–2 credits (TC-BIZPB-011); non-Pro with 0–2 credits and no Product Beautifier trial (TC-BIZPB-012); any account with 0–2 credits (TC-BIZPB-018).
- W2-b: a signed-in session per case; the case signs out once and the run does not sign back in.
- W1-j Notice rows: an account that has not ticked 「Don’t show again」 on the Notice.

## Test files
Kept outside the repo in `~/.casebook/myedit-biz/product-beautifier/fixtures/` (to copy once from the source tool's `test-cases/generated/myedit-biz-product-beautifier/fixtures/`, checking each file against its manifest hash):

- 3253x734.jpg
- 734x3253.jpg
- above-max-16385.png
- above-max-height-16385.png
- above-max-width-16385.png
- at-max-16384.png
- at-min-300.png
- below-min-299.png
- below-min-height-299.png
- below-min-width-299.png
- cosmetic-original.png
- gif-first-frame.png
- gif-second-frame.png
- mug-dust-label.png
- mug-exif-orientation1.jpg
- mug-exif-orientation3.jpg
- mug-exif-orientation6.jpg
- mug-exif-orientation8.jpg
- over-50mb.bmp
- prompt-800.txt
- prompt-801.txt
- steam.txt
- two-product-frames.gif
- under-50mb.bmp
- unsupported.svg
