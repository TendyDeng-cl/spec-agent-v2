# Video Enhancer V2 — requirements (web)
Spec: kc-video-enhancer-v2-20261230-3f17fcb.md (Knowledge Center `myedit-biz/features/video-enhancer-v2.md`, version
3f17fcbcc04de953b76a984d1a41ff5cdb9baf8d, spec_status ready_for_rd, PM Phoebe Chang, updated 2026-12-16, Jira MB-519),
read as a text spec. Its Figma links (MyEdit Biz PM mock-up and the shared MyEdit Design pages) were not read in this
run and are not owed (REQ-001); where the spec says 「完整清單以 Figma … 為準」 or 「以 MyEdit Biz 設計稿為準」, the
missing part is an Open question.

**The rows wait for the build.** RD has only just started (2026-12-30): the test site
https://business-demo.myedit.online has no build with this feature yet. Every row's Precondition begins 「The test
site runs a build with this feature (confirmed by QA)」; no row can run before QA confirms such a build.

Source tags: `[Spec: <heading path>]` = the section of the spec file; `[KC: <link>]` = a Knowledge Center source
(see `knowledge-center.md`); `[Req: REQ-…]` = the request ledger. On-screen strings are quoted word for word from the
spec. Fixtures are described in each row (container, codec, size, fps, length); the run builds them.

## Entry
- R-001 [Spec: User Flow › 入口 › 導覽列、Launcher] Video Enhancer is listed in the AI Video category of the navigation bar and of the Launcher; its position in the category follows Monetization Update v2.1 (MB-442), which the spec set does not give (Q-3).
- R-002 [Spec: User Flow › 入口 › 工具標籤] The Video Enhancer entry carries a 「New」 tool label, not 「Enhanced」 (Q-4: where the label shows and for how long).
- R-003 [Spec: User Flow › 入口 › 工具 SEO 入口頁; Input Format › 匯入區顯示] The tool's SEO entry page import box lists only 「Supported file formats: MP4, MOV」 and 「Maximum file size: 10 GB」; it shows no duration line.
- R-004 [Spec: User Flow › 入口 › 工具 SEO 入口頁; 影片長度限制] The SEO entry page does not block a video by length: a video longer than 8:00 is accepted, enters the room, and the Trim Video dialog opens there automatically (selection up to 8:00).
- R-005 [Spec: 桌機流程 1] On the SEO entry page, Choose a file, dropping a video, or clicking an example each lead into the tool page with that video.
- R-006 [Spec: 桌機流程 1] Opening the tool directly (tool URL or menu), or after Leave from the room's X, shows the in-room import page, where the user can click Choose a file, drop a video on the import area, or click an example video under 「Try with an example」.
- R-007 [Spec: 桌機流程 1] On the in-room import page with no video, the four settings and Enhance are disabled and no credits are shown.
- R-008 [Spec: Input Format › 匯入區顯示; 影片長度限制] The in-room import area lists, in this order, 「Supported file formats: MP4, MOV」 → 「Maximum file duration: 8 min」 → 「Maximum file size: 10 GB」 (the duration line uses the shared text 「Maximum file duration: {minutes} min」).
- R-009 [Spec: 跨工具串接 › 手機版] The tool has no mobile version: at a window width of 1200 px or less (or on a phone or tablet) the whole page is covered by the site's small-screen mask; at 1201 px and wider it is not.

## Import and generation flow
- R-010 [Spec: 桌機流程 2] While a video is being transferred into the room, every setting in the left panel and Enhance are disabled.
- R-011 [Spec: 桌機流程 3] When the transfer completes, the four settings (Output Format) can be set and Enhance starts a generation, following the existing Recent Gen flow.
- R-012 [Spec: 桌機流程 3] Recent Gen shows the hint 「The generated videos can be found in Creations」 under its list; 「Creations」 is a link that opens Creations › Video (All).
- R-013 [Spec: 桌機流程 4; 跨工具串接 › Creations; KC: launcher-creations-ui-revamp.md 4.1] Each result is also saved to Creations › Video as its own card with the Video Enhancer tool tag; generating and failed results are listed there as cards too; there is no Video Enhancer folder.
- R-014 [Spec: 桌機流程 4] While a generation runs, the preview area still shows the original video and it can be played; the result never replaces the preview.
- R-015 [Spec: 桌機流程 4] When a generation completes, Recent Gen automatically selects the just-completed result card.
- R-016 [Spec: 桌機流程 4] Clicking a result card opens a comparison preview window with the original and the result side by side (Original / Result) sharing one set of playback controls.
- R-017 [Spec: 桌機流程 4; 跨工具串接 › Open in Editor] Open in Editor is at the bottom right of the comparison preview window.
- R-018 [Spec: 桌機流程 5] After a generation of a video completes, Enhance stays disabled for the same video and settings; it becomes enabled again only after a Settings change, Replace Video, or a Trim Video change of the clip.
- R-019 [Spec: 桌機流程 6] Replace Video and Trim Video use MyEdit Biz's current Trim Video dialog.

