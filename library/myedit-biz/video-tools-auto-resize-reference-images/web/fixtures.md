# Fixtures — myedit-biz/video-tools-auto-resize-reference-images (web)

Not made yet (draft 20261230-120724). Make them before the first run and keep them local (not in git). Sizes in pixels;
「corner markers」 = a different solid colour square (about 5 % of the short edge) in each of the four corners, so a crop
shows at once. File sizes are what the rows need; a smooth gradient keeps a JPG small, photo or noise content makes a
PNG large.

| ID | File | Pixels | File size | Used by |
|---|---|---|---|---|
| F1 | JPG, gradient with corner markers | 12000 × 9000 | at most 10 MB | most shrink rows |
| F2 | PNG with corner markers | 6000 × 4500 | at most 10 MB | TC-010 |
| F3 | PNG | 6001 × 4501 | at most 10 MB | TC-011 |
| F4 | JPG | 16384 × 9216 | at most 10 MB | TC-029, TC-061 |
| F5 | JPG | 16385 × 9217 | at most 10 MB | TC-030, TC-062 |
| F6 | JPG | 15000 × 6000 (2.5 : 1) | at most 10 MB | TC-031 |
| F7 | JPG | 9000 × 3000 (3 : 1) | at most 10 MB | TC-032, TC-063 |
| F8 | JPG | 16000 × 500 | at most 10 MB | TC-033 |
| F9 | PNG, photo content | 8000 × 6000 | over 10 MB, at most 20 MB | TC-034, TC-064 |
| F10 | PNG, random noise | 12000 × 9000 | any (its 6000 px JPG must stay over 10 MB) | TC-035 |
| F11 | PNG, photo content | 5000 × 4000 | 15 MB (over 10, at most 20) | TC-036, TC-041 |
| F12 | PNG, photo content | 7000 × 5000 | 15–18 MB (over 10, at most 20) | TC-040 |
| F13 | WebP | 3000 × 2000 | at most 10 MB | TC-042 |
| F14 | PNG | 4000 × 3000 | at most 10 MB | TC-049 |
| F15 | PNG | 4001 × 3001 | at most 10 MB | TC-050 |
| F16 | PNG, photo content | 3000 × 2000 | 15 MB | TC-065, TC-066 |
| F17 | JPG | 2000 × 1500 | about 2 MB | TC-067 |
| F18 | MP4 (H.264), 5 s | 5120 × 2880 | at most 50 MB | TC-043, TC-069 |
| F19 | MP4 (H.264), 5 s | 1920 × 1080 | at most 50 MB | TC-048 (VEbC source video) |

Accounts: a signed-in MyEdit Biz test account on demo (one Chrome profile and port per account, `web-account.ts`), with
the upload privacy consent already agreed and enough credits for the Generate rows (TC-009, TC-038, TC-039, TC-048).
The spec gives no credit price for these rows; the price shown is recorded, not judged.
