# Video Editor: Integrate Video Enhancer V2 — requirements (web)
Spec: kc-video-editor-integrate-video-enhancer-v2-20261229-5f9f3b1.md (the Knowledge Center spec
`myedit/features/video-editor-integrate-video-enhancer-v2.md`, version 5f9f3b1139b8d350846543bb45022cba3d7a1997,
spec_status ready_for_rd, updated 2026-12-28, PM Phoebe Chang, Jira ME-1690; read 2026-12-29).

**The rows wait for the build.** RD started development on 2026-12-29 and the test site https://demo.myedit.online has
no build with this feature yet (KC: Alpha 2027-01-12, planned release 2027-01-28 with v6.1). Every row's Precondition
starts with 「The test site runs a build with this feature (confirmed by QA)」; nothing here has been run.

Tags: [PM:<board>] a block of the spec text in `specs/2026-12-29/extracted/boards/` (s01 Goal … s08 Open questions and
UI strings); [KC:V2] the approved Video Enhancer V2 spec `myedit/features/video-enhancer-v2.md` (ready_for_rd, updated
2026-12-15), which this spec points to for everything it calls 「同 V2」; [KC:credits] the stage credit table
`myedit/credit-actions/videoenhancev2.md` (agrees with the spec's own table); [KB: KP-…] the product's domain knowledge
(`knowledge.md`); [Req: REQ-001] the request ledger. Code-derived Knowledge Center pages (「derived-…」, not confirmed by a
person) set no Expected Result here; where a row needs a value only they give, it is an Open question
(`knowledge-center.md`).
Design: the spec's Figma links (UI design ZB9BpGIGsjikfB5p7sc8ma node 6329-1379, PM Figma 3GnLdOiX9G5NH27l1ltqVr node
7337-2) are not read in this run and not owed; every on-screen text a row expects is the spec's own English, word for
word. The spec marks the red-box and failure-dialog copy as drafts to be checked against existing strings (Q-13).
Platform: web, desktop Chrome at 1440 × 900, signed in on demo with the run's test account. MUI is not part of this draft.

Fixtures (videos on the main track of a Video Editor project; MP4 H.264 unless stated):
FX-A 854 × 480, 30 fps, 20 s · FX-B 1920 × 1080, 30 fps, 20 s · FX-C 854 × 480, 60 fps, 20 s · FX-D 854 × 480, 120 fps,
20 s · FX-E 1280 × 720, 30 fps, 20 s · FX-F 854 × 480, 30 fps, 60 s · FX-G 854 × 480, 30 fps, 9:00 · FX-H 854 × 480,
30 fps, 2:31 (151 s) · FX-I 2:30.5 (150.5 s) · FX-J 8:01 (481 s) · FX-K 8:00.5 (480.5 s) · FX-L 3840 × 2160 · resolution
edges 2560 × 1440, 1440 × 2560, 1390 × 2560, 2562 × 1440, 1440 × 2562, 228 × 128, 224 × 126 · fps edges 1, 29.97, 30, 31,
59.94, 60, 61, 120, 121 fps (854 × 480, 20 s) · an H.265 clip and an AV1 clip · a clip brought in from Video Trimmer's
delete mode with removed sections · a phone portrait video stored landscape with a rotation flag · a photo clip and a
PiP video clip.

## Scope and entry
- R-001 [PM:s01-goal; Req: REQ-001] Enhance is offered only for main-track video clips: photo clips and PiP video clips have no Enhance.
- R-002 [PM:s02-entry] Selecting a main-track video clip shows 「Enhance」 in the top toolbar, whose order is Split, Trim | Enhance, Adjust, Clip Effects, Corner, BG Blur, Fade In, Fade Out, Audio | Delete, with a divider at each 「|」; Clip Effects is there only once Video Effect is live.
- R-003 [PM:s02-entry] The Enhance icon and label use the AI gradient (purple to blue), unlike the other tools' black icons.
- R-004 [PM:s02-entry] The main-track video clip's context menu reads Split, Trim, Enhance, Add Transition, Delete (Enhance after Trim).
- R-005 [PM:s02-entry] Right-clicking the clip on the timeline, clicking the clip's top-right more button and right-clicking it on the canvas open the same menu, and its 「Enhance」 opens the same Enhance panel as the toolbar.
- R-006 [PM:s02-entry] A photo clip shows no 「Enhance」 in the toolbar or its context menu.
- R-007 [PM:s02-entry] A PiP video clip shows no 「Enhance」 in the toolbar or its context menu.
- R-008 [PM:s02-entry] For a clip whose source media is missing, 「Enhance」 is greyed out, as Trim is for such a clip (Q-12).
- R-009 [PM:s02-entry] For a clip that breaks a limit, 「Enhance」 can still be clicked, and the panel explains the reason and the next step (Input limits below).
- R-010 [PM:s02-entry] The first time a main-track video clip is selected, an introduction bubble appears once beside 「Enhance」; Enhance carries no 「New」 tag (Q-8).
- R-011 [PM:s02-entry] After 「Got it」 on the bubble it never appears again.
- R-012 [PM:s02-entry] After Enhance has been opened (without Got it) the bubble never appears again.

