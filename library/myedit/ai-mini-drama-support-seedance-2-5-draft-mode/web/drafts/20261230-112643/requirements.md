# AI Mini Drama: Support Seedance 2.5 draft mode — requirements (web)
Spec: kc-ai-mini-drama-support-seedance-2-5-draft-mode-20261230-c771b3d.md (the Knowledge Center spec
`myedit/features/ai-mini-drama-support-seedance-2-5-draft-mode.md`, version c771b3df61b21be765a01ea98a994d10548b077c,
PM Christine, updated 2026-12-17, status ready_for_rd, Jira ME-1915), read 2026-12-30.

**The rows wait for the build.** RD has only just started; the test site https://demo.myedit.online has no build with
this feature yet (planned for v6.1, 2027-01-28; Alpha 2027-01-12). Every row's Precondition starts 「The test site runs
a build with this feature (confirmed by QA)」: no row runs until QA has confirmed that build on demo.

Spec set: a text spec only. Its Figma links (`4U5xg8C7RRS5ZvRfHYyUSI`, node 16279-46097 and boards 16288-29 … 16288-43)
were not read in this run and are not owed by it; the Design is still in progress (UI owner UJ). The spec leaves every
style to UI (「實際樣式由 UI 決定」), so rows check the information and rules the spec states, quote only the spec's
strings, and say 「warning style」 or 「normal style」 where the spec names a style without drawing it.
Platform: web, desktop Chrome at 1440 × 900, English UI. MUI is not part of this draft.

Tags: [Spec: <section> › <item> (<Figma frame the spec cites>)] the spec; [KC: <path>] another Knowledge Center
document (`knowledge-center.md`); [KB: KP-…] product domain knowledge; [Req: REQ-…] the request ledger.
The parent feature's rules (`myedit/features/ai-mini-drama.md`) hold wherever this spec says 「unchanged」 or
「same as …」; its own table is `library/myedit/ai-mini-drama/`.

## Landing
- R-001 [Req: REQ-001; Spec: User Flow › Landing › Model 下拉 (1-1); Input Format › Model] The Landing model dropdown lists 「Seedance 2.5 Draft」 directly below 「Seedance 2.5」.
- R-002 [Spec: User Flow › Landing › Model 下拉 (1-1)] 「Seedance 2.5 Draft」 has a 「NEW」 badge after its name, shown by the same rule as the other NEW badges (Q-6).
- R-003 [Spec: User Flow › Landing › Model 下拉 (1-1)] The default model stays 「Seedance 2.5 Flash」; Draft mode starts only when the user selects 「Seedance 2.5 Draft」 (on Landing, or later in Storyboard).
- R-004 [Spec: Input Format › Model (12/17 PM)] The description of 「Seedance 2.5 Draft」 in the dropdown reads 「Fast, low-cost 480p drafts. Finalize the ones you like in 1080p.」, the same on Landing and in Storyboard.
- R-005 [Spec: User Flow › Landing › 選 Draft 之後 (1-2, 1-3); Input Format › Resolution] With 「Seedance 2.5 Draft」 selected the model field shows 「Seedance 2.5 Draft」, Resolution changes to 「480p」 by itself, and 「480p」 is the only Resolution option.
- R-006 [Spec: User Flow › Landing › 選 Draft 之後 (1-2, 1-3); Input Format › Duration、Aspect Ratio、Language] Selecting 「Seedance 2.5 Draft」 keeps the Duration, Aspect Ratio and Language values; their option lists are the same as with the other models.
- R-007 [Spec: User Flow › Landing › 選 Draft 之後 (1-2); KB: KP-001] Switching from 「Seedance 2.5 Draft」 back to another model sets Resolution to the default 「720p」.
- R-008 [Spec: User Flow › Landing › 選 Draft 之後 (1-2)] The rest of Landing (input box, templates, send) works as without Draft mode.
- R-009 [Spec: User Flow › Draft mode 說明 bubble (1-2, 3-2); KB: KP-053] The first time an account selects 「Seedance 2.5 Draft」, on Landing or in Storyboard, a blue bubble appears below the model field: title 「What's Draft mode?」, body 「Make quick, low-cost 480p drafts first, then finalize the videos you like. Finalized videos are 1080p.」, button 「Got it」.
- R-010 [Spec: User Flow › Draft mode 說明 bubble (1-2, 3-2)] 「Got it」 closes that bubble, and it is shown only once per account: not again on Landing or in Storyboard, after a reload, or in another browser profile signed in to the same account (Q-4).

## Story Outline · Characters & Scenes
- R-011 [Spec: User Flow › Story Outline、Characters & Scenes (2-1, 2-2)] Story Outline and Characters & Scenes are the same as without Draft mode, and the model chosen on Landing is carried to Storyboard.

