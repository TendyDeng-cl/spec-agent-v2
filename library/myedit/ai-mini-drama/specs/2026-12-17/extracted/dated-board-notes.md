## pm-1

pm / 2-1_Start with Templates / 12487:131689

Users can browse templates under “Select a Template.” On hover, each thumbnail automatically plays in a muted loop with no controls. (10/29-2更新) 每次 hover 都從頭播放，滑出就停止播放。

## pm-2

pm / 2-1_Start with Templates / 15635:2

說明 (11/26 修改)

## pm-3

pm / 2-1_Start with Templates / 15635:18

User can skip templates and type their own prompt. Generate stays disabled while empty. 
(11/26) On desktop, pressing Enter submits the prompt (same as the Generate button), and Shift+Enter adds a new line. Enter does not submit while an IME is composing text or when the prompt is empty. No confirmation dialog is shown when submitting with Enter.

## pm-4

pm / 2-1_Start with Templates / 15785:136672

說明 (12/03 修改)

## pm-5

pm / 2-1_Start with Templates / 15785:136688

User can clear the prompt with the trash icon. 
(12/03) The prompt box no longer shows a trash icon or a character counter, the same as other MyEdit chat-style inputs. The limit stays at 1000 characters; once it is reached, users simply can't type more.

## pm-6

pm / 2-2_Adjust Video Settings / 14109:172950

(10/18 update)
For resolution, show available resolution options only.

## pm-7

pm / 2-2_Adjust Video Settings / I12587:8274;12488:259542

(10/18 update)
Duration supports only 30 / 60(default) / 90 seconds in phase 1.
Aspect Ratio default value: 16:9
Resolution: default value: 720p (For resolution, show available resolution options only)
Supported Languages:
English / 日本語 / 中文 / Deutsch / Français / Español / 한국어
Default land 在 Locale UI 的語言。

## pm-8

pm / 2-2_Adjust Video Settings / 15805:13423

說明 (12/03 修改)

## pm-9

pm / 2-2_Adjust Video Settings / 15805:13430

(12/03) Model list adds Seedance 2.5 Flash ("Balanced quality and speed for multi-shot stories."), placed between Seedance 2.0 Fast and Seedance 2.0 so the list runs from lowest to highest cost. Default stays Seedance 2.0 Mini; no NEW badge. See 98 Supported Model List.
(12/10) Model 清單（最終版）：Seedance 2.5 Flash (Default)／Seedance 2.5／Seedance 2.0，順序固定；預設 model 為 Seedance 2.5 Flash，預設解析度 720p；Landing 與 Storyboard 的 Video Settings 都一樣。說明文字見 98 Supported Model List。

## pm-10

pm / 98 Supported Model List / 12410:15463

10/18 更新 model description (Video Settings sync AI Video Generator)
Seedance 2.0 Mini (Default)
Cost-efficient generation with consistent characters and natural motion.
Seedance 2.0 Fast
Faster video generation with natural motion and expressive characters.
Seedance 2.0 
Detailed visuals and refined motion for cinematic scenes.
Seedance 2.5
Stronger scene continuity and precise control for multi-shot stories.

## pm-11

pm / 98 Supported Model List / 15805:13422

10/18 更新 model description (Video Settings sync AI Video Generator)
Seedance 2.0 Mini (Default)
Cost-efficient generation with consistent characters and natural motion.
Seedance 2.0 Fast
Faster video generation with natural motion and expressive characters.
(12/03) Seedance 2.5 Flash
Balanced quality and speed for multi-shot stories.
Seedance 2.0 
Detailed visuals and refined motion for cinematic scenes.
Seedance 2.5
Stronger scene continuity and precise control for multi-shot stories.
(12/03) Order: by cost, low to high (2.0 Mini → 2.0 Fast → 2.5 Flash → 2.0 → 2.5). Default stays Seedance 2.0 Mini. No NEW badge on 2.5 Flash, because the first version has not been released yet.
(12/03, PM confirmed) Like in AI Video Generator, 2.5 Flash supports 480p / 720p only; switching to it from 4K follows the existing rule and changes the resolution to one the model supports.
(12/10) Supported models（最終版，取代以上所有版本）
Seedance 2.5 Flash (Default)
Balanced quality and speed for multi-shot stories.
Seedance 2.5
Stronger scene continuity and precise control for multi-shot stories.
Seedance 2.0
Detailed visuals and refined motion for cinematic scenes.
順序固定如上；預設 model 為 Seedance 2.5 Flash，預設解析度 720p。Landing 與 Storyboard 的 Video Settings 都一樣。
各 model 每個 scene 能帶的參考圖（ref image）張數不同，角色、定裝照、道具圖、場景圖都佔名額；engine 會直接回傳哪個 scene 的角色超過多少個，超過時見 6-4 Error Handling #5。

## pm-12

pm / 97 File Naming / 12437:77967

MyEdit_{project_name}.mp4
Refer to MyEdit Naming Convention for more details.
(10/29更新) project_name 命名規則：
從 Landing 送出建立的專案，名稱為建立當天日期，例如 20261028；同一天撞名時在後面加 -1、-2，例如 20261028-1。
Generate Video In New Project 建立的新專案：{project_name}(N)，N 遞增、不疊括號，見 8-1。
例如 20261028 → 20261028(1) → 20261028(2)。

## pm-13

pm / 97 File Naming / 15788:13149

MyEdit_{project_name}.mp4
Refer to MyEdit Naming Convention for more details.
(10/29更新) project_name 命名規則：
從 Landing 送出建立的專案，名稱為建立當天日期，例如 20261028；同一天撞名時在後面加 -1、-2，例如 20261028-1。
(12/03) 從 Landing 送出建立的專案：Story Outline 生成前先用建立當天日期（例如 20261028）；Outline 生成後，改用生成的 Title 當預設專案名稱。之後使用者改 Title 或改專案名稱，兩者都不連動。
(12/03) Title 與既有專案同名時，同樣在後面加 -1、-2，例如 The Last Coin-1（PM 12/03 確認）。
(12/03 待確認) Title 含檔名不能用的字元（例如 / : ?）時，匯出檔名 MyEdit_{project_name}.mp4 怎麼處理。
Generate Video In New Project 建立的新專案：{project_name}(N)，N 遞增、不疊括號，見 8-1。
例如 20261028 → 20261028(1) → 20261028(2)。

## pm-14

pm / 95 EDM / 14349:8

(10/27更新) Storyboard=>Video Production 如果遇到全部影片都生成失敗的時候，也要寄 EDM，然後使用者會停留在 Storyboard 並看到錯誤訊息。

(10/24更新) 以下情況也會寄出 EDM：
Regenerate All Videos 完成後
Generate Video In New Project 完成後


## pm-15

pm / 93 Open in Editor Video Editor / 12437:78011

Yes. User should be able to export the result to Video Editor for further editing with editable subtitles and separate scene clips on main track.
(12/10) Video Production 頁提供 Open in Editor：點了之後另開一個瀏覽器分頁進入 Video Editor 並帶入影片；各 scene 的 clip 分開放在主軌、不合併，字幕分開帶入且都可以編輯。原本的 AI Mini Drama 分頁維持在 Video Production。CTA 的實際位置待 UI 定義。

## pm-16

pm / 92 MX / 14633:11530

(11/13更新) Voice-over（Voice design）與 STT（字幕）都要扣點，不再免費；整個 Drama 不使用 TTS

## pm-17

pm / 9 MyProjects / 15704:355

各步驟的縮圖 (12/01 修改)

## pm-18

pm / 9 MyProjects / 15704:356

各步驟的縮圖（12/01 修改，請確認後套用到上方原文）
縮圖顯示的內容，依專案目前完成到哪一步而定。
Thumbnail:
[step 1] Story Outline、[step 2] Characters & Scenes：需要UI出一張預設的底圖，沿用 Video Editor 的空狀態。
[step 3] Storyboard ：顯示第一個場次的分鏡圖 (若有難度，RD也可 propose 較可行的做法)
[step 4] Video Production ：顯示第一個 part 影片第一秒的那一幀。
(11/27) 第一個場次的分鏡圖或第一個 part 的影片生成失敗時，改用依序第一個有成功內容的分鏡圖或影片第一幀；全部都失敗時顯示預設底圖。
預設取 version 1。若 regen 過，改取最新版本。
Generating
 7. (12/01) 專案有生成或重生還沒跑完時（Outline、角色與場景、分鏡、影片），縮圖上直接顯示文字，不用 hover tooltip：
     粗體：Generation unfinished
     小字：Open this project to continue generating.
     (12/01) 不使用 Processing／Generating 字樣，因為要開著專案才會繼續生成，留在 My Projects 等不到結果。Step 1 完成但沒有東西在生成時不顯示文字；打開專案、生成跑完後文字消失。視覺依 UI 設計。
 8. Proceed to next step 的時候，沒thumbnail的時候，顯示預設的底圖

## pm-19

pm / 2-3_Submit Request / 15788:13125

說明 (12/03 修改)

## pm-20

pm / 2-3_Submit Request / 15788:13132

2  On submit, the request is saved as a Project.
(12/03) Until the Story Outline is ready, the project is named with the creation date (existing rule, see 97 File Naming). Once the Outline is generated, its Title becomes the default project name. If another project already has the same name, -1, -2 is added, e.g. The Last Coin-1 (see 97 File Naming). After that the two are independent: editing the Title does not rename the project, and renaming the project does not change the Title.

## pm-21

pm / 2-3_Submit Request / 15805:13437

說明 (12/03 修改)

## pm-22

pm / 2-3_Submit Request / 15805:13444

(12/03) Crafting your Story Outline: rotating messages
1. Reading your idea…
2. Shaping the plot and key moments…
3. Introducing your characters…
4. Setting the scenes…
5. Fitting the story to your video length…
6. Polishing your outline…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm-23

pm / 2-3_Submit Request / 15848:13573

說明 (12/07 修改)

## pm-24

pm / 2-3_Submit Request / 15848:13575

(12/07) Crafting your Story Outline: rotating messages
1. Reading your idea…
2. Shaping the plot and key moments…
3. Introducing your characters…
4. Setting the scenes…
5. Fitting the story to your video length…
Messages show in order under the progress bar, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped.
(12/07) After the last message, start again from message 1 and keep looping until generation finishes (replaces "if all have been shown, the last one stays").
(12/07) Removed "Polishing your outline…" because it sounds like the final step; looping back from it would look like progress going backwards. The remaining messages have no fixed order.
All are new strings for RD to add and send for translation.

## pm-25

pm / 2-3_Submit Request / 13497:11434

PM Note:
10/6 更新 - 考慮到 480p enhance 720p vs native 720p 仍有差距，因此 resolution 先維持使用 native resolution，不走 enhance 詳可見 QA 測試報告 (link)

## pm-26

pm / 3-1_Edit Title & Outline / 12486:6221

Users can click the trash icon to clear the Outline content. The clear action supports Ctrl + Z to undo and restore the previous content. (10/29-2更新) Ctrl + Z 的 undo 範圍包含 Title 與 Outline 兩個欄位。

## pm-27

pm / 3-1_Edit Title & Outline / 15853:13573

(12/07) counter 559/4000

## pm-28

pm / 3-1_Edit Title & Outline / 15853:13575

(12/07) Outline limit

## pm-29

pm / 3-1_Edit Title & Outline / 15853:13576

(12/07) Outline input limit: 4000 chars

## pm-30

pm / 3-1_Edit Title & Outline / 15788:13133

說明 (12/03 修改)

## pm-31

pm / 3-1_Edit Title & Outline / 15788:13140

Story Outline Step
After generation is complete, users will see the generated Title and Outline. Users can edit both the Title and Outline fields.
(12/03) The generated Title is used as the default project name (top bar, My Projects). Later edits are not synced: changing the Title here does not rename the project, and renaming the project does not change the Title.

## pm-32

pm / 3-1_Edit Title & Outline / 15853:13577

說明 (12/07 修改)

## pm-33

pm / 3-1_Edit Title & Outline / 15853:13579

Story Outline Step
After generation is complete, users will see the generated Title and Outline. Users can edit both the Title and Outline fields.
(12/03) The generated Title is used as the default project name (top bar, My Projects). Later edits are not synced: changing the Title here does not rename the project, and renaming the project does not change the Title.
(12/07) The Outline field shows a character counter (e.g. 300/4000). The limit is 4000 characters (Engine suggestion, replacing 800 in the design); users can't type more once the limit is reached. Reason: the Outline is generated by AI based on the video length, so longer dramas get longer Outlines; 4000 keeps the limit above what AI writes.

## pm-34

pm / 3-2_Continue to Cast / 15805:13445

說明 (12/03 修改)

## pm-35

pm / 3-2_Continue to Cast / 15805:13452

(12/03) Creating your Characters and Scenes: rotating messages
1. Reading your story outline…
2. Finding the characters in your story…
3. Finding where each scene takes place…
4. Working out the time of day for each scene…
5. Preparing your character and scene cards…
6. Almost ready for you to choose the looks…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm-36

pm / 3-2_Continue to Cast / 15848:13576

說明 (12/07 修改)

## pm-37

pm / 3-2_Continue to Cast / 15848:13578

(12/07) Creating your Characters and Scenes: rotating messages
1. Reading your story outline…
2. Finding the characters in your story…
3. Finding where each scene takes place…
4. Working out the time of day for each scene…
5. Preparing your character and scene cards…
Messages show in order under the progress bar, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped.
(12/07) After the last message, start again from message 1 and keep looping until generation finishes (replaces "if all have been shown, the last one stays").
(12/07) Removed "Almost ready for you to choose the looks…" because it sounds like the final step; looping back from it would look like progress going backwards. The remaining messages have no fixed order.
All are new strings for RD to add and send for translation.

## pm-38

pm / 3-3_Back to Previous / 12487:131672

Previous Button Behavior
When users arrive at this step immediately after generation, they can click ’Previous’ to return to the Landing Page. Previously entered input will be retained.
If users close the page and later reopen the project from My Projects, the ’Previous’ button will not be displayed. (sync Storytelling) 
(10/29-2更新) Back to previous step? dialog 裡的 My Projects 連結，點了會開到 My Projects 的 Drama tab。

## pm-39

pm / 5-1_View Scenes / I12607:28582;12488:259542

(11/13) AI no longer auto-matches scenes. Every scene from the Outline is listed by name in an empty state, same as Characters.
(11/13) Choosing a scene is optional (unlike Characters). Any scene left empty is generated automatically in the next step.
User cannot add scenes that were not suggested in the previous step at this stage.

## pm-40

pm / 5-1_View Scenes / I12607:28593;12488:259542

(11/13) Every scene card shows this empty state by default.
User can optionally choose a scene. "Choose Scene" button is not emphasized because AI can generate the scene automatically.
(11/13) After choosing, the button becomes "Change Scene".

## pm-41

pm / 5-2_Change Scenes' Visual / I12607:28645;12488:259542

User can click [Choose Scene] or [Change Scene] to select a scene from the library. (11/13)
Clicking either button will open Scene Library Popup.

## pm-42

pm / 5-4_Create Scene / I12610:73659;12488:259542

Describe the scene to create Users can enter a text prompt to describe the scene they want to create. (9/23更新) The selected scene details value will affect the TTI result.  (9/23更新) The selected scene details value should be saved together with TTI image in the user’s cloud.
Reference images (max:5) Users can click the Reference Images area to upload up to 5 images, or drag and drop images into the area. 
Scene details Users can input text or select tags for the scene’s details (actual fields TBD).
Generate After completing the required fields, users can click Generate to create the scene.
Note: "Generate Scene" is powered by GPT Image 2.
Note: 9/23 更新 Scene details tag 小標 ex. space / time of day ... (但裡面實際提供的選項請參照CMS)

## pm-43

pm / 5-4_Create Scene / 15731:12416

說明 (12/02 修改)

## pm-44

pm / 5-4_Create Scene / 15731:12418

Describe the scene to create Users can enter a text prompt to describe the scene they want to create. (9/23更新) The selected scene details value will affect the TTI result.  (9/23更新) The selected scene details value should be saved together with TTI image in the user’s cloud.
Reference images (max:5) Users can click the Reference Images area to upload up to 5 images, or drag and drop images into the area. 
Scene details Users can input text or select tags for the scene’s details (actual fields TBD) (12/02) Tag options for Space, Time of Day, Weather, Season, and Era come from CMS (AIDrama_Scene), so every UI language uses the CMS translations.
Generate After completing the required fields, users can click Generate to create the scene.
Note: "Generate Scene" is powered by GPT Image 2.
Note: 9/23 更新 Scene details tag 小標 ex. space / time of day ... (但裡面實際提供的選項請參照CMS)