## Enhance panel
- R-013 [PM:s03-panel] Clicking Enhance switches the left panel to the Enhance panel as Adjust does: it replaces the current tab content and the Enhance button shows selected (how the panel is left before sending: Q-11).
- R-014 [PM:s03-panel] The panel offers Mode (Standard, Professional), Enhance Style (HD, Natural) and Output Resolution (Original, 720P, 1080P, 4K), and no Frame Rate setting (the output keeps the source frame rate).
- R-015 [PM:s03-panel; KC:V2] Defaults are Standard and HD; Output Resolution defaults as in V2: 1080P, or 4K when the source is 1080p or 1440p.
- R-016 [PM:s03-panel; KC:V2] As in V2, Output Resolution options at or below the source resolution are disabled (480p source: all enabled; 720p: 720P disabled; 1080p and 1440p: 720P and 1080P disabled) and Original is always selectable (Q-1).
- R-017 [PM:s03-panel] Below Enhance the panel shows 「Enhance {clip 秒數} seconds ({每秒點數} credits/sec)」, where the seconds are the clip's length on the timeline rounded up (display format: Q-3).
- R-018 [PM:s03-panel; PM:s07-errors; KB: KP-043] The credits on Enhance equal the per-second rate × the clip's timeline seconds rounded up (min unit 1 second).
- R-019 [PM:s03-panel] The rate depends on Mode, output resolution and the source's frame-rate tier; HD and Natural cost the same.
- R-020 [PM:s03-panel; KC:credits] Rates for a source of 30 fps or less: Standard 720p 1, 1080p 2, 4K 3; Professional 720p 2, 1080p 4, 4K 12 credits per second.
- R-021 [PM:s03-panel; KC:credits] Rates for a source over 30 and up to 60 fps: Standard 720p 1, 1080p 2, 4K 6; Professional 720p 4, 1080p 8, 4K 24 credits per second.
- R-022 [PM:s03-panel; KC:credits] Rates for a source over 60 fps: Standard 720p 1, 1080p 2, 4K 8; Professional 720p 8, 1080p 16, 4K 48 credits per second.
- R-023 [PM:s03-panel] The frame-rate tier follows the source: 30 fps or less → 30 fps tier, 60 fps or less → 60 fps tier, higher → 120 fps tier; a source over 30 fps is charged by its own tier although the editor exports at most 30 fps. Band ends: 1, 29.97, 30 | 31, 59.94, 60 | 61, 120 fps (Q-4).
- R-024 [PM:s03-panel] Output Resolution 「Original」 is charged at the 720p, 1080p or 4K tier the source resolution maps to, as on the Video Enhancer tool page (thresholds: Q-2).
- R-025 [PM:s03-panel] When no rate is found for the settings, no credits show and Enhance cannot be pressed — NOT TESTABLE: every option the panel offers has a rate (R-020 – R-022); listed under Not added.
- R-026 [PM:s03-panel; PM:s06-input] The length used for the price and the limits is the clip's length on the timeline (after trim or split), not the source file's.
- R-027 [PM:s04-processing] Choosing Professional shows a hint that processing takes longer (the English text is not in the spec: Q-5).
- R-028 [PM:s03-panel; PM:s06-input] Only the clip's range on the timeline (after trim) is sent for enhancement, not the whole source file.
- R-029 [PM:s01-goal; PM:s03-panel] What is sent is the original source without the editor's local effects (Corner, BG Blur, Adjust, Fade); the effects are not burned into the enhanced result.
- R-030 [PM:s03-panel; PM:s07-errors] The charge goes to Feature ID VideoEditorEnhanceV2, whose action ids and prices are those of VideoEnhanceV2; the account is charged the quoted credits once.
- R-031 [PM:s03-panel; PM:s06-input] Video Editor exports at most 4K and 30 fps — NOT TESTABLE as part of this feature: the editor's own export rule, given as the reason for the settings; listed under Not added.

