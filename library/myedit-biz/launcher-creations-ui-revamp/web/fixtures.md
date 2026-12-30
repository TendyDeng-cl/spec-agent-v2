# Fixtures — myedit-biz/launcher-creations-ui-revamp (web)

Draft 20261230-063830. Nothing here is set up yet: the test site (https://business-demo.myedit.online) has no build with
this feature (REQ-002). Accounts are named by role only; which web-account profile plays each role is decided by QA
before the first run (`scripts/web-account.ts`, run-web.md). No credentials are kept here.

| Role | What it needs | Rows |
|---|---|---|
| A | Biz Pro account with room in cloud storage; creations in both tabs from at least 8 Image tools and 2 Video tools, more than one screen of cards in Image; tag row never customized (no tag ever added or removed) | most rows; the tag-customizing rows (TC-085 – TC-091) run last on A |
| E | new account with no creations in either tab (empty states), then used for the first generations | TC-021 – TC-024 |
| U | account holding at least one creation that needs an upgrade (premium icon, Q-16) | TC-110 – TC-120, TC-145, TC-146 |
| S | account whose cloud storage is full, with a finished long-task result inside its 24-hour countdown | TC-056 |
| Mailbox | read access to account A's mailbox for long-task emails | TC-134 – TC-138, TC-153 |
| Failed task | a way to make a generation fail (any cause), named by RD or QA | TC-053 – TC-055, TC-074, TC-096, TC-136 – TC-138 |
| Files | `serum_bottle.jpg`, `dress.jpg`, `start_frame.jpg`, `end_frame.jpg`, `ref_image.jpg`, a file whose name without extension is 116 characters and one of 140 characters | naming rows |
| Second Chrome profile | a second Chrome profile signed in to A (another "device"), and a second account B in the first profile | TC-067, TC-068, TC-088 |

Credits: the generation rows spend credits (Video tools most). Never buy credits or plans for a run; TC-120 (after
upgrading) needs the user's go-ahead for a purchase route.
