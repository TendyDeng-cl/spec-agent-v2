# Fixtures — myedit-biz/video-editor-add-upload-ui-on-left-panel (web)

Roles only; which test account plays each role is chosen by QA with `scripts/web-account.ts` (no addresses here).
Environment: MyEdit Biz demo (https://business-demo.myedit.online), Chrome 1440 × 900. **No row runs until QA confirms
the demo runs a build with this feature** (RD started 2026-12-30).

## Accounts
| Role | What it needs | Rows |
|---|---|---|
| M | Room in cloud storage (at least 21 small images more); at least 3 videos, 6 images and 3 audio files in Uploads with known names (two video names sharing a word, one word found only in an image name) and different upload times; spare video, image and audio files not used in any project, for the delete rows | most rows |
| E | No uploads in any tab (Video, Image, Audio) | TC-069 – TC-071 |
| S | Cloud storage full | TC-024, TC-037 |

## Files on the test computer
| File | Use |
|---|---|
| a short MP4 video, a JPG image, an MP3 audio file | single uploads and drops |
| a large MP4 (long enough that its upload lasts several seconds) | TC-015, TC-083 |
| 21 small images, numbered so name order is easy to read | TC-021, TC-022, TC-034, TC-035 |
| a .txt file | unsupported file, TC-023, TC-036 |
| a file just over today's Video Editor size limit | TC-025, parked until RD gives the limit (Q-4) |
| a video whose codec the Video Editor can't use | TC-082, parked until QA or RD provides one |