## Sending a clip
- R-032 [PM:s04-processing; PM:s07-errors; KB: KP-066, KP-067] Before sending, cloud storage and credits are checked with V2's existing prompts (the project keeps its own copy of the result, which counts toward cloud storage); with storage full the clip is not sent and nothing is charged.
- R-033 [PM:s07-errors] Without enough credits Enhance opens the site-wide insufficient-credits window; nothing is sent or charged.
- R-034 [PM:s04-processing; KB: KP-007] Pressing Enhance shows the upload progress, starting at 0 and never going back.
- R-035 [PM:s04-processing] When the upload completes the panel collapses and the toast 「Enhancing in the background. You can keep editing.」 appears once and disappears by itself after 3 seconds.
- R-036 [PM:s04-processing] That toast and the 「Available after enhancement」 tooltip of a locked button never show at the same time.
- R-037 [PM:s04-processing; PM:s07-errors] Only Enhance charges credits, and the charge is made when the upload completes, not before (Q-6).
- R-038 [PM:s07-errors; KB: KP-041] With the sign-in expired, pressing Enhance asks the user to sign in again and charges nothing.
- R-039 [PM:s07-errors] With the server busy or the queue full at send time, the existing long-task prompt appears, the user can retry, and nothing is charged.
- R-040 [PM:s04-processing; PM:s07-errors] No Cancel is offered for a clip being enhanced.

## While a clip is enhancing
- R-041 [PM:s04-processing] The clip's thumbnail is covered by 「Enhancing…」 with the progress, and the preview keeps playing the original.
- R-042 [PM:s04-processing] The enhancing clip can still be moved to another position.
- R-043 [PM:s04-processing; KB: KP-011, KP-050] In the toolbar Trim, Split, Corner, BG Blur, Adjust, Fade In, Fade Out, Audio, Delete and Enhance are disabled for the enhancing clip (Clip Effects too once Video Effect is live) and do nothing when clicked.
- R-044 [PM:s04-processing] Hovering any of those disabled buttons, Enhance and Delete included, shows the tooltip 「Available after enhancement」.
- R-045 [PM:s04-processing] In the clip's context menu Split, Trim and Delete are greyed out; Enhance is locked as in the toolbar (Q-9); Add Transition stays available.
- R-046 [PM:s04-processing] For the enhancing clip the S key does not split, Delete and Backspace do not delete, and dragging the clip's edges does not trim.
- R-047 [PM:s04-processing] A transition can be added or changed at the enhancing clip's start or end, and it is kept after the replacement.
- R-048 [PM:s04-processing] Other clips, text and music are not affected and can be edited as usual.
- R-049 [PM:s04-processing] Right after sending, Undo and Redo are disabled; after another edit they work again but Undo stops at the sending step; the limit ends when the clip is done (keyboard shortcuts: Q-14).
- R-050 [PM:s04-processing] With several clips enhancing, Undo stops at the sending step of the last-sent clip still enhancing.
- R-051 [PM:s04-processing] Several clips can be enhancing at the same time.
- R-052 [PM:s04-processing] Export while one clip is enhancing opens a dialog titled 「1 clip is still processing」 with 「Exporting now will use the original version of this clip. To include the AI result, wait until it’s done and export again.」; Cancel closes it without exporting; Export exports with the original version of the clip.
- R-053 [PM:s04-processing] With several clips processing the title is 「{count} clips are still processing」 and the text 「Exporting now will use the original versions of these clips. To include the AI results, wait until they’re done and export again.」; count is every clip still processing.
- R-054 [PM:s04-processing] After a reload, or leaving the project and coming back, the clip continues with its progress (not from 0).
- R-055 [PM:s04-processing; KB: KP-025, KP-026] Closing the tab or reloading during the upload first shows the browser's own leave confirmation; leaving anyway means the clip was not sent: nothing is charged, there is no progress to continue and the clip stays the original.
- R-056 [PM:s04-processing] A clip that finishes after the user left is replaced automatically when the project is next opened, as one step that Undo can reverse, with the toast 「Clip enhanced」, or 「{count} clips enhanced」 when several finished.
- R-057 [PM:s04-processing; KB: KP-011] In the editor's left Uploads panel, the info card that More opens on the enhancing clip's source has 「Delete」 disabled, with no tooltip and no dialog; the thumbnail has no delete button.
- R-058 [PM:s04-processing] Deleting the clip's source in the Launcher Uploads page or My Library, before sending, during the upload or while processing, gives no warning; the clip is still enhanced and replaced and the credits are charged as for any success.
- R-059 [PM:s04-processing] After that, going back to the original with Before or Undo shows the existing missing-media state.
- R-060 [PM:s04-processing] PiP, text and stickers placed over the clip keep their current link: they move with the clip.
- R-061 [PM:s04-processing] A shared project and a Create Copy of Project show the original clip; the replacement happens only in the owner's project.
- R-062 [PM:s04-processing] With the same project open in two tabs, the tab opened later wins and shows the progress continuing; the earlier tab shows the top notice 「This project was opened in another tab. Refresh to continue editing.」, which cannot be closed and does not go away by itself.
- R-063 [PM:s04-processing] After that notice the earlier tab cannot edit and does not save until it is refreshed.
- R-064 [PM:s04-processing] AI subtitles made while the clip is enhancing use the original's audio.