## Leaving the room (X)
- R-020 [Spec: 離開房間] The room title bar has an X at the top right; clicking it does not leave at once but opens a leave confirmation dialog.
- R-021 [Spec: 離開房間 › 還有影片在生成] While a video is generating, the dialog title is 「Do you want to leave the room?」, the body is 「Your videos are still generating. You’ll receive an e-mail once they’re ready, and you can find them in Creations.」 with 「Creations」 as a link, and the buttons are Cancel and Leave.
- R-022 [Spec: 離開房間 › 沒有生成在跑] While nothing is generating, the dialog title is 「Do you want to leave the room?」, the body is 「If you have generated any results, they have been saved. You can view or download them in Creations, but further edits will not be possible.」 with 「Creations」 as a link, and the buttons are Cancel and Leave.
- R-023 [Spec: 離開房間] Leave goes back one step, to the in-room import page.
- R-024 [Spec: 離開房間] Cancel, the dialog's X, or a click outside the dialog keeps the user on the page as it was.

## Insufficient credits
- R-025 [Spec: 點數不足] Enhance shows its credit quote and stays clickable when the balance is below the quote (it is not disabled in advance).
- R-026 [Spec: 點數不足] When Enhance is clicked with too few credits, the job is not submitted and no credits are deducted; a purchase dialog opens instead, and the video and settings are kept.
- R-027 [Spec: 點數不足] A Biz Pro account gets the existing buy-credits dialog: credit packs only, 200 credits preselected with 「Best Value」, button 「Buy Now」.
- R-028 [Spec: 點數不足] An account on any other plan gets the existing subscription dialog (Biz Pro yearly / monthly, button 「Subscribe Now」).
- R-029 [Spec: 點數不足] After the purchase dialog is closed, the user is back in the room and the job is not started automatically; the user clicks Enhance again.

## Length limits and Trim Video
- R-030 [Spec: 影片長度限制 › Standard] Standard accepts videos up to 8:00; a video of exactly 8:00 is accepted without trimming.
- R-031 [Spec: 影片長度限制 › Standard] Importing a video longer than 8:00 opens the Trim Video dialog first (selection up to 8:00, exactly 8:00 allowed) and the video enters the room only after Trim; the dialog's bottom-left hint reads 「Standard mode supports videos up to 8 minutes long. Please trim your video to continue.」.
- R-032 [Spec: 影片長度限制; Error Handle] Only when the Trim Video dialog cannot be used (e.g. the service is paused) does a video over 8:00 get the 「Video Too Long」 dialog with the body 「This video exceeds the 8-minute length limit. Please choose a shorter video.」.
- R-033 [Spec: 影片長度限制 › Professional] With a video longer than 2:30, Professional can still be selected, but Enhance is disabled and 「Professional mode supports videos up to 2:30.」 shows under Mode (its text colour follows the MyEdit Biz design, not provided: Q-5); a video of exactly 2:30 is within the limit.
- R-034 [Spec: 影片長度限制] The 2:30 check is made again when the Mode changes, after Replace Video and when a Trim completes; back on Standard or at 2:30 or less, the hint disappears and Enhance is enabled again.
- R-035 [Spec: 影片長度限制] In Professional, Replace Video with a video longer than 2:30 opens the Trim Video dialog (selection up to 2:30, the Professional hint at the bottom left); after Trim the video is replaced and no 2:30 hint shows; Cancel keeps the original video.
- R-036 [Spec: 影片長度限制 › Trim Video] In the Trim Video dialog the selection can be at most 2:30 in Professional and 8:00 in Standard; once the selection reaches the limit, the handles cannot be dragged further.
- R-037 [Spec: 影片長度限制 › Trim Video] In Professional, an End Time typed beyond the limit is limited to Start Time + 2:30.
- R-038 [Spec: 影片長度限制 › Trim Video 對話框左下角的提示] The Trim Video dialog's bottom-left hint shows only when the source is longer than the current Mode's limit: Professional 「Professional mode supports videos up to 2:30 long. Please trim your video to continue.」, Standard 「Standard mode supports videos up to 8 minutes long. Please trim your video to continue.」.
- R-039 [Spec: 影片長度限制] A clip longer than 8:00 brought in with Continue Editing opens the Trim Video dialog (up to 8:00) after entering the room, and Enhance can be used only after Trim.

## Input format and import errors
- R-040 [Spec: Input Format › 支援格式; Error Handle] MP4 and MOV are accepted; any other format gets 「Unsupported File Format」 / 「Only MP4 and MOV formats are supported. Please choose another video.」.
- R-041 [Spec: Input Format › 檔案大小上限; Error Handle] The file size limit is 10 GB; a larger file gets 「File Size Too Large」 / 「This video exceeds the 10 GB file size limit. Please choose a smaller video.」.
- R-042 [Spec: Input Format › 解析度上限; Error Handle] The resolution limit is 1440p (exactly 1440p accepted); a higher one gets 「Video Resolution Not Supported」 / 「This video exceeds the supported resolution limit (1440p). Please choose another video.」.
- R-043 [Spec: Input Format › 解析度下限; Error Handle] The shorter side must be at least 128 px (128 accepted); a smaller one gets 「Video Resolution Not Supported」 / 「This video is below the minimum supported resolution (shorter side of 128 px). Please choose another video.」.
- R-044 [Spec: Input Format › 幀率上限; Error Handle] The frame-rate limit is 120 fps, compared on the actual fps without rounding (exactly 120 fps accepted, e.g. 120.5 fps refused); a higher one gets 「Video Frame Rate Not Supported」 / 「This video exceeds the supported frame rate limit (120 fps). Please choose another video.」; there is no automatic frame-rate reduction.
- R-045 [Spec: Input Format › 讀不到幀率; Error Handle] A video whose frame rate cannot be read is refused with 「Unable to Use This Video」 / 「This video cannot be enhanced because it is missing required information, such as the frame rate. Try uploading a different video.」.
- R-046 [Spec: Input Format › 影片編碼; Error Handle] H.264 and HEVC (H.265) are accepted; only AV1 is refused, with 「Unsupported Format」 / 「This video contains an unsupported video codec. Please choose another video.」.
- R-047 [Spec: Input Format › 音訊; Error Handle] Unsupported audio codecs and formats are refused, with the dialogs 「Audio Codec Not Supported」 and 「Audio Format Not Supported」 (their body text and the codec list are not in the spec: Q-11).
- R-048 [Spec: Error Handle] Every import error dialog has a 「Got it」 button.
- R-049 [Spec: Error Handle › 檢查時機] The checks (format, codec, 10 GB, resolution limits, 120 fps, unreadable fps) run before the video enters the tool page: on failure the matching dialog shows and the video does not enter the room.
- R-050 [Spec: Error Handle › 檢查時機] A video brought from another tool with Continue Editing is checked with the same rules first; on failure the user stays in the original tool.
- R-051 [Spec: Input Format] Video Enhancer uses its own limits, not the MyEdit Biz video-tool defaults (900 MB, 90 minutes): e.g. a 1 GB file within the other limits is accepted.
- R-052 [Spec: Input Format › 解析度上限的告知方式] The import area does not show the resolution limit; the 「Video Resolution Not Supported」 dialog tells it.