## pm-45

pm / 5-4_Create Scene / 15924:13576

(12/08) 修訂 – 說明 (12/02 修改)

## pm-46

pm / 5-4_Create Scene / 15924:13578

Describe the scene to create Users can enter a text prompt to describe the scene they want to create. (9/23更新) The selected scene details value will affect the TTI result.  (9/23更新) The selected scene details value should be saved together with TTI image in the user’s cloud.
Reference images (max:5) Users can click the Reference Images area to upload up to 5 images, or drag and drop images into the area. 
Scene details Users can input text or select tags for the scene’s details (actual fields TBD) (12/02) Tag options for Space, Time of Day, Weather, Season, and Era come from CMS (AIDrama_Scene), so every UI language uses the CMS translations.
Generate After completing the required fields, users can click Generate to create the scene.
Note: "Generate Scene" is powered by GPT Image 2.
Note: 9/23 更新 Scene details tag 小標 ex. space / time of day ... (但裡面實際提供的選項請參照CMS)
(12/08) Tag options are hardcoded in AP and no longer linked to CMS: Space: Indoor, Semi-open, Outdoor. Time of Day: Dawn, Morning, Midday, Golden Hour, Night, Late Night. Weather: Clear, Overcast, Rain, Fog, Snow, Windy, Storm. Season: Spring, Summer, Autumn, Winter. Era: Modern, Retro, Ancient, Future, Fantasy. RD adds the display strings and sends them for translation.

## pm-47

pm / 5-5_Filter Scene / I12617:79021;12488:259542

User can filter only in All Scenes and Preset Scenes.
In Phase 1, user filters in either All Scenes or Preset Scenes return Preset Scenes only.
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.

## pm-48

pm / 5-5_Filter Scene / 15924:13582

(12/08) 修訂 – 說明

## pm-49

pm / 5-5_Filter Scene / I15924:13582;12488:259542

User can filter only in All Scenes and Preset Scenes.
In Phase 1, user filters in either All Scenes or Preset Scenes return Preset Scenes only.
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.
(12/08) Filter options are the same hardcoded tags as Create Scene (Space / Time of Day / Weather / Season / Era), not from CMS. "All" is still added by AP.

## pm-50

pm / 5-5_Filter Scene / 14086:48152

10/16 更新: P1 改為只做 Filter，不做 AI Search。

## pm-51

pm / 5-6_Generate Storyboard / I12617:88819;12488:259542

(11/13) Scenes are not auto-matched, so scene cards stay empty unless the user chooses one.
The "Generate Storyboard" button stays enabled since scene visuals are not required.
(11/13) Scenes without a chosen visual are generated automatically in the background (cost included).

## pm-52

pm / 5-6_Generate Storyboard / I12617:93632;12488:259542

Show a generating page while generation.
Note: Scene’s visual selection is optional. Once visuals have been selected for all characters, users can click Generate Storyboard directly without switching to the Scene tab.
(11/13) 按下 Generate Storyboard 後，背後會：生成分鏡圖；為 animatic preview video 用 Voice design 生 voice-over（不用 TTS），並做 STT（字幕）；補生沒選圖的場景；視劇情需要加生角色定裝照（確保服裝在各 scene 一致）。加生的定裝照直接一起扣點，不跳 dialog、也不另外說明。
(12/10) 同一輪也會生成道具圖：整部劇固定一張九宮格（最多 9 個道具；超過 9 個時選最主要的 9 個），排在定裝照之後；已經畫在定裝照裡的道具不另外佔格子。背後生成、直接一起扣點，不跳 dialog、不說明。
(12/10) 道具圖存進使用者的帳號，這一版不在 UI 顯示，之後可能會顯示。
(12/10) 道具圖固定一張，之後重生不會因為出現新道具而再生；只有道具圖先前失敗、缺圖時，重生才會補生（同定裝照只補缺的，需要時跳 6-5）。失敗處理沿用定裝照：用到它的分鏡圖（或影片 clip）不畫、算失敗並退點，已成功的保留不退。

## pm-53

pm / 5-6_Generate Storyboard / 15456:12403

(11/18) 修訂稿 – 5-6 Generate Storyboard

## pm-54

pm / 5-6_Generate Storyboard / 15456:12404

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-55

pm / 5-6_Generate Storyboard / 15456:12405

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-56

pm / 5-6_Generate Storyboard / 15456:12406

Show a generating page while generation.
Note: Scene’s visual selection is optional. Once visuals have been selected for all characters, users can click Generate Storyboard directly without switching to the Scene tab.
(11/13) 按下 Generate Storyboard 後，背後會：生成分鏡圖；為 animatic preview video 用 Voice design 生 voice-over（不用 TTS），並做 STT（字幕）；補生沒選圖的場景；視劇情需要加生角色定裝照（確保服裝在各 scene 一致）。加生的定裝照直接一起扣點，不跳 dialog、也不另外說明。
(11/18) 按鈕只顯示一定會做的點數。按下後才判斷出需要加生定裝照、場景圖，或需要更新背後的角色描述時（使用者選的角色圖跟劇本設定差很多，例如劇本是男生卻選了女生的角色，預估約 20% 的使用者會遇到），先跳 6-5 Additional Generation Needed，dialog 上是加收的點數；按 Cancel 留在 Characters & Scenes、不扣點。
(11/18) 加生的定裝照第一版 UI 不顯示，由 AP RD 存在使用者的 Cloud project 內，並建立 per-user 的角色對應。

## pm-57

pm / 8-1_ flow: 4->3->4 / I12827:30994;12488:259542

Generate Video In New Project opens a new browser tab and generates the video there.
The new tab starts at the Video Production step and shows the generation progress.
When it finishes, the new tab behaves like any finished project: the user can play the video, Export Video, or Regenerate All Videos. 
(10/29-2更新) Generate Video In New Project 新專案的命名規則: 在尾綴加上 N，例如 {project_name}(1)
(10/29更新) 新專案的 N 遞增、不疊括號，例如 20261028 → 20261028(1) → 20261028(2)；從 Landing 建立的專案名稱為建立當天日期，見 97 File Naming

## pm-58

pm / 8-1_ flow: 4->3->4 / 15788:13141

說明 (12/03 修改)

## pm-59

pm / 8-1_ flow: 4->3->4 / 15788:13148

(10/29更新) 新專案的 N 遞增、不疊括號，例如 20261028 → 20261028(1) → 20261028(2)；從 Landing 建立的專案名稱為建立當天日期，見 97 File Naming
(12/03) 從 Landing 建立的專案，Story Outline 生成後預設以生成的 Title 當專案名稱（見 97 File Naming），例子會變成 The Last Coin → The Last Coin(1) → The Last Coin(2)。{project_name} 取當下的專案名稱，使用者改過名就用改過的。

## pm-60

pm / 8-2_flow: 3->2->1 / 14086:48125

(10/16更新)
Story Outline 處於 read-only 狀態時，需顯示文字提示，說明 Story Outline 會隨專案後續修改而更新，以反映最終的 AI Mini Drama 內容，因此可能與最初版本不同。
UI TBD。

## pm-61

pm / 3-2_Error Handling / 12905:12081

User clicks Continue to Characters & Scenes while the outline describes more than 5 characters. A drama supports at most 5. (10/29更新) 計算所有角色，包含不說話的角色；場景環境不算。

## pm-62

pm / 3-2_Error Handling / 12905:12082

Block. Do not create anything and do not move to the next step.
Do not drop characters automatically - the user decides which ones to remove.
Keep the user on Story Outline with the outline unchanged, so they can edit it down and continue again.
(12/10) 整列刪除：Story Outline 這步不再檢查角色數量，按 Continue to Characters & Scenes 不會因為角色多而被擋。角色數量改到生成影片時，依所選 model 以 scene 為單位檢查，見 6-4 Error Handling (12/10) 新增列。

## pm-63

pm / 3-2_Error Handling / 15109:12337

Row 2 - 11/10 proposed update

## pm-64

pm / 3-2_Error Handling / 15109:12338

2（11/10 提案）

## pm-65

pm / 3-2_Error Handling / 15109:12339

(11/10刪除) More scenes than the duration allows

## pm-66

pm / 3-2_Error Handling / 15109:12341

(11/10) Removed. The engine adjusts the storyboard to the selected duration and only compares the result, so it cannot tell this case apart from a length mismatch. Handled by #3 / #4 / #4-1 instead.
Block. Do not create anything and do not move to the next step.
Keep the user on Story Outline so they can shorten the outline, or go back and choose a longer duration.

## pm-67

pm / 3-2_Error Handling / 13247:11319

(9/21更新) Outline does not fit any supported length

## pm-68

pm / 3-2_Error Handling / 13247:11325

(9/21更新) Outline length does not match the selected duration

## pm-69

pm / 3-2_Error Handling / 15109:12343

Row 4 - 11/10 proposed update

## pm-70

pm / 3-2_Error Handling / 15109:12344

4（11/10 提案）

## pm-71

pm / 3-2_Error Handling / 15109:12345

(9/21更新) Outline length does not match the selected duration

## pm-72

pm / 3-2_Error Handling / 15109:12346