## When a clip is done
- R-065 [PM:s05-complete; KB: KP-020] When done the clip's media is replaced by the enhanced version and its position, split, trim, transition, Fade, Corner, BG Blur, Adjust and the text and PiP over it are kept; timeline and preview show the enhanced version.
- R-066 [PM:s05-complete] The local effects are applied again with their settings after the replacement and can still be changed.
- R-067 [PM:s05-complete] Edits made while the clip was enhancing are kept; the replacement comes after them as a step of its own.
- R-068 [PM:s05-complete] The done toast reads 「Clip enhanced」 and has no button.
- R-069 [PM:s05-complete] Several clips done together show 「{count} clips enhanced」.
- R-070 [PM:s05-complete] A clip done while the toast is on screen merges into it: the number goes up by one and the 3-second timer restarts; toasts do not stack.
- R-071 [PM:s05-complete] A failed clip is not counted in the toast; its failure dialog shows as usual.
- R-072 [PM:s05-complete] The done clip keeps a ✦ mark at its top-left; hovering it shows the tooltip 「Enhanced」 in the editor's existing tooltip style, and the mark never expands into text.
- R-073 [PM:s05-complete] When the clip is too short to hold the ✦ it is not shown, like the effect icons at the bottom-right.
- R-074 [PM:s05-complete] AI marks sit at the top-left and the non-AI effect icons (Fade, Video Effect) at the bottom-right; this version has only the 「Enhanced」 mark.
- R-075 [PM:s05-complete] 「Before」 restores the original clip: timeline, preview and export use the original, the ✦ mark is removed, and nothing is charged.
- R-076 [PM:s05-complete] 「After」 switches back to the enhanced version of that step; nothing is charged, and the preview carries no label in either state.
- R-077 [PM:s05-complete] Each Before or After switch is a step that Undo can reverse; after Undo back to an earlier enhanced version, After means that version.
- R-078 [PM:s05-complete] Before always returns to the very original media however many times the clip was enhanced; there is no separate Restore original clip button.
- R-079 [PM:s05-complete; PM:s07-errors] Pressing Enhance again after changing a setting charges again, and the button makes the new charge clear (wording: Q-7).
- R-080 [PM:s05-complete] Each enhancement starts from the original source and its result replaces the previous enhanced version; results are not stacked.
- R-081 [PM:s05-complete] Undo after a second enhancement returns to the previous enhanced version and Redo applies the new one again, at no charge.
- R-082 [PM:s05-complete; PM:s07-errors] Undo after a first enhancement returns to the original and Redo applies the enhanced version again, at no charge.
- R-083 [PM:s05-complete] When a clip finishes right after the user pressed Undo, the replacement counts as a new edit and the steps that Redo could restore are cleared.
- R-084 [PM:s05-complete] Splitting an enhanced clip keeps the enhanced media in both parts, with no new charge.
- R-085 [PM:s05-complete; PM:s06-input] An enhanced clip's trim can only be shortened: dragging an edge outward stops at the enhanced range, with no dialog.
- R-086 [PM:s05-complete; PM:s06-input; KB: KP-032, KP-034] Each result is saved twice by itself: as the clip's media in the project and in My Creations › 「Video Enhancer」 (also shown in Recent Creations); it is not added to My Uploads.
- R-087 [PM:s05-complete; PM:s04-processing] The project's copy of the result counts toward the user's cloud storage.
- R-088 [PM:s05-complete] Deleting the result in My Creations removes only that copy: the clip still plays and exports with no missing-media state, Undo / Redo and Before / After still work, and nothing is charged or refunded.
- R-089 [PM:s05-complete] When the clip is done a notification email is sent with V2's copy, linking to Projects › Video, not to the project.
- R-113 [KB: KP-013, KP-069] A portrait phone video stored with a rotation flag keeps its upright orientation after it is enhanced and replaced.
- R-114 [KB: KP-031, KP-035, KP-068] After a reload of the project the enhanced clip, its ✦ mark and Before / After are still there.
- R-115 [KB: KP-008] Every sent clip ends replaced or with a failure dialog; it never stays 「Enhancing…」.

## Emails
- R-090 [PM:s05-complete] The success email, sent after the clip is replaced, has the title 「Your Video Enhancer result is ready!」, the text 「Hey {first name}, Your Video Enhancer has been generated successfully. Click the button below to view the results and start using your video.」 and the button 「Access Your Video Enhancer」.
- R-091 [PM:s05-complete] The button links to https://myedit.online/en/cloud/project/video (Projects › Video tab) (Q-10).
- R-092 [PM:s05-complete] The failure email, sent after a failure and its refund, has the title 「Your Video Enhancer result failed to generate.」, the text 「Hi {first name}, Your Video Enhancer could not be generated. This may be due to content that violates our policy, or temporary server issues. To view more details, click the profile icon in the upper-right corner of the top navigation bar, select "My Projects", and navigate to the Video tab.」 and no button.
- R-093 [PM:s03-panel; PM:s05-complete] The emails are configured on Feature ID VideoEditorEnhanceV2, apart from the tool page's — NOT TESTABLE: server configuration; its visible part (the Projects › Video link) is R-091.