## Output settings
- R-053 [Spec: Output Format] The settings panel title is 「Video Enhancer Settings」.
- R-054 [Spec: Output Format › Mode] Mode offers Standard and Professional; the default is Standard.
- R-055 [Spec: Output Format › Enhance Style] Enhance Style offers HD and Natural; the default is HD.
- R-056 [Spec: Output Format › Output Resolution] Output Resolution offers Original, 720P, 1080P and 4K; the default is 1080P, and 4K when the source is 1080p or 1440p.
- R-057 [Spec: Output Format › Output Resolution] Options lower than or equal to the source resolution are disabled: source 480p all enabled · 720p 720P disabled · 1080p and 1440p 720P and 1080P disabled; Original is always selectable.
- R-058 [Spec: Output Format › Frame Rate] Frame Rate offers Same as source, 50, 60, 100 and 120 fps (or the 2× option below); the default is Same as source.
- R-059 [Spec: Output Format › Frame Rate] Options go up to twice the source fps, judged on the source fps rounded to the nearest whole number. Source 25 fps and above: Same as source plus those of 50 / 60 / 100 / 120 fps above the source and at most twice it (30 → 50, 60 · 60 → 100, 120 · 120 → Same as source only). Band values read: 24.5 (rounds to 25), 25, 30, 50, 60, 119.88 (rounds to 120), 120.
- R-060 [Spec: Output Format › Frame Rate] Source 8–24 fps: Same as source and one 2× option shown as 「{fps} fps」 = the rounded source fps × 2 (24 / 23.976 → 48 fps, 15 → 30 fps, 12.5 → 26 fps, 8 → 16 fps). Band values read: 7.5 (rounds to 8), 8, 12.5, 15, 23.976, 24.
- R-061 [Spec: Output Format › Frame Rate] Source below 8 fps: Same as source only. Band values read: 1, 7.
- R-062 [Spec: Output Format] The settings and their defaults are the same whichever entry the user came from (Q-14: the spec says 「三個設定項目」 but lists four).
- R-063 [Spec: Output Format › Tooltip 文案] Tooltips, word for word — Mode: 「Standard: Balanced enhancement. Works well for most videos. Professional: Stronger restoration for older or badly compressed footage. Takes much longer to process. Supports videos up to 2:30.」 · Enhance Style: 「HD: A crisper, more detailed picture. Best when footage looks soft or blurry. Natural: A gentler result that stays true to the original. Best when footage already looks good.」 · Output Resolution: 「Resolution adjustment is supported up to 4K. Options lower than or equal to the original resolution are unavailable.」 · Frame Rate: 「Frame rate adjustment is supported up to 120 fps.」

## Credits and plans
- R-064 [Spec: Pricing Plan Differences › 計價方式] Credits = credits per second × video seconds rounded up; the per-second rates and action ids are those of MyEdit VideoEnhanceV2 (table not readable from the MyEdit Biz Knowledge Center: Q-1).
- R-065 [Spec: Pricing Plan Differences › 計價方式] Only Mode, Output Resolution and Frame Rate change the price; HD and Natural cost the same.
- R-066 [Spec: Pricing Plan Differences › 計價方式] Output Resolution Original is priced at the band the source falls in (720p / 1080p / 4K) (Q-2: which band a 480p or 1440p source takes).
- R-067 [Spec: Pricing Plan Differences › Frame Rate 級距] Frame-rate price bands: 30 fps and below, 60 fps and below, 120 fps; the 2× option has no action id of its own: the 2× of 8–15 fps (16–30 fps) costs the same as Same as source, and the 2× of 16–24 fps (32–48 fps) takes the 60-fps-and-below band.
- R-068 [Spec: Pricing Plan Differences › 扣點說明] Under Enhance, 「Enhance {duration} seconds ({credits} credits/sec)」 shows, {duration} being the seconds rounded up to a whole number (no tolerance), equal to the seconds charged.
- R-069 [Spec: Pricing Plan Differences › 扣點說明] Hovering ⓘ shows 「Total credits depend on video duration and selected mode, resolution, and frame rate.」.
- R-070 [Spec: Pricing Plan Differences › 計價方式] The credits charged for a generation equal the quote shown (rounded-up seconds × rate), as the account's credit ledger shows.
- R-071 [Spec: Pricing Plan Differences › 方案; 跨工具串接 › Pricing page] MyEdit Biz has two plans, Free and Biz Pro; the pricing page names the tool 「Video Enhancer」, with 「Paid with Credits」 for Free and a check mark for Biz Pro.
- R-072 [Spec: Pricing Plan Differences › 一次免費試用] At launch no trial quota is set, so 「Enjoy 1 Free Trial」 does not appear on Free and Enhance shows only the normal credit quote; Biz Pro never shows a trial.
- R-073 [Spec: Pricing Plan Differences › Open in Editor] Open in Editor shows no watermark or upgrade dialog, on every plan (Free and Biz Pro).