## Storyboard
- R-012 [Spec: User Flow › Storyboard › 沿用 Draft (3-1, 3-3); Input Format › Resolution] In a project started with 「Seedance 2.5 Draft」, Storyboard's model is 「Seedance 2.5 Draft」 and Resolution is 「480p」, with only 「480p」 in its dropdown.
- R-013 [Spec: User Flow › Storyboard › 沿用 Draft (3-1); Pricing › Generate Video] The CTA stays 「Generate Video」 and the credits on it are the Draft price (amount not in the spec: Q-3).
- R-014 [Spec: User Flow › Storyboard › 沿用 Draft (3-1)] Editing paragraphs, regenerating storyboards and Storyboard's other functions are unchanged in Draft mode.
- R-015 [Spec: User Flow › Storyboard › 換 model (3-2); Input Format › Model] Storyboard's model list is the same as Landing's.
- R-016 [Spec: User Flow › Storyboard › 換 model (3-2)] Switching Storyboard's model from 「Seedance 2.5 Draft」 to another model turns Draft mode off: videos generated afterwards are normal videos and Resolution returns to that model's options (default 「720p」).
- R-017 [Spec: User Flow › Storyboard › 換 model (3-2)] Selecting 「Seedance 2.5 Draft」 in Storyboard turns Draft mode on even when Landing used another model, and Resolution changes to 「480p」.

## Video Production — first entry
- R-018 [Spec: User Flow › Video Production › 第一次進入 (4-1); Output Format › Draft 影片] Videos generated with 「Seedance 2.5 Draft」 are 480p drafts.
- R-019 [Spec: User Flow › Video Production › 第一次進入 (4-1)] Right after generation each video has a single version and no version number is shown.
- R-020 [Spec: User Flow › Video Production › 第一次進入 (4-1)] Each video card shows 「Draft · 14d left」 at its top left, and the player shows the playing video's status 「Draft · 480p · 14 days left」 at its top left.
- R-021 [Spec: User Flow › Video Production › 首次提示 bubble (4-1); KB: KP-053] The first time an account enters Video Production with a Draft mode project, a blue bubble appears above 「Export Video」: title 「Finalize your drafts in 1080p」, body 「Your videos are 480p drafts. Click Export Video to finalize the ones you like in 1080p.」, button 「Got it」.
- R-022 [Spec: User Flow › Video Production › 首次提示 bubble (4-1)] That bubble is shown only once per account; pressing 「Got it」 or clicking 「Export Video」 both count as seen.
- R-023 [Spec: User Flow › Video Production › Export Video (4-1, 4-5)] 「Export Video」 opens the Export Video popup when any video's selected version is a draft; when none is, it exports directly, as without Draft mode.
- R-024 [Spec: User Flow › Video Production › 其他按鈕 (4-1); KB: KP-024] 「Previous」 and 「Subtitle」 are unchanged.
- R-025 [Spec: User Flow › Video Production › 其他按鈕 (4-1); KB: KP-048, KP-022] 「Open in Editor」 is unchanged and brings in each video's selected version (a draft at 480p).

## Draft status
- R-026 [Spec: User Flow › 概念 › Finalize 期限 (0-1, 5-1); Open Questions] A draft can be finalized for 14 days after its generation completes (API limit, Q-1); after that it cannot be finalized.
- R-027 [Spec: Output Format › 剩餘時間 (5-1)] The time left counts down from the draft's generation completing and is shown in days rounded up: just generated reads 「14d left」, and 13 days 5 hours left also reads 「14d left」.
- R-028 [Spec: Output Format › 剩餘時間, 狀態等級 (5-1)] With under 24 hours left the time is shown in hours rounded up, 「Draft · {N}h left」, in warning style.
- R-029 [Spec: Output Format › 狀態等級 (4-2, 5-1)] More than 3 days left reads 「Draft · {N}d left」 in normal style; 3 days or less (72 hours or less) shows the same text in warning style; there are no other levels.
- R-030 [Spec: Output Format › 警示樣式用在哪 (4-2, 5-1)] The warning style is used on the card tag and on the Export Video popup's status text; the version number gets a dot below it only when that version expires within 3 days (its text keeps its colour); nothing else is marked.
- R-031 [Spec: Output Format › Draft 狀態顯示在哪 (5-1); User Flow › 多版本狀態 (4-2)] A status shows only on drafts generated with 「Seedance 2.5 Draft」; videos that are not drafts, and finalized versions, show no status tag.
- R-032 [Spec: User Flow › Video Production › 多版本狀態 (4-2); KB: KP-020] Each version counts its own time left; the card tag and the player show the selected version's status and change when another version number is chosen.
- R-033 [Spec: User Flow › Video Production › 多版本狀態 (4-2)] Hovering a card's tag shows 「This draft expires on {date}. Finalize it before then to get the 1080p version.」, the date in MyEdit's existing date format (Q-5).
- R-034 [Spec: User Flow › Video Production › 多版本狀態 (4-2)] Hovering a version number behaves as it did before Draft mode.
- R-035 [Spec: Output Format › 過期的 tag (5-1, 7-2); Error Handle 3] An expired draft's tag reads 「Draft · Expired」 and its thumbnail is not dimmed; hovering the tag shows 「This draft can no longer be finalized. Regenerate it to make a new draft.」
- R-036 [Spec: User Flow › 概念 › Finalize 期限 (0-1); Error Handle 3 (7-0 #3)] An expired draft can still be played, exported and downloaded at 480p but cannot be finalized, and the video's other versions can still be chosen.

## Export Video popup
- R-037 [Spec: User Flow › Video Production › Export Video popup (4-3)] The popup lists every video; each row has a checkbox, a thumbnail that plays on hover, 「Video N」 with the scene name, a version dropdown and a status.
- R-038 [Spec: User Flow › Video Production › Export Video popup (4-3)] Every row is checked by default and each row's version is the version selected on Video Production.
- R-039 [Spec: User Flow › Video Production › Export Video popup (4-3)] The top right reads 「{N} of {M} videos selected」; 「Select all」 checks every row or clears every row (Q-15).
- R-040 [Spec: User Flow › Video Production › Export Video popup (4-3)] The subtitle reads 「Finalize your 480p drafts in 1080p, or export the selected videos as they are.」
- R-041 [Spec: User Flow › Video Production › Export Video popup (4-3); 概念 › Finalize 用的 model (0-1)] The Finalize settings apply to every checked video and are display-only: Model 「Seedance 2.5」, Resolution 「1080p」; no other model (for example 「Seedance 2.5 Flash」) can finalize a draft.
- R-042 [Spec: User Flow › Video Production › Export Video popup (4-3)] 「✕」 closes the popup and changes nothing.
- R-043 [Spec: User Flow › Video Production › Popup 的 Export (4-3, 4-7)] Export exports the checked videos with the versions chosen in the popup (a draft at 480p, a finalized version at 1080p), otherwise as the Export without Draft mode; unchecked videos are not in the exported video.
- R-044 [Spec: Output Format › 匯出的解析度 (12/17 PM; 4-3, 4-6)] When the checked videos include a finalized 1080p version, the whole video is output at 1080p, 480p drafts scaled up to fill the frame and finalized videos not scaled down; when every checked video is a 480p draft the original export rules apply.
- R-045 [Spec: User Flow › Video Production › Popup 的 Finalize (4-3); Pricing › Finalize; KB: KP-050, KP-056] 「Finalize」 shows the total credits of the checked videos that can be finalized, and is disabled when none of the checked videos can be.
- R-046 [Spec: User Flow › Video Production › Popup 裡無法 Finalize 的列 (4-6, 4-8)] Finalized and expired versions can still be checked (to export them); below their status the row reads 「Already 1080p · can't be finalized」 (finalized) or 「Can't be finalized」 (expired).
- R-047 [Spec: User Flow › Video Production › Popup 裡無法 Finalize 的列 (4-6, 4-8)] When such a row is checked the bottom of the popup reads 「{N} selected videos can't be finalized and will be skipped.」
- R-048 [Spec: User Flow › Video Production › Popup 裡無法 Finalize 的列 (4-6, 4-8); Pricing › Finalize] Finalize processes, and charges credits for, only the checked videos that can be finalized; Export exports every checked video.
- R-049 [Spec: User Flow › Video Production › Popup 的版本下拉 (4-6, 4-7, 4-8); KB: KP-058] A row's version dropdown lists every version of that video, each with its thumbnail, version number and status (Draft time left / 「Final · 1080p」 / 「Draft · Expired」), with a check mark on the selected one; expired versions can be chosen too.
- R-050 [Spec: User Flow › Video Production › Popup 的版本下拉 (4-7)] A version chosen in the popup applies only to this Export and Finalize; the version selected on Video Production does not change.
- R-051 [Spec: User Flow › Video Production › Popup 的版本下拉 (4-8)] A finalized version is never finalized again; choosing the video's draft version in the row makes it finalizable.

## Finalize
- R-052 [Spec: User Flow › 概念 › Finalize 原理 (0-1); KB: KP-016] Finalize generates the video again with Seedance 2.5 at 1080p (not an upscale of the 480p file), reusing the draft's prompt, reference images, duration, aspect ratio, audio settings and seed: composition, camera movement and action match the draft, while details may differ slightly.
- R-053 [Spec: User Flow › Video Production › Finalize 中 (4-4)] After 「Finalize」 the popup closes; each checked video gets a new version number (for example 1 → 1 2), the new version is selected, and its thumbnail shows 「Finalizing in 1080p…」 with progress (Q-2); no toast appears.
- R-054 [Spec: User Flow › Video Production › Finalize 中 (4-4)] The original draft version stays in the version list and can be played and exported until it expires; unchecked videos stay drafts.
- R-055 [Spec: User Flow › Video Production › Finalize 中 (4-4); KC: myedit/features/ai-mini-drama.md › 重生期間的限制 (7-3); KB: KP-011, KP-025] While Finalize runs, the player, 「Export Video」 and leaving the project behave as while videos generate (with a version still generating selected, the player and 「Export Video」 are disabled with a tooltip; they work again once every video's selected version is complete).
- R-056 [Spec: User Flow › Video Production › Finalize 完成 (4-5); Output Format › Finalize 後的影片] When Finalize completes the new version is a normal 1080p video with no status tag; choosing the original draft version again shows its Draft tag.
- R-057 [Spec: Error Handle 7 (4-4, 7-0 #7); KB: KP-026] When the user leaves the project during Finalize, My Projects shows 「Generation unfinished」 (「Open this project to continue generating.」) and Finalize continues when the project is opened again.

## Edit Video popup
- R-058 [Spec: User Flow › Video Production › Edit Video popup：draft 版本 (4-9); 重生用的 model] With Storyboard's model 「Seedance 2.5 Draft」, the Edit Video popup of a draft version looks and works as before; 「Regenerate Video」 makes a new 480p draft that replaces this draft version (no new version number), counts 14 days again, and differs in content from the old draft.
- R-059 [Spec: User Flow › Video Production › Edit Video popup：已 Finalize 的版本 (4-10); KB: KP-050] For a finalized version the Edit Video popup is view-only: Theme, Summary, Script, 「Edit with AI」, the suggestion buttons and 「Regenerate Video」 are disabled, 「This video is finalized in 1080p and can't be changed.」 shows below, the preview plays, 「Confirm」 is disabled, and 「Cancel」 or 「✕」 closes it.
- R-060 [Spec: User Flow › Video Production › Edit Video popup：已 Finalize 的版本 (4-10)] To change a finalized video the user chooses its draft version (expired or not) and regenerates it in Edit, or uses 「Regenerate All Videos」.
- R-061 [Spec: Error Handle 3 (7-2, 7-3, 7-4)] For an expired draft the Edit popup opens as usual, with 「This draft has expired and can't be finalized. Regenerate it to make a new draft.」 below 「Regenerate Video」; Summary, Script, 「Edit with AI」 and 「Regenerate Video」 work; the new draft replaces the expired version (same version number, selected, 14 days counted again) and the expired version is not kept.

## Regenerate All Videos
- R-062 [Spec: User Flow › Video Production › Regenerate All Videos (4-11)] 「Regenerate All Videos」 uses MyEdit's existing Regenerate All popup: every video checked by default and any can be unchecked; each checked video is regenerated from the script of its selected version into a new version (a new number, for example 2 → 3), and no existing version is overwritten.
- R-063 [Spec: User Flow › Video Production › Regenerate All Videos (4-11)] Finalized videos can be checked too; their 1080p version is kept and can still be chosen, exported or downloaded.
- R-064 [Spec: User Flow › Video Production › Regenerate All Videos (4-11); 重生用的 model] With Storyboard's model 「Seedance 2.5 Draft」 the new versions are 480p drafts, and the popup's description reads 「Selected parts will be regenerated as new 480p drafts based on their current scripts. Each regeneration creates a new version for the selected part, so you can always switch back to a previous version later, including finalized 1080p versions. You can finalize the new drafts you like later.」
- R-065 [Spec: Pricing › Regenerate All Videos (4-11)] The credits on the popup's button are the draft generation credits counted once for each checked video.
- R-066 [Spec: User Flow › Video Production › Regenerate All Videos (4-11); KC: myedit/features/ai-mini-drama.md › 重生期間的限制, 影片版本 (7-3)] The states while and after regenerating, and switching versions, are as for the original Regenerate All.
- R-067 [Spec: User Flow › Video Production › 重生用的 model (12/17 PM; 3-2, 4-1, 4-9, 4-11)] When Storyboard's model has been changed to another model (for example 「Seedance 2.5 Flash」), 「Regenerate All Videos」 and Edit › 「Regenerate Video」 make normal videos under the original rules, including the original Regenerate All popup text (Q-8, Q-12).

## My Projects
- R-068 [Spec: User Flow › My Projects › 專案縮圖 (6-1)] In My Projects › Mini Drama, a project holding a pending draft (not expired, no 1080p version made from it) shows a mask over its thumbnail reading 「Drafts expire in {N} days」 and 「Open the project to finalize them.」 (Q-10).
- R-069 [Spec: User Flow › My Projects › 專案縮圖 (6-1)] With under 24 hours left the mask shows 「{N} hours」 (Q-9).
- R-070 [Spec: User Flow › My Projects › 專案縮圖 (6-1)] N comes from the pending draft that expires first, rounded up.
- R-071 [Spec: User Flow › My Projects › 專案縮圖 (6-1)] The mask looks the same whatever N is; at 3 days or less it is not made more prominent.
- R-072 [Spec: User Flow › My Projects › 專案縮圖 (6-1)] Expired drafts are not counted; a project whose drafts are all expired, all finalized, or that has no video yet looks like a normal project.
- R-073 [Spec: User Flow › My Projects › 專案縮圖 (6-1)] The thumbnail's own rules are unchanged (the video's first frame, the default image, 「Generation unfinished」) and the mask lies over it.

## Errors
- R-074 [Spec: Error Handle 1 (7-0 #1, 7-1)] When Finalize fails, the new version shows 「Finalize failed」 and no toast appears; hovering its thumbnail shows 「Retry」 in the middle, with a credit icon and the credits it costs (this video's Finalize credits) inside the button.
- R-075 [Spec: Error Handle 1; Pricing › Retry] The failed video's credits are refunded, as for other failed generations.
- R-076 [Spec: Error Handle 1; KB: KP-010] The original draft version is kept and can still be played and exported.
- R-077 [Spec: Error Handle 1; Pricing › Retry] 「Retry」 finalizes the same draft again and charges again, as 「Finalize」 does.
- R-078 [Spec: Error Handle 2 (7-0 #2, 7-1)] When the draft expires after a failed Finalize, that version shows Expired instead of 「Finalize failed」 and 「Retry」; Edit (✎) › 「Regenerate Video」 makes a new draft.
- R-079 [Spec: Error Handle 4 (7-0 #4)] An expired draft in the Export Video popup can be checked, shows 「Draft · Expired」 and 「Can't be finalized」, and the bottom notes that videos will be skipped; Finalize skips it with no charge and Export exports it at 480p.
- R-080 [Spec: Error Handle 5 (7-0 #5)] A checked draft that expires before 「Finalize」 is pressed is skipped with no charge, the other checked videos are finalized, and the skipped one shows 「Draft · Expired」.
- R-081 [Spec: Error Handle 6 (7-0 #6)] With fewer credits than the Finalize total, the flow and its text are those of AI Mini Drama's other generations (MyEdit's existing MX flow).

## Pricing
- R-082 [Spec: Pricing › Draft 與 Finalize (0-1)] Drafts and Finalize are charged separately: Generate Video charges the Draft price, Finalize charges again for each finalized video.
- R-083 [Spec: Pricing › 方案差異] The spec states no difference between plans. — NOT TESTABLE: nothing to assert (Q-11).

## Domain knowledge rules
- R-084 [KB: KP-039, KP-040, KP-043] After each charge or refund (Generate Video, Finalize, Retry, Regenerate All, a failed Finalize) the credit balance on the page changes by exactly the credits the button showed, without a reload; an account with enough credits sees no credit-shortage dialog.
- R-085 [KB: KP-031, KP-032, KP-035, KP-068] After a page reload, and after reopening the project from My Projects, every video's versions, selected version and status (Draft tags, finalized versions) are as before, and My Projects shows the project's current state.
- R-086 [KB: KP-007, KP-008] Finalize progress starts at 0, never moves back, and ends in a finished or failed state.
- R-087 [KB: KP-012, KP-014, KP-017, KP-070] An export downloads one playable file that matches the preview, with the file name and extension of AI Mini Drama's existing export.

## Open questions
- Q-1 (RD; the spec's own open question, 「待 RD 開發時確認」) How long can a draft be finalized? The spec says 14 days (API limit) but some provider documents say 7 days; the screens' day counts follow the real limit. Affects R-026, R-027, R-020, R-033 and rows TC-022, TC-032, TC-034. Assumption: 14 days (「Draft · 14d left」, 「Draft · 480p · 14 days left」).
- Q-2 (PM; Knowledge Center question #8c318f999ae0, unanswered) While Finalize runs, does the new version's thumbnail read 「Finalizing in 1080p…」 (User Flow 4-4) or 「Finalizing {N}%」 (Output Format › 狀態等級)? The spec has a second open PM question this account cannot see. Affects R-053 and TC-056. Assumption: 「Finalizing in 1080p…」 with a progress indicator; the row records the exact text.
- Q-3 (PM) The spec gives no credit amounts: the Draft price on 「Generate Video」, the Finalize price per video, the Regenerate All draft price, and what Edit › 「Regenerate Video」 of a draft costs. Affects R-013, R-045, R-065, R-058, R-082 and TC-016, TC-021, TC-044, TC-056, TC-064, TC-069. Assumption: the rows record each shown price and check the balance changes by exactly that amount (R-084); no price is asserted.
- Q-4 (PM) The Draft mode bubble is shown once per account and 「Got it」 closes it, but what if the user does not press 「Got it」 (changes the model, reloads, leaves)? Affects R-010 and TC-007. Assumption: it counts as seen only after 「Got it」, so it shows again; the row records what happens.
- Q-5 (PM) The tag tooltip's {date} uses 「MyEdit's existing date format」, which this spec does not write out. Affects R-033 and TC-032. Assumption: the date is the generation completion date plus 14 days; the row records its format.
- Q-6 (PM) The 「NEW」 badge follows 「the same rule as other NEW badges」, which this spec does not state (when it disappears). Affects R-002 and TC-001, TC-017. Assumption: shown on first view; the rows record whether it stays after selecting the model and after a reload.
- Q-7 (PM) With no row checked in the Export Video popup, what does 「Export」 do (disabled, or a message)? The spec only says 「Finalize」 is disabled. Affects R-039, R-045 and TC-045. No assumption: the row records it; any outcome goes to PM as a question, not a pass.
- Q-8 (PM) When Storyboard's model was changed to another model, Edit › 「Regenerate Video」 on a draft version follows 「the original rules」: does the new normal video replace that draft version or add a new version, and does the draft's tag go away? Affects R-067 and TC-074. Assumption: the original Edit rules of AI Mini Drama apply; the row records the version list.
- Q-9 (PM) Exact wording of singular and short forms: the My Projects mask under 24 hours (「Drafts expire in {N} hours」?), 「1 days」 / 「1 hours」, 「1 selected videos can't be finalized and will be skipped.」, and the player's status under 24 hours (the spec writes 「Draft · 480p · 14 days left」 only). Affects R-047, R-069, R-020, R-028 and TC-050, TC-077, TC-038. Assumption: the spec's templates with the number filled in; the rows record the text.
- Q-10 (PM) Is a draft whose Finalize is running, or has failed, still a 「pending」 draft for the My Projects mask? (Pending = not expired and no 1080p version made from it.) Affects R-068 and TC-058, TC-083. Assumption: yes, until a 1080p version exists; the rows record the mask.
- Q-11 (PM) The spec states no plan difference: can every plan (and a signed-out or trial user) use Draft mode and Finalize the same way? Affects R-083. No row: the spec states no difference to check and the run uses one test account; a row per plan is added once PM states one.
- Q-12 (PM) How does a user change Storyboard's model for a project already in Video Production and come back without generating again (the 12/17 rule 「regeneration follows Storyboard's current model」 assumes they can)? Affects R-067 and TC-073. Assumption: 「Previous」 to Storyboard, change the model, return to Video Production by the way the site offers; the row records the route.
- Q-13 (RD) The time-based and failure states need fixtures the site may not offer: a draft aged to 13 days 5 hours, 72 hours, under 24 hours or under 1 hour left, an expired draft, a draft that expires while the popup is open, and a Finalize failure. Is there a way on demo (a debug switch, a shorter expiry, a failure trigger) to make them? Affects TC-031, TC-034 – TC-040, TC-052, TC-068, TC-076, TC-077, TC-079, TC-081 – TC-088. Assumption: none is known; these rows stay Blocked (test-data) until RD gives one, except the 19-hour and 1-day waits a run can make by waiting.

## Added 2026-12-30 — coverage passes and standing inputs

### Entry points
- primary: AI Mini Drama › Landing › model dropdown › 「Seedance 2.5 Draft」 (spec 1-1); Sections Landing, Story Outline · Characters & Scenes, Storyboard, Video Production and after.
- AI Mini Drama › Storyboard › model dropdown › 「Seedance 2.5 Draft」 (spec 3-2), in a project started with another model: Section Storyboard (TC-006, TC-020); its Video Production pass is TC-020's generation.
- My Projects › Mini Drama › a Draft mode project (spec 6-1): Section My Projects (TC-075 – TC-082) and the reopen in TC-058, TC-062.
- The launcher and menu entries of AI Mini Drama itself are unchanged by this spec (parent table); `entry-points.ts` reads a PowerDirector toolbar sheet and has no MyEdit sheet, so it was not run.

### Job states
| Job | Start / loading | Success | Failure (copy, refund) | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Generate Video (Draft) | n/a (unchanged from AI Mini Drama; parent table) | TC-021, TC-022 | n/a (unchanged; parent table) | n/a (unchanged; parent table) | n/a (unchanged; parent table) | n/a (unchanged; parent table) | n/a (unchanged; parent table) | n/a (unchanged; parent table) | n/a (unchanged; parent table) | n/a (unchanged; parent table) |
| Finalize | TC-056 | TC-060 | TC-083 | TC-085 | TC-086 | TC-088, TC-050 | n/a (spec names no Stop for Finalize) | TC-058 | TC-060 | TC-056 (no toast at start); n/a for completion (spec silent) |
| Retry (Finalize failed) | TC-085 | TC-085 | TC-086 | TC-086 | TC-086 | n/a (one video per Retry) | n/a (spec names no Stop) | n/a (spec silent) | TC-085 | n/a (spec silent) |
| Edit › Regenerate Video (draft) | n/a (popup unchanged; parent table) | TC-064, TC-068 | n/a (spec silent for Draft; parent rules) | n/a (spec silent) | n/a (spec silent) | n/a (one video) | n/a (spec silent) | n/a (spec silent) | n/a (parent table) | n/a (spec silent) |
| Regenerate All Videos (Draft) | TC-072 | TC-070 | n/a (parent rules: failed parts refunded; parent table) | n/a (parent table) | n/a (parent table) | n/a (parent table) | n/a (spec silent) | n/a (spec silent) | TC-072 | n/a (spec silent) |
| Export from the popup | TC-054 | TC-054, TC-055 | n/a (unchanged; parent table) | n/a (unchanged) | n/a (unchanged) | n/a (one file) | n/a (unchanged) | n/a (unchanged) | TC-055 | n/a (unchanged) |

### Error classes
| Job | Classes named by the spec |
|---|---|
| Finalize | n/a (the spec names no error classes or codes; one failure state, 「Finalize failed」, TC-083) |

### Exit × stage
| Stage | ✕ / Cancel | Leave the project (Logo or top bar) | Reload |
|---|---|---|---|
| Draft mode bubble open (Landing) | n/a (the bubble has only 「Got it」) | n/a (spec silent; nothing generating) | TC-007 |
| Export Video popup open | TC-046 | n/a (spec silent; nothing generating) | n/a (spec silent) |
| Finalize running | n/a (no ✕ or Cancel on a running Finalize) | TC-058 | TC-059 |
| Edit Video popup, finalized version | TC-066 | n/a (spec silent) | n/a (spec silent) |
| Regenerate All popup (Draft) | n/a (existing popup, unchanged; parent table) | n/a (spec silent) | n/a (spec silent) |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-052 | A new Seedance 2.5 generation reusing the draft's prompt, reference images, duration, ratio, audio settings and seed, not an upscale | Draft and finalized versions played side by side (composition, camera, action, duration, audio); the exported file's resolution | TC-061, TC-055 |
| R-018 | Draft videos are 480p | The exported file's video resolution (all-draft export) | TC-054 |
| R-026 | The 14 days run from the draft's generation completing (API limit) | The tag tooltip's date against the generation completion time | TC-032 |
| R-048 | Finalize charges only the finalizable videos | Credit balance before and after against the button total | TC-050, TC-056 |
| R-075 | The failed video's credits are refunded | Credit balance before Finalize, after the charge and after the failure | TC-083, TC-086 |
| R-077 | Retry charges again | Credit balance before and after 「Retry」 | TC-085 |
| R-079 | A skipped expired draft is not charged | Credit balance before and after Finalize | TC-052 |
| R-080 | A draft that expired while the popup was open is not charged | Credit balance before and after Finalize | TC-088 |
| R-082 | Draft and Finalize are charged separately | Credit balance at Generate Video and again at Finalize | TC-021, TC-056 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-007 | Model=Seedance 2.5 Flash | TC-011 |
| R-007 | Model=Seedance 2.5 | TC-012 |
| R-016 | Model=Seedance 2.5 Flash | TC-019 |
| R-067 | Model=Seedance 2.5 Flash | TC-073, TC-074 |
| R-009 | Entry: Landing | TC-003 |
| R-009 | Entry: Storyboard | TC-006 |
| R-022 | Seen by: 「Got it」 | TC-024 |
| R-022 | Seen by: clicking 「Export Video」 | TC-025 |
| R-029 | Time left: more than 3 days (14d, 13 d 5 h, 73 h) | TC-022, TC-034, TC-035 |
| R-029 | Time left: 72 h or less (72 h, 24–48 h) | TC-036, TC-037 |
| R-028 | Time left: under 24 h (23 h 30 min, under 1 h) | TC-038, TC-039 |
| R-035 | Time left: expired | TC-040 |
| R-046 | Row version: finalized | TC-050 |
| R-046 | Row version: expired | TC-052 |
| R-044 | Export: only 480p drafts | TC-054 |
| R-044 | Export: with a finalized 1080p version | TC-055 |
| R-059 | Close: 「Cancel」 | TC-066 |
| R-059 | Close: 「✕」 | TC-066 |
| R-072 | No mask: all finalized | TC-078 |
| R-072 | No mask: only expired | TC-079 |
| R-072 | No mask: no video yet | TC-080 |

### Combinations
- Not combined: time left, entry, seen by, row version, export, close, no mask (states or routes, not settings the user chooses together; only Model is a setting here, and Resolution follows it)
- Duration, Aspect Ratio and Language are unchanged by Draft mode and their values are not in this spec (R-006); their combinations stay with the parent table (update-plan.md › Not added).

### Domain rules
| Entry | Requirements |
|---|---|
| KP-001 | R-007 |
| KP-002 | n/a (Draft mode adds no count or size limit) |
| KP-003 | n/a (prompt input unchanged) |
| KP-004 | n/a (no numeric field) |
| KP-005 | n/a (no stepper) |
| KP-006 | n/a (no import) |
| KP-007 | R-086 |
| KP-008 | R-086 |
| KP-009 | n/a (the spec names no cancel of Finalize) |
| KP-010 | R-076 |
| KP-011 | R-055 |
| KP-012 | R-087 |
| KP-013 | n/a (no media import in Draft mode) |
| KP-014 | R-087 |
| KP-015 | n/a (Draft mode adds no audio switch; Finalize reuses the draft's audio settings, R-052) |
| KP-016 | R-052 |
| KP-017 | R-087 |
| KP-018 | n/a (no overlapping objects added) |
| KP-019 | n/a (scene selection unchanged; parent table) |
| KP-020 | R-032 |
| KP-021 | n/a (no text canvas) |
| KP-022 | R-025 |
| KP-023 | n/a (timeline unchanged) |
| KP-024 | R-024 |
| KP-025 | R-055 |
| KP-026 | R-057 |
| KP-027 | n/a (no new unsaved state) |
| KP-028 | n/a (desktop 1440 × 900 only; spec silent on layout) |
| KP-029 | n/a (playback rules unchanged; parent table) |
| KP-030 | n/a (templates unchanged, R-008) |
| KP-031 | R-085 |
| KP-032 | R-085 |
| KP-033 | n/a (no library save added) |
| KP-034 | n/a (no library item added) |
| KP-035 | R-085 |
| KP-036 | n/a (no images saved) |
| KP-037 | n/a (no library popup) |
| KP-039 | R-084 |
| KP-040 | R-084 |
| KP-041 | n/a (the spec states no plan or sign-in limit, Q-11) |
| KP-042 | n/a (no trial) |
| KP-043 | R-084 |
| KP-044 | n/a (no new entry; AI Mini Drama's entries unchanged) |
| KP-045 | n/a (no new menu item) |
| KP-046 | n/a (no access limit) |
| KP-047 | n/a (no submenu) |
| KP-048 | R-025 |
| KP-049 | n/a (no MyEdit Agent change) |
| KP-050 | R-045, R-059 |
| KP-051 | n/a (one dropdown at a time is parent behaviour) |
| KP-052 | n/a (narrow windows not in scope: desktop 1440 × 900) |
| KP-053 | R-009, R-021 |
| KP-054 | n/a (the spec names no Light Mode design) |
| KP-055 | n/a (the spec names no Light Mode design) |
| KP-056 | R-045 |
| KP-057 | n/a (no Light Mode change) |
| KP-058 | R-049 |
| KP-059 | n/a (no category chips) |
| KP-060 | n/a (no timecode added) |
| KP-061 | n/a (MUI is not part of this draft) |
| KP-062 | n/a (MUI is not part of this draft) |
| KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (desktop Chrome only) |
| KP-066 | n/a (the spec states no storage rule for Finalize) |
| KP-067 | n/a (no storage-full row) |
| KP-068 | R-085 |
| KP-069 | n/a (no import) |
| KP-070 | R-087 |
| KP-071 | n/a (a new model in an existing tool, not a new tool) |
| KP-072 | n/a (not a new tool) |
| KP-073 | n/a (not a new tool) |
| KP-074 | n/a (no new route) |
| KP-075 | n/a (no new tool card) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-087 (the whole draft; rows wait for the build) |