## Input limits
- R-094 [PM:s06-input] Limits are checked on the clip as it is on the timeline (after trim), before sending, and nothing is charged for a blocked clip.
- R-095 [PM:s06-input; KB: KP-001, KP-002] With Professional and a clip over 2:30 but not over 8:00, a red box under Mode reads 「Professional mode supports videos up to 2:30. This clip is longer, so switch to Standard or shorten the clip to enhance it.」; Enhance is disabled; there is no switch button and Mode is not switched automatically.
- R-096 [PM:s06-input; KB: KP-002] With a clip over 8:00 a red box above Enhance reads 「Enhance supports videos up to 8 minutes. Trim or split this clip to continue.」; Enhance is disabled and there is no button.
- R-097 [PM:s06-input] For a clip over a length limit the toolbar's Enhance still opens the panel.
- R-098 [PM:s06-input] After the user trims or splits the clip with the toolbar and selects a part within the limit, the panel enables Enhance again by itself.
- R-099 [PM:s06-input] Length limits allow 0.5 s more, as on the V2 tool page: 2:30.5 passes for Professional and 8:00.5 for Standard; longer is blocked.
- R-100 [PM:s06-input; KB: KP-002, KP-006] A clip larger than 2560 × 1440 (1440 × 2560 for vertical) shows the red box 「Enhance supports videos up to 2560 × 1440 (or 1440 × 2560 for vertical videos). This clip is larger, so it can’t be enhanced. Try a lower-resolution version of this clip.」 and Enhance is disabled; 2560 × 1440, 1440 × 2560 and 1390 × 2560 can be enhanced.
- R-101 [PM:s06-input; KB: KP-006] A clip whose shorter side is under 128 px shows 「This clip is below the minimum resolution (shorter side of 128 px).」 and Enhance is disabled; a shorter side of 128 px can be enhanced.
- R-102 [PM:s06-input; KB: KP-006] An AV1 clip shows 「This clip uses an unsupported video codec.」 and Enhance is disabled; H.264 and H.265 clips can be enhanced.
- R-103 [PM:s06-input; KB: KP-006] A clip over 120 fps shows 「This clip exceeds the supported frame rate (120 fps).」 and Enhance is disabled; a 120 fps clip can be enhanced.
- R-104 [PM:s06-input; KB: KP-006] A clip whose frame rate cannot be read shows 「This clip is missing required information, such as the frame rate.」 and Enhance is disabled.
- R-105 [PM:s06-input] A clip not in MP4 or MOV cannot occur — NOT TESTABLE: the main track takes only MP4 and MOV; listed under Not added.
- R-106 [PM:s06-input] A clip brought in from Video Trimmer's delete mode with removed sections shows 「This clip has removed sections. Open Trim and apply your changes, then try again.」 and Enhance is disabled; after applying in the Trim dialog it becomes a normal clip that can be enhanced.

## Failures
- R-107 [PM:s07-errors; KB: KP-010] A failure after processing shows a dialog titled 「Video Enhancement Failed」, puts no mark on the clip, keeps the original clip and refunds the credits; the panel can still be used.
- R-108 [PM:s07-errors] General error (ERROR, VOL_GENERAL_ERROR, INIT and any reason not listed): 「The video enhancement did not complete successfully. Please try again. Your credits have been refunded.」 with Cancel and Retry.
- R-109 [PM:s07-errors] SERVICE_UNAVAILABLE: 「Our servers are busy right now. Please try again in a few minutes. Your credits have been refunded.」 with OK.
- R-110 [PM:s07-errors] VOL_POLLING_TIMEOUT: 「Enhancing this clip took longer than expected. Try again, or use a shorter clip or Standard mode. Your credits have been refunded.」 with Cancel and Retry.
- R-111 [PM:s07-errors] MODERATION_ERROR or PRIVACY_SENSITIVE_CONTENT: 「We couldn’t enhance this clip because its content may violate our Terms of Service. Your credits have been refunded.」 with OK.
- R-112 [PM:s07-errors] A failure that happened after the user left shows on return: 「The video enhancement from your previous session did not complete successfully. Please try again. Your credits have been refunded.」 with Cancel and Retry.
- R-116 [PM:s07-errors] Retry sends the clip again with the same settings and charges again.
- R-117 [PM:s07-errors] There are no plan differences: every plan pays credits at the same rates.