After analyzing the outline, the story needs a different duration from the one selected by the user. For example, the story needs about 60 seconds, but the user selected 30 seconds.
(11/10) This also covers outlines that list too many or too few scenes. There is no separate Too Many Scenes check (#2 removed).

## pm-73

pm / 3-2_Error Handling / 14883:2

Row 6 - 11/05 proposed update

## pm-74

pm / 3-2_Error Handling / 14883:4

(11/05更新) 補充：按 Change to [N] seconds 之後

## pm-75

pm / 3-2_Error Handling / 14918:2

Row - 11/05 outline too short

## pm-76

pm / 3-2_Error Handling / 14918:4

(11/05新增) Outline is shorter than the shortest duration

## pm-77

pm / 3-2_Error Handling / 14621:11528

(10/29-3更新) Leaving while the characters and scenes are being created

## pm-78

pm / 3-2_Error Handling / 14962:12267

(11/05新增) No characters in the outline

## pm-79

pm / 6-3_Error Handling / 12785:13467

Regeneration failure
(11/05更新)

## pm-80

pm / 6-3_Error Handling / 12785:13469

The parts that fully succeeded keep their new version, selected by default.
Failed scenes keep their previous version and show a failed state on the card.
(11/13) Voice-over 失敗另外處理，見 #4（點數照樣退回）。
(11/16) 用到的定裝照或場景圖失敗時，該 scene 不畫、算失敗；失敗 scene 在 popup 的 Regenerate photo 維持可按；上方「部分內容失敗」提示的 Retry 也會一起重做失敗的 scene。

## pm-81

pm / 6-3_Error Handling / 12785:13481

(10/29-3更新) The user can come back to this project from My Projects.

## pm-82

pm / 6-3_Error Handling / 14440:11508

New scene detected (10/28更新)

## pm-83

pm / 6-3_Error Handling / 14440:11510

Show the Add a New Scene? dialog, with the same copy and behavior as 6-2 #7 (Add Scene or Continue Without Adding; no X and no option to cancel the whole action).
(11/13) 改為 Additional Generation Needed dialog（見 6-5），取代 Add a New Scene?。

## pm-84

pm / 6-3_Error Handling / 14868:11652

Voice-over generation failure
(11/05新增)
(11/13) 改為 Partial generation failure

## pm-85

pm / 6-3_Error Handling / 14868:11653

所有 scene 的 voice-over 一起重生時（Regenerate Storyboard，包含沒有勾選的 parts；Edit popup 內的 Regenerate photo；或 Edit with AI 依改動幅度更新 voice-over），(11/13) 重生時背後一起做的項目，自動重試一次後仍有失敗：voice-over（所有 scene 一起，失敗也全部一起）、字幕（STT）、定裝照、場景圖。

## pm-86

pm / 6-3_Error Handling / 14868:11654

(11/13) 所有 scene 一起沿用上一版的 voice-over，沒有上一版則全部靜音。
該 scene 的其他內容仍算成功、照樣新增版本，使用者可以繼續下一步。
(11/13) voice-over 的點數退回。
只有 voice-over 失敗時不跳 Regeneration Incomplete dialog；同時有收費 part 失敗時，跳 #1 的 dialog。
(11/13) 失敗提示改放在 Storyboard 的 global 位置（Story Preview 上方），文案為 general、不列出失敗項目，附 Retry 按鈕；scene 卡片不再各自顯示。Edit popup 只顯示提示文字（UI TBD）。
(11/13) Retry：只重生失敗的項目、一起重生，扣這些項目的點數（按鈕上顯示），不跳確認；voice-over 失敗時仍是所有 scene 一起重生；為維持聲音一致，所有 scene 的 voice-over 一起重生；不新增版本，直接覆蓋目前版本的 voice-over。
重生中：Retry、Story Preview 播放、Regenerate Storyboard、Generate Video 都 disabled。
成功後提示消失；仍失敗則維持沿用上一版的聲音，提示與按鈕保留，可以再試。
(11/16) 定裝照或場景圖失敗時，用到它的分鏡圖不畫、算失敗（Failed 卡片＋退點）；已成功的定裝照／場景圖保留、不退。Retry 一起重做失敗 scene 的分鏡圖（只補缺的定裝照／場景圖、已有的沿用）與 voice-over＋STT。
(11/16) Retry 不跳 6-5：按 Retry 時失敗項目已確定，按鈕直接顯示含補生定裝照／場景圖的完整點數。popup 的 Regenerate photo 本來就會重生整集 voice-over＋STT，所以 voice-over 未補回時也會一併補上。Video 頁同樣有 global Retry（見 7-1）。
(11/16) Retry 一律用每個失敗 scene／clip「目前的內容」（含使用者手改的部分）重做，不做文字同步（不跑 Refine），手改的文字維持原樣。 內容違規時使用者先改內容再 Retry 才能成功，所以一定要用手改後的內容。
(11/16) voice-over：本身失敗就重做；沒失敗但失敗的 scene 被手改過，也一起重生整集 voice-over＋STT，讓旁白與新文字一致；沒失敗也沒被手改則不重做。Retry 按鈕點數包含這部分。

## pm-87

pm / 6-3_Error Handling / 14868:11655

(11/13) Title: Some Parts Couldn't Be Generated
Message: Some parts of your storyboard couldn't be generated. Click Retry to generate them again.
Message (content violation): The content may violate our Terms of Service. Revise the Summary or Script manually or using Edit with AI, then try again.
Edit popup: Some parts of your storyboard couldn't be generated. You can retry from the storyboard.
CTA: Retry ⓒ N

## pm-88

pm / 6-1_Storyboard Overview / 15802:13435

說明 (12/03 修改)

## pm-89

pm / 6-1_Storyboard Overview / 15802:13442

Story Preview description: Preview your story with storyboard images and audio before generating the final video. Images shown here may differ from your final video.
(12/03) New copy: "Check how your story flows with storyboard images and narration. Your characters' motion and voices come to life when you generate the video." The preview effect itself does not change. New string for RD to add and send for translation.
Time range → Scene time ranges and total length are calculated automatically and cannot be edited on this page.
(12/03) Each scene card shows that scene's time range in the final video, based on the scene lengths the system plans for the final video (scenes can have different lengths). These are the same scene lengths used when the video is generated in Video Production. The time range is not tied to the Story Preview length, e.g. a 60-second drama with 4 scenes may show 00:00~00:14, 00:14~00:29, 00:29~00:46, 00:46~01:00 even if the preview is only 30 seconds.
(12/03) The Story Preview player time does not change: it still shows the preview's own length (e.g. 00:01 / 00:30).
(12/03) When the preview finishes a scene during playback, the next scene card is selected automatically, and the card list scrolls if needed so the selected card stays visible.

## pm-90

pm / 6-1_Storyboard Overview / I12654:18224;12488:259542

After generation, the first scene card is selected by default. Users cannot deselect scene cards; one scene must always remain selected.
User can click a scene card to select it. The selected card will be highlighted.
User can play the ’animatic result’ in Story Preview before generating the video. Full Screen is supported.
(9/15更新) While playing the animatic, if the user selects a different version, playback will pause and the playhead will seek to the beginning of the selected scene.
User can change Model, Resolution, and Subtitles (9/23 更新).
(10/23更新) Regenerate Storyboard always stays enabled.

## pm-91

pm / 6-1_Storyboard Overview / 14447:11506

(10/28更新) 如果遇到分鏡圖生成失敗的情況，先回去找有沒有gen成功的，有的話就顯示上一版，如果真的都沒有，就顯示 Failed 狀態

## pm-92

pm / 6-1_Storyboard Overview / I12970:199651;15798:13137

Summary field (12/03 editable overlay)

## pm-93

pm / 6-1_Storyboard Overview / I12970:199651;15798:13159

Script field (12/03 editable overlay)

## pm-94

pm / 6-1_Storyboard Overview / I12970:199685;12488:259542

A scene whose storyboard image failed shows a Failed card instead of a thumbnail. Its theme and summary are still there, so only the image is missing.
Hovering the failed card shows a tooltip with the reason and the refund: We couldn't complete the generation because the submitted content may violate our Terms of Service. The credits have been refunded. Revise your input and try again.
Story Preview shows a black screen for that scene, and Generate Video stays disabled while any scene has failed, so the video is never built from an incomplete storyboard.
User has two ways to recover: Regenerate Storyboard from this step, or open the scene and use Regenerate photo for that one scene only.
Inside the scene popup, Scene Image Preview shows the same Failed state and the same tooltip.
Regenerate photo is enabled in this state even though the summary and script have not been changed, because there is no image to keep.
UI for the failed state on the card and in the popup is TBD. (10/29-2更新) 點擊 Failed 卡片會直接開啟該 scene 的 Edit popup。
(10/30更新) Scene 圖片失敗時：有上一版成功的，顯示並播放上一版的圖和聲音。完全沒有成功過的版本（例如第一次 Generate Storyboard 的 TTI 失敗），顯示 Failed，預覽黑屏、靜音、沒有字幕。之後 Regenerate photo 或 Regenerate Storyboard 成功，會恢復旁白與字幕。
(10/30-2更新) 沒有上一版的 Failed 卡片，hover 時顯示的 tooltip 最後補一句：Voice-over or subtitles are missing for this scene. You can regenerate the photo to try again.

## pm-95

pm / 6-1_Storyboard Overview / 15974:13577

(12/09) 修訂稿 – 字幕位置

## pm-96

pm / 6-1_Storyboard Overview / 15974:13578

(12/09) 修訂稿｜字幕位置（#445454a7aa11）

## pm-97

pm / 6-1_Storyboard Overview / 15974:13579

新增規則；粉紅字＝12/09 新增。Story Preview（animatic）與 Video Production 影片都適用。

## pm-98

pm / 6-1_Storyboard Overview / 15974:13580

(12/09) 字幕位置依影片比例分開設定。量法：字幕最後一行的底部到畫面底部的距離 ÷ 畫面高度；字幕從這條線往上長，兩行時往上加。一律用百分比，不用 px。
• 16:9：約 7%（目前約 13%，偏高，要往下移）
• 1:1：約 7%
• 9:16：約 18%（目前約 13%，要往上移；避開 TikTok／Reels／Shorts 下方約 16～25% 的 UI，使用者轉貼後字幕不會被擋）
參考：Netflix／SMPTE title safe（離邊至少 5%）；TikTok、Reels、Shorts 在 1080×1920 下方約 300～480 px 會被 UI 蓋住。

## pm-99

pm / 6-2_Edit Story Parts / I12673:52204;12488:259542

10/18 更新 
User can click the pencil icon on a scene card to open the Edit popup.
The popup opens with the content of that scene only. Other scenes are not affected.
在 popup 裡面的任何編輯、regen 行為，都不會新增小版本。

## pm-100

pm / 6-2_Edit Story Parts / I12673:52678;15798:13137

Summary field (12/03 editable overlay)

## pm-101

pm / 6-2_Edit Story Parts / I12673:52678;15798:13144

expand (12/03)

## pm-102

pm / 6-2_Edit Story Parts / I12673:52678;15798:13159

Script field (12/03 editable overlay)

## pm-103

pm / 6-2_Edit Story Parts / I12673:52678;15798:13166

expand (12/03)

## pm-104

pm / 6-2_Edit Story Parts / 14877:11545

10/18更新 
Theme 是不可被 User 編輯的欄位， 但當使用者修改 Summary 或 Script，且修改後的內容與原本的 Theme 差異較大時，AI 還是可能會同步更新 Theme，以反映最新的故事內容。
User 僅能編輯 Summary 和 Script。每個可編輯的欄位都會顯示各自的 char counter。
User 可以點擊垃圾桶來清除 Summary 或 Script。
Regenerate photo 在 user 修改 Summary 或 Script 之前會維持 disabled 狀態。
Regenerate photo 也會一併重新產生這個 scene 的 voice-over，以確保 photo、script 和 voice-over 一致。
User 可以點 Cancel 或 X 離開，不會儲存變更。點 Confirm 則會儲存變更。 當 photo 正在 generate 時，Cancel 和 X 兩個按鈕都會 disabled。
(11/05) Regenerate photo 時，所有 scene 的 voice-over 一起重新生成（原規則只重生這個 scene），確保 Story Preview 聲音連貫；其他 scene 的 theme、summary、script、圖片不變。 
 (11/05) 會重生 voice-over 的情況：Regenerate photo、6-3 的 Regenerate Storyboard、Retry voice-over；Edit with AI 依改動幅度可能會更新 voice-over，也可能不會；手動編輯只改文字，不重生 voice-over
(11/05) popup 內重生仍不新增版本：其他 scene 的新 voice-over 直接覆蓋目前版本的 voice-over。
(11/05) 要等所有 scene 的 voice-over 完成才算重生結束；某個 scene 的 voice-over 失敗時，處理方式同 6-3_Error Handling 表格 #4（沿用上一版並顯示提示與 Retry voice-over）。

## pm-105

pm / 6-2_Edit Story Parts / 15799:13414

說明 (12/03 修改)

## pm-106

pm / 6-2_Edit Story Parts / 15799:13421

(12/03) Summary and Script each get an expand icon at the bottom-right of the field (after the trash icon). Clicking it opens a larger dialog for reading and editing that field (see "(12/03) Expand Script" frame).
(12/03) Script limit changes from 1000 to 2000 characters. Summary stays at 1000.

## pm-107

pm / 6-2_Edit Story Parts / I12673:52686;15798:13137

Summary field (12/03 editable overlay)

## pm-108

pm / 6-2_Edit Story Parts / I12673:52686;15798:13144

expand (12/03)

## pm-109

pm / 6-2_Edit Story Parts / I12673:52686;15798:13159

Script field (12/03 editable overlay)

## pm-110

pm / 6-2_Edit Story Parts / I12673:52686;15798:13166

expand (12/03)

## pm-111

pm / 6-2_Edit Story Parts / 14136:175782

10/18 補充：
使用者可透過兩種方式編輯 Summary 和 Script：
 (上) 手動編輯 → 直接手動修改 Summary 和 Script 欄位
(下) 透過 Edit with AI 編輯

請注意，上述的 2 種編輯方式都不會影響 Storyboard Image Preview，也就是說：
手動編輯 Summary、手動編輯 Script
透過 Edit with AI 編輯 Summary、透過 Edit with AI 編輯 Script
都不會影響 Storyboard Image Preview。 
Q: 那 Storyboard Image Preview 更新的時機為何？
A: 只有在 User 自行點擊 Regenerate Photo 時， Storyboard Image Preview 才會更新。
（ 註：Engine 在 Regenerate Photo 時，主要是參考 Summary 的描述）

## pm-112

pm / 6-2_Edit Story Parts / 14902:11529

11/05 修改版（原說明未動）

## pm-113

pm / 6-2_Edit Story Parts / 14902:11532

10/18更新 
User can edit the scene in two ways: type directly in Summary and Script (Theme is read-only), or describe the change in Edit with AI.
Adding new characters is not supported at this step, so if the user asks Edit with AI to add a character, need to tell them it cannot be done at this step. See here.
(11/16) Edit with AI only changes text (and voice-over), so it never generates scene images or costume photos and never shows the Additional Generation Needed dialog. If the system detects a request to add a scene, it must show the required credit amount and ask for confirmation before proceeding. See here.
(11/05) 手動編輯只會改 Summary／Script 的文字，不會更新圖片，也不會更新 voice-over。
(11/05) Edit with AI 也不會更新圖片；但依改動幅度，有時會一併更新 voice-over，有時不會（RD 確認）。會更新時，所有 scene 的 voice-over 一起重生、不新增版本。
(11/05) 圖片只有按 Regenerate photo 才會更新。

## pm-114

pm / 6-2_Edit Story Parts / I12691:52830;12488:259542

10/18更新 
Edit with AI will write its result back into the matching fields.
User can click a suggestion tag to quickly fill Edit with AI instead of typing the instruction.
Available tags: 
Sync the summary and script
Make the scene more emotional
Add more dialogue.
User can still edit the text after clicking a tag.
When the user clicks Send in Edit with AI, if the user has made manual edits to Summary or Script, show a warning that Edit with AI may overwrite those edits before proceeding.
See Error Handling: Edit with AI after manual edits.

## pm-115

pm / 6-2_Edit Story Parts / 14902:11533

11/05 修改版（原說明未動）

## pm-116

pm / 6-2_Edit Story Parts / 14902:11536

10/18更新 
AI decides which fields need to be updated. Only those fields show the updating state.
A field being updated is read-only until the update finishes.
User can undo a change with Ctrl+Z. (10/29-2更新) Edit with AI 更新進行中不能做其他操作，Regenerate photo 為 disabled。
(11/05) Edit with AI 有時會一併更新 voice-over（見 #3）。voice-over 的重生包在生成 script／summary 的流程裡，沒有獨立的「voice-over 生成中」狀態，畫面不另外顯示；可以與不能進行的操作都和 Edit with AI 生成時一樣。
(11/13) Edit with AI 改到會影響旁白的劇情時，所有 scene 的 voice-over 一起重生並收費，send 按鈕下的點數包含 voice-over。(11/16) Edit with AI 只改文字並重生 voice-over＋STT，不畫定裝照、場景圖，也不跳 6-5。
(11/13) Regenerate photo 重生 voice-over 時是所有 scene 一起重生（不是只有這個 scene），按鈕點數包含 voice-over（Voice design＋STT）；需要加做定裝照或場景圖時先跳 Additional Generation Needed（見 6-5）；(11/16) 已成功的定裝照／場景圖沿用，只補缺的。手動編輯 Summary／Script 後按 Confirm 不會重生 voice-over。

## pm-117

pm / 6-2_Edit Story Parts / 14877:11535

The updated content replaces the previous text in the fields AI changed.
Once Summary or Script has changed, Regenerate photo becomes enabled.
→ If this scene has already been regenerated by Regenerate Storyboard on the Storyboard page, Regenerate photo stays disabled in the popup.
Regenerating the photo is optional. User can confirm without regenerating.
→ If the user confirms without regenerating, Regenerate photo is still enabled the next time this popup is opened.
(11/05更新) 對沒有勾選的 scene，Regenerate Storyboard 只重生 voice-over，不影響 Regenerate photo 的狀態：原本 disabled 就維持 disabled，原本可以按就維持可以按（仍以 Summary／Script 有沒有改過判斷）。
(11/16) 例外：Regenerate Storyboard 時失敗的 scene（含定裝照或場景圖失敗而沒畫的），popup 內 Regenerate photo 維持可按，讓使用者重生。

## pm-118

pm / 6-2_Edit Story Parts / I12691:52912;12488:259542

10/18更新 
While the image is generating, Scene Image Preview shows the generating state.
Confirm, Cancel, X, Regenerate photo and the Edit with AI send button are disabled until generation finishes.
User can still type in Edit with AI while waiting.
The popup cannot be closed while the image is generating: X is disabled, same as Cancel.  (10/29-2更新) Regenerate photo 進行中的時候，Summary 與 Script 不能手動修改（IRIS 不支援多工）。Edit popup 不支援點空白處關閉。

## pm-119

pm / 6-2_Edit Story Parts / I12691:57922;12488:259542

10/18 更新
The new image replaces the previous one in Scene Image Preview.
Confirm, Cancel become available again.
User can regenerate again if they are not satisfied.
Once the new image is generated, the scene counts as synced, so Confirm will not show the sync reminder.
See ‘Sync Reminder’ here

## pm-120

pm / 6-2_Edit Story Parts / 15296:12397

(11/13) 提案 v2：部分內容失敗提示（global）

## pm-121

pm / 6-2_Edit Story Parts / 15296:12557

Annotation (11/13)

## pm-122

pm / 6-2_Edit Story Parts / 15296:12558

(11/13) Popup 內顯示提示文字，實際 UI 由 UI designer 決定

## pm-123

pm / 6-2_Edit Story Parts / 15296:12555

Annotation (11/13)

## pm-124

pm / 6-2_Edit Story Parts / 15296:12556

(11/13) 失敗提示改放在 Story Preview 上方（global），Retry 一起重生失敗項目並收費。scene 卡片不再各自顯示。實際 UI 由 UI designer 決定

## pm-125

pm / 6-2_Edit Story Parts / I14136:175790;12488:259542

10/18更新
如果 voice over 生成失敗，在popup跟storyboard都會顯示”旁白生成失敗”的說明。
如果遇到 voice over 生成失敗，在影片播放時，會改為播放先前已經生成好的 audio。真的都沒有已經生成好的 audio 的話，則靜音。
10/30-2更新 
旁白沒出來時，提示分兩套文字：
內容違規造成的失敗：Voice-over Generation Failed. The content may violate our Terms of Service. Revise the Summary or Script manually or using Edit with AI, then try again.
(11/05) 其他原因（跳過、服務出錯、重新整理或換裝置後缺旁白）：Voice-over Generation Failed. We couldn't generate the voice-over for this scene. Click Retry voice-over to try again.（原文案 Regenerate the photo to try again. 已不適用）
(11/05) 失敗提示旁新增「Retry voice-over」按鈕，只有該 scene 顯示 Voice-over Generation Failed 時才出現。按鈕的位置、樣式、icon 等實際 UI 由 UI designer 決定。
(11/05) 按下後只重生 voice-over、不扣點、不跳確認 dialog；theme、summary、script、圖片都不變。
(11/05) 為了維持聲音一致，所有 scene 的 voice-over 一起重生；不新增版本，直接覆蓋目前選取版本的 voice-over（同 popup 內 Regenerate photo 的規則）。
(11/05) 重生中：按鈕 disabled，Story Preview 不可播放，Regenerate Storyboard 與 Generate Video disabled。
(11/05) 成功：提示消失，Story Preview 播放新的 voice-over。仍失敗：沿用原本的 voice-over（沒有則靜音），提示與按鈕保留，可以再試。
(11/05) 內容違規時，使用者需先手動或用 Edit with AI 修改 Summary／Script，再按 Retry voice-over（手動編輯本身不會重生 voice-over）。
(11/13) 更新：所有 scene 的 voice-over 一起生成，失敗也是全部一起失敗，因此失敗提示改成 global（見 6-3 Error #4）。Edit popup 內文案改為：Voice-over for your story couldn't be generated. You can retry from the storyboard.（popup 內不放 Retry 按鈕）
(11/13) Retry voice-over 改為收費（取代上面 11/05「不扣點」），不跳確認 dialog；失敗時退點。
(11/13-2) Voice-over 改用 Voice design 生成（不用 TTS）。失敗提示擴大為「部分內容失敗」，列出 Voice-over／Subtitles／Character outfits／Scene images，Retry 一起重生失敗項目並收費（見 6-3 Error #4）。
(11/13) 目前規則（取代上面劃線的內容）：
(11/13) Voice-over 用 Voice design 生成（不用 TTS），所有 scene 一起生成、一起失敗；重生 voice-over 時字幕（STT）一起重做，背後也可能加做定裝照、場景圖。
(11/13) 任一項目失敗：失敗提示改為 global，顯示在 Storyboard 的 Story Preview 上方，附 Retry 按鈕；scene 卡片不再各自顯示。文案為 general，不列出失敗的是哪些項目：Some parts of your storyboard couldn't be generated. Click Retry to generate them again.
(11/13) Edit popup 內只顯示提示文字：Some parts of your storyboard couldn't be generated. You can retry from the storyboard.
(11/13) Voice-over 失敗時，所有 scene 沿用上一版的 voice-over，沒有上一版則靜音；定裝照或場景圖失敗時，用到它的分鏡圖也算失敗。失敗項目退點。
(11/13) Retry：一起重生所有失敗的項目，扣這些項目的點數（顯示在按鈕上），不跳確認；不新增版本，直接覆蓋目前選取的版本。重生中 Retry、Story Preview 播放、Regenerate Storyboard、Generate Video 都 disabled。成功後提示消失，仍失敗則提示與按鈕保留。
(11/13) 內容違規造成的失敗仍用上方的違規文案，使用者需先手動或用 Edit with AI 修改 Summary／Script 再 Retry（手動編輯本身不會重生 voice-over）。
詳見 6-3 Error #4。
(11/16) 定裝照或場景圖失敗時，用到它的分鏡圖不畫、算失敗；Retry 一起重做失敗 scene 的分鏡圖（只補缺的定裝照／場景圖）＋voice-over＋STT。
(11/16) Retry 一律用每個失敗 scene／clip「目前的內容」（含使用者手改的部分）重做，不做文字同步（不跑 Refine），手改的文字維持原樣。 失敗的 scene 被手改過時，Retry 也會一起重生整集 voice-over＋STT（詳見 6-3 Error #4）。

## pm-126

pm / 6-2_Edit Story Parts / 15456:12407

(11/18) 修訂稿 – 6-2 #3

## pm-127

pm / 6-2_Edit Story Parts / 15456:12408

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-128

pm / 6-2_Edit Story Parts / 15456:12409

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-129

pm / 6-2_Edit Story Parts / 15456:12410

10/18更新 
User can edit the scene in two ways: type directly in Summary and Script (Theme is read-only), or describe the change in Edit with AI.
Adding new characters is not supported at this step, so if the user asks Edit with AI to add a character, need to tell them it cannot be done at this step. See here.
(11/16) Edit with AI only changes text (and voice-over), so it never generates scene images or costume photos and never shows the Additional Generation Needed dialog. If the system detects a request to add a scene, it must show the required credit amount and ask for confirmation before proceeding. See here.
(11/18) Edit with AI 送出後需要額外生成的內容（voice-over＋STT、場景圖、定裝照等）直接生成並扣點，不跳 Additional Generation Needed（6-5）。這是「按鈕顯示低消、補做先跳 dialog」原則的唯一例外。
(11/05) 手動編輯只會改 Summary／Script 的文字，不會更新圖片，也不會更新 voice-over。
(11/05) Edit with AI 也不會更新圖片；但依改動幅度，有時會一併更新 voice-over，有時不會（RD 確認）。會更新時，所有 scene 的 voice-over 一起重生、不新增版本。
(11/05) 圖片只有按 Regenerate photo 才會更新。

## pm-130

pm / 6-2_Edit Story Parts / 15456:12411

(11/18) 修訂稿 – 6-2 #5

## pm-131

pm / 6-2_Edit Story Parts / 15456:12412

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-132

pm / 6-2_Edit Story Parts / 15456:12413

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-133

pm / 6-2_Edit Story Parts / 15456:12414

User can click the send button or press Enter to submit.
The send button stays disabled while the Edit with AI field is empty.
Credit cost is shown below the send button.
(11/18) 改為顯示 At least ⓒ N（N＝一定會做的 IRIS 點數）；需要額外生成的內容另外扣點，不跳 dialog。Storyboard 與 Video Production 的 Edit popup 都一樣。

## pm-134

pm / 6-2_Edit Story Parts / 15456:12415

(11/18) 修訂稿 – 6-2 #6

## pm-135

pm / 6-2_Edit Story Parts / 15456:12416

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-136

pm / 6-2_Edit Story Parts / 15456:12417

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-137

pm / 6-2_Edit Story Parts / 15456:12418

10/18更新 
AI decides which fields need to be updated. Only those fields show the updating state.
A field being updated is read-only until the update finishes.
User can undo a change with Ctrl+Z. (10/29-2更新) Edit with AI 更新進行中不能做其他操作，Regenerate photo 為 disabled。
(11/05) Edit with AI 有時會一併更新 voice-over（見 #3）。voice-over 的重生包在生成 script／summary 的流程裡，沒有獨立的「voice-over 生成中」狀態，畫面不另外顯示；可以與不能進行的操作都和 Edit with AI 生成時一樣。
(11/13) Edit with AI 改到會影響旁白的劇情時，所有 scene 的 voice-over 一起重生並收費，send 按鈕下的點數包含 voice-over。(11/16) Edit with AI 只改文字並重生 voice-over＋STT，不畫定裝照、場景圖，也不跳 6-5。(11/18) send 按鈕下只顯示 IRIS 的低消（At least ⓒ N），voice-over＋STT 另外扣點；需要時也會直接加生定裝照、場景圖並扣點，不跳 6-5。
(11/13) Regenerate photo 重生 voice-over 時是所有 scene 一起重生（不是只有這個 scene），按鈕點數包含 voice-over（Voice design＋STT）；需要加做定裝照或場景圖時先跳 Additional Generation Needed（見 6-5）；(11/16) 已成功的定裝照／場景圖沿用，只補缺的。手動編輯 Summary／Script 後按 Confirm 不會重生 voice-over。

## pm-138

pm / 6-2_Edit Story Parts / 15799:13287

(12/03) Expand Script

## pm-139

pm / 6-2_Edit Story Parts / I15799:13291;15798:13137

Summary field (12/03 editable overlay)

## pm-140

pm / 6-2_Edit Story Parts / I15799:13291;15798:13144

expand (12/03)

## pm-141

pm / 6-2_Edit Story Parts / I15799:13291;15798:13159

Script field (12/03 editable overlay)

## pm-142

pm / 6-2_Edit Story Parts / I15799:13291;15798:13166

expand (12/03)

## pm-143

pm / 6-2_Edit Story Parts / 15799:13358

Script field (12/03 editable overlay)

## pm-144

pm / 6-2_Edit Story Parts / 15799:13412

(12/03) note

## pm-145

pm / 6-2_Edit Story Parts / 15799:13413

(12/03) Opened from the expand icon in Summary / Script.
UI and behavior: same as the expand prompt dialog
in AI Image Generator / AI Video Generator.

## pm-146

pm / 6-2_Edit Story Parts / 15799:13430

說明 (12/03 修改)

## pm-147

pm / 6-2_Edit Story Parts / 15799:13437

(12/03) Expand Summary / Script (Storyboard and Video Production Edit popups)
1. Clicking the expand icon opens a larger dialog with the field's current text. The UI and behavior follow the expand prompt dialog in AI Image Generator / AI Video Generator.
2. Edits made in the dialog are written back to the field only when the user clicks Confirm.
3. Closing with X, clicking outside, or pressing Esc after making changes asks "Discard Unsaved Changes?" (Cancel / Discard). With no changes, the dialog just closes.
4. The dialog keeps the field's character counter, limit (Summary 1000, Script 2000) and trash icon.
5. While a photo/video is regenerating, Summary and Script are locked: expand still opens the dialog so the user can read the text, but it can't be edited. While Edit with AI is updating a field, that field's expand icon is disabled, because its text is about to be replaced.

## pm-148

pm / 6-2_Edit Story Parts / 15854:13573

(12/07) 修訂稿 – 6-2 #6

## pm-149

pm / 6-2_Edit Story Parts / 15854:13574

(12/07) 修訂稿｜#0eb6ccd3471b Edit with AI 執行中兩欄一起顯示更新中

## pm-150

pm / 6-2_Edit Story Parts / 15854:13575

原文保留不動；粉紅字＝12/07 修改（取代前兩行「只有被改的欄位顯示更新中」）。確認後再套用到原文。

## pm-151

pm / 6-2_Edit Story Parts / 15854:13576

10/18更新 
(12/07) While Edit with AI is running, Summary and Script both show the updating (processing) state and are read-only, and both expand icons are disabled. Each field is written back when the update finishes. Reason: Edit with AI and the suggestion tags may rewrite the whole scene, so which field changes is only known at the end.
User can undo a change with Ctrl+Z. (10/29-2更新) Edit with AI 更新進行中不能做其他操作，Regenerate photo 為 disabled。
(11/05) Edit with AI 有時會一併更新 voice-over（見 #3）。voice-over 的重生包在生成 script／summary 的流程裡，沒有獨立的「voice-over 生成中」狀態，畫面不另外顯示；可以與不能進行的操作都和 Edit with AI 生成時一樣。
(11/13) Edit with AI 改到會影響旁白的劇情時，所有 scene 的 voice-over 一起重生並收費，send 按鈕下的點數包含 voice-over。(11/16) Edit with AI 只改文字並重生 voice-over＋STT，不畫定裝照、場景圖，也不跳 6-5。(11/18) send 按鈕下只顯示 IRIS 的低消（At least ⓒ N），voice-over＋STT 另外扣點；需要時也會直接加生定裝照、場景圖並扣點，不跳 6-5。
(11/13) Regenerate photo 重生 voice-over 時是所有 scene 一起重生（不是只有這個 scene），按鈕點數包含 voice-over（Voice design＋STT）；需要加做定裝照或場景圖時先跳 Additional Generation Needed（見 6-5）；(11/16) 已成功的定裝照／場景圖沿用，只補缺的。手動編輯 Summary／Script 後按 Confirm 不會重生 voice-over。

## pm-152

pm / 6-2_Edit Story Parts / 15854:13577

說明 (12/07 修改)

## pm-153

pm / 6-2_Edit Story Parts / 15854:13579

(12/03) Expand Summary / Script (Storyboard and Video Production Edit popups)
1. Clicking the expand icon opens a larger dialog with the field's current text. The UI and behavior follow the expand prompt dialog in AI Image Generator / AI Video Generator.
2. Edits made in the dialog are written back to the field only when the user clicks Confirm.
3. Closing with X, clicking outside, or pressing Esc after making changes asks "Discard Unsaved Changes?" (Cancel / Discard). With no changes, the dialog just closes.
4. The dialog keeps the field's character counter, limit (Summary 1000, Script 2000) and trash icon.
5. While a photo/video is regenerating, Summary and Script are locked: expand still opens the dialog so the user can read the text, but it can't be edited. (12/07) While Edit with AI is updating, the expand icons of both Summary and Script are disabled, because either text may be replaced (replaces "that field's expand icon is disabled").

## pm-154

pm / 6-2_Edit Story Parts / 15890:13573

(12/08) 修訂稿 – 6-2 #5

## pm-155

pm / 6-2_Edit Story Parts / 15890:13574

(12/08) 修訂稿｜Edit with AI 點數文案

## pm-156

pm / 6-2_Edit Story Parts / 15890:13575

原文保留不動；粉紅字＝12/08 新增，灰色刪除線＝12/08 取代。確認後再套用到原文。

## pm-157

pm / 6-2_Edit Story Parts / 15890:13576

User can click the send button or press Enter to submit.
The send button stays disabled while the Edit with AI field is empty.
Credit cost is shown below the send button.
(11/18) 改為顯示 At least ⓒ N（N＝一定會做的 IRIS 點數）；需要額外生成的內容另外扣點，不跳 dialog。Storyboard 與 Video Production 的 Edit popup 都一樣。
(12/08) 文案改為「At least N credits per request」（取代 At least ⓒ N），不使用 credit icon；顯示位置以設計稿為主。Storyboard 與 Video Production 的 Edit popup 都一樣，其他說明裡提到 At least ⓒ N 的地方一併以此為準。

## pm-158

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / I12758:82919;12488:259542

10/19 更新
Regenerate Storyboard lets users apply their changes across the whole storyboard in one click,  so instead of regenerating parts one by one, users can regenerate all parts at once.
By default, regenerating storyboard updates each part’s photo, summary, script, and voice-over to keep all scenes synchronized.
不管有沒有修改任何內容，Regenerate Storyboard button 都會維持 enabled。只有在 regeneration 執行期間才會是 disabled。

## pm-159

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / I12758:82929;12488:259542

Every card shows the generating state at the same time.
Regenerate Storyboard and Generate Video stay disabled until regeneration finishes.
Story Preview cannot be played while regeneration is running. (10/29-2更新) 重生中不擋 Rename project（若 RD 認為存檔會衝突再調整）。

## pm-160

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / I12960:197837;12488:259542

Subtitle style for ‘Animatic Video’ should sync Storytelling’s default subtitle style.
(9/15更新) While playing the animatic, if the user selects a different version, playback will pause and the playhead will seek to the beginning of the selected part.
(10/29-2更新) 播放 animatic 時點選其他 scene：直接跳到該 scene 起點並接續播放（不暫停）
(10/29-2更新) Animatic 播放器有靜音／取消靜音。
播放中切換版本（取代 9/15 規則）：
(11/05更新) 因為版本改成整體切換，播放 animatic 時切換版本，所有 scene 一起切換到該版本。
(11/05更新) Playhead 留在原位：停在目前播放的同一個 scene，跳到該 scene 在新版本的起點（不同版本的 voice-over 長度可能不同，各 scene 的時間範圍會跟著變，所以不停在完全相同的秒數）。
(11/05更新) 維持原本的播放狀態：正在播放就繼續播放，暫停中就維持暫停（若不好做可以暫停）。

## pm-161

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11542

11/05 更新 說明（待確認）

## pm-162

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11544

11/05 更新

## pm-163

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11545

Regenerate Storyboard 確認 dialog：
不論勾選幾個 parts，按下 Regenerate 後，所有 scene 的 voice-over 都會重新生成，以確保 Story Preview 裡同一個角色的聲音連貫。
勾選的 parts：theme、summary、script、story preview image、voice-over 全部依最新修改重新生成（同原規則）。
未勾選的 parts：theme、summary、script、圖片都沿用目前內容，只重新生成 voice-over。
所有 scene 都會新增一個版本（包含未勾選的 parts），不再是「只有勾選的 part 新增版本」。
(11/13) 點數：按鈕顯示的點數 = 勾選 parts 的點數 + 所有 scene 的 voice-over（Voice design＋STT）點數。需要加做定裝照或場景圖時，按下後先跳 Additional Generation Needed dialog（見 6-5）
Dialog 內文改為（取代原文案）： Selected parts (theme, summary, script, story preview image and voice-over) will be regenerated based on your latest changes. To keep voices consistent, the voice-over for all parts will also be regenerated, so every part gets a new version. Unselected parts keep their current content and image, only the voice-over changes. You can switch the whole storyboard back to a previous version later.
勾選、Select all、Regenerate N parts 按鈕規則不變。
Selecting at least one part is required to enable the Regenerate button. Cancel closes the dialog without making any changes.

## pm-164

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11546

11/05 更新 說明（待確認）

## pm-165

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11548

11/05 更新

## pm-166

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11550

11/05 更新 說明（待確認）

## pm-167

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11552

11/05 更新

## pm-168

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 15972:13577

(12/08) 修訂稿 – Regenerate Storyboard 點數顯示

## pm-169

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 15972:13578

(12/08) 修訂稿｜Regenerate Storyboard 外層按鈕不顯示點數（#ca72fc96cdd0）

## pm-170

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 15972:13579

原文保留不動；粉紅字＝12/08 新增。確認後再套用到原文。

## pm-171

pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 15972:13580

(12/08) 頁面上的 Regenerate Storyboard 按鈕不顯示點數，只在確認 dialog 的 Regenerate N parts 按鈕上顯示（依勾選的 parts 計算）。
理由：按外層按鈕只是打開 dialog，不會直接扣點；外層先顯示點數會讓使用者以為按了就扣點、或以為要收兩次，勾選後點數變動也容易誤會；不顯示也比較願意點開。
Video Production 的 Regenerate All Videos 同樣規則（見 7-3）。

## pm-172

pm / 6-4_Generate Video / I12827:25933;12488:259542

A progress bar and percentage show how far the generation has got.
(10/29-3更新) If the user leaves the page, they can come back to this project from My Projects. 
(10/29-2更新) 進度條與百分比是模擬的（很難算出實際花費時間），不代表實際進度。
(11/16) 開拍 scene 前，系統先為每個角色生成 4 秒自介影片作為聲音參考（收費、不提示使用者）；失敗自動重試 1 次，仍失敗退回自介片點數、不擋，該角色不使用專屬聲音。

## pm-173

pm / 6-4_Generate Video / 15805:13461

說明 (12/03 修改)

## pm-174

pm / 6-4_Generate Video / 15805:13468

(12/03) Creating your drama video (also 8-1 Generate Video In New Project): rotating messages
1. Getting your cast ready…
2. Bringing your scenes to life…
3. Adding sound and dialogue…
4. Adding subtitles…
5. Polishing the details…
6. Lining up your final cut…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm-175

pm / 6-4_Generate Video / 15848:13582

說明 (12/07 修改)

## pm-176

pm / 6-4_Generate Video / 15848:13584

(12/07) Creating your drama video (also 8-1 Generate Video In New Project): rotating messages
1. Getting your cast ready…
2. Bringing your scenes to life…
3. Adding sound and dialogue…
4. Adding subtitles…
5. Polishing the details…
Messages show in order under the progress bar, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped.
(12/07) After the last message, start again from message 1 and keep looping until generation finishes (replaces "if all have been shown, the last one stays").
(12/07) Removed "Lining up your final cut…" because it sounds like the final step; looping back from it would look like progress going backwards. The remaining messages have no fixed order.
All are new strings for RD to add and send for translation.

## pm-177

pm / 6-4_Generate Video / 15456:12419

(11/18) 修訂稿 – 6-4 Generate Video

## pm-178

pm / 6-4_Generate Video / 15456:12420

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-179

pm / 6-4_Generate Video / 15456:12421

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-180

pm / 6-4_Generate Video / 15456:12422

User can click Generate Video to turn the storyboard into the final video.
The video is built from the currently selected version of every scene, and from the Model and Resolutionset in Video Settings.
User should check Video Settings before clicking, because these settings are applied to the whole video.
Generate Video stays disabled while any scene is still generating.
(11/18) 目前選取的版本裡，只要有 scene 的分鏡圖是失敗狀態（包含用到的定裝照或場景圖失敗而沒畫的），Generate Video 也維持 disabled，要先補生成功才能進下一步。只有 animatic 的 voice-over（含跟著它的字幕）失敗不擋。理由：分鏡圖失敗通常是改到了會讓生成出問題的內容，直接拍影片大概率也會失敗。

## pm-181

pm / 8-3_flow: 2->1->2 / 15793:13137

(12/03) Removed label

## pm-182

pm / 8-3_flow: 2->1->2 / 15793:13138

(12/03) Removed: no "Back to Outline?" dialog.
Previous goes straight back to Story Outline.

## pm-183

pm / 8-3_flow: 2->1->2 / 15793:13140

(12/03) designer note

## pm-184

pm / 8-3_flow: 2->1->2 / 15793:13141

(12/03) Low-key hint, only when the user
came back after choosing characters or
scenes. Position & style: UI designer.

## pm-185

pm / 8-3_flow: 2->1->2 / 14905:11525

11/05 修改版（原說明未動）

## pm-186

pm / 8-3_flow: 2->1->2 / I14905:11525;12488:259542

Continue to Characters & Scenes takes the user forward again.
If the outline was changed, characters and scenes are regenerated from the new outline and replace the existing ones.
If the outline was not changed, the existing characters and scenes are kept and nothing is regenerated.
(11/05) If only the Title was changed and the outline was not, the existing characters and scenes are kept and nothing is regenerated; only the new Title is saved. (AI RD confirmed: the Title does not affect the story.)

## pm-187

pm / 8-3_flow: 2->1->2 / 14912:11545

11/05 修改版（原說明未動）

## pm-188

pm / 8-3_flow: 2->1->2 / I14912:11545;12488:259542

As long as no storyboard has been generated yet, Previous shows a confirmation dialog first, because editing the outline can replace every character and scene already created at this step.
Once a storyboard has been generated, the earlier steps become read-only, so this dialog is not shown.
The dialog can be turned off with Don't show again.
(11/05) Characters are no longer auto-matched; only scenes are. The dialog copy "the characters and scenes originally matched to your story" may need to change to fit (copy TBD).
(11/05) If the user edits the outline content, every character card is reset to the empty state on returning to Characters & Scenes, and the user chooses characters again. Changing only the Title does not reset anything.

## pm-189

pm / 8-3_flow: 2->1->2 / 15793:13142

說明 (12/03 修改)

## pm-190

pm / 8-3_flow: 2->1->2 / 15793:13149

As long as no storyboard has been generated yet, Previous shows a confirmation dialog first, because editing the outline can replace every character and scene already created at this step. The dialog can be turned off with Don't show again.
(12/03) The Back to Outline? dialog is removed. Previous on Characters & Scenes goes straight back to Story Outline. Once a storyboard has been generated, the earlier steps are still read-only (no change).

## pm-191

pm / 8-3_flow: 2->1->2 / 15793:13150

說明 (12/03 修改)

## pm-192

pm / 8-3_flow: 2->1->2 / 15793:13157

(12/03) When the user comes back to Story Outline after choosing at least one character or scene, a low-key hint appears near Continue to Characters & Scenes:
"Editing the outline may change the characters and scenes you've set."
If nothing was chosen in Characters & Scenes, no hint is shown. The reset rule itself is unchanged: editing the Outline content resets the character and scene cards to the empty state; changing only the Title does not. Exact position and style: UI designer.

## pm-193

pm / 6-2_Error_Handling / 12740:15768

Out-of-scope request in Edit with AI
(10/18 更新為”僅不能新增角色”)

## pm-194

pm / 6-2_Error_Handling / 12740:15782

Show a dialog as soon as generation fails. Do not leave Scene Image Preview in a loading state.
Keep the previous image and refund the credits.
Confirm, Cancel and Regenerate photo become available again.
(11/16) 用到的定裝照或場景圖失敗時，分鏡圖不畫、同樣算失敗並退回分鏡圖點數；已成功的定裝照／場景圖保留不退。再按 Regenerate photo 只補缺的、已有的沿用。

## pm-195

pm / 6-2_Error_Handling / 14556:11605

Edit with AI after manual edits  (10/29更新)

## pm-196

pm / 6-2_Error_Handling / 14561:11611

New scene detected (10/29更新)

## pm-197

pm / 6-2_Error_Handling / 14561:11612

(10/29-2更新) IRIS 偵測到內容含新 scene（環境圖）時：Edit with AI、Refine with AI、Regenerate photo／video、Regenerate Storyboard／All Videos、Generate Video。
(11/13) 此 dialog 已取消，改用通用的 Additional Generation Needed dialog（見 6-5）。

## pm-198

pm / 6-2_Error_Handling / 14545:4

(10/29更新) Edit with AI 要求復原／回到上一版

## pm-199

pm / 6-4_Error Handling / 12826:13270

Confirm the spend before starting, since this is the most expensive action in the flow and cannot be undone.
Generate Video: start generating and move to the Video Production step.
Cancel: stay on Storyboard with everything unchanged.
(11/13) 需要加做定裝照或場景圖時，不另外跳 Additional Generation Needed，直接合併在這個 dialog：Message 補一句「To keep your characters and scenes consistent, a few extra visuals will also be generated.」，Generate Video 按鈕的點數加上加做的點數。

## pm-200

pm / 6-4_Error Handling / 12826:13288

(10/29-3更新) Warn before leaving rather than cancelling.
The user can come back to this project from My Projects.

## pm-201

pm / 6-4_Error Handling / 14349:4

(10/24更新) All videos failed

## pm-202

pm / 6-4_Error Handling / 14349:6

Stay on Storyboard (do not move to Video Production) and show an error message.
Credits for the failed videos are refunded.
No notification email is sent.
(11/16) 用到的定裝照或場景圖失敗時，該 clip 不拍、算失敗並退點。角色自介影片失敗不算在這裡：自動重試 1 次，仍失敗退回自介片點數、不擋、不提示。
(11/16) 只在全部 clip 都失敗時停在 Storyboard；部分 clip 失敗或字幕失敗時進入 Video Production，失敗 clip 顯示 Failed，並顯示「部分內容失敗」提示＋Retry（見 7-1）。

## pm-203

pm / 6-4_Error Handling / 14440:11514

New scene detected (10/28更新)

## pm-204

pm / 6-4_Error Handling / 14440:11516

Show the Add a New Scene? dialog, with the same copy and behavior as 6-2 #7 (Add Scene or Continue Without Adding; no X and no option to cancel the whole action).
(11/13) 改為合併後的 Ready to generate your video? dialog（見 6-4 Error #1），取代 Add a New Scene?。

## pm-205

pm / 6-4_Error Handling / 16045:8

(12/10) Too many characters in a scene for the selected model

## pm-206

pm / 6-4_Error Handling / 16045:9

(12/10) User clicks Generate Video (also Generate Video In New Project, and Regenerate video / Regenerate All Videos in Step 4), and one or more scenes have more characters than the selected model supports. Each model takes a different number of reference images per scene (characters, costume photos, prop sheet and scene images all count). The engine decides whether a scene is over the limit.

## pm-207

pm / 6-4_Error Handling / 16045:10

(12/11) The engine checks right after syncing the text, before generating any extra images (scene images, costume photos, prop sheet) or videos. If any scene is over the limit, it returns an error and nothing is generated.
Block the whole request: do not generate any video, including scenes within the limit, and do not charge credits. Stay on the current page (Storyboard; Video Production for Step 4 regenerations) so the user can adjust the scenes and try again.
Show a general dialog with fixed copy. It does not list the model, the scenes or the limit, and does not suggest switching models.
Replaces the old Too Many Characters check on Story Outline (3-2 Error Handling).
(12/11) Engine is checking whether the check can move before any generation; until confirmed, extra images generated before the error would already be charged.

## pm-208

pm / 6-4_Error Handling / 16045:11

(12/11) Title: Too Many Characters in a Scene
Message: One or more scenes have more characters than the selected model supports. Please edit those scenes to include fewer characters and try again.
CTA: Got it
Same copy on Storyboard and Video Production. Fixed text, nothing filled in.

## pm-209

pm / 7-1_Preview / 15360:12395

If a scene video fails, show a Failed placeholder instead of its thumbnail.
The preview remains playable. The failed scene appears as a black screen for its original duration.
 (10/29-2更新) 有 scene 生成失敗時不擋下載（Export Video 仍可按）。
(11/16) 有 clip 或字幕失敗時，播放器下方顯示 global「部分內容失敗」提示＋Retry（同 Storyboard 的提示，文案改為 your video）。Retry 一起重做：失敗的 clip（只補缺的定裝照／場景圖，已有的沿用）；只有字幕失敗的 clip 只重做 STT、不重拍。不跳確認、不跳 6-5，按鈕顯示完整點數；失敗項目退點。個別 clip 仍可用 Edit Scene 的 Regenerate video。
(11/16) Retry 一律用每個失敗 clip「目前的內容」（含使用者手改的部分）重做，不做文字同步。單獨重做 STT 由 AP 直接呼叫 API（Jerry 11/16）。

## pm-210

pm / 7-1_Preview / I12852:68972;12488:259542

(9/23更新) Subtitle settings (UI TBD) => default on. User can turn on/off subtitle, and the settings will affect Export result.
=> 無論如何都會幫 user gen STT  但 user 可以在 step 4 video production 選擇是否要顯示 subtitle
The elapsed and total time are shown next to the progress bar.
User can click a clip to select it. The player jumps to the start of that scene.
(10/30更新) 某一段的字幕（STT）做不了時，直接跳過、不扣點，那一段沒有字幕。 Step 4 播放與匯出時，那一段不顯示字幕，其他段照常，聲音不受影響。之後 Regenerate video 或 Regenerate All Videos 成功，字幕會恢復。
10/30-2 更新
某一段缺字幕時，在該段 hover 時顯示 tooltip：We couldn't generate the subtitles for this scene. Regenerate the video to try again.
(11/16) 某個 clip 字幕失敗時退回 STT 的點數，用 global Retry 只重做該 clip 的 STT，不需要重拍影片（取代「Regenerate the video to try again」）。

## pm-211

pm / 7-1_Preview / 15359:12390

(11/16) 提案：Video 頁部分內容失敗提示（global）

## pm-212

pm / 7-1_Preview / I15359:12400;12488:259542

(11/16) 有 clip 或字幕失敗時，播放器下方顯示 global「部分內容失敗」提示＋Retry（同 Storyboard，文案改為 your video）。
(11/16) Retry 一起重做失敗的 clip（只補缺的定裝照／場景圖，已有的沿用）；只有字幕失敗的 clip 只重做 STT、不重拍影片。
(11/16) 不跳確認、不跳 6-5，按鈕顯示完整點數；失敗項目退點。個別 clip 仍可用 Edit Scene 的 Regenerate video。

## pm-213

pm / 7-1_Preview / 15359:12408

Annotation (11/16)

## pm-214

pm / 7-1_Preview / 15359:12409

(11/16) Video 頁也有 global 失敗提示＋Retry：一起重做失敗的 clip（只補缺的定裝照／場景圖）；只有字幕失敗的 clip 只重做 STT。實際 UI 由 UI designer 決定

## pm-215

pm / 7-2_Edit Video / 14176:11614

10/19 更新

## pm-216

pm / 7-2_Edit Video / 14176:11615

Edit with AI works the same way as 6-2.
The preview plays the video clip generated for this scene, with that clip's own length shown instead of the whole video length.
Regenerate video is always enabled, whether or not the user has changed anything in this popup (unlike Regenerate photo in 6-2). 
Confirm saves the scene and returns to Video Production. Cancel or X leaves without saving.
Regenerate video regenerates this scene’s video and syncs its summary and script with the new video.
If the user has typed changes and then uses Edit with AI, show the same reminder as 6-2 (what the user typed may be lost or changed).
Theme is read-only here too, same as 6-2: only AI changes it, when the story differs a lot.
(11/13) Video Production 不另做 voice-over（聲音隨影片一起生成），Regenerate video 時會重做 STT（字幕）並收費；需要加做場景圖或定裝照時先跳 Additional Generation Needed（見 6-5），(11/16) 已成功的沿用、只補缺的；用到的定裝照或場景圖失敗時該 clip 不拍、算失敗並退點。
(11/16) Edit with AI 只改文字（只收 IRIS），不拍影片、不做 STT、不跳 6-5。

## pm-217

pm / 7-2_Edit Video / 15799:13422

說明 (12/03 修改)

## pm-218

pm / 7-2_Edit Video / 15799:13429

(12/03) Same as 6-2: Summary and Script have an expand icon at the bottom-right that opens a larger dialog, and the Script limit is 2000 characters (Summary stays at 1000).

## pm-219

pm / 7-3_Regen All Videos & Version Control / 14188:11719

10/19 更新

## pm-220

pm / 7-3_Regen All Videos & Version Control / 14188:11724

10/19 更新

## pm-221

pm / 7-3_Regen All Videos & Version Control / 14188:11730

10/19 更新

## pm-222

pm / 7-3_Regen All Videos & Version Control / 14188:11736

10/19 更新

## pm-223

pm / 7-3_Regen All Videos & Version Control / 15972:13581

(12/08) 修訂稿 – Regenerate All Videos 點數顯示

## pm-224

pm / 7-3_Regen All Videos & Version Control / 15972:13582

(12/08) 修訂稿｜Regenerate All Videos 外層按鈕不顯示點數（#ca72fc96cdd0）

## pm-225

pm / 7-3_Regen All Videos & Version Control / 15972:13583

原文保留不動；粉紅字＝12/08 新增。確認後再套用到原文。

## pm-226

pm / 7-3_Regen All Videos & Version Control / 15972:13584

(12/08) 頁面上的 Regenerate All Videos 按鈕不顯示點數，只在確認 dialog 的 Regenerate N Parts 按鈕上顯示（依勾選的 parts 計算）。
理由：按外層按鈕只是打開 dialog，不會直接扣點；外層先顯示點數會讓使用者以為按了就扣點、或以為要收兩次，勾選後點數變動也容易誤會；不顯示也比較願意點開。
同 Storyboard 的 Regenerate Storyboard（見 6-3）。

## pm-227

pm / 7-3_Error Handling / 12892:12511

Show the dialog as soon as the first failure is detected. 
A failed clip gains no new version. 
Refund the credits for each clip as it fails.
(11/16) 失敗的 clip 與字幕也會出現在播放器下方的「部分內容失敗」提示，可用 Retry 一起重做（見 7-1）。用到的定裝照或場景圖失敗時，該 clip 不拍、算失敗。

## pm-228

pm / 7-3_Error Handling / 14440:11520

New scene detected (10/28更新)

## pm-229

pm / 7-3_Error Handling / 14440:11523

Same as 6-2 #7.
(11/13) 改為 Additional Generation Needed dialog（見 6-5），取代 Add a New Scene?。

## pm-230

pm / 7-3_Error Handling / 14621:11540

(10/29-3更新) Leaving while regenerating all videos

## pm-231

pm / 8-3_Error Handling / 12910:11815

Show a confirmation dialog before going back, because editing the outline can replace the characters and scenes originally matched to the story. Characters and scenes the user created themselves are kept. (10/24更新)
Continue: go to Story Outline with everything still intact - nothing is replaced yet.
Cancel: stay on Characters & Scenes.

## pm-232

pm / 8-3_Error Handling / 12910:11816

Title: Back to Outline?
Message: If you change the outline, the characters and scenes originally matched to your story might be regenerated and replaced. (10/24更新) They will stay as they are if you leave it unchanged.
Don't show again
CTA: Cancel / Back to Outline

## pm-233

pm / 8-3_Error Handling / 15793:13158

說明 (12/03 修改)

## pm-234

pm / 8-3_Error Handling / 15793:13165

(12/03) Case 1 (Previous from Characters & Scenes → Back to Outline? dialog) is removed. Previous goes straight back to Story Outline without a dialog; instead, a low-key hint near Continue to Characters & Scenes says editing the outline may change the characters and scenes the user set (see 8-3 flow).

## pm-235

pm / 91_CMS Link / 13023:11497

Alpha 11/E

Inspiration=> 9/16 已提供 Jasmine 測試資料 => MyEdit CMS Link - Inspiration

Character (PDRM CMS) (10/2前) => MyEdit CMS Link - Character
ACMS
thumnail
expressions
character_sheet
head_grid
Tags => Ben 需要新增 age tag guid (Ben)

Scene (sync character) (10/2前) => MyEdit CMS Link - Scene
(TODO) => ACMS → App CMS (TBD with CMS RD)
TBD Ben
Tag

## pm-236

pm / 9-1 My Projects 衝突處理 (10/16新增) / 14064:11918

9-1 My Projects 衝突處理 (10/16新增)

## pm-237

pm / 6-3_FAQ（旁白失敗） / 14330:11520

(11/13) 要。voice-over 失敗時退回 voice-over 的點數；按 Retry voice-over 重生時再收一次。

## pm-238

pm / 6-3_FAQ（旁白失敗） / 14334:11891

(10/24更新) Q5. 在 Step 3 預覽分鏡時，使用者會聽到什麼聲音？

## pm-239

pm / 6-3_FAQ（旁白失敗） / 14633:11527

(11/13更新) Q6. Voice-over 與 STT 要扣點嗎？

## pm-240

pm / 6-3_FAQ（旁白失敗） / 14633:11528

(11/13) 要。Generate Storyboard 生 animatic preview video 時用 Voice design 生 voice-over，並做 STT（字幕）；Video Production 生影片時也做 STT（聲音隨影片一起生，不另做 voice-over）。整個 Drama 都不使用 TTS（實測有中國口音），Storyboard 每次重生 voice-over 都用 Voice design。之後 voice-over 需要重生、或影片需要重生時，STT 也一起重做並收費，點數包含在該按鈕顯示的點數裡。

## pm-241

pm / 2-3_Error Handling / 14339:11516

(10/24更新) User leaves while the outline is being created

## pm-242

pm / 2-3_Error Handling / 14339:11518

Show a warning popup. (10/29-3更新) The same message is shown whether or not the project has already been created.

## pm-243

pm / 2-3_Error Handling / 14339:11519

Title: Do you want to leave the room?
Message: (10/29-3更新) Your story outline is still being created. If you leave now, your project may not be saved.
CTA: Cancel / Leave

## pm-244

pm / 2-3_Error Handling / 14339:11522

(10/24更新) Outline generation fails

## pm-245

pm / 2-3_Error Handling / 14538:4

(11/06更新) IRIS 判斷 prompt 含不支援的要求

## pm-246

pm / 2-3_Error Handling / 15019:12357

(11/06新增) 系統失敗（通用）

## pm-247

pm / 2-3_Error Handling / 15521:4

(11/23新增) 儲存中離開專案

## pm-248

pm / 2-3_Error Handling / 15968:18445

(12/09) 修訂稿 – 離開提醒規則

## pm-249

pm / 2-3_Error Handling / 15968:18446

(12/09) 修訂稿｜離開提醒規則（#2a7a416a6248）

## pm-250

pm / 2-3_Error Handling / 15968:18447

新增規則，原有各列不動；粉紅字＝12/09 新增。確認後再套用。

## pm-251

pm / 2-3_Error Handling / 15968:18448

(12/09) 規則：有東西在生成，或有沒存的修改時，離開就提醒。點 Logo／頂欄離開時跳 MyEdit 確認框（Cancel / Leave）；重新整理或關分頁時跳瀏覽器原生提示（文字無法自訂）。
• 所有生成、重生、重試都要提醒：頁面上（Generate Storyboard、Storyboard 的 Retry、Regenerate All Videos、Video 頁的 Retry）、Edit 視窗內（Regenerate photo／video、Edit with AI、Refine with AI、視窗內的 Retry）、Create Character／Create Scene 生成中。
  已有專屬文案的情境（本表 #1、3-2 #5、5-6 #8、6-3 #2、6-4 #4、7-3 #4）維持原文案；其他情境共用：Generation is still in progress. You can reopen this project from My Projects to continue.
• 未儲存的修改：Story Outline 改了 Title／Outline 但還沒按 Continue to Characters & Scenes（編輯時不會自動存，要按 Continue 才存）、Edit 視窗改了內容還沒按 Confirm。文案：You have unsaved changes. If you leave now, they'll be lost.
• 不提醒：Landing 只輸入故事、還沒按 Send；Export Video 匯出中（MyEdit 其他工具匯出時也沒有離開提醒，維持一致）。

## pm-252

pm / 5-6_Error Handling / 14623:11713

(10/29-3更新) Leaving while the storyboard is being generated

## pm-253

pm / 4-Characters / 14948:74129

(11/05) Characters page – empty

## pm-254

pm / 4-Characters / 14948:78797

(11/05) Characters page – filled

## pm-255

pm / 4-1_View Characters / 14937:11364

11/05 更新
(11/05) User can click "Choose Character" on an empty card, or "Change Character" on a card that already has a character, to open the Character Library pop-up.

## pm-256

pm / 4-1_View Characters / 14937:11376

11/05 更新
(11/05) Characters are no longer auto-matched, because the character library is still small and auto-matching found few results with low accuracy. Scenes are still auto-matched.
(11/05) The system lists the characters from the Story Outline by name. Every character card starts in an empty state ("Pick one from the Character Library or create your own") with a Choose Character button.
(11/05) Page title: "Choose characters for your story".
The user can NOT play each character's voice profile directly.
At this stage, the user cannot add characters that were not mentioned earlier in the outline.
(11/05) If the user goes back and edits the Story Outline content, every character card is reset to the empty state when the user returns to this step. Changing only the Title does not reset the cards.

## pm-257

pm / 4-1_View Characters / 15791:13137

說明 (12/03 修改)

## pm-258

pm / 4-1_View Characters / 15791:13144

(11/05) The system lists the characters from the Story Outline by name. Every character card starts in an empty state with a Choose Character button.
(12/03) Under the name, each card also shows the character description generated in the Story Outline. It is read-only plain text: not an input field and not styled as disabled. How long descriptions are handled (full text or a line limit) is up to the UI designer.
(12/03) The empty state changes to a title + subtitle, like the Scene cards: title "Choose a look for this character", subtitle "Pick one from the Character Library or create your own." Both are new strings for RD to add and send for translation.

## pm-259

pm / 4-1_View Characters / 14948:21891

(11/05) Characters page – filled

## pm-260

pm / 4-1_View Characters / I14937:11381;15272:12339

Create Character pill (11/13)

## pm-261

pm / 4-1_View Characters / 15791:13145

說明 (12/03 修改)

## pm-262

pm / 4-1_View Characters / 15791:13152

Users cannot rename the character.
(12/03) In the Character Library pop-up, the left panel shows the character description from the Story Outline under the character name, as read-only plain text. The description belongs to the role in the story, so it stays the same when the user picks a different character visual.

## pm-263

pm / 4-2_Change Characters Visual / 14948:26545

(11/05) Characters page – filled

## pm-264

pm / 4-2_Change Characters Visual / I14937:11400;15272:12339

Create Character pill (11/13)

## pm-265

pm / 4-2_Change Characters Visual / 14937:11404

11/05 更新
If a character is already selected, the pop-up opens on All Characters by default and automatically scrolls to the selected character.
All Characters: Users can view all characters, including presets and characters they have created.
For the display order, show User-created items first, followed by Presets.
User can click a character card to select that character.
(11/13) A "Current character" label is shown above the character visual on the left panel.

## pm-266

pm / 4-2_Change Characters Visual / 14948:31199

(11/05) Characters page – filled

## pm-267

pm / 4-2_Change Characters Visual / I14937:11410;15272:12345

Create Character pill (11/13)

## pm-268

pm / 4-2_Change Characters Visual / 14948:35853

(11/05) Characters page – filled

## pm-269

pm / 4-2_Change Characters Visual / 14948:40507

(11/05) Characters page – filled

## pm-270

pm / 4-2_Change Characters Visual / 14948:45161

(11/05) Characters page – filled

## pm-271

pm / 4-2_Change Characters Visual / I14937:11448;15272:12339

Create Character pill (11/13)

## pm-272

pm / 4-2_Change Characters Visual / I14937:11450;12488:259542

User clicks Confirm to update the character, or Cancel / X to discard the change; the pop-up closes after either action. 
(10/29-2更新) 不支援點空白處關閉（避免編輯到一半誤關），只能用 Confirm、Cancel 或 X 關閉。

## pm-273

pm / 4-2_Change Characters Visual / 14955:238276

(11/05) Characters page – empty

## pm-274

pm / 4-2_Change Characters Visual / I14955:242946;15272:12339

Create Character pill (11/13)

## pm-275

pm / 4-2_Change Characters Visual / I14955:242953;12488:259542

(11/05) Clicking Choose Character on an empty card opens the Character Library with the Visual panel on the left in an empty state. (UI TBD)

## pm-276

pm / 4-4_Create Character / 14948:49815

(11/05) Characters page – filled

## pm-277

pm / 4-4_Create Character / I14937:11461;15272:12339

Create Character pill (11/13)

## pm-278

pm / 4-4_Create Character / I14937:11463;12488:259542

(11/13) Users can click [Create Character] to open the Create Character pop-up.

## pm-279

pm / 4-4_Create Character / I14937:16131;12488:259542

Character Auto-selection After Generation
If the user remains on the All Characters Tab & My Characters Tab while character generation is in progress, the newly generated character is automatically selected when generation is complete. → This lets users continue with their new character right away without having to select it manually. 
If the user switches to Preset tab while generation is in progress, the newly generated character will not be automatically selected when generation is complete.
(11/05) The new character is selected for the card that opened the pop-up.

## pm-280

pm / 4-4_Create Character / I14937:20848;12488:259542

Describe the character to create Users can enter a text prompt to describe the character they want to create. (9/23更新) The selected character details value will affect the TTI result.  (9/23更新) The selected character details value should be saved together with TTI image in the user’s cloud. 
Reference image Users can click the reference image area to upload an image, or drag and drop an image into the area. 
Character details Users can select tags for the character’s Gender, Ethnicity, and Age. (Tag TBD)
Generate After completing the required fields, users can click Generate to create the character.
Note: "Generate Character" is powered by GPT Image 2.

## pm-281

pm / 4-4_Create Character / 15731:12410

說明 (12/02 修改)

## pm-282

pm / 4-4_Create Character / 15731:12412

Describe the character to create Users can enter a text prompt to describe the character they want to create. (9/23更新) The selected character details value will affect the TTI result.  (9/23更新) The selected character details value should be saved together with TTI image in the user’s cloud. 
Reference image Users can click the reference image area to upload an image, or drag and drop an image into the area. 
Character details Users can select tags for the character’s Gender, Ethnicity, and Age. (Tag TBD) (12/02) Tag options come from CMS (AIDrama_Character) instead of being fixed in the spec, so every UI language uses the CMS translations. Age is an exception: only Young Adult, Adult, and Older Adult are shown.
Generate After completing the required fields, users can click Generate to create the character.
Note: "Generate Character" is powered by GPT Image 2.

## pm-283

pm / 4-4_Create Character / 15924:13573

(12/08) 修訂 – 說明 (12/02 修改)

## pm-284

pm / 4-4_Create Character / 15924:13575

Describe the character to create Users can enter a text prompt to describe the character they want to create. (9/23更新) The selected character details value will affect the TTI result.  (9/23更新) The selected character details value should be saved together with TTI image in the user’s cloud. 
Reference image Users can click the reference image area to upload an image, or drag and drop an image into the area. 
Character details Users can select tags for the character’s Gender, Ethnicity, and Age. (Tag TBD) (12/02) Tag options come from CMS (AIDrama_Character) instead of being fixed in the spec, so every UI language uses the CMS translations. Age is an exception: only Young Adult, Adult, and Older Adult are shown.
Generate After completing the required fields, users can click Generate to create the character.
Note: "Generate Character" is powered by GPT Image 2.
(12/08) Tag options are hardcoded in AP and no longer linked to CMS: Gender: Female, Male, Other. Ethnicity: East Asian, African, Hispanic, Arab, Indian, White, Indigenous, Mixed, Other. Age: Young Adult, Adult, Older Adult (Baby, Child, Teen are not offered). RD adds the display strings and sends them for translation.

## pm-285

pm / 4-4_Create Character / 14937:30235

 The button is disabled while a character is being generated to avoid complex error handling. 
(9/15更新) Character 還在 generating 時，user 是否可以進行其他操作或前往下一步？=> 已跟 Ben 確認：可以

## pm-286

pm / 4-4_Create Character / I14937:30237;12488:259542

After the user clicks Generate:
If the user is on the Preset tab, close the popup and automatically switch to the My Characters tab.
If the user is already on the All Characters / My Characters tab, close the dialog and keep them on the current tab.
(11/13) Display the generating card as the first card in the view. (Show the card’s generation status as “Generating character...” until generation is complete.)
A character card in the generating state cannot be selected.
If the user switches to another tab and then returns to My Characters, the generating character card remains visible.
If the user closes the dialog and opens it again, the generating character card remains visible under All Characters Tab & My Characters Tab.

## pm-287

pm / (11/05 改版) 4-4_Error Handling / 14937:30241

(11/05 改版) 4-4_Error Handling

## pm-288

pm / (11/05 改版) 4-4_Error Handling / 14937:30276

(10/30-3更新 drop) Celebrity detected

## pm-289

pm / (11/05 改版) 4-4_Error Handling / 14937:30283

The description or reference image is rejected by moderation (error 4002). (10/30-3更新) This includes content that resembles a celebrity.

## pm-290

pm / (11/05 改版) 4-4_Error Handling / 14937:30284

If character generation fails, show a dialog immediately. Do not leave the character card in a loading state.
Remove the failed character card from My Characters and refund the credits.
(10/30-3更新) The Create your character dialog has already closed after Generate. To try again, the user reopens it and enters the content again.

## pm-291

pm / (11/05 改版) 4-4_Error Handling / 15634:2

Row (11/26) Celebrity detected

## pm-292

pm / (11/05 改版) 4-4_Error Handling / 15634:4

(11/26更新) Celebrity detected

## pm-293

pm / (11/05 改版) 4-4_Error Handling / 15634:5

User clicks Generate in Create Character, and the reference image or the character description contains or resembles a celebrity (e.g. the description says "looks like [celebrity name]").
(11/26) Create Scene does not check for celebrities.

## pm-294

pm / (11/05 改版) 4-4_Error Handling / 15634:6

(11/26) Check both the reference image and the description before generation starts.
If a celebrity is detected: do not start generation and do not charge credits. Keep the Create your character dialog open with all input retained, and show the blocking dialog.
(11/26) If the check misses it or the check itself fails, leave it to moderation after generation. If blocked, follow #6 Content moderation failure (credits refunded).

## pm-295

pm / 4-5_Filter Character / 14948:54469

(11/05) Characters page – filled

## pm-296

pm / 4-5_Filter Character / I14937:30292;15272:12339

Create Character pill (11/13)

## pm-297

pm / 4-5_Filter Character / 14948:59123

(11/05) Characters page – filled

## pm-298

pm / 4-5_Filter Character / I14937:30307;15272:12339

Create Character pill (11/13)

## pm-299

pm / 4-5_Filter Character / I14937:30312;12488:259542

User can filter only in All Characters and Preset Characters.
In Phase 1, user filters in either All Characters or Preset Characters return Preset Characters only. 
(10/29-2更新) Filter UI 暫定（選項多時，多國語言與大 DPI 可能破版）。
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.

## pm-300

pm / 4-5_Filter Character / 15924:13579

(12/08) 修訂 – 說明

## pm-301

pm / 4-5_Filter Character / I15924:13579;12488:259542

User can filter only in All Characters and Preset Characters.
In Phase 1, user filters in either All Characters or Preset Characters return Preset Characters only. 
(10/29-2更新) Filter UI 暫定（選項多時，多國語言與大 DPI 可能破版）。
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.
(12/08) Filter options are the same hardcoded tags as Create Character (Gender / Ethnicity / Age, Age without Baby, Child, Teen), not from CMS. "All" is still added by AP.

## pm-302

pm / 4-5_Filter Character / 14937:30313

10/16 更新: P1 改為只做 Filter，不做 AI Search。

## pm-303

pm / 4-6_Generate Storyboard / I14937:34981;12488:259542

11/05 更新
(11/05) Every character card starts in an empty state, so "Generate Storyboard" stays disabled until the user has chosen or created a visual for every character.
A hint "Complete all character cards to continue" is used to explain that every character needs a visual for next action.

## pm-304

pm / 4-6_Generate Storyboard / I14937:39617;12488:259542

Show a generating page while generation.
Note: Scene’s visual selection is optional. Once visuals have been selected for all characters, users can click Generate Storyboard directly without switching to the Scene tab.
(11/13) 按下 Generate Storyboard 後，背後會：生成分鏡圖；為 animatic preview video 用 Voice design 生 voice-over（不用 TTS），並做 STT（字幕）；補生沒選圖的場景；視劇情需要加生角色定裝照（確保服裝在各 scene 一致）。加生的定裝照直接一起扣點，不跳 dialog、也不另外說明。
(12/10) 同一輪也會生成道具圖：整部劇固定一張九宮格（最多 9 個道具；超過 9 個時選最主要的 9 個），排在定裝照之後；已經畫在定裝照裡的道具不另外佔格子。背後生成、直接一起扣點，不跳 dialog、不說明。
(12/10) 道具圖存進使用者的帳號，這一版不在 UI 顯示，之後可能會顯示。
(12/10) 道具圖固定一張，之後重生不會因為出現新道具而再生；只有道具圖先前失敗、缺圖時，重生才會補生（同定裝照只補缺的，需要時跳 6-5）。失敗處理沿用定裝照：用到它的分鏡圖（或影片 clip）不畫、算失敗並退點，已成功的保留不退。

## pm-305

pm / 4-6_Generate Storyboard / 15805:13453

說明 (12/03 修改)

## pm-306

pm / 4-6_Generate Storyboard / 15805:13460

(12/03) Creating your Storyboard (also 5-6): rotating messages
1. Writing the script for each scene…
2. Planning the camera shots…
3. Sketching the storyboard frames…
4. Building the scene settings…
5. Placing your characters in each scene…
6. Putting your story preview together…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm-307

pm / 4-6_Generate Storyboard / 15848:13579

說明 (12/07 修改)

## pm-308

pm / 4-6_Generate Storyboard / 15848:13581

(12/07) Creating your Storyboard (also 5-6): rotating messages
1. Writing the script for each scene…
2. Planning the camera shots…
3. Sketching the storyboard frames…
4. Building the scene settings…
5. Placing your characters in each scene…
6. Putting your story preview together…
Messages show in order under the progress bar, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped.
(12/07) After the last message, start again from message 1 and keep looping until generation finishes (replaces "if all have been shown, the last one stays").
(12/07) No message removed; these messages have no fixed order, so they can loop as is.
All are new strings for RD to add and send for translation.

## pm-309

pm / 4-6_Generate Storyboard / 14948:63777

(11/05) Characters page – filled

## pm-310

pm / 4-6_Generate Storyboard / 15456:12399

(11/18) 修訂稿 – 4-6 Generate Storyboard

## pm-311

pm / 4-6_Generate Storyboard / 15456:12400

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-312

pm / 4-6_Generate Storyboard / 15456:12401

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-313

pm / 4-6_Generate Storyboard / 15456:12402

Show a generating page while generation.
Note: Scene’s visual selection is optional. Once visuals have been selected for all characters, users can click Generate Storyboard directly without switching to the Scene tab.
(11/13) 按下 Generate Storyboard 後，背後會：生成分鏡圖；為 animatic preview video 用 Voice design 生 voice-over（不用 TTS），並做 STT（字幕）；補生沒選圖的場景；視劇情需要加生角色定裝照（確保服裝在各 scene 一致）。加生的定裝照直接一起扣點，不跳 dialog、也不另外說明。
(11/18) 按鈕只顯示一定會做的點數。按下後才判斷出需要加生定裝照、場景圖，或需要更新背後的角色描述時（使用者選的角色圖跟劇本設定差很多，例如劇本是男生卻選了女生的角色，預估約 20% 的使用者會遇到），先跳 6-5 Additional Generation Needed，dialog 上是加收的點數；按 Cancel 留在 Characters & Scenes、不扣點。
(11/18) 加生的定裝照第一版 UI 不顯示，由 AP RD 存在使用者的 Cloud project 內，並建立 per-user 的角色對應。

## pm-314

pm / (11/13 新增) 6-5_Additional Generation Needed / 15288:12397

(11/13 新增) 6-5_Additional Generation Needed

## pm-315

pm / (11/13 新增) 6-5_Additional Generation Needed / 15288:12407

6-5_Additional Generation Needed（11/13 新增）

## pm-316

pm / (11/13 新增) 6-5_Additional Generation Needed / 15288:12408

說明 (11/13)

## pm-317

pm / (11/13 新增) 6-5_Additional Generation Needed / 15288:12406

觸發時機（Storyboard 與 Video Production 所有會生成內容的按鈕共用同一個 dialog，不另外定義）：
• (11/16) Storyboard：Edit Scene 的 Regenerate photo、Regenerate Storyboard（Edit with AI 不畫圖、不跳；Retry 的點數已含補生，不跳）
• (11/16) Video Production：Regenerate video、Regenerate All Videos（Edit with AI 只改文字、不跳；Video 頁 global Retry 的點數已含補生、不跳）
• Generate Video 不跳此 dialog，改合併進 Ready to generate your video?（見 6-4 Error #1）
• Characters & Scenes → Generate Storyboard 不跳：需要的定裝照與場景圖直接一起生成、一起扣點，不另外說明

行為：
• 生成按鈕上顯示「一定會做」的點數（含 voice-over：Voice design＋STT）。按下後系統先判斷是否需要加做場景圖或角色定裝照；需要才跳此 dialog，不需要就直接執行。
• 文案保持 general，不說明是定裝照還是場景圖（使用者看不到這些內容）。Dialog 文案不寫點數，加做的點數 N 只顯示在 Generate 按鈕上（11/13 更新）。
• Generate：扣「原本點數 + N」並執行。使用者一定要加做才能往下，沒有「不加做繼續」的選項。
• Cancel：不執行原動作、不扣任何點數，回到原本畫面且輸入保留。
• 取代原本的 Add a New Scene? dialog（6-2 Error #7、6-3 Error、6-4 Error）。

失敗：
• 加做的場景圖或定裝照、voice-over、字幕任一失敗時，統一用 6-3 Error #4 的「部分內容失敗」提示，文案為 general、不列出失敗項目，附 Retry 按鈕，按下一起重生所有失敗項目（11/13 更新，取代「整個動作視為失敗」）。
• 失敗項目退點；Retry 時再收失敗項目的點數。
(11/16) 定裝照或場景圖失敗時，用到它的分鏡圖（或影片 clip）不畫、算失敗並退點；已成功的定裝照／場景圖保留、不退。之後重生（Regenerate photo／video、Retry）只補缺的，已有的沿用。
(12/10) 上述「定裝照／場景圖」都包含道具圖；但道具圖整部劇固定一張，之後重生不會因新道具而加做，只有缺圖（先前失敗）時才補生。

## pm-318

pm / (11/13 新增) 6-5_Additional Generation Needed / 15456:12391

(11/18) 修訂稿 – 6-5 說明

## pm-319

pm / (11/13 新增) 6-5_Additional Generation Needed / 15456:12392

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-320

pm / (11/13 新增) 6-5_Additional Generation Needed / 15456:12393

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-321

pm / (11/13 新增) 6-5_Additional Generation Needed / 15456:12394

觸發時機（(11/18) Characters & Scenes、Storyboard 與 Video Production 所有會生成內容的按鈕共用同一個 dialog，不另外定義）：
• (11/18) Characters & Scenes：Generate Storyboard。按下後才發現需要加生定裝照、場景圖，或需要更新背後的角色描述時跳此 dialog（使用者選的角色圖跟劇本設定差很多，例如劇本是男生卻選了女生的角色，預估約 20% 的使用者會遇到）
• (11/16) Storyboard：Edit Scene 的 Regenerate photo、Regenerate Storyboard（Edit with AI 不畫圖、不跳；Retry 的點數已含補生，不跳）
• (11/16) Video Production：Regenerate video、Regenerate All Videos（Edit with AI 只改文字、不跳；Video 頁 global Retry 的點數已含補生、不跳）
• (11/18) 例外：Edit with AI（Storyboard 與 Video Production 都是）送出鈕下顯示 At least ⓒ N；送出後需要額外生成的內容（voice-over＋STT、場景圖、定裝照等）直接生成並扣點，不跳此 dialog
• Generate Video 不跳此 dialog，改合併進 Ready to generate your video?（見 6-4 Error #1）
• Characters & Scenes → Generate Storyboard 不跳：需要的定裝照與場景圖直接一起生成、一起扣點，不另外說明  (11/18) 刪除，改為上面第一點

行為：
• 生成按鈕上顯示「一定會做」的點數（含 voice-over：Voice design＋STT）(11/18)＝低消。按下後系統先判斷是否需要加做場景圖或角色定裝照(11/18)，或需要更新背後的角色描述；需要才跳此 dialog(11/18)，dialog 上的 N 是加收的點數，不需要就直接執行。
• 文案保持 general，不說明是定裝照還是場景圖（使用者看不到這些內容）。Dialog 文案不寫點數，加做的點數 N 只顯示在 Generate 按鈕上（11/13 更新）。
• (11/18) Message 改為：To keep your characters and scenes consistent across your story, some extra content needs to be generated. This will cost additional credits.（原文只講 visuals，涵蓋不到更新角色描述）
• Generate：扣「原本點數 + N」並執行。使用者一定要加做才能往下，沒有「不加做繼續」的選項。(11/18) dialog 只有 Cancel 與 Generate ⓒ N 兩個按鈕。
• Cancel：不執行原動作、不扣任何點數，回到原本畫面且輸入保留。(11/18) 如果 AP 判斷需要補做之前已經更新了 Summary、Script 等內容，按 Cancel 後要回到按下前的內容，不能留下更新到一半的內容。
• 取代原本的 Add a New Scene? dialog（6-2 Error #7、6-3 Error、6-4 Error）。

失敗：
• 加做的場景圖或定裝照、voice-over、字幕任一失敗時，統一用 6-3 Error #4 的「部分內容失敗」提示，文案為 general、不列出失敗項目，附 Retry 按鈕，按下一起重生所有失敗項目（11/13 更新，取代「整個動作視為失敗」）。
• 失敗項目退點；Retry 時再收失敗項目的點數。
(11/16) 定裝照或場景圖失敗時，用到它的分鏡圖（或影片 clip）不畫、算失敗並退點；已成功的定裝照／場景圖保留、不退。之後重生（Regenerate photo／video、Retry）只補缺的，已有的沿用。

## pm-322

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12503

(11/13 新增) 0-1_收費與重生內容總覽

## pm-323

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12565

角色定裝照 & 場景圖：直接一起做、一起扣點，不跳 dialog、不說明
(12/10) 道具圖：整部劇一張九宮格，同一輪排在定裝照之後，一起扣點

## pm-324

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12567

分鏡圖（各 scene）；Voice-over（全部一起）；Subtitles；定裝照; 場景圖
(12/10) 道具圖

## pm-325

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12569

(11/16) 分鏡圖失敗（含用到的定裝照或場景圖失敗，該 scene 不畫）：Failed 卡片＋退分鏡圖點數；已成功的定裝照／場景圖保留、不退
Voice-over／字幕失敗：上方「部分內容失敗」提示＋Retry（失敗項目退點）
Retry 一起重做失敗 scene 的分鏡圖（只補缺的定裝照／場景圖）＋voice-over＋STT
(12/10) 道具圖失敗同定裝照：用到它的 scene 不畫、算失敗

## pm-326

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12576

文字（Theme／Summary／Script）；改到旁白相關劇情時：所有 scene 的 voice-over（Voice design）＋STT
(11/16) 不畫圖

## pm-327

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12578

(11/16) —（不畫定裝照、場景圖，不跳 6-5）

## pm-328

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12580

(11/16) 文字；Voice-over；Subtitles

## pm-329

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12582

文字失敗：inline error＋退點；(11/16) Voice-over／字幕失敗：部分內容失敗＋Retry

## pm-330

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12604

定裝照／場景圖：先跳 6-5 dialog；(11/16) 已成功的沿用，只補缺的

## pm-331

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12608

(11/16) 分鏡圖失敗（含用到的定裝照或場景圖失敗，該 scene 不畫）：Generation Unsuccessful dialog＋退分鏡圖點數；已成功的定裝照／場景圖保留、不退；再按 Regenerate photo 只補缺的、已有的沿用
Voice-over／字幕失敗：部分內容失敗＋Retry

## pm-332

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12617

定裝照／場景圖：先跳 6-5 dialog；(11/16) 已成功的沿用，只補缺的

## pm-333

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12621

(11/16) part 失敗（含用到的定裝照或場景圖失敗，該 scene 不畫）：Regeneration Incomplete dialog＋退點，失敗 scene 保留上一版
上方「部分內容失敗」提示＋Retry 一起重做失敗 scene 與 voice-over＋STT
失敗 scene 在 popup 的 Regenerate photo 維持可按

## pm-334

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12626

(11/16) Retry（部分內容失敗提示；Step 3 與 Step 4 都有）

## pm-335

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12628

(11/16) 只重生失敗的項目，不跳確認、不跳 6-5（按 Retry 時失敗項目已確定，按鈕直接顯示含補生的完整點數）
Step 3：失敗 scene 的分鏡圖（只補缺的定裝照／場景圖，已有的沿用）、voice-over（所有 scene 一起）、STT
Step 4：失敗 clip（只補缺的定裝照／場景圖，再拍 clip）；只有字幕失敗的 clip 只重做 STT、不重拍
(11/16) Retry 一律用每個失敗 scene／clip「目前的內容」（含使用者手改的部分）重做，不做文字同步（不跑 Refine），手改的文字維持原樣。
Step 3：失敗的 scene 若被手改過，即使 voice-over 沒失敗，也一起重生整集 voice-over＋STT（等同 Regenerate photo），點數含在 Retry 按鈕上。

## pm-336

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12632

(11/16) Step 3：失敗 scene 的分鏡圖；定裝照；場景圖；Voice-over；Subtitles
Step 4：失敗 clip；定裝照；場景圖；Subtitles

## pm-337

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12641

各 scene 影片 clip（聲音隨影片生成，不另做 voice-over）；STT 字幕；(11/16) 角色自介影片（每個角色 4 秒，作為聲音參考，收費、不提示使用者）

## pm-338

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12645

影片 clip；Subtitles；定裝照；場景圖；(11/16) 角色自介影片

## pm-339

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12647

(11/16) 全部 clip 失敗：停在 Storyboard、Unable to Generate Your Video＋退點
部分 clip 失敗（含用到的定裝照或場景圖失敗，該 clip 不拍）或字幕失敗：進入 Video Production，失敗 clip 顯示 Failed，播放器下方「部分內容失敗」提示＋Retry（失敗項目退點）
角色自介影片失敗：自動重試 1 次，仍失敗退自介片點數、不擋、不提示；之後每次拍片類動作會再檢查並補拍（每次收費、失敗退點）
(12/10) 按下前先檢查每個 scene 的角色數是否超過所選 model 的上限，超過就跳 Too Many Characters in a Scene，不生成、不扣點（Regenerate video／Regenerate All Videos 同）

## pm-340

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12652

(11/16) Edit Scene：Regenerate video

## pm-341

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12656

定裝照／場景圖：先跳 6-5 dialog；(11/16) 已成功的沿用，只補缺的

## pm-342

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12660

(11/16) clip 失敗（含用到的定裝照或場景圖失敗，該 clip 不拍）：Unable to regenerate Scene N＋退點；已成功的定裝照／場景圖保留；再按 Regenerate video 只補缺的
字幕失敗：退 STT 點數，走「部分內容失敗」提示＋Retry（只重做 STT）

## pm-343

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15350:12394

(11/16) Edit Scene：Edit with AI（Video 頁）

## pm-344

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15350:12396

(11/16) 只改文字（只收 IRIS），不拍影片、不做 STT

## pm-345

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15350:12398

(11/16) —（不跳 6-5）

## pm-346

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15350:12400

(11/16) 文字

## pm-347

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15350:12402

(11/16) 文字失敗：inline error＋退點

## pm-348

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12669

定裝照／場景圖：先跳 6-5 dialog；(11/16) 已成功的沿用，只補缺的

## pm-349

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12673

第一個失敗即跳 dialog，失敗的 clip 各自退點；(11/16) 用到的定裝照或場景圖失敗時該 clip 不拍、算失敗
失敗 clip／字幕：播放器下方「部分內容失敗」提示＋Retry 一起重做

## pm-350

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12674

收費與重生內容總覽（11/13 新增）

## pm-351

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15298:12675

• 整個 Drama 不使用 TTS；voice-over 一律用 Voice design。STT 在 voice-over 重生或影片重生時一起重做。
• Voice-over 永遠是所有 scene 一起生成、一起失敗，以維持語氣與聲音連貫。
• 「視情況加做」的內容使用者看不到，包含場景圖 & 定裝照；除了 Generate Storyboard 直接一起扣，其餘都先跳 6-5 Additional Generation Needed（Generate Video 合併在確認 dialog）。
• 失敗的項目一律退點；Retry 時再收。
• (11/16) 定裝照或場景圖失敗：用到它的分鏡圖／clip 不畫、算失敗。先生參考圖，失敗就不往下畫（分鏡圖點數先扣再退：engine 要等該輪跑完才知道哪些 scene 被擋，Jerry 11/16 確認）。
• (11/16) 已成功的定裝照／場景圖保留、不退點；Regenerate photo／video 與 Retry 只補缺的，已有的沿用。
• (11/16) Edit with AI 不畫圖、不跳 6-5：Storyboard 頁改文字＋重生 voice-over／STT，Video 頁只改文字（只收 IRIS）。
• (11/16) 角色自介影片收費、不提示；失敗自動重試 1 次，仍失敗退點、不擋。
• (11/16) Step 4 也有 global「部分內容失敗」提示＋Retry；只有字幕失敗時只重做 STT，不重拍影片。
• (11/16) 角色自介影片重試 1 次後仍失敗：之後每次按拍片類按鈕都會再檢查並補拍（沿用 10/29 與 Ben 討論的版本），每次收費、失敗退點。
• (11/16) Retry 用目前的內容（含手改）重做、不做文字同步；Step 3 失敗 scene 被手改過時一起重生整集 voice-over＋STT。單獨重做 STT 由 AP 呼叫 API，不經過 engine。
• (11/16) 按鈕顯示「一定會做」的點數；只有判斷後不需要做時才會少扣（Edit with AI 不需更新旁白、clip 沒有音軌），不接受以估價上限顯示。
• (12/10) 所有列的「定裝照／場景圖」都包含道具圖：道具圖整部劇固定一張九宮格，只在缺圖時補生；存在使用者帳號，這版不顯示。
• (12/10) Story Outline 不再檢查角色數量，改在生成影片時依 model 上限檢查。

## pm-352

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15456:12395

(11/18) 修訂稿 – 0-1 收費與重生內容總覽

## pm-353

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15456:12396

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm-354

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15456:12397

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm-355

pm / (11/13 新增) 0-1_收費與重生內容總覽 / 15456:12398

【Step 2→3 Generate Storyboard｜視情況加做（使用者看不到）】
原文：角色定裝照 & 場景圖：直接一起做、一起扣點，不跳 dialog、不說明
改成：(11/18) 角色定裝照 & 場景圖；角色描述更新（使用者選的角色圖跟劇本設定差很多時，例如劇本是男生卻選了女生，預估約 20% 會遇到）：先跳 6-5 dialog，dialog 上是加收的點數

【Step 3 Edit with AI（popup send）｜一定會做（按鈕上顯示的點數）】
原文：文字（Theme／Summary／Script）；改到旁白相關劇情時：所有 scene 的 voice-over（Voice design）＋STT ／ (11/16) 不畫圖
改成：(11/18) 文字（Theme／Summary／Script）；send 按鈕下顯示 At least ⓒ N（N＝IRIS 低消）
【Step 3 Edit with AI｜視情況加做】
原文：(11/16) —（不畫定裝照、場景圖，不跳 6-5）
改成：(11/18) 改到旁白相關劇情時：所有 scene 的 voice-over（Voice design）＋STT；需要時：場景圖、定裝照。全部直接生成並扣點，不跳 6-5（唯一例外）

【Step 4 Edit Scene：Edit with AI（Video 頁）｜一定會做】
原文：(11/16) 只改文字（只收 IRIS），不拍影片、不做 STT
改成：(11/18) 只改文字，不拍影片、不做 STT；send 按鈕下顯示 At least ⓒ N
【Step 4 Edit with AI｜視情況加做】
原文：(11/16) —（不跳 6-5）
改成：(11/18) 場景圖、定裝照：直接生成並扣點，不跳 6-5

【表格下方說明】
原文：• 「視情況加做」的內容使用者看不到，包含場景圖 & 定裝照；除了 Generate Storyboard 直接一起扣，其餘都先跳 6-5 Additional Generation Needed（Generate Video 合併在確認 dialog）。
改成：• (11/18) 「視情況加做」的內容使用者看不到，包含場景圖、定裝照、角色描述更新；除了 Edit with AI 直接生成並扣點，其餘（含 Generate Storyboard）都先跳 6-5 Additional Generation Needed（Generate Video 合併在確認 dialog）。
原文：• (11/16) Edit with AI 不畫圖、不跳 6-5：Storyboard 頁改文字＋重生 voice-over／STT，Video 頁只改文字（只收 IRIS）。
改成：• (11/18) Edit with AI 顯示 At least ⓒ N；送出後需要額外生成的內容（voice-over＋STT、場景圖、定裝照等）直接生成並扣點，不跳 6-5。
原文：• (11/16) 按鈕顯示「一定會做」的點數；只有判斷後不需要做時才會少扣（Edit with AI 不需更新旁白、clip 沒有音軌），不接受以估價上限顯示。
改成：• (11/18) 按鈕顯示「一定會做」的點數（低消）；只有判斷後不需要做時才會少扣（clip 沒有音軌）。按下後才發現要補做的內容跳 6-5，dialog 上是加收的點數。Edit with AI 例外：顯示 At least ⓒ N，補做的直接生成並扣點。
新增：
• (11/18) 進到 Video Production 前，Storyboard 選取版本裡的分鏡圖、定裝照、場景圖都要成功（animatic 的 voice-over 除外）；只要有 scene 的分鏡圖是失敗狀態，Generate Video 就 disabled。理由：分鏡圖失敗通常是改到了會讓生成出問題的內容，直接拍影片大概率也會失敗。
• (11/18) 加生的角色定裝照第一版 UI 不顯示；由 AP RD 存在使用者的 Cloud project 內，並建立 per-user 的角色對應，之後 UI 若要顯示過去生成的定裝照，可以用這份對應找回。

## design-356

design / 2-3_Error Handling / 92:6517

(10/24更新) User leaves while the outline is being created

## design-357

design / 2-3_Error Handling / 92:6519

Show a warning popup. (10/29-3更新) The same message is shown whether or not the project has already been created.

## design-358

design / 2-3_Error Handling / 92:6520

Title: Do you want to leave the room?
Message: (10/29-3更新) Your story outline is still being created. If you leave now, your project may not be saved.
CTA: Cancel / Leave

## design-359

design / 2-3_Error Handling / 92:6523

(10/24更新) Outline generation fails

## design-360

design / 2-3_Error Handling / 92:6529

(10/29更新) prompt 指定不支援的設定

## design-361

design / 2-3_Error Handling / 92:6535

(10/29更新) 不支援的劇本語言

## design-362

design / 2-3_Error Handling / 92:6541

(10/29更新) 用文字要求下一集

## design-363

design / Video Production / 468:261958

7-1_Preview_Fail （12/4) 提案：Video 頁部分內容失敗提示（global）

