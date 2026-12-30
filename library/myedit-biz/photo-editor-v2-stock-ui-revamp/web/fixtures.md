# Fixtures — myedit-biz/photo-editor-v2-stock-ui-revamp (web)

Roles only; the accounts behind them are chosen by QA at run time (`scripts/web-account.ts list`). No address or
password is written here.

| Role | Needs |
|---|---|
| Account A | Signed-in MyEdit Biz test account **without** Biz Pro; its own Chrome profile and port. |
| Account B | A second test account (any plan) that has never added a stock photo in A's Chrome profile. |
| Biz Pro account | A test account with an active Biz Pro plan (TC-033). |
| Second Chrome profile for A | Account A signed in in another Chrome profile or browser, to check the list is not synced (TC-021). |
| Old-build list | Before the feature build is deployed, account A adds stock photos in the old Photo Stock panel and the photos are recorded (TC-042). Can only be prepared while the old build is still on the site. |
| Baseline Premium prompt | A screenshot of today's Premium mark and upgrade prompt in the old Photo Stock panel, taken on account A before the feature build (TC-030 – TC-032). |
| Business Video Editor with B16 | The Video Editor Stock revamp (video-editor-stock-ui-revamp) deployed on the same site (TC-027 – TC-029). |

The test site has no build with this feature on 2026-12-30: every row waits for QA to confirm the build.