## Open in Editor and Video Editor
- R-074 [Spec: 跨工具串接 › Open in Editor] Open in Editor opens a new browser tab with a new Video Editor project made from this video; the video is not saved to Uploads (My Uploads).
- R-075 [Spec: 跨工具串接 › Video Editor] The Video Editor exports at a fixed 30 fps, so a Video Enhancer result above 30 fps (50, 60, 100, 120 fps) opened in the Editor still exports at 30 fps.
- R-076 [Spec: Video Editor 高幀率提示] When one video above 30 fps enters the Video Editor, the Editor shows its existing toast, in its usual style and place, for 3 seconds: 「This {fps} fps video will export at 30 fps. Your original is unchanged.」 with {fps} = that video's actual frame rate (not a fixed number); a 30 fps video gets no toast.
- R-077 [Spec: Video Editor 高幀率提示] When two or more such videos enter at once, one toast shows: 「Videos above 30 fps will export at 30 fps. Your originals are unchanged.」.
- R-078 [Spec: Video Editor 高幀率提示] The toast shows once per video per session; switching clips does not show it again.
- R-079 [Spec: Video Editor 高幀率提示] The toast is the Video Editor's own: it also shows for a high-frame-rate video imported directly into the Video Editor, and Video Enhancer itself shows no such notice.

## E-mails (EDM)
- R-080 [Spec: 跨工具串接 › EDM] When a generation completes, a success e-mail arrives: title 「Your Video Enhancer result is ready!」, body 「Your Video Enhancer has been generated successfully. Click the button below to view the results and start using your video.」, button 「Access Your Video Enhancer」 linking to https://business.myedit.online/{lang}/creations/video (Creations › Video, All, the new result first) (Q-16).
- R-081 [Spec: 跨工具串接 › EDM] When a generation fails, a failure e-mail arrives whose reason reads only 「content that violates our policy, or temporary server issues」 (no format reason), whose last sentence is 「To view more details, go to Creations.」 with 「Creations」 linking to the same address, and which says Creations wherever it said My Generated Assets.

## MyEdit Business Agent
- R-082 [Spec: 跨工具串接 › MyEdit Business Agent] The Agent completes a Video Enhancer job inside the chat without opening the tool page, always in Standard mode; Enhance Style, Output Resolution and Frame Rate come from the conversation, else the tool defaults (HD · 1080P, or 4K for a source of 1080p or more · Same as source). Trigger words and reply texts follow the Agent Routing Table, which the spec set does not give (Q-17).
- R-083 [Spec: 跨工具串接 › MyEdit Business Agent] For a video longer than 8 minutes the Agent offers its existing Trim video button and asks the user to trim it to 8:00 or less first.
- R-084 [Spec: 跨工具串接 › MyEdit Business Agent] The Agent's result is saved to Creations › Video with the Video Enhancer tag; it is charged the Video Enhancer credits, and each message sent is charged as usual on top.