## design-364

design / Video Production / 488:345789

10/19 更新

## design-365

design / Video Production / 498:346392

10/19 更新

## design-366

design / Video Production / 498:346396

10/19 更新

## design-367

design / Video Production / I866:284907;12488:259542

(11/16) 有 clip 或字幕失敗時，播放器下方顯示 global「部分內容失敗」提示＋Retry（同 Storyboard，文案改為 your video）。
(11/16) Retry 一起重做失敗的 clip（只補缺的定裝照／場景圖，已有的沿用）；只有字幕失敗的 clip 只重做 STT、不重拍影片。
(11/16) 不跳確認、不跳 6-5，按鈕顯示完整點數；失敗項目退點。個別 clip 仍可用 Edit Scene 的 Regenerate video。

## design-368

design / Storyboard / 410:241965

6-2_Voice over failed (12/3update: Retry)

## design-369

design / Storyboard / I514:338786;12488:259542

10/18更新
如果 voice over 生成失敗，在popup跟storyboard都會顯示”旁白生成失敗”的說明。
如果遇到 voice over 生成失敗，在影片播放時，會改為播放先前已經生成好的 audio。真的都沒有已經生成好的 audio 的話，則靜音。
10/30-2更新 
旁白沒出來時，提示分兩套文字：
內容違規造成的失敗：Voice-over Generation Failed. The content may violate our Terms of Service. Revise the Summary or Script manually or using Edit with AI, then try again.
(11/05) 其他原因（跳過、服務出錯、重新整理或換裝置後缺旁白）：Voice-over Generation Failed. We couldn't generate the voice-over for this scene. Click Retry voice-over to try again.（原文案 Regenerate the photo to try again. 已不適用）
(11/05) 失敗提示旁新增「Retry voice-over」按鈕，只有該 scene 顯示 Voice-over Generation Failed 時才出現。按鈕的位置、樣式、icon 等實際 UI 由 UI designer 決定。
(11/05) 按下後只重生 voice-over、不扣點、不跳確認 dialog；theme、summary、script、圖片都不變。
(11/05) 為了維持聲音一致，所有 scene 的 voice-over 一起重生；不新增版本，直接覆蓋目前選取版本的 voice-over（同 popup 內 Regenerate photo 的規則）。
(11/05) 重生中：按鈕 disabled，Story Preview 不可播放，Regenerate Storyboard 與 Generate Video disabled。
(11/05) 成功：提示消失，Story Preview 播放新的 voice-over。仍失敗：沿用原本的 voice-over（沒有則靜音），提示與按鈕保留，可以再試。
(11/05) 內容違規時，使用者需先手動或用 Edit with AI 修改 Summary／Script，再按 Retry voice-over（手動編輯本身不會重生 voice-over）。
(11/13) 更新：所有 scene 的 voice-over 一起生成，失敗也是全部一起失敗，因此失敗提示改成 global（見 6-3 Error #4）。Edit popup 內文案改為：Voice-over for your story couldn't be generated. You can retry from the storyboard.（popup 內不放 Retry 按鈕）
(11/13) Retry voice-over 改為收費（取代上面 11/05「不扣點」），不跳確認 dialog；失敗時退點。
(11/13-2) Voice-over 改用 Voice design 生成（不用 TTS）。失敗提示擴大為「部分內容失敗」，列出 Voice-over／Subtitles／Character outfits／Scene images，Retry 一起重生失敗項目並收費（見 6-3 Error #4）。
(11/13) 目前規則（取代上面劃線的內容）：
(11/13) Voice-over 用 Voice design 生成（不用 TTS），所有 scene 一起生成、一起失敗；重生 voice-over 時字幕（STT）一起重做，背後也可能加做定裝照、場景圖。
(11/13) 任一項目失敗：失敗提示改為 global，顯示在 Storyboard 的 Story Preview 上方，附 Retry 按鈕；scene 卡片不再各自顯示。文案為 general，不列出失敗的是哪些項目：Some parts of your storyboard couldn't be generated. Click Retry to generate them again.
(11/13) Edit popup 內只顯示提示文字：Some parts of your storyboard couldn't be generated. You can retry from the storyboard.
(11/13) Voice-over 失敗時，所有 scene 沿用上一版的 voice-over，沒有上一版則靜音；定裝照或場景圖失敗時，用到它的分鏡圖也算失敗。失敗項目退點。
(11/13) Retry：一起重生所有失敗的項目，扣這些項目的點數（顯示在按鈕上），不跳確認；不新增版本，直接覆蓋目前選取的版本。重生中 Retry、Story Preview 播放、Regenerate Storyboard、Generate Video 都 disabled。成功後提示消失，仍失敗則提示與按鈕保留。
(11/13) 內容違規造成的失敗仍用上方的違規文案，使用者需先手動或用 Edit with AI 修改 Summary／Script 再 Retry（手動編輯本身不會重生 voice-over）。
詳見 6-3 Error #4。
(11/16) 定裝照或場景圖失敗時，用到它的分鏡圖不畫、算失敗；Retry 一起重做失敗 scene 的分鏡圖（只補缺的定裝照／場景圖）＋voice-over＋STT。
(11/16) Retry 一律用每個失敗 scene／clip「目前的內容」（含使用者手改的部分）重做，不做文字同步（不跑 Refine），手改的文字維持原樣。 失敗的 scene 被手改過時，Retry 也會一起重生整集 voice-over＋STT（詳見 6-3 Error #4）。

