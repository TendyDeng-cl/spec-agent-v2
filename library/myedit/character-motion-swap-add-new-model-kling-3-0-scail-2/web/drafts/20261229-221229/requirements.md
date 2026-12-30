# Character Motion Swap: Add new model Kling 3.0 Motion Control, SCAIL-2 — requirements (web)
Spec: kc-character-motion-swap-add-new-model-kling-3-0-scail-2-20261229-615ce0e.md, the exact text of the Knowledge
Center spec `myedit/features/character-motion-swap-add-new-model-kling-3-0-scail-2.md` (PM Erin Chiu, `ready_for_rd`,
updated 2026-12-29, version token 615ce0ec5fa83ba238791962bd0f31be3769c295, Jira ME-1350, release v6.1 planned for
2027-01-28), read on cl-knowledge-center-myedit on 2026-12-29. Board text: `specs/2026-12-29/extracted/boards/kc-spec.md`.

**The rows wait for the build.** RD started development on 2026-12-29 and the test site
(https://demo.myedit.online) has no build with this feature yet. Every row's Precondition begins 「The test site runs a
build with this feature (confirmed by QA)」; until QA confirms such a build, no row can run.

Tags: [KC: <spec heading › row>] the spec; [KC#<id>] one of its answered questions; [KB: KP-…] product domain
knowledge. The spec's Figma links (PM Spec 1041-213, User Flow 1042-1460, 「Add 3rd party models」 1004-13165) are not
read in this analysis, so every on-screen string a row expects is quoted from the spec text only (Q-13).
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. 「Phone-width window」 means the page held at
375 × 812 with a CDP device-metrics override (a narrow desktop window, not a phone user agent), as in the product's
earlier web tables; the spec's Mobile rules are checked there.
Scope: what this spec changes (model menu, mode availability, Select resolution, per-model limits, Output Format).
Upload, generation and Recent Gen are kept as they are today (spec › 維持現行與範圍外); the rows touch them only where
a model changes them. MUI is not part of this draft.

## Select model menu (desktop)
- R-001 [KC: Select model 選單 › PC 位置] On desktop, 「Select model」 is the first item of the left panel, above 「Upload your character photo」, with a NEW badge beside the title.
- R-002 [KC: Select model 選單 › 選單框] The model menu box shows the selected model's logo and name (Q-5).
- R-003 [KC: Select model 選單 › 預設] Entering the tool (other than from a template) selects 「Kling 3.0 Motion Control」 (Q-10).
- R-004 [KC: Select model 選單 › PC; KB: KP-051, KP-058] Clicking the menu box opens the menu below the box, without covering it; the selected item carries a check mark.
- R-005 [KC: 支援模型; Select model 選單 › 選單項目] The menu lists, in this order, each item with its model logo, UI Naming and Description: 「Kling 3.0 Motion Control」 / 「Keep characters and clothing details perfectly stable through complex motion.」; 「SCAIL-2」 / 「Keeps character identity stable while transferring complex motion with high temporal coherence.」; 「Wan 2.2 Animate」 / 「Features realistic expression mimicking and seamless environment blending.」 (logos: Q-5).
- R-006 [KC: 支援模型] The 「Kling 3.0 Motion Control」 and 「SCAIL-2」 items carry NEW; 「Wan 2.2 Animate」 has no NEW (Q-14).
- R-007 [KC: Select model 選單 › 分組] Desktop and mobile show no 「FEATURED」 or 「MORE MODELS」 group titles; the three models are listed in one group.
- R-008 [KC: Select model 選單 › PC：選好後; KB: KP-001] Picking a model closes the menu and the menu box shows the picked model.

## Mode availability
- R-009 [KC: 模式可用性 › 選 Kling 3.0 Motion Control; KB: KP-050, KP-056] With 「Kling 3.0 Motion Control」 only 「Keep the photo background」 can be used: the 「Keep the video background」 card stays shown, looks disabled and does nothing when clicked.
- R-010 [KC: 模式可用性 › 已選 Keep the video background 時改選 Kling] With 「Keep the video background」 selected, picking 「Kling 3.0 Motion Control」 switches the mode to 「Keep the photo background」.
- R-011 [KC: 模式可用性 › PC：滑鼠停在 Disabled 卡片] On desktop, hovering the disabled card shows 「Not available with the current model. Try another model to use this mode.」
- R-012 [KC: 模式可用性 › Mobile：點 Disabled 卡片 (PM 2026-12-14)] On a phone-width window, tapping the disabled card shows a tooltip with the same text as R-011 (how it closes: Q-6).
- R-013 [KC: 支援模型 › 可用模式] With 「SCAIL-2」 or 「Wan 2.2 Animate」 both modes can be selected.
- R-014 [KC: 模式可用性 › 模式名稱與說明文案] The mode cards keep their current names (「Keep the photo background」, 「Keep the video background」) and descriptions.

## Select resolution
- R-015 [KC: Select resolution › 顯示條件] 「Select resolution」 shows only with 「Kling 3.0 Motion Control」; it is not shown with 「SCAIL-2」 or 「Wan 2.2 Animate」.
- R-016 [KC: Select resolution › 位置] Desktop: 「Select resolution」 sits in the left panel below 「Choose a Mode」 and above Generate. Mobile: inside the 「Select model」 settings panel, below the model menu box.
- R-017 [KC: Select resolution › 文案] The title is 「Select resolution」 with the options 「720p」 and 「1080p」 side by side.
- R-018 [KC: Select resolution › 預設] 「720p」 is selected by default.
- R-019 [KC: Select resolution › 切換模型] Picking 「SCAIL-2」 or 「Wan 2.2 Animate」 hides it; going back to 「Kling 3.0 Motion Control」 resets it to 「720p」.
- R-020 [KC: Select resolution › 點數; 維持現行與範圍外 › 扣點費率; KB: KP-039, KP-043] The credit rate per model and resolution and the credit line by Generate follow the MX spec, which is not part of this spec set (Q-1).

## Per-model limits on choosing a file
- R-021 [KC: 超出限制時的處理 › 上傳時; KB: KP-001, KP-002, KP-006] A chosen photo or video is checked against the model selected at that moment; a file over that model's limit is not accepted and the existing error dialog shows, its text giving that model's limit.
- R-022 [KC: 各模型上傳限制; Kling 3.0 Motion Control 的錯誤文案 › 影片太短] Kling 3.0 Motion Control: a reference video shorter than 3 seconds shows 「Video Too Short」 / 「Your video must be at least 3 seconds long. Please choose a longer video.」 and is not accepted; a 3-second video is accepted (Q-11).
- R-023 [KC: 各模型上傳限制 › 參考影片最短長度] SCAIL-2 and Wan 2.2 Animate keep the current 2-second minimum: a video under 2 seconds is refused with the existing dialog giving 2 seconds (Q-8); a 2.5-second video is accepted.
- R-024 [KC: 各模型上傳限制 › 參考影片最長長度; 超出限制時的處理 › 影片超過 30 秒] All three models: the reference video maximum is 30 seconds; a longer video is handled as today and can be cut in Video Trimmer.
- R-025 [KC: 各模型上傳限制; 錯誤文案 › 影片太大] Kling 3.0 Motion Control: a reference video over 100 MB shows 「File Size Too Large」 / 「This video exceeds the 100 MB file size limit. Please choose a smaller video.」 and is not accepted; a video under 100 MB is accepted (Q-11).
- R-026 [KC: 各模型上傳限制 › 參考影片檔案大小上限] SCAIL-2 and Wan 2.2 Animate keep the current 200 MB limit: a 150 MB video is accepted; a video over 200 MB is refused with the existing dialog giving 200 MB (Q-8).
- R-027 [KC: 各模型上傳限制; 錯誤文案 › 影片任一邊小於 340px] Kling 3.0 Motion Control: a reference video with a side under 340 px shows 「Video Resolution Not Supported」 / 「This video is below the minimum supported resolution (shortest side at least 340px). Try choosing another video.」 and is not accepted; a 340 px side is accepted (Q-11).
- R-028 [KC: 各模型上傳限制; 錯誤文案 › 影片任一邊大於 3850px] Kling 3.0 Motion Control: a reference video with a side over 3850 px shows 「Video Resolution Not Supported」 / 「This video exceeds the supported resolution limit (longest side up to 3850px). Try choosing another video.」 and is not accepted; a 3850 px side is accepted (Q-11).
- R-029 [KC: 各模型上傳限制 › 參考影片每邊尺寸 (現行沿用現行限制); #c206b3c109f9] SCAIL-2 and Wan 2.2 Animate keep the current video size limits, so videos Kling 3.0 Motion Control refuses for their sides (338 px, 3860 px) are accepted (Q-2).
- R-030 [KC: 各模型上傳限制; 錯誤文案 › 照片長寬比不符] Kling 3.0 Motion Control: a photo outside 1:2.5 ~ 2.5:1 shows 「Unsupported Aspect Ratio」 / 「Supported aspect ratios for this model: 1:2.5 ~ 2.5:1. Try choosing another photo.」 and is not accepted; 2.5:1 and 1:2.5 photos are accepted (Q-11).
- R-031 [KC: 各模型上傳限制 › 照片長寬比 (現行長寬比上限 3)] SCAIL-2 and Wan 2.2 Animate keep the current aspect ratio limit of 3: a 2.8:1 photo is accepted; a photo beyond 3:1 is refused with the existing dialog giving that limit (Q-8).
- R-032 [KC: 各模型上傳限制 › 照片短邊] All three models: a photo whose shorter side is under 200 px is refused with the existing dialog (Q-8); 200 px is accepted.
- R-033 [KC: 各模型上傳限制 › 照片短邊 (PM 2026-12-29)] Kling 3.0 Motion Control: a photo whose shorter side is 200 – 299 px is accepted with no message (the system enlarges it) and the video can be generated with it.
- R-034 [KC: 超出限制時的處理 › Video Trimmer 剪完的最短長度; KB: KP-004] In Video Trimmer the shortest clip is 3 seconds with Kling 3.0 Motion Control and 2 seconds with SCAIL-2 and Wan 2.2 Animate.

## Switching to Kling 3.0 Motion Control with files in place
- R-035 [KC: 超出限制時的處理 › 已有素材時改選 Kling] Picking 「Kling 3.0 Motion Control」 keeps the photo and video already in place.
- R-036 [KC: 已有素材時改選 Kling; 錯誤文案 › 影片太短 (換模型後的紅字); KB: KP-001] A video under 3 seconds shows 「Minimum supported video duration: 3 seconds」 in red under the video's area and Generate is disabled.
- R-037 [KC: 已有素材時改選 Kling; 錯誤文案 › 影片太大] A video over 100 MB shows 「The currently selected model supports videos up to 100 MB. Try choosing another video.」 in red under the video's area and Generate is disabled.
- R-038 [KC: 已有素材時改選 Kling; 錯誤文案 › 影片任一邊小於 340px] A video with a side under 340 px shows 「The currently selected model requires a shortest side of at least 340px. Try choosing another video.」 in red under the video's area and Generate is disabled.
- R-039 [KC: 已有素材時改選 Kling; 錯誤文案 › 影片任一邊大於 3850px] A video with a side over 3850 px shows 「The currently selected model supports a longest side up to 3850px. Try choosing another video.」 in red under the video's area and Generate is disabled.
- R-040 [KC: 已有素材時改選 Kling; 錯誤文案 › 照片長寬比不符] A photo outside 1:2.5 ~ 2.5:1 shows 「The currently selected model supports image aspect ratios 1:2.5 ~ 2.5:1. Try choosing another photo.」 in red under the photo's area and Generate is disabled.
- R-041 [KC: 已有素材時改選 Kling (換素材或換模型就恢復)] Replacing the file with one inside the limits, or picking 「SCAIL-2」 or 「Wan 2.2 Animate」, removes the red text and enables Generate.
- R-042 [KC: 已有素材時改選 Kling (從範本帶入的參考影片也一樣)] A template's reference video that breaks a Kling 3.0 Motion Control limit gets the same red text and disabled Generate when 「Kling 3.0 Motion Control」 is picked.
- R-043 [KC: 超出限制時的處理 › 從其他工具帶入素材] A file brought in from another tool passes that tool's own check with the current limits; once in the tool, breaking a Kling 3.0 Motion Control limit gives the red text and disabled Generate of R-036 – R-040.
- R-044 [KC: 超出限制時的處理 › Mobile：改選 Kling 後] On a phone-width window, after picking 「Kling 3.0 Motion Control」 the settings panel stays open; once it is closed the red text is seen under the file's area and Generate in the bottom fixed area is disabled.
- R-045 [KC: 各模型上傳限制 › 照片短邊] A photo with a 200 – 299 px shorter side, in place under 「SCAIL-2」, shows no red text after picking 「Kling 3.0 Motion Control」, and Generate stays enabled (no red text for it is stated).
- R-061 [Q-7] A video breaking two Kling 3.0 Motion Control limits at once (under 3 seconds and a side under 340 px): which red text shows is not stated (Q-7).

## Mobile layout (phone-width window)
- R-046 [KC: Select model 選單 › Mobile 位置; KB: KP-052] The bottom fixed area's top row, above 「Choose a Mode」, holds 「Select model」 with a NEW badge on the left and the model menu on the right; the photo and video areas stay in the scrollable area above.
- R-047 [KC: Select model 選單 › Mobile：設定面板] Tapping the bottom model menu opens a settings panel from the bottom titled 「Select model」 holding the model menu box, plus 「Select resolution」 when 「Kling 3.0 Motion Control」 is selected.
- R-048 [KC: Select model 選單 › Mobile：設定面板] The settings panel closes with the X at its top right and with a tap on the dark area outside it.
- R-049 [KC: Select model 選單 › Mobile：模型清單] Tapping the model menu box in the panel slides up the model list from the bottom, titled 「Select model」.
- R-050 [KC: Select model 選單 › Mobile：選好模型後] Picking 「Kling 3.0 Motion Control」 closes the list and stays on the settings panel, where 「Select resolution」 can be set; the user closes the panel.
- R-051 [KC: Select model 選單 › Mobile：選好模型後] Picking 「SCAIL-2」 or 「Wan 2.2 Animate」 closes the list and the settings panel together and returns to the main screen; the bottom model menu shows the picked model.
- R-052 [Q-15] How the mobile model list closes without a pick is not stated (Q-15).
- R-060 [KB: KP-028] The picked model, mode and resolution stay when the window crosses between the desktop and phone-width layouts.

## Template and other entries
- R-053 [KC: Select model 選單 › 從範本進入 (PM 2026-12-14); KB: KP-044] Entering from a Home page template selects 「Wan 2.2 Animate」.
- R-054 [KC: Select model 選單 › 從範本進入 (PM 2026-12-14); KB: KP-044] Entering from a UGC template selects 「Wan 2.2 Animate」.
- R-055 [KC: 維持現行與範圍外 › 網址 (TBD); KC question #5800a8697a59] The tool room's new address is to be defined by Web Commerce (today https://myedit.online/en/video-editor/wan-2-2-animate/) (Q-4).
- R-056 [KC: 維持現行與範圍外 › 落地頁文案] Landing page copy is outside this spec (Web Commerce, KC question #1c6cb26d5d86) — NOT TESTABLE: out of scope.

## Generate and results
- R-057 [KC: 維持現行與範圍外 › 上傳、生成、Recent Gen; KB: KP-039] Generating with every allowed combination of model, mode and resolution works as today: the job appears in Recent Gen and ends in a playable video.
- R-058 [Q-3] With 「Kling 3.0 Motion Control」 the result's resolution follows the chosen 「720p」 / 「1080p」 (not stated: Q-3).
- R-059 [KC: Output Format › 成品預覽的模型資訊 (PM 2026-12-14); KB: KP-034, KP-037] The result's preview info area shows a Model row with the UI Naming of the model used, laid out as the Model row of 「Creations & Uploads: Preview Popup Info Revamp」, the same in the tool's My Library folder and in Recent Creations (Recent Gen preview: Q-9).
- R-062 [KC: Output Format › 舊成品; KC#648e1c17866c] A result made before v6.1 (no stored model) shows the Model row with 「Wan 2.2 Animate」.

## Open questions
- Q-1 [R-020] The credit rate per model and per Kling resolution, and the credit line by Generate, are in an MX spec that is not part of this spec set. No row can assert a number. Assumption: none; TC-021 records the credit line for every model, mode and resolution, and the generation rows TC-090 – TC-095 record the charge; any number is recorded for PM, not judged.
- Q-2 [R-029] The spec says SCAIL-2 and Wan 2.2 Animate keep the current video size limits but gives no numbers. Assumption: they accept the videos Kling 3.0 Motion Control refuses for their sides (338 px and 3860 px) (TC-042, TC-050).
- Q-3 [R-058] The spec does not say what 「720p」 / 「1080p」 change in the result. Assumption: the result's shorter side is 720 px / 1080 px (TC-090, TC-091).
- Q-4 [R-055] The tool room's new address is TBD (Web Commerce, KC question #5800a8697a59, waiting). TC-089 records the address the tool opens at; any address is recorded for the owner, not judged.
- Q-5 [R-002, R-005] Model logos are 「待 UI 提供」; the rows check that each item and the menu box show a logo, not which image (TC-002, TC-003).
- Q-6 [R-012] How the mobile tooltip on the disabled 「Keep the video background」 card closes is not stated. TC-082 records it.
- Q-7 [R-061] When a video breaks two Kling 3.0 Motion Control limits at once (under 3 seconds and a side under 340 px), the spec does not say which red text shows. Assumption: both texts show and Generate is disabled (TC-070).
- Q-8 [R-023, R-026, R-031, R-032] For SCAIL-2, Wan 2.2 Animate and the 200 px photo minimum, the spec says 「跳現有的錯誤對話框，內文數字帶該模型的限制」 but quotes no text. Assumption: the existing dialog shows, the file is not accepted, and its text gives that model's number (2 seconds, 200 MB, 3, 200 px); the exact copy is recorded (TC-033, TC-039, TC-041, TC-044, TC-045, TC-047, TC-049, TC-052, TC-053).
- Q-9 [R-059] The spec puts the Model row in the result preview laid out as the Creations & Uploads preview; it does not say whether the preview opened from the tool's Recent Gen shows it too. TC-101 records it.
- Q-10 [R-003] The spec does not say whether the picked model survives a reload or a later visit. Assumption: re-entering the tool selects 「Kling 3.0 Motion Control」 again (TC-008).
- Q-11 [R-022, R-025, R-027, R-028, R-030] The limits are given as 3 seconds, 100 MB, 340 – 3850 px and 1:2.5 ~ 2.5:1 without saying whether the bound itself passes, nor how MB is counted. Assumption: each bound is accepted (TC-023, TC-027, TC-029, TC-032); the size rows use 99 MB and 101 MB to stay clear of the MB question (TC-024, TC-025).
- Q-12 The spec lists 「MyEdit 3.9 Add 3rd Party AI Model Option」 (pptx) as a reference whose location is still to be added. No row: the file has not been supplied.
- Q-13 The spec's Figma links (PM Spec, User Flow, 「Add 3rd party models」) are not read in this run, so layouts, the NEW badge look, logos and any string the Figma adds are not compared. No row: the Figma reads are not part of this analysis.
- Q-14 [R-006] The spec names NEW only for 「Kling 3.0 Motion Control」 and 「SCAIL-2」. Assumption: 「Wan 2.2 Animate」 has no NEW (TC-004).
- Q-15 [R-052] The spec does not say how the mobile model list closes without picking a model (X, the dark area or swipe). TC-102 records it.

## Added 2026-12-29 — coverage passes and standing inputs

### Domain rules
- Cited above: KP-001 (R-008, R-021, R-036); KP-002, KP-006 (R-021); KP-004 (R-034); KP-028 (R-060); KP-034, KP-037 (R-059); KP-039 (R-020, R-057); KP-043 (R-020); KP-044 (R-053, R-054); KP-050, KP-056 (R-009); KP-051, KP-058 (R-004); KP-052 (R-046).
- n/a, kept as today (spec › 維持現行與範圍外: upload, generation and Recent Gen unchanged; this table covers what the model addition changes): KP-007, KP-008, KP-009, KP-010, KP-011, KP-012, KP-013, KP-014, KP-016, KP-017, KP-023, KP-025, KP-026, KP-027, KP-029, KP-031, KP-032, KP-033, KP-040, KP-041, KP-060, KP-068, KP-069, KP-070.
- n/a, not in this tool: KP-003 (no prompt); KP-005 (no stepper); KP-015 (no audio switch); KP-018, KP-019, KP-020, KP-021 (no selectable objects or editable text); KP-022, KP-035 (the tool makes no project); KP-024 (one-page room; files kept on a model switch is R-035); KP-030 (template entry only picks the model here, R-053, R-054); KP-036, KP-066, KP-067 (storage handling unchanged by this spec); KP-042 (the tool has no free trial); KP-046 (no route limit in this spec); KP-047 (no nested submenu); KP-048 (Open in Editor not part of this spec); KP-049 (not a new Agent tool); KP-059 (no category chips).
- n/a, not a new tool and no new name or entry: KP-045, KP-071, KP-072, KP-073, KP-074, KP-075.
- n/a, look: KP-053 (the spec's tooltips sit on the mode card, R-011, R-012; nothing else is overlaid), KP-054, KP-055, KP-057 (the spec does not say the room is a Light Mode page and the Figma is not read, Q-13).
- n/a, languages and browsers: KP-061, KP-062, KP-063 (MUI is not part of this draft); KP-064 (this table runs in Chrome only).

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-062 (this draft: the new table from the KC spec, rows waiting for the build) |

### Job states

| Job | Start | Running | Done | Failed |
|---|---|---|---|---|
| File check on choosing a file | TC-023 | n/a (the check gives its answer at once, as today) | TC-023, TC-027, TC-029, TC-032 | TC-022, TC-024, TC-026, TC-028, TC-030 |
| Video generation | TC-090 | TC-090 | TC-090 – TC-095 | n/a (kept as today, spec › 維持現行與範圍外; no failure fixture) |

### Error classes

| Model | Video too short | Video too large | Video side too small | Video side too large | Photo aspect ratio | Photo short side |
|---|---|---|---|---|---|---|
| Kling 3.0 Motion Control | TC-022 | TC-024 | TC-026 | TC-028 | TC-030, TC-031 | TC-033 |
| SCAIL-2 | TC-039 | TC-041 | n/a (current limit, number not stated, Q-2) | n/a (current limit, number not stated, Q-2) | TC-044 | TC-045 |
| Wan 2.2 Animate | TC-047 | TC-049 | n/a (current limit, number not stated, Q-2) | n/a (current limit, number not stated, Q-2) | TC-052 | TC-053 |

### Exit × stage

| Stage | X | Dark area outside | No pick |
|---|---|---|---|
| Mobile settings panel, Kling 3.0 Motion Control | TC-076 | TC-077 | n/a (the panel has no pick of its own) |
| Mobile settings panel, SCAIL-2 | TC-085 | n/a (the same dark area as TC-077; the spec gives no per-model rule) | n/a (the panel has no pick of its own) |
| Mobile model list | n/a (the spec draws no X on the list, Q-15) | TC-102 | TC-102 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | Position only: the menu sits above the photo field | The left panel read top to bottom | TC-001 |
| R-021 | The check uses the model selected when the file is chosen, not a later one | The same 2.5-second video refused under Kling 3.0 Motion Control and accepted under SCAIL-2 | TC-038 |
| R-022 | A refused video is not kept | The video area stays empty after the dialog closes | TC-022 |
| R-023 | A refused video is not kept | The video area stays empty after the dialog | TC-039, TC-047 |
| R-024 | Over 30 seconds is handled as today | Video Trimmer opens for a 40-second video | TC-036, TC-046, TC-054 |
| R-025 | A refused video is not kept | The video area stays empty after the dialog | TC-024 |
| R-026 | The 200 MB limit stays for the other models | 150 MB accepted and over 200 MB refused | TC-040, TC-041, TC-048, TC-049 |
| R-027 | A refused video is not kept | The video area stays empty after the dialog | TC-026 |
| R-028 | A refused video is not kept | The video area stays empty after the dialog | TC-028 |
| R-029 | The current size limits stay for the other models | Kling-refused sizes accepted | TC-042, TC-050 |
| R-030 | A refused photo is not kept | The photo area stays empty after the dialog | TC-030, TC-031 |
| R-031 | The current limit of 3 stays for the other models | 2.8:1 accepted and beyond 3:1 refused | TC-043, TC-044, TC-051, TC-052 |
| R-032 | A refused photo is not kept | The photo area stays empty after the dialog | TC-033, TC-045, TC-053 |
| R-033 | The system enlarges a 200 – 299 px photo without telling the user | No dialog on choosing it, and the generation finishing | TC-034, TC-035 |
| R-035 | Files are kept on a model switch | The photo and video still shown after the switch | TC-060 |
| R-036 | The red text stays tied to the video area | Its place under the video area | TC-060 |
| R-037 | Generate is blocked | Generate's disabled state and a click doing nothing | TC-061 |
| R-038 | Generate is blocked | Generate's disabled state | TC-062 |
| R-039 | Generate is blocked | Generate's disabled state | TC-063 |
| R-040 | The red text is under the photo area, not the video area | Its place | TC-064 |
| R-042 | A template video gets the same check | Red text after picking Kling 3.0 Motion Control | TC-071 |
| R-043 | The hand-over is not blocked by the Kling limits | The file lands in the tool before the red text shows | TC-072 |
| R-044 | The red text is hidden behind the panel until it closes | The screen before and after closing the panel | TC-083 |
| R-045 | No red text for a 200 – 299 px photo | The photo area and Generate after the switch | TC-069 |
| R-046 | The photo and video areas scroll; the bottom area stays | Scrolling the page | TC-074 |
| R-057 | The job is charged and listed as today | Recent Gen and the credit balance | TC-090 – TC-095 |
| R-059 | The model used is kept with the result and shown later in My Library (Creations & Uploads preview) | The Model row of each result's preview, in the tool's folder and in Recent Creations | TC-096, TC-097, TC-098, TC-099 |
| R-062 | Old results have no stored model | A result made before v6.1 | TC-100 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | Kling 3.0 Motion Control item | TC-003 |
| R-005 | SCAIL-2 item | TC-003 |
| R-005 | Wan 2.2 Animate item | TC-003 |
| R-008 | Picked SCAIL-2 | TC-005 |
| R-008 | Picked Wan 2.2 Animate | TC-006 |
| R-008 | Picked Kling 3.0 Motion Control | TC-007 |
| R-013 | SCAIL-2 | TC-013 |
| R-013 | Wan 2.2 Animate | TC-014 |
| R-010 | From SCAIL-2 | TC-011 |
| R-010 | From Wan 2.2 Animate | TC-012 |
| R-015 | Desktop, each model | TC-016, TC-017, TC-018 |
| R-015 | Phone-width window, Kling 3.0 Motion Control and SCAIL-2 | TC-075, TC-085 |
| R-019 | Via SCAIL-2 | TC-019 |
| R-019 | Via Wan 2.2 Animate | TC-020 |
| R-020 | Kling 3.0 Motion Control, 720p and 1080p (recorded, Q-1) | TC-021, TC-090, TC-091 |
| R-020 | SCAIL-2, each mode (recorded, Q-1) | TC-021, TC-092, TC-093 |
| R-020 | Wan 2.2 Animate, each mode (recorded, Q-1) | TC-021, TC-094, TC-095 |
| R-024 | Kling 3.0 Motion Control | TC-036 |
| R-024 | SCAIL-2 | TC-046 |
| R-024 | Wan 2.2 Animate | TC-054 |
| R-032 | Kling 3.0 Motion Control | TC-033 |
| R-032 | SCAIL-2 | TC-045 |
| R-032 | Wan 2.2 Animate | TC-053 |
| R-034 | Kling 3.0 Motion Control, 3 seconds | TC-037 |
| R-034 | SCAIL-2, 2 seconds | TC-046 |
| R-034 | Wan 2.2 Animate, 2 seconds | TC-054 |
| R-041 | Picking SCAIL-2 | TC-065 |
| R-041 | Picking Wan 2.2 Animate | TC-066 |
| R-041 | Replacing the video | TC-067 |
| R-041 | Replacing the photo | TC-068 |
| R-051 | SCAIL-2 | TC-080 |
| R-051 | Wan 2.2 Animate | TC-081 |
| R-053 | Home page template | TC-087 |
| R-054 | UGC template | TC-088 |
| R-057 | Model=Kling 3.0 Motion Control | TC-090, TC-091 |
| R-057 | Model=SCAIL-2 | TC-092, TC-093 |
| R-057 | Model=Wan 2.2 Animate | TC-094, TC-095 |
| R-057 | Mode=Keep the photo background | TC-090, TC-091, TC-092, TC-094 |
| R-057 | Mode=Keep the video background | TC-093, TC-095 |
| R-057 | Resolution=720p | TC-090 |
| R-057 | Resolution=1080p | TC-091 |
| R-057 | Resolution=none | TC-092 – TC-095 |
| R-059 | Kling 3.0 Motion Control result | TC-096 |
| R-059 | SCAIL-2 result | TC-097 |
| R-059 | Wan 2.2 Animate result | TC-098 |
| R-059 | From Recent Creations | TC-099 |

### Combinations
- Setting Model: Kling 3.0 Motion Control, SCAIL-2, Wan 2.2 Animate
- Setting Mode: Keep the photo background, Keep the video background
- Setting Resolution: 720p, 1080p, none

| Combination | Rows |
|---|---|
| Model=Kling 3.0 Motion Control · Mode=Keep the photo background · Resolution=720p | TC-090 |
| Model=Kling 3.0 Motion Control · Mode=Keep the photo background · Resolution=1080p | TC-091 |
| Model=Kling 3.0 Motion Control · Mode=Keep the photo background · Resolution=none | n/a (Select resolution always shows with Kling 3.0 Motion Control, R-015) |
| Model=Kling 3.0 Motion Control · Mode=Keep the video background · Resolution=720p | n/a (the mode is disabled with Kling 3.0 Motion Control, R-009; TC-009) |
| Model=Kling 3.0 Motion Control · Mode=Keep the video background · Resolution=1080p | n/a (the mode is disabled with Kling 3.0 Motion Control, R-009; TC-009) |
| Model=Kling 3.0 Motion Control · Mode=Keep the video background · Resolution=none | n/a (the mode is disabled with Kling 3.0 Motion Control, R-009) |
| Model=SCAIL-2 · Mode=Keep the photo background · Resolution=720p | n/a (no Select resolution with SCAIL-2, R-015) |
| Model=SCAIL-2 · Mode=Keep the photo background · Resolution=1080p | n/a (no Select resolution with SCAIL-2, R-015) |
| Model=SCAIL-2 · Mode=Keep the photo background · Resolution=none | TC-092 |
| Model=SCAIL-2 · Mode=Keep the video background · Resolution=720p | n/a (no Select resolution with SCAIL-2, R-015) |
| Model=SCAIL-2 · Mode=Keep the video background · Resolution=1080p | n/a (no Select resolution with SCAIL-2, R-015) |
| Model=SCAIL-2 · Mode=Keep the video background · Resolution=none | TC-093 |
| Model=Wan 2.2 Animate · Mode=Keep the photo background · Resolution=720p | n/a (no Select resolution with Wan 2.2 Animate, R-015) |
| Model=Wan 2.2 Animate · Mode=Keep the photo background · Resolution=1080p | n/a (no Select resolution with Wan 2.2 Animate, R-015) |
| Model=Wan 2.2 Animate · Mode=Keep the photo background · Resolution=none | TC-094 |
| Model=Wan 2.2 Animate · Mode=Keep the video background · Resolution=720p | n/a (no Select resolution with Wan 2.2 Animate, R-015) |
| Model=Wan 2.2 Animate · Mode=Keep the video background · Resolution=1080p | n/a (no Select resolution with Wan 2.2 Animate, R-015) |
| Model=Wan 2.2 Animate · Mode=Keep the video background · Resolution=none | TC-095 |

### Entry points
| Entry | Section | Rows |
|---|---|---|
| The tool opened from its menu entry (primary) | every section | TC-001 – TC-054, TC-060 – TC-070, TC-074 – TC-085, TC-089 – TC-102 |
| Home page template | Template and other entries | TC-087, TC-071 |
| UGC template | Template and other entries | TC-088 |
| Continue Editing from another tool (Video Trimmer) | Switching to Kling 3.0 Motion Control with files in place | TC-072 |