## Open questions
- Q-1 (PM) The per-second credit rates are not in the spec set: the spec points to the MyEdit VideoEnhanceV2 credit table (`myedit/credit-actions/videoenhancev2.md`), which the MyEdit Biz Knowledge Center cannot read. Without it no row can state an exact price. Assumption: each price row checks the line's format, that {credits} is the same for combinations in the same Mode / resolution band / fps band and that the charge equals seconds × the shown rate; the exact rate is recorded and checked once the table is given. Affects R-064 – R-070; rows TC-037 – TC-048, TC-201 – TC-296.
- Q-2 (PM) Output Resolution Original is priced 「依原片歸到 720p／1080p／4K 級距」, but the band of a 480p source (below 720p) and of a 1440p source (between 1080p and 4K) is not stated. Assumption: none; the row records the rate Original shows for a 480p and a 1080p source and the outcome is a Fail (question) for PM until answered. Affects R-066; rows TC-046, and every Original row of TC-201 – TC-296.
- Q-3 (PM) The position of Video Enhancer inside the AI Video category follows MB-442, which is not in the spec set. Assumption: none; the row records the position. Affects R-001; row TC-001.
- Q-4 (PM) Where the 「New」 label shows (navigation bar, Launcher card, both) and when it is removed is not stated. Assumption: both entries show it at launch. Affects R-002; rows TC-001, TC-121.
- Q-5 (Design) The colour of 「Professional mode supports videos up to 2:30.」 follows the MyEdit Biz design, which is not provided yet (design status pending). Assumption: the row checks the text only and records the colour. Affects R-033; row TC-085.
- Q-6 (RD) The tool page URL (direct open) and the SEO entry page URL are not in the spec. Assumption: QA takes them from the build; the rows open them by menu first and record the address. Affects R-003, R-006; rows TC-004, TC-122.
- Q-7 (PM) A failed generation: what Recent Gen shows (card, message) and whether the credits are refunded is not stated (only the failed card in Creations and the failure e-mail are). Assumption: none; the row records Recent Gen, the Creations card and the balance. Affects R-013, R-081; rows TC-059, TC-117.
- Q-8 (PM) After leaving during a generation and opening Video Enhancer again, whether Recent Gen still lists the running or finished job is not stated. Assumption: the result is found in Creations (stated); the tool's Recent Gen is recorded. Affects R-013, R-021; row TC-060.
- Q-9 (PM) Browser Back, reload or closing the tab inside the room: whether the leave dialog (or the browser's own prompt) appears is not stated; only the X is. Assumption: none; the row records what happens at each stage. Affects R-020; row TC-073.
- Q-10 (PM) The 「Creations」 links in the two leave dialogs: their target (Creations › Video?, same tab or new tab?) and whether clicking one leaves the room without the Leave button is not stated. Assumption: it opens Creations › Video. Affects R-021, R-022; row TC-070.
- Q-11 (PM / RD) The body text of 「Audio Codec Not Supported」 and 「Audio Format Not Supported」 and which audio codecs or formats are unsupported are not in the spec (「完整清單以 Figma 9 - Error Handling 為準」, not read). Assumption: the rows check the titles and 「Got it」 and record the body. Affects R-047; rows TC-105, TC-106.
- Q-12 (PM) In Standard, an End Time typed beyond 8:00 in the Trim Video dialog: the spec states the clamp only for Professional. Assumption: limited to Start Time + 8:00, recorded as a question if not. Affects R-036, R-037; row TC-093.
- Q-13 (PM) Which tools offer Continue Editing into Video Enhancer is not stated. Assumption: the run uses the first tool whose result shows Continue Editing › Video Enhancer and records which. Affects R-039, R-050; rows TC-128 – TC-130.
- Q-14 (PM) 「新版 Video Enhancer 的三個設定項目與預設值，從哪個入口進來都一樣」 says three settings, but Output Format lists four (Mode, Enhance Style, Output Resolution, Frame Rate). Assumption: all four. Affects R-062; rows TC-008, TC-123.
- Q-15 (RD) The Knowledge Center's code-derived page (`derived-video-enhancer.md`, not confirmed by anyone) shows an older, unrouted Video Enhancer in the MyEdit Biz code (four check boxes Video Denoise / Lighting Adjustment / Frame Interpolation / Video Upscaler, 1843 MB / 3 min / 1080p / H.264-only limits, per-checkbox action ids), while the spec says MyEdit Biz has no old Video Enhancer. Assumption: the new room replaces it entirely and none of the old settings or limits remain. Affects R-011, R-051, R-053; rows TC-008, TC-012.
- Q-16 (RD) The success and failure e-mails link to https://business.myedit.online/{lang}/creations/video; for a job made on the demo site, which address the button opens is not stated, and whether 「標題」 is the e-mail subject or its heading is not stated. Assumption: the heading; the link address is recorded. Affects R-080, R-081; row TC-116.
- Q-17 (PM) The Agent's trigger words and replies (Agent Routing Table) are not in the spec set, nor is the per-message charge. Assumption: a plain request 「Enhance this video」 with a video triggers it; the credits are recorded. Affects R-082 – R-084; rows TC-131 – TC-134.
- Q-18 (PM) The wait during a generation: no progress display, estimate or upper bound is stated (the Mode tooltip says Professional 「Takes much longer to process」). Assumption: the team's wait rule (no more than 5 s without animation or 10 s with one without a visible state); the longest wait is recorded. Affects R-011; row TC-061.
- Q-19 (PM) The pixel size of 720P, 1080P and 4K output (e.g. 3840 × 2160 or 4096 × 2160, and for portrait sources) is not stated. Assumption: the result's shorter side is 720 / 1080 / 2160 px, recorded. Affects R-056; rows TC-201 – TC-296.
- Q-20 (RD) The 「Video Too Long」 dialog needs the Trim Video dialog to be unusable (e.g. the service paused); QA has no way to cause that. Assumption: none; the row stays parked until RD gives a way. Affects R-032; row TC-084.
- Q-21 (PM) The 1440p limit: whether it is measured on the shorter side (so 1440 × 2560 portrait is accepted) is not stated. Assumption: the shorter side, as for the 128 px lower limit; the row records the outcome. Affects R-042; row TC-099.
- Q-22 (PM) The Output Resolution disable rule is given for 480p, 720p, 1080p and 1440p sources only; for a source in between (e.g. 540p, 900p) it is not stated. Assumption: options lower than or equal to the source are disabled (540p: all enabled). Affects R-057; row TC-021.
- Q-23 (PM) The room's X during the transfer and on the import page with no video: which dialog shows, and whether the transfer is cancelled, is not stated. Assumption: the 「nothing generating」 dialog. Affects R-020, R-022; row TC-072.
- Q-24 (PM) Cancel in the Trim Video dialog that opens on importing a video over 8:00: the spec states Cancel only for Replace Video in Professional. Assumption: the video is not imported and the page stays as before. Affects R-031; row TC-083.
- Q-25 (PM) Several rules about Creations, the Leave dialog strings and the e-mails depend on Launcher: 'Creations' UI Revamp (MB-478), which ships in the same v2.1. Assumption: MB-478 is in the same build; if not, the rows that say Creations are recorded as Blocked, not Failed. Affects R-012, R-013, R-021, R-022, R-080, R-081; rows TC-049, TC-051, TC-062, TC-067. No row of its own beyond those.

## Added 2026-12-30 — coverage passes and standing inputs

### Job states
Rows = jobs the feature runs, columns = states (pass 2).

| Job | Start / loading | Success | Failure (copy and refund) | Retry | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|
| Import into the room | TC-007 | TC-008 | TC-095 – TC-106 | TC-095 | n/a (spec names no cancel of a transfer; Q-23 asks about the X) | TC-072 | TC-007 | n/a (spec silent) |
| Trim Video on import | TC-079 | TC-082 | TC-084 | n/a (spec silent) | TC-083 | n/a (the dialog is modal; spec silent) | TC-082 | n/a (spec silent) |
| Enhance (tool page) | TC-049 | TC-052 | TC-059 | TC-056 | n/a (spec names no Stop for a generation) | TC-060, TC-069 | TC-061 | TC-116, TC-117 |
| Enhance (Agent) | TC-131 | TC-131 | n/a (spec silent for the Agent; Q-17) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-131 | n/a (spec silent) |
| Open in Editor | TC-107 | TC-107 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (new tab) | TC-107 | TC-110 |

### Error classes
The spec names import-check classes, not error codes; rows = entries, columns = classes (pass 2).

| Entry | Format / codec | Size | Resolution | Frame rate | Audio | Length |
|---|---|---|---|---|---|---|
| Room import page | TC-095, TC-104 | TC-096 | TC-097, TC-100 | TC-102, TC-103 | TC-105, TC-106 | TC-079, TC-084 |
| SEO entry page | TC-127 | n/a (rule the same; one class checked per entry, pass 12) | n/a (rule the same; pass 12) | n/a (rule the same; pass 12) | n/a (rule the same; pass 12) | TC-126 |
| Continue Editing | TC-130 | n/a (rule the same; pass 12) | n/a (rule the same; pass 12) | n/a (rule the same; pass 12) | n/a (rule the same; pass 12) | TC-129 |

### Exit × stage
The spec names one exit, the room's X; browser Back and reload are added as the exits a web page always has (Q-9).

| Stage | Room X | Leave dialog: Leave | Leave dialog: Cancel / X / outside | Browser Back or reload |
|---|---|---|---|---|
| Import page, no video | TC-072 | TC-072 | TC-072 | TC-073 |
| Transfer running | TC-072 | TC-072 | TC-072 | TC-073 |
| Video loaded, nothing generating | TC-062 | TC-063 | TC-064, TC-065, TC-066 | TC-073 |
| Generating | TC-067 | TC-069 | TC-068 | TC-073 |
| Generation completed | TC-071 | TC-071 | TC-071 | TC-073 |
| Trim Video dialog open | n/a (modal dialog covers the room) | n/a (no leave dialog) | TC-083, TC-090 | n/a (spec silent; Q-9 covers the room) |
| Purchase dialog open | n/a (modal dialog covers the room) | n/a (no leave dialog) | TC-076 | n/a (spec silent) |

### Hidden clauses
Clauses the screen does not show (pass 9).

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-026 | The job is not submitted and no credits are deducted | Credit balance in the account menu and the credit ledger before and after; no new card in Creations | TC-074, TC-075 |
| R-070 | Credits charged equal the quote | Credit ledger entry for the job | TC-054, TC-201 – TC-296 |
| R-074 | The video is not saved to Uploads | The Uploads page before and after Open in Editor | TC-109 |
| R-084 | Per-message charges on top of the Video Enhancer credits | Credit ledger entries for the chat | TC-134 |

### Variants
Every setting value used through a generation, and each plan the spec names (pass 10).

| Requirement | Variant | Rows |
|---|---|---|
| R-054 | Mode=Standard | TC-201 – TC-248 |
| R-054 | Mode=Professional | TC-249 – TC-296 |
| R-055 | Enhance Style=HD | TC-201 – TC-224, TC-249 – TC-272 |
| R-055 | Enhance Style=Natural | TC-225 – TC-248, TC-273 – TC-296 |
| R-056 | Output Resolution=Original | TC-201 – TC-206, TC-225 – TC-230, TC-249 – TC-254, TC-273 – TC-278 |
| R-056 | Output Resolution=720P | TC-207 – TC-212, TC-231 – TC-236, TC-255 – TC-260, TC-279 – TC-284 |
| R-056 | Output Resolution=1080P | TC-213 – TC-218, TC-237 – TC-242, TC-261 – TC-266, TC-285 – TC-290 |
| R-056 | Output Resolution=4K | TC-219 – TC-224, TC-243 – TC-248, TC-267 – TC-272, TC-291 – TC-296 |
| R-058 | Frame Rate=Same as source | TC-201, TC-207, TC-213, TC-219, TC-225, TC-231, TC-237, TC-243, TC-249, TC-255, TC-261, TC-267, TC-273, TC-279, TC-285, TC-291 |
| R-058 | Frame Rate=2x option | TC-202, TC-208, TC-214, TC-220, TC-226, TC-232, TC-238, TC-244, TC-250, TC-256, TC-262, TC-268, TC-274, TC-280, TC-286, TC-292 |
| R-058 | Frame Rate=50 fps | TC-203, TC-209, TC-215, TC-221, TC-227, TC-233, TC-239, TC-245, TC-251, TC-257, TC-263, TC-269, TC-275, TC-281, TC-287, TC-293 |
| R-058 | Frame Rate=60 fps | TC-204, TC-210, TC-216, TC-222, TC-228, TC-234, TC-240, TC-246, TC-252, TC-258, TC-264, TC-270, TC-276, TC-282, TC-288, TC-294 |
| R-058 | Frame Rate=100 fps | TC-205, TC-211, TC-217, TC-223, TC-229, TC-235, TC-241, TC-247, TC-253, TC-259, TC-265, TC-271, TC-277, TC-283, TC-289, TC-295 |
| R-058 | Frame Rate=120 fps | TC-206, TC-212, TC-218, TC-224, TC-230, TC-236, TC-242, TC-248, TC-254, TC-260, TC-266, TC-272, TC-278, TC-284, TC-290, TC-296 |
| R-071 | Free | TC-118 |
| R-071 | Biz Pro | TC-118 |
| R-072 | Free | TC-119 |
| R-072 | Biz Pro | TC-120 |
| R-073 | Free | TC-108 |
| R-073 | Biz Pro | TC-107 |

### Combinations
All four settings are chosen together for one generation. Sources: 480p (854 × 480) so every Output Resolution is
selectable (R-057); 30 fps for Same as source, 50 and 60 fps; 24 fps for the 2× option (48 fps); 60 fps for 100 and
120 fps (R-059, R-060); 10 s long so both Modes accept it.
- Setting Mode: Standard, Professional
- Setting Enhance Style: HD, Natural
- Setting Output Resolution: Original, 720P, 1080P, 4K
- Setting Frame Rate: Same as source, 2x option, 50 fps, 60 fps, 100 fps, 120 fps

| Combination | Rows |
|---|---|
| Mode=Standard · Enhance Style=HD · Output Resolution=Original · Frame Rate=Same as source | TC-201 |
| Mode=Standard · Enhance Style=HD · Output Resolution=Original · Frame Rate=2x option | TC-202 |
| Mode=Standard · Enhance Style=HD · Output Resolution=Original · Frame Rate=50 fps | TC-203 |
| Mode=Standard · Enhance Style=HD · Output Resolution=Original · Frame Rate=60 fps | TC-204 |
| Mode=Standard · Enhance Style=HD · Output Resolution=Original · Frame Rate=100 fps | TC-205 |
| Mode=Standard · Enhance Style=HD · Output Resolution=Original · Frame Rate=120 fps | TC-206 |
| Mode=Standard · Enhance Style=HD · Output Resolution=720P · Frame Rate=Same as source | TC-207 |
| Mode=Standard · Enhance Style=HD · Output Resolution=720P · Frame Rate=2x option | TC-208 |
| Mode=Standard · Enhance Style=HD · Output Resolution=720P · Frame Rate=50 fps | TC-209 |
| Mode=Standard · Enhance Style=HD · Output Resolution=720P · Frame Rate=60 fps | TC-210 |
| Mode=Standard · Enhance Style=HD · Output Resolution=720P · Frame Rate=100 fps | TC-211 |
| Mode=Standard · Enhance Style=HD · Output Resolution=720P · Frame Rate=120 fps | TC-212 |
| Mode=Standard · Enhance Style=HD · Output Resolution=1080P · Frame Rate=Same as source | TC-213 |
| Mode=Standard · Enhance Style=HD · Output Resolution=1080P · Frame Rate=2x option | TC-214 |
| Mode=Standard · Enhance Style=HD · Output Resolution=1080P · Frame Rate=50 fps | TC-215 |
| Mode=Standard · Enhance Style=HD · Output Resolution=1080P · Frame Rate=60 fps | TC-216 |
| Mode=Standard · Enhance Style=HD · Output Resolution=1080P · Frame Rate=100 fps | TC-217 |
| Mode=Standard · Enhance Style=HD · Output Resolution=1080P · Frame Rate=120 fps | TC-218 |
| Mode=Standard · Enhance Style=HD · Output Resolution=4K · Frame Rate=Same as source | TC-219 |
| Mode=Standard · Enhance Style=HD · Output Resolution=4K · Frame Rate=2x option | TC-220 |
| Mode=Standard · Enhance Style=HD · Output Resolution=4K · Frame Rate=50 fps | TC-221 |
| Mode=Standard · Enhance Style=HD · Output Resolution=4K · Frame Rate=60 fps | TC-222 |
| Mode=Standard · Enhance Style=HD · Output Resolution=4K · Frame Rate=100 fps | TC-223 |
| Mode=Standard · Enhance Style=HD · Output Resolution=4K · Frame Rate=120 fps | TC-224 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=Original · Frame Rate=Same as source | TC-225 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=Original · Frame Rate=2x option | TC-226 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=Original · Frame Rate=50 fps | TC-227 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=Original · Frame Rate=60 fps | TC-228 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=Original · Frame Rate=100 fps | TC-229 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=Original · Frame Rate=120 fps | TC-230 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=720P · Frame Rate=Same as source | TC-231 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=720P · Frame Rate=2x option | TC-232 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=720P · Frame Rate=50 fps | TC-233 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=720P · Frame Rate=60 fps | TC-234 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=720P · Frame Rate=100 fps | TC-235 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=720P · Frame Rate=120 fps | TC-236 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=Same as source | TC-237 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=2x option | TC-238 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=50 fps | TC-239 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=60 fps | TC-240 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=100 fps | TC-241 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=120 fps | TC-242 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=4K · Frame Rate=Same as source | TC-243 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=4K · Frame Rate=2x option | TC-244 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=4K · Frame Rate=50 fps | TC-245 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=4K · Frame Rate=60 fps | TC-246 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=4K · Frame Rate=100 fps | TC-247 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=4K · Frame Rate=120 fps | TC-248 |
| Mode=Professional · Enhance Style=HD · Output Resolution=Original · Frame Rate=Same as source | TC-249 |
| Mode=Professional · Enhance Style=HD · Output Resolution=Original · Frame Rate=2x option | TC-250 |
| Mode=Professional · Enhance Style=HD · Output Resolution=Original · Frame Rate=50 fps | TC-251 |
| Mode=Professional · Enhance Style=HD · Output Resolution=Original · Frame Rate=60 fps | TC-252 |
| Mode=Professional · Enhance Style=HD · Output Resolution=Original · Frame Rate=100 fps | TC-253 |
| Mode=Professional · Enhance Style=HD · Output Resolution=Original · Frame Rate=120 fps | TC-254 |
| Mode=Professional · Enhance Style=HD · Output Resolution=720P · Frame Rate=Same as source | TC-255 |
| Mode=Professional · Enhance Style=HD · Output Resolution=720P · Frame Rate=2x option | TC-256 |
| Mode=Professional · Enhance Style=HD · Output Resolution=720P · Frame Rate=50 fps | TC-257 |
| Mode=Professional · Enhance Style=HD · Output Resolution=720P · Frame Rate=60 fps | TC-258 |
| Mode=Professional · Enhance Style=HD · Output Resolution=720P · Frame Rate=100 fps | TC-259 |
| Mode=Professional · Enhance Style=HD · Output Resolution=720P · Frame Rate=120 fps | TC-260 |
| Mode=Professional · Enhance Style=HD · Output Resolution=1080P · Frame Rate=Same as source | TC-261 |
| Mode=Professional · Enhance Style=HD · Output Resolution=1080P · Frame Rate=2x option | TC-262 |
| Mode=Professional · Enhance Style=HD · Output Resolution=1080P · Frame Rate=50 fps | TC-263 |
| Mode=Professional · Enhance Style=HD · Output Resolution=1080P · Frame Rate=60 fps | TC-264 |
| Mode=Professional · Enhance Style=HD · Output Resolution=1080P · Frame Rate=100 fps | TC-265 |
| Mode=Professional · Enhance Style=HD · Output Resolution=1080P · Frame Rate=120 fps | TC-266 |
| Mode=Professional · Enhance Style=HD · Output Resolution=4K · Frame Rate=Same as source | TC-267 |
| Mode=Professional · Enhance Style=HD · Output Resolution=4K · Frame Rate=2x option | TC-268 |
| Mode=Professional · Enhance Style=HD · Output Resolution=4K · Frame Rate=50 fps | TC-269 |
| Mode=Professional · Enhance Style=HD · Output Resolution=4K · Frame Rate=60 fps | TC-270 |
| Mode=Professional · Enhance Style=HD · Output Resolution=4K · Frame Rate=100 fps | TC-271 |
| Mode=Professional · Enhance Style=HD · Output Resolution=4K · Frame Rate=120 fps | TC-272 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=Original · Frame Rate=Same as source | TC-273 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=Original · Frame Rate=2x option | TC-274 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=Original · Frame Rate=50 fps | TC-275 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=Original · Frame Rate=60 fps | TC-276 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=Original · Frame Rate=100 fps | TC-277 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=Original · Frame Rate=120 fps | TC-278 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=720P · Frame Rate=Same as source | TC-279 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=720P · Frame Rate=2x option | TC-280 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=720P · Frame Rate=50 fps | TC-281 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=720P · Frame Rate=60 fps | TC-282 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=720P · Frame Rate=100 fps | TC-283 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=720P · Frame Rate=120 fps | TC-284 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=Same as source | TC-285 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=2x option | TC-286 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=50 fps | TC-287 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=60 fps | TC-288 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=100 fps | TC-289 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=1080P · Frame Rate=120 fps | TC-290 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=4K · Frame Rate=Same as source | TC-291 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=4K · Frame Rate=2x option | TC-292 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=4K · Frame Rate=50 fps | TC-293 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=4K · Frame Rate=60 fps | TC-294 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=4K · Frame Rate=100 fps | TC-295 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=4K · Frame Rate=120 fps | TC-296 |

### Entry points
No toolbar sheet applies (a website; `product.json` has no `entry_points`); entries are the ones the spec names.
- primary: Navigation bar › AI Video › Video Enhancer → in-room import page (spec 入口, 桌機流程 1). Section `Entry` and every other section except the ones below.
- Launcher › AI Video › Video Enhancer (spec 入口). Section `Entry › Launcher`: TC-121.
- Tool SEO entry page › Choose a file / drop / example (spec 入口, 桌機流程 1). Section `Entry › SEO entry page`: TC-122 – TC-127.
- Another tool's result › Continue Editing › Video Enhancer (spec 影片長度限制, Error Handle; which tools: Q-13). Section `Entry › Continue Editing`: TC-128 – TC-130.
- MyEdit Business Agent chat (spec 跨工具串接; the job runs in the chat, not the tool page). Section `Entry › MyEdit Business Agent`: TC-131 – TC-134.
- Direct tool URL (spec 桌機流程 1): row TC-004 in `Entry`.
- Pricing page lists the tool (spec 跨工具串接 › Pricing page); the spec gives it no link into the tool: TC-118.

### Domain rules
`knowledge.md` of this draft: no entries apply (0 entries for myedit-biz/video-enhancer-v2, web). Knowledge Center
sources used are listed in `knowledge-center.md`.

### Request ledger coverage
Every open table entry of `requests.md` for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-084 (the whole draft: text spec read, no Figma, no MUI, Precondition prefix, Open questions Q-1 – Q-25) |