## design-370

design / 6-2_Error_Handling / 438:355422

Out-of-scope request in Edit with AI
(10/18 更新為”僅不能新增角色”)

## design-371

design / 6-2_Error_Handling / 438:355436

Show a dialog as soon as generation fails. Do not leave Scene Image Preview in a loading state.
Keep the previous image and refund the credits.
Confirm, Cancel and Regenerate photo become available again.
(11/16) 用到的定裝照或場景圖失敗時，分鏡圖不畫、同樣算失敗並退回分鏡圖點數；已成功的定裝照／場景圖保留不退。再按 Regenerate photo 只補缺的、已有的沿用。

## design-372

design / 6-2_Error_Handling / 438:355440

Edit with AI after manual edits  (10/29更新)

## design-373

design / 6-2_Error_Handling / 438:355446

New scene detected (10/29更新)

## design-374

design / 6-2_Error_Handling / 438:355447

(10/29-2更新) IRIS 偵測到內容含新 scene（環境圖）時：Edit with AI、Refine with AI、Regenerate photo／video、Regenerate Storyboard／All Videos、Generate Video。
(11/13) 此 dialog 已取消，改用通用的 Additional Generation Needed dialog（見 6-5）。

## design-375

design / 6-2_Error_Handling / 438:355452

(10/29更新) Edit with AI 要求復原／回到上一版

## design-376

design / 7-3_Error Handling / 445:360795

New scene detected (10/28更新)

## design-377

design / 7-3_Error Handling / 445:360801

(10/29-3更新) Leaving while regenerating all videos