# Fixtures — myedit/podcast-studio-remove-filler-words (web)

Every row waits for a build with this feature on https://demo.myedit.online (confirmed by QA). Fixtures marked
**before** must be made on demo while it still runs a build *without* the feature: clips transcribed then are the
spec's earlier clips (01B), and they cannot be made once the feature is deployed.

## Projects (Podcast Studio)
| Name | What | When |
|---|---|---|
| FW-A | One English clip of about 2 min transcribed on the feature build. The speech holds several um, uh, like, you know and so, two of them with the same count; 「I like this idea」; a sentence starting 「Um, we…」; 「basically」 twice; 「kind of」 twice beside a standalone 「kind」 and 「of」; one 「um」 with a clear pause (•) before and after it; no 「zebra」. Total length just over a whole minute after the cuts for TC-104 (a second variant if needed). Rows that change it start from it restored (Restore all, single Restore) or from a copy. | after the build |
| FW-B | Two clips like FW-A, both transcribed on the feature build | after the build |
| FW-L | One English recording of 20 min or more with many filler words, transcribed on the feature build, so removing and restoring last long enough to try other controls; several copies (TC-044 – TC-048, TC-053, TC-054, TC-106) | after the build |
| FW-N | One clip with no filler words (a read script containing 「today」), transcribed on the feature build | after the build |
| FW-U | One clip, not transcribed | any time |
| FW-E | Every clip transcribed **before** the feature build; at least four copies (TC-016 – TC-019, TC-025, TC-026), plus one copy in the Free and in the Audio Pro low-credit accounts (TC-027, TC-028, TC-029) | **before** |
| FW-EN | One clip with no filler words, transcribed **before** the feature build | **before** |
| FW-M | One clip transcribed **before** the build (with filler words), then one clip transcribed on the feature build; two copies | **before**, finished after |
| FW-M2 | Two clips transcribed **before** the build, then one on the feature build | **before**, finished after |
| REC-F | An English audio file with filler words and 「basically」, not yet in any project | any time |

## Accounts
- Studio Pro test account (default), Audio Pro, Creator Pro and Free test accounts.
- An Audio Pro and a Free account whose balance is below the credits shown on 「Detect」 (TC-027, TC-028); never spend
  credits on purpose to make one: without it the rows are Blocked (test-data).
- A second account to open a share link (TC-005).
- Parked: an account upgraded during the run (TC-099, needs a purchase) and one with an expired audio subscription
  (TC-100).

## From RD
- A way to make 「Detect」, Remove all and Restore all fail (TC-029, TC-090, TC-091). Until then those rows are parked.
- A microphone on the test computer for TC-081.
