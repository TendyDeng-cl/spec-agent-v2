# Fixtures — myedit/photo-editor-v2-add-creations-ui-on-left-panel (web)

Test site https://demo.myedit.online, desktop Chrome 1440 × 900. No build with this feature yet (2026-12-30): every
row waits for QA to confirm one. Accounts are named by role only; their sign-ins stay in the team's account store,
never in this repo.

| Fixture | What it needs | Rows |
|---|---|---|
| Account A | Creator Pro or Studio Pro; finished image creations from at least three tools (one tool with three or more creations, one tool name long enough to be cut, Image Enhancer and AI Removal results with and without generative AI); video and audio creations; one tool with video creations only; enough credits for a few AI Generate runs | most rows |
| Account A, single-use creations | One image creation of a tool with no other image creation (TC-010) and one spare creation (TC-037), made shortly before the run | TC-010, TC-037 |
| Account B | Signed in, no creations at all | TC-045, TC-046 |
| Video-only account | Video creations only, no image creations | TC-047 |
| Account D | Free plan, holding a creation My Library cannot preview or download on that plan (candidates from the KC code-derived page, to confirm on the build: an Image Enhancer, Image Upscaler, Reflection Removal or AI Removal result) and a normal creation | TC-062, TC-064 – TC-070 |
| Failed creation | An account with an image creation shown 「Failed」 on the Creations page | TC-044 |
| Storage-full account | Cloud storage already full (never filled for the test, KP-067) | TC-061 |
| Classic downloads | An account without Creator Pro / Studio Pro with an Image Enhancer (Classic) result and free downloads left (one-way) | TC-071 |
| Second Chrome profile | Signed in to account A | TC-019 |