## Balance
- R-118 [KB: KP-039, KP-040] With enough credits no insufficient-credits window appears, and the balance shown in the editor reflects a charge or a refund without a reload.

## Open questions
- Q-1 [R-016] The spec says Output Resolution is 「同 V2 全開」 (all four options, as in V2) but not whether V2's rule that disables options at or below the source applies in the editor. Assumption: the V2 rule applies (TC-013, TC-014, TC-015, TC-016).
- Q-2 [R-024] The spec says Original maps the source resolution to the 720p / 1080p / 4K tier 「as on the tool page」, but neither it nor the V2 spec gives the thresholds; only a code-derived page does (shorter side ≤ 720 → 720p, ≤ 1080 → 1080p, else 4K). Assumption: those thresholds (TC-019, TC-023, TC-027, TC-031, TC-045).
- Q-3 [R-017] The price line template is 「Enhance {clip 秒數} seconds ({每秒點數} credits/sec)」; the spec does not say whether the seconds show as a whole number or with two decimals (V2's tool page shows 「20.00」), nor whether 1 credit reads 「credits/sec」 or 「credit/sec」. Assumption: the number equals the rounded-up seconds and the rate; the decimals and the singular are recorded, not failed (TC-019 – TC-034, TC-046).
- Q-4 [R-023] 「30 fps 以下 / 60 fps 以下」: the spec does not say whether the tier uses the actual or the rounded frame rate (a 30.4 fps source). Assumption: the actual value, so 29.97 and 30 are the 30 fps tier and 31 the 60 fps tier (TC-040, TC-041).
- Q-5 [R-027] The spec says choosing Professional shows a hint that it takes longer (「需要較長時間」) but gives no English text. Assumption: a hint appears; its text is recorded for PM (TC-017).
- Q-6 [R-037, R-055] The spec says the charge is made when the upload completes and that leaving during the upload charges nothing (RD 2026-11-12); the RD answer #dfed049fda18 attached to the spec (2026-11-19, newer) says V2 deducts before the upload and refunds within 3–6 hours when the upload is stopped. Assumption: the spec (no deduction before the upload completes) (TC-068, TC-091).
- Q-7 [R-079] 「按鈕要寫清楚」: the spec gives no wording for Enhance when a clip is enhanced again, and does not say whether Enhance stays disabled after a clip is done until a setting changes (as on V2's tool page). Assumption: after a setting change Enhance shows the new price and charges it; the wording and the disabled state are recorded for PM (TC-118).
- Q-8 [R-010] The first-use bubble's text is not in the spec, and 「首次」 is not said to be per account or per browser. Assumption: per account; the text is recorded (TC-001, TC-002, TC-003).
- Q-9 [R-045] During processing the spec lists Split, Trim and Delete as greyed in the context menu and says the menu is locked 「like the toolbar」, but does not name the menu's 「Enhance」. Assumption: it is greyed too (TC-079).
- Q-10 [R-091] The email link is given as the production address https://myedit.online/en/cloud/project/video; for a demo account the host may be demo. Assumption: the path /en/cloud/project/video is checked and the host is recorded (TC-129).
- Q-11 [R-013] The spec says how the panel opens and that it collapses after the upload, but not how the user leaves it before sending (another tool, clicking Enhance again, selecting another clip). Assumption: as Adjust; the row records each way (TC-018).
- Q-12 [R-008] 「Enhance 反灰」 for a missing-media clip is stated for the toolbar button; the context menu is not named. Assumption: greyed in both (TC-011).
- Q-13 [R-095, R-096, R-100 – R-104, R-106, R-108 – R-112] The spec marks the red-box and failure-dialog English as drafts to be checked against existing strings before they are final. Assumption: the rows expect the draft text word for word until PM gives the final strings (TC-051, TC-054, TC-058, TC-060, TC-061, TC-062, TC-063, TC-064, TC-065, TC-131, TC-134, TC-135, TC-136, TC-137).
- Q-14 [R-049] Undo and Redo are said to be disabled right after sending; the keyboard shortcuts (Ctrl+Z, Ctrl+Y / Ctrl+Shift+Z) are not named. Assumption: they cannot go past the sending step either (TC-083).

## Added 2026-12-29 — coverage passes and standing inputs

### Job states

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Clip enhance (first) | TC-067, TC-075 | TC-103, TC-106 | TC-131 | TC-132 | TC-133 | n/a (spec silent: one clip is one job; several clips are separate jobs, TC-094) | n/a (no Cancel, TC-074) | TC-089, TC-090, TC-091, TC-093 | TC-112 | TC-106, TC-129 |
| Enhance again | TC-118 | TC-119, TC-120 | n/a (spec silent: same dialogs as the first job, TC-131) | n/a (spec silent beyond R-116, TC-132) | n/a (spec silent) | n/a (spec silent) | n/a (no Cancel, TC-074) | n/a (spec silent: same as the first job) | n/a (spec silent) | TC-118 |

### Error classes

| Job | General error | SERVICE_UNAVAILABLE | VOL_POLLING_TIMEOUT | Moderation | Failed after leaving | Send: sign-in expired | Send: server busy | Send: credits | Send: storage full |
|---|---|---|---|---|---|---|---|---|---|
| Clip enhance | TC-131 | TC-134 | TC-135 | TC-136 | TC-137 | TC-072 | TC-073 | TC-070 | TC-071 |

### Exit × stage

| Stage | Reload | Close the tab or leave the project, then return | Open the project in a second tab |
|---|---|---|---|
| Panel open, nothing sent | n/a (spec silent: nothing sent yet) | n/a (spec silent: nothing sent yet) | n/a (spec silent for this stage) |
| Uploading | TC-091 | TC-092 | n/a (spec silent for this stage) |
| Processing | TC-089 | TC-090, TC-093 | TC-100, TC-101 |
| Done | TC-111 | TC-093 | n/a (spec silent for this stage) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-028 | Only the timeline range is sent | The result downloaded from My Creations is as long as the trimmed range | TC-126 |
| R-029 | The source is sent without local effects | After the replacement, turning an effect off shows the enhanced clip without it | TC-104 |
| R-030 | Charged on Feature ID VideoEditorEnhanceV2 at VideoEnhanceV2 prices | The credit ledger shows one charge equal to the quoted credits | TC-069 |
| R-032 | Storage and credits are checked before sending | The storage prompt on a full account; nothing charged | TC-071 |
| R-033 | Nothing is sent or charged without enough credits | No upload progress after the window; balance and credit ledger unchanged | TC-070 |
| R-034 | Progress of the upload | Screen recording of the progress from 0 | TC-067 |
| R-035 | The panel collapses when the upload completes | Screen recording; toast timing | TC-067 |
| R-037 | Charge only when the upload completes | Balance watched during and after the upload | TC-068, TC-091 |
| R-039 | Server busy at send time | Needs a failure fixture | TC-073 |
| R-055 | Leaving during the upload means not sent | Balance and clip after the browser's leave confirmation | TC-091 |
| R-057 | Source protected in the Uploads panel | The info card's Delete is disabled | TC-095 |
| R-058 | Deleting the source in Launcher Uploads does not stop the job | The clip is replaced and charged | TC-096, TC-098 |
| R-080 | Each enhancement starts from the original source | Not visible in the app beyond Before returning the very original | TC-119 |
| R-086 | Result saved twice, not added to My Uploads | My Creations, Recent Creations and the Uploads lists | TC-125 |
| R-087 | The project copy counts toward cloud storage | The cloud storage meter before and after | TC-127 |
| R-089 | A notification email is sent when the clip is done | The test account's mailbox | TC-129 |
| R-092 | Failure email sent after the refund | Needs a failure fixture and the mailbox | TC-130 |
| R-116 | Retry sends again and charges again | Needs a failure fixture | TC-132 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-014 | Mode=Standard | TC-019, TC-020, TC-021, TC-022 |
| R-014 | Mode=Professional | TC-027, TC-028, TC-029, TC-030 |
| R-014 | Enhance Style=HD | TC-019, TC-027 |
| R-014 | Enhance Style=Natural | TC-023, TC-031 |
| R-014 | Output Resolution=Original | TC-019, TC-023, TC-027, TC-031 |
| R-014 | Output Resolution=720P | TC-020, TC-024, TC-028, TC-032 |
| R-014 | Output Resolution=1080P | TC-021, TC-025, TC-029, TC-033 |
| R-014 | Output Resolution=4K | TC-022, TC-026, TC-030, TC-034 |
| R-023 | source tier 30 fps (1, 29.97, 30 fps) | TC-039, TC-040 |
| R-023 | source tier 60 fps (31, 59.94, 60 fps) | TC-035, TC-036, TC-041, TC-042 |
| R-023 | source tier 120 fps (61, 120 fps) | TC-037, TC-038, TC-043, TC-044 |
| R-005 | entry: timeline right-click | TC-006 |
| R-005 | entry: clip more button | TC-007 |
| R-005 | entry: canvas right-click | TC-008, TC-139 |
| R-016 | source 480p, 720p, 1080p, 1440p | TC-013, TC-015, TC-014, TC-016 |
| R-052 | one clip processing / several | TC-086, TC-088 |

### Combinations
- Setting Mode: Standard, Professional
- Setting Enhance Style: HD, Natural
- Setting Output Resolution: Original, 720P, 1080P, 4K

| Combination | Rows |
|---|---|
| Mode=Standard · Enhance Style=HD · Output Resolution=Original | TC-019 |
| Mode=Standard · Enhance Style=HD · Output Resolution=720P | TC-020 |
| Mode=Standard · Enhance Style=HD · Output Resolution=1080P | TC-021 |
| Mode=Standard · Enhance Style=HD · Output Resolution=4K | TC-022 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=Original | TC-023 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=720P | TC-024 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=1080P | TC-025 |
| Mode=Standard · Enhance Style=Natural · Output Resolution=4K | TC-026 |
| Mode=Professional · Enhance Style=HD · Output Resolution=Original | TC-027 |
| Mode=Professional · Enhance Style=HD · Output Resolution=720P | TC-028 |
| Mode=Professional · Enhance Style=HD · Output Resolution=1080P | TC-029 |
| Mode=Professional · Enhance Style=HD · Output Resolution=4K | TC-030 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=Original | TC-031 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=720P | TC-032 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=1080P | TC-033 |
| Mode=Professional · Enhance Style=Natural · Output Resolution=4K | TC-034 |

### Entry points

| Entry | Section | Rows |
|---|---|---|
| Top toolbar 「Enhance」 (primary: the full table runs from it) | all sections | TC-012 and the rest |
| Context menu, timeline right-click | Scope and entry | TC-006 |
| Context menu, clip more button | Scope and entry | TC-007 |
| Context menu, canvas right-click (landing, main action once) | Scope and entry; Entry: context menu | TC-008, TC-139 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-001 | R-095 (switching Mode changes the length limit shown) |
| KP-002 | R-095, R-096, R-100 |
| KP-003 | n/a (no prompt) |
| KP-004 | n/a (no numeric field) |
| KP-005 | n/a (no stepper) |
| KP-006 | R-100, R-101, R-102, R-103, R-104 |
| KP-007 | R-034 |
| KP-008 | R-115 |
| KP-009 | n/a (no Cancel, R-040) |
| KP-010 | R-107 |
| KP-011 | R-043, R-057 |
| KP-012 | n/a (the feature has no download step) |
| KP-013 | R-113 |
| KP-014 | n/a (no download step) |
| KP-015 | n/a (no audio switch) |
| KP-016 | n/a (no duration choice; the range rule is R-028) |
| KP-017 | n/a (export is the editor's own; only the processing dialog is in scope, R-052) |
| KP-018 | n/a (selection is not changed by the feature) |
| KP-019 | n/a (playhead linking is not changed by the feature) |
| KP-020 | R-065 |
| KP-021 | n/a (no text editing) |
| KP-022 | n/a (no project hand-over) |
| KP-023 | n/a (playback is not changed by the feature) |
| KP-024 | n/a (no multi-step flow) |
| KP-025 | R-055 |
| KP-026 | R-055 |
| KP-027 | n/a (the spec gives no leave warning for the editor itself) |
| KP-028 | n/a (desktop 1440 × 900 only in this draft) |
| KP-029 | n/a (no preview playback rule in the spec) |
| KP-030 | n/a (no template) |
| KP-031 | R-114 |
| KP-032 | R-086 |
| KP-033 | n/a (no save button) |
| KP-034 | R-086 |
| KP-035 | R-114 |
| KP-036 | n/a (images only) |
| KP-037 | n/a (no model name) |
| KP-039 | R-118 |
| KP-040 | R-118 |
| KP-041 | R-038 |
| KP-042 | n/a (no trial) |
| KP-043 | R-018 |
| KP-044 | R-005 |
| KP-045 | n/a (no menu or launcher listing) |
| KP-046 | n/a (no access-limited route) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | n/a (not an Agent skill in this spec) |
| KP-050 | R-043 |
| KP-051 | n/a (no menu group) |
| KP-052 | n/a (desktop 1440 × 900 only in this draft) |
| KP-053 | n/a (no floating control stated) |
| KP-054 | n/a (the spec does not set a theme for Video Editor) |
| KP-055 | n/a (same) |
| KP-056 | R-043 (disabled buttons read as disabled) |
| KP-057 | n/a (no theme change) |
| KP-058 | n/a (control type of the settings not stated; Figma not read) |
| KP-059 | n/a (no category chips) |
| KP-060 | n/a (no timecode shown by the feature) |
| KP-061 | n/a (MUI not part of this draft) |
| KP-062 | n/a (MUI not part of this draft) |
| KP-063 | n/a (MUI not part of this draft) |
| KP-064 | n/a (desktop Chrome only) |
| KP-066 | R-032 |
| KP-067 | R-032 |
| KP-068 | R-114 |
| KP-069 | R-113 |
| KP-070 | n/a (no download name rule) |
| KP-071 | n/a (an editor feature, not a new tool) |
| KP-072 | n/a (same) |
| KP-073 | n/a (no Pricing change stated) |
| KP-074 | n/a (no new route) |
| KP-075 | n/a (no tool card) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-118 (the whole draft) |
