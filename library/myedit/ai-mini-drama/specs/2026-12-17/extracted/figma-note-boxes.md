## pm / 2-1_Start with Templates / 12425:19

1

## pm / 2-1_Start with Templates / 12425:21

User can preview the template video in the popup:
The video autoplays and is unmuted by default.
Available controls include play/pause, mute/unmute, seeking, and fullscreen. 

## pm / 2-1_Start with Templates / 12425:24

2

## pm / 2-1_Start with Templates / 12425:26

User can see what will be applied - Model, Duration, Language, full prompt. All read-only.

## pm / 2-1_Start with Templates / 12425:29

3

## pm / 2-1_Start with Templates / 12410:15483

User can close by X, dimmed background or ESC. Nothing is applied.

## pm / 2-1_Start with Templates / 12425:34

4

## pm / 2-1_Start with Templates / 12410:15487

No prev / next switching between templates in this phase.

## pm / 2-1_Start with Templates / 12487:131687

1

## pm / 2-1_Start with Templates / 12487:131689

Users can browse templates under “Select a Template.” On hover, each thumbnail automatically plays in a muted loop with no controls. (10/29-2更新) 每次 hover 都從頭播放，滑出就停止播放。

## pm / 2-1_Start with Templates / 12487:131692

2

## pm / 2-1_Start with Templates / 12487:131694

User can click any card (whole card clickable) to open the Template Detail popup. 

## pm / 2-1_Start with Templates / 12487:131697

3

## pm / 2-1_Start with Templates / 12487:131699

User can skip templates and type their own prompt. Generate stays disabled while empty. 

## pm / 2-1_Start with Templates / 12487:131702

4

## pm / 2-1_Start with Templates / 12487:131704

CMS Link TBD

## pm / 2-1_Start with Templates / 15635:16

3

## pm / 2-1_Start with Templates / 15635:18

User can skip templates and type their own prompt. Generate stays disabled while empty. 
(11/26) On desktop, pressing Enter submits the prompt (same as the Generate button), and Shift+Enter adds a new line. Enter does not submit while an IME is composing text or when the prompt is empty. No confirmation dialog is shown when submitting with Enter.

## pm / 2-1_Start with Templates / 12425:44

1

## pm / 2-1_Start with Templates / 12425:46

Users can apply a template with one click. The prompt, model, and video output settings will be updated automatically. The pop-up will then close, and the page will scroll back to the top.

## pm / 2-1_Start with Templates / 12425:49

2

## pm / 2-1_Start with Templates / 12425:51

If the prompt box already has user text, a Replace confirmation shows first (see Error Handling, link TBD). Cancel keeps the original.

## pm / 2-1_Start with Templates / 12425:54

1

## pm / 2-1_Start with Templates / 12425:56

Generate is enabled once the prompt box has content.

## pm / 2-1_Start with Templates / 12425:59

2

## pm / 2-1_Start with Templates / 12425:61

After applying a template, user can still edit the prompt, Model and Video Output Settings.

## pm / 2-1_Start with Templates / 12425:64

3

## pm / 2-1_Start with Templates / 12410:15491

User can clear the prompt with the trash icon. 

## pm / 2-1_Start with Templates / 15785:136686

3

## pm / 2-1_Start with Templates / 15785:136688

User can clear the prompt with the trash icon. 
(12/03) The prompt box no longer shows a trash icon or a character counter, the same as other MyEdit chat-style inputs. The limit stays at 1000 characters; once it is reached, users simply can't type more.

## pm / 2-2_Adjust Video Settings / I12587:8274;12488:259542

(10/18 update)
Duration supports only 30 / 60(default) / 90 seconds in phase 1.
Aspect Ratio default value: 16:9
Resolution: default value: 720p (For resolution, show available resolution options only)
Supported Languages:
English / 日本語 / 中文 / Deutsch / Français / Español / 한국어
Default land 在 Locale UI 的語言。

## pm / 2-2_Adjust Video Settings / 12487:131756

1

## pm / 2-2_Adjust Video Settings / 12487:131758

The user can choose which model to use.

## pm / 2-2_Adjust Video Settings / 12487:131761

2

## pm / 2-2_Adjust Video Settings / 12487:131763

For the list of supported models and their descriptions, see [link] 

## pm / 2-2_Adjust Video Settings / 15805:13430

(12/03) Model list adds Seedance 2.5 Flash ("Balanced quality and speed for multi-shot stories."), placed between Seedance 2.0 Fast and Seedance 2.0 so the list runs from lowest to highest cost. Default stays Seedance 2.0 Mini; no NEW badge. See 98 Supported Model List.
(12/10) Model 清單（最終版）：Seedance 2.5 Flash (Default)／Seedance 2.5／Seedance 2.0，順序固定；預設 model 為 Seedance 2.5 Flash，預設解析度 720p；Landing 與 Storyboard 的 Video Settings 都一樣。說明文字見 98 Supported Model List。

## pm / 2-3_Submit Request / 12437:25826

1

## pm / 2-3_Submit Request / 12437:25828

The user taps the Send button to submit the prompt.

## pm / 2-3_Submit Request / 12484:6193

2

## pm / 2-3_Submit Request / 12484:6195

On submit, the request is saved as a Project.

## pm / 2-3_Submit Request / 15788:13132

2  On submit, the request is saved as a Project.
(12/03) Until the Story Outline is ready, the project is named with the creation date (existing rule, see 97 File Naming). Once the Outline is generated, its Title becomes the default project name. If another project already has the same name, -1, -2 is added, e.g. The Last Coin-1 (see 97 File Naming). After that the two are independent: editing the Title does not rename the project, and renaming the project does not change the Title.

## pm / 2-3_Submit Request / 15805:13444

(12/03) Crafting your Story Outline: rotating messages
1. Reading your idea…
2. Shaping the plot and key moments…
3. Introducing your characters…
4. Setting the scenes…
5. Fitting the story to your video length…
6. Polishing your outline…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm / 2-3_Submit Request / 15848:13575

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

## pm / 3-1_Edit Title & Outline / 12484:6204

Story Outline Step
After generation is complete, users will see the generated Title and Outline .
Users can edit both the Title and Outline fields.
The Outline field supports multi-line input. Users can press Enter to insert a line break.

## pm / 3-1_Edit Title & Outline / 15788:13140

Story Outline Step
After generation is complete, users will see the generated Title and Outline. Users can edit both the Title and Outline fields.
(12/03) The generated Title is used as the default project name (top bar, My Projects). Later edits are not synced: changing the Title here does not rename the project, and renaming the project does not change the Title.

## pm / 3-1_Edit Title & Outline / 15853:13579

Story Outline Step
After generation is complete, users will see the generated Title and Outline. Users can edit both the Title and Outline fields.
(12/03) The generated Title is used as the default project name (top bar, My Projects). Later edits are not synced: changing the Title here does not rename the project, and renaming the project does not change the Title.
(12/07) The Outline field shows a character counter (e.g. 300/4000). The limit is 4000 characters (Engine suggestion, replacing 800 in the design); users can't type more once the limit is reached. Reason: the Outline is generated by AI based on the video length, so longer dramas get longer Outlines; 4000 keeps the limit above what AI writes.

## pm / 3-2_Continue to Cast / 12487:6291

While waiting for characters and scenes processing, the user sees a transition loading screen.

## pm / 3-2_Continue to Cast / 15805:13452

(12/03) Creating your Characters and Scenes: rotating messages
1. Reading your story outline…
2. Finding the characters in your story…
3. Finding where each scene takes place…
4. Working out the time of day for each scene…
5. Preparing your character and scene cards…
6. Almost ready for you to choose the looks…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm / 3-2_Continue to Cast / 15848:13578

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

## pm / 3-2_Continue to Cast / 12487:131851

The user can click "Continue to Characters & Scenes" to move to the next step. (This step is free)
The user's current Title and Outline content must be auto-saved.

## pm / 3-2_Continue to Cast / 12898:113163

Checking if the outline contains more than 5 characters or more than {duration/15} scenes.
If  the outline contains more than 5 characters or more than {duration/15} scenes, show error handling popup.

## pm / 3-3_Back to Previous / 12487:131672

Previous Button Behavior
When users arrive at this step immediately after generation, they can click ’Previous’ to return to the Landing Page. Previously entered input will be retained.
If users close the page and later reopen the project from My Projects, the ’Previous’ button will not be displayed. (sync Storytelling) 
(10/29-2更新) Back to previous step? dialog 裡的 My Projects 連結，點了會開到 My Projects 的 Drama tab。

## pm / 5-1_View Scenes / I12607:28582;12488:259542

(11/13) AI no longer auto-matches scenes. Every scene from the Outline is listed by name in an empty state, same as Characters.
(11/13) Choosing a scene is optional (unlike Characters). Any scene left empty is generated automatically in the next step.
User cannot add scenes that were not suggested in the previous step at this stage.

## pm / 5-1_View Scenes / I12607:28593;12488:259542

(11/13) Every scene card shows this empty state by default.
User can optionally choose a scene. "Choose Scene" button is not emphasized because AI can generate the scene automatically.
(11/13) After choosing, the button becomes "Change Scene".

## pm / 5-2_Change Scenes' Visual / I12607:28645;12488:259542

User can click [Choose Scene] or [Change Scene] to select a scene from the library. (11/13)
Clicking either button will open Scene Library Popup.

## pm / 5-2_Change Scenes' Visual / I12610:43926;12488:259542

The pop-up opens on All Scenes by default and automatically scrolls to the selected scene.
All Scenes:
Users can view all scenes, including presets and scenes they have created.
For the display order, show User-created items first, followed by Presets.
User can click a scene card to select that scene.

## pm / 5-2_Change Scenes' Visual / I12610:43947;12488:259542

Users can click Preset Scenes to switch to the tab that displays preset scenes only.
When users switch to this tab, the list automatically scrolls to the selected scene if it is a preset scene.
If the selected scene is not a preset scene, the list opens at the first row.
User can click a scene card to select that scene.

## pm / 5-2_Change Scenes' Visual / I12610:43966;12488:259542

Users can click My Scenes to switch to the tab that displays user-generated scenes only.
When users switch to this tab, the list automatically scrolls to the selected scene if it is a user-generated scene.
If the selected scene is not a user-generated scene, the list opens at the first row.
User can click a scene card to select that scene.

## pm / 5-2_Change Scenes' Visual / I12610:44064;12488:259542

User clicks Confirm to update the scene, or Cancel / X to discard the change; the pop-up closes after either action.

## pm / 5-3_Can't Change Scenes' Name / I12610:54157;12488:259542

Users cannot rename scenes in this view. 
Changing a scene name won’t update the outline, which may cause the storyboard to use the wrong scene.

## pm / 5-4_Create Scene / I12610:54193;12488:259542

Users can click [Create your own scene] to open the Create Scene pop-up.

## pm / 5-4_Create Scene / I12610:73659;12488:259542

Describe the scene to create Users can enter a text prompt to describe the scene they want to create. (9/23更新) The selected scene details value will affect the TTI result.  (9/23更新) The selected scene details value should be saved together with TTI image in the user’s cloud.
Reference images (max:5) Users can click the Reference Images area to upload up to 5 images, or drag and drop images into the area. 
Scene details Users can input text or select tags for the scene’s details (actual fields TBD).
Generate After completing the required fields, users can click Generate to create the scene.
Note: "Generate Scene" is powered by GPT Image 2.
Note: 9/23 更新 Scene details tag 小標 ex. space / time of day ... (但裡面實際提供的選項請參照CMS)

## pm / 5-4_Create Scene / 15731:12418

Describe the scene to create Users can enter a text prompt to describe the scene they want to create. (9/23更新) The selected scene details value will affect the TTI result.  (9/23更新) The selected scene details value should be saved together with TTI image in the user’s cloud.
Reference images (max:5) Users can click the Reference Images area to upload up to 5 images, or drag and drop images into the area. 
Scene details Users can input text or select tags for the scene’s details (actual fields TBD) (12/02) Tag options for Space, Time of Day, Weather, Season, and Era come from CMS (AIDrama_Scene), so every UI language uses the CMS translations.
Generate After completing the required fields, users can click Generate to create the scene.
Note: "Generate Scene" is powered by GPT Image 2.
Note: 9/23 更新 Scene details tag 小標 ex. space / time of day ... (但裡面實際提供的選項請參照CMS)

## pm / 5-4_Create Scene / 15924:13578

Describe the scene to create Users can enter a text prompt to describe the scene they want to create. (9/23更新) The selected scene details value will affect the TTI result.  (9/23更新) The selected scene details value should be saved together with TTI image in the user’s cloud.
Reference images (max:5) Users can click the Reference Images area to upload up to 5 images, or drag and drop images into the area. 
Scene details Users can input text or select tags for the scene’s details (actual fields TBD) (12/02) Tag options for Space, Time of Day, Weather, Season, and Era come from CMS (AIDrama_Scene), so every UI language uses the CMS translations.
Generate After completing the required fields, users can click Generate to create the scene.
Note: "Generate Scene" is powered by GPT Image 2.
Note: 9/23 更新 Scene details tag 小標 ex. space / time of day ... (但裡面實際提供的選項請參照CMS)
(12/08) Tag options are hardcoded in AP and no longer linked to CMS: Space: Indoor, Semi-open, Outdoor. Time of Day: Dawn, Morning, Midday, Golden Hour, Night, Late Night. Weather: Clear, Overcast, Rain, Fog, Snow, Windy, Storm. Season: Spring, Summer, Autumn, Winter. Era: Modern, Retro, Ancient, Future, Fantasy. RD adds the display strings and sends them for translation.

## pm / 5-4_Create Scene / I12617:78722;12488:259542

Users can remove the uploaded reference image by clicking the Delete icon.
Users can click ‘Generate’ to start generation.
Uploaded reference images are displayed from newest to oldest, from left to right.

## pm / 5-4_Create Scene / I12617:78828;12488:259542

After the user clicks Generate:
The dialog closes and automatically switches to the My Scenes tab.
A scene card with the status “Generating your scene…” is displayed under My Scenes tab.
This behavior applies whenever the user generates a scene, including when the user opens [Create your own scene] from the All/Preset Scene tab.
A scene card in the generating state cannot be selected.
If the user switches to another tab and then returns to My Scenes, the generating scene card remains visible.
If the user closes the dialog and opens it again, the generating scene card remains visible under My Scenes.

## pm / 5-4_Create Scene / I12617:78859;12488:259542

Auto-selection After Generation
If the user remains on the My Scenes tab while scene generation is in progress, the newly generated scene is automatically selected when generation is complete. → This behavior ensures that users who wait for the generation to finish can immediately continue with the newly created scene, without needing to select it manually. 
If the user switches to another tab while generation is in progress, the newly generated scene will not be automatically selected when generation is complete.

## pm / 5-5_Filter Scene / I12617:79021;12488:259542

User can filter only in All Scenes and Preset Scenes.
In Phase 1, user filters in either All Scenes or Preset Scenes return Preset Scenes only.
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.

## pm / 5-5_Filter Scene / I15924:13582;12488:259542

User can filter only in All Scenes and Preset Scenes.
In Phase 1, user filters in either All Scenes or Preset Scenes return Preset Scenes only.
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.
(12/08) Filter options are the same hardcoded tags as Create Scene (Space / Time of Day / Weather / Season / Era), not from CMS. "All" is still added by AP.

## pm / 5-5_Filter Scene / 12617:79096

If no scenes match the condition, display: no matching results (UI TBD)

## pm / 5-6_Generate Storyboard / I12617:88819;12488:259542

(11/13) Scenes are not auto-matched, so scene cards stay empty unless the user chooses one.
The "Generate Storyboard" button stays enabled since scene visuals are not required.
(11/13) Scenes without a chosen visual are generated automatically in the background (cost included).

## pm / 5-6_Generate Storyboard / I12617:93488;12488:259542

The [Generate Storyboard] button remains disabled if any character visual has not been selected, even when the user is on the Scenes tab.

## pm / 5-6_Generate Storyboard / I12617:93632;12488:259542

Show a generating page while generation.
Note: Scene’s visual selection is optional. Once visuals have been selected for all characters, users can click Generate Storyboard directly without switching to the Scene tab.
(11/13) 按下 Generate Storyboard 後，背後會：生成分鏡圖；為 animatic preview video 用 Voice design 生 voice-over（不用 TTS），並做 STT（字幕）；補生沒選圖的場景；視劇情需要加生角色定裝照（確保服裝在各 scene 一致）。加生的定裝照直接一起扣點，不跳 dialog、也不另外說明。
(12/10) 同一輪也會生成道具圖：整部劇固定一張九宮格（最多 9 個道具；超過 9 個時選最主要的 9 個），排在定裝照之後；已經畫在定裝照裡的道具不另外佔格子。背後生成、直接一起扣點，不跳 dialog、不說明。
(12/10) 道具圖存進使用者的帳號，這一版不在 UI 顯示，之後可能會顯示。
(12/10) 道具圖固定一張，之後重生不會因為出現新道具而再生；只有道具圖先前失敗、缺圖時，重生才會補生（同定裝照只補缺的，需要時跳 6-5）。失敗處理沿用定裝照：用到它的分鏡圖（或影片 clip）不畫、算失敗並退點，已成功的保留不退。

## pm / 8-1_ flow: 4->3->4 / I12664:18368;12488:259542

User can still click Previous at the Video Production step, even after the video has been generated.
Going back does not delete the finished video. It stays in this project.
The video, its timeline and Video Settings are all kept, so the user can come back to them.

## pm / 8-1_ flow: 4->3->4 / I12664:27796;12488:259542

Once the user has come back from Video Production to Storyboard, the bottom-right buttons change to Generate Video In New Project and Next.
Next returns to the video that was already generated.
Generate Video In New Project generates a new video in a separate project, so the finished one is not overwritten. 
Generate Video In New Project opens in a new tab, so the current project stays open.
Previous and Regenerate Storyboard still work the same way as before.

## pm / 8-1_ flow: 4->3->4 / I12665:37740;12488:259542

Next brings the user back to the video generated earlier, with the same timeline and settings.

## pm / 8-1_ flow: 4->3->4 / I12827:30994;12488:259542

Generate Video In New Project opens a new browser tab and generates the video there.
The new tab starts at the Video Production step and shows the generation progress.
When it finishes, the new tab behaves like any finished project: the user can play the video, Export Video, or Regenerate All Videos. 
(10/29-2更新) Generate Video In New Project 新專案的命名規則: 在尾綴加上 N，例如 {project_name}(1)
(10/29更新) 新專案的 N 遞增、不疊括號，例如 20261028 → 20261028(1) → 20261028(2)；從 Landing 建立的專案名稱為建立當天日期，見 97 File Naming

## pm / 8-1_ flow: 4->3->4 / 15788:13148

(10/29更新) 新專案的 N 遞增、不疊括號，例如 20261028 → 20261028(1) → 20261028(2)；從 Landing 建立的專案名稱為建立當天日期，見 97 File Naming
(12/03) 從 Landing 建立的專案，Story Outline 生成後預設以生成的 Title 當專案名稱（見 97 File Naming），例子會變成 The Last Coin → The Last Coin(1) → The Last Coin(2)。{project_name} 取當下的專案名稱，使用者改過名就用改過的。

## pm / 8-2_flow: 3->2->1 / I12718:73103;12488:259542

User can click Previous to go back to Characters & Scenes.
Going back does not delete anything. The storyboard content, images and scene versions are all kept.
Earlier steps become view-only once a storyboard exists, because the storyboard was generated from them and editing them would make everything downstream inconsistent.

## pm / 8-2_flow: 3->2->1 / I12718:77808;12488:259542

User can review the characters: each character card shows the character.
Change Character is disabled, so the cast cannot be swapped once the storyboard exists.
The Scene tab behaves the same way - view only, no editing.

## pm / 8-2_flow: 3->2->1 / I12718:82471;12488:259542

User can read Title and Outline but not edit them.
The character counters and the clear icon are not shown here, so it is visually clear that the fields are read-only.
Previous at this step goes back to the Landing Page with the originally entered input retained, as defined in 3-3.

## pm / 6-1_Storyboard Overview / I12648:18082;12488:259542

User can see every scene in order, with its:
Scene number
Time range → Scene time ranges and total length are calculated automatically and cannot be edited on this page.
Storyboard image
Theme
Summary

## pm / 6-1_Storyboard Overview / 15802:13442

Story Preview description: Preview your story with storyboard images and audio before generating the final video. Images shown here may differ from your final video.
(12/03) New copy: "Check how your story flows with storyboard images and narration. Your characters' motion and voices come to life when you generate the video." The preview effect itself does not change. New string for RD to add and send for translation.
Time range → Scene time ranges and total length are calculated automatically and cannot be edited on this page.
(12/03) Each scene card shows that scene's time range in the final video, based on the scene lengths the system plans for the final video (scenes can have different lengths). These are the same scene lengths used when the video is generated in Video Production. The time range is not tied to the Story Preview length, e.g. a 60-second drama with 4 scenes may show 00:00~00:14, 00:14~00:29, 00:29~00:46, 00:46~01:00 even if the preview is only 30 seconds.
(12/03) The Story Preview player time does not change: it still shows the preview's own length (e.g. 00:01 / 00:30).
(12/03) When the preview finishes a scene during playback, the next scene card is selected automatically, and the card list scrolls if needed so the selected card stays visible.

## pm / 6-1_Storyboard Overview / I12654:18224;12488:259542

After generation, the first scene card is selected by default. Users cannot deselect scene cards; one scene must always remain selected.
User can click a scene card to select it. The selected card will be highlighted.
User can play the ’animatic result’ in Story Preview before generating the video. Full Screen is supported.
(9/15更新) While playing the animatic, if the user selects a different version, playback will pause and the playhead will seek to the beginning of the selected scene.
User can change Model, Resolution, and Subtitles (9/23 更新).
(10/23更新) Regenerate Storyboard always stays enabled.

## pm / 6-1_Storyboard Overview / I12660:18283;12488:259542

User can click Generate Video to create the final video. 
User can click Previous to go back to Characters & Scenes.
Adding, deleting and reordering scenes are not supported in this phase.

## pm / 6-1_Storyboard Overview / I12970:199685;12488:259542

A scene whose storyboard image failed shows a Failed card instead of a thumbnail. Its theme and summary are still there, so only the image is missing.
Hovering the failed card shows a tooltip with the reason and the refund: We couldn't complete the generation because the submitted content may violate our Terms of Service. The credits have been refunded. Revise your input and try again.
Story Preview shows a black screen for that scene, and Generate Video stays disabled while any scene has failed, so the video is never built from an incomplete storyboard.
User has two ways to recover: Regenerate Storyboard from this step, or open the scene and use Regenerate photo for that one scene only.
Inside the scene popup, Scene Image Preview shows the same Failed state and the same tooltip.
Regenerate photo is enabled in this state even though the summary and script have not been changed, because there is no image to keep.
UI for the failed state on the card and in the popup is TBD. (10/29-2更新) 點擊 Failed 卡片會直接開啟該 scene 的 Edit popup。
(10/30更新) Scene 圖片失敗時：有上一版成功的，顯示並播放上一版的圖和聲音。完全沒有成功過的版本（例如第一次 Generate Storyboard 的 TTI 失敗），顯示 Failed，預覽黑屏、靜音、沒有字幕。之後 Regenerate photo 或 Regenerate Storyboard 成功，會恢復旁白與字幕。
(10/30-2更新) 沒有上一版的 Failed 卡片，hover 時顯示的 tooltip 最後補一句：Voice-over or subtitles are missing for this scene. You can regenerate the photo to try again.

## pm / 6-2_Edit Story Parts / I12673:52204;12488:259542

10/18 更新 
User can click the pencil icon on a scene card to open the Edit popup.
The popup opens with the content of that scene only. Other scenes are not affected.
在 popup 裡面的任何編輯、regen 行為，都不會新增小版本。

## pm / 6-2_Edit Story Parts / 14877:11545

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

## pm / 6-2_Edit Story Parts / 15799:13421

(12/03) Summary and Script each get an expand icon at the bottom-right of the field (after the trash icon). Clicking it opens a larger dialog for reading and editing that field (see "(12/03) Expand Script" frame).
(12/03) Script limit changes from 1000 to 2000 characters. Summary stays at 1000.

## pm / 6-2_Edit Story Parts / 14902:11532

10/18更新 
User can edit the scene in two ways: type directly in Summary and Script (Theme is read-only), or describe the change in Edit with AI.
Adding new characters is not supported at this step, so if the user asks Edit with AI to add a character, need to tell them it cannot be done at this step. See here.
(11/16) Edit with AI only changes text (and voice-over), so it never generates scene images or costume photos and never shows the Additional Generation Needed dialog. If the system detects a request to add a scene, it must show the required credit amount and ask for confirmation before proceeding. See here.
(11/05) 手動編輯只會改 Summary／Script 的文字，不會更新圖片，也不會更新 voice-over。
(11/05) Edit with AI 也不會更新圖片；但依改動幅度，有時會一併更新 voice-over，有時不會（RD 確認）。會更新時，所有 scene 的 voice-over 一起重生、不新增版本。
(11/05) 圖片只有按 Regenerate photo 才會更新。

## pm / 6-2_Edit Story Parts / I12691:52830;12488:259542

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

## pm / 6-2_Edit Story Parts / I12691:52835;12488:259542

User can click the send button or press Enter to submit.
The send button stays disabled while the Edit with AI field is empty.
Credit cost is shown below the send button.

## pm / 6-2_Edit Story Parts / 14902:11536

10/18更新 
AI decides which fields need to be updated. Only those fields show the updating state.
A field being updated is read-only until the update finishes.
User can undo a change with Ctrl+Z. (10/29-2更新) Edit with AI 更新進行中不能做其他操作，Regenerate photo 為 disabled。
(11/05) Edit with AI 有時會一併更新 voice-over（見 #3）。voice-over 的重生包在生成 script／summary 的流程裡，沒有獨立的「voice-over 生成中」狀態，畫面不另外顯示；可以與不能進行的操作都和 Edit with AI 生成時一樣。
(11/13) Edit with AI 改到會影響旁白的劇情時，所有 scene 的 voice-over 一起重生並收費，send 按鈕下的點數包含 voice-over。(11/16) Edit with AI 只改文字並重生 voice-over＋STT，不畫定裝照、場景圖，也不跳 6-5。
(11/13) Regenerate photo 重生 voice-over 時是所有 scene 一起重生（不是只有這個 scene），按鈕點數包含 voice-over（Voice design＋STT）；需要加做定裝照或場景圖時先跳 Additional Generation Needed（見 6-5）；(11/16) 已成功的定裝照／場景圖沿用，只補缺的。手動編輯 Summary／Script 後按 Confirm 不會重生 voice-over。

## pm / 6-2_Edit Story Parts / 14877:11535

The updated content replaces the previous text in the fields AI changed.
Once Summary or Script has changed, Regenerate photo becomes enabled.
→ If this scene has already been regenerated by Regenerate Storyboard on the Storyboard page, Regenerate photo stays disabled in the popup.
Regenerating the photo is optional. User can confirm without regenerating.
→ If the user confirms without regenerating, Regenerate photo is still enabled the next time this popup is opened.
(11/05更新) 對沒有勾選的 scene，Regenerate Storyboard 只重生 voice-over，不影響 Regenerate photo 的狀態：原本 disabled 就維持 disabled，原本可以按就維持可以按（仍以 Summary／Script 有沒有改過判斷）。
(11/16) 例外：Regenerate Storyboard 時失敗的 scene（含定裝照或場景圖失敗而沒畫的），popup 內 Regenerate photo 維持可按，讓使用者重生。

## pm / 6-2_Edit Story Parts / I12691:52912;12488:259542

10/18更新 
While the image is generating, Scene Image Preview shows the generating state.
Confirm, Cancel, X, Regenerate photo and the Edit with AI send button are disabled until generation finishes.
User can still type in Edit with AI while waiting.
The popup cannot be closed while the image is generating: X is disabled, same as Cancel.  (10/29-2更新) Regenerate photo 進行中的時候，Summary 與 Script 不能手動修改（IRIS 不支援多工）。Edit popup 不支援點空白處關閉。

## pm / 6-2_Edit Story Parts / I12691:57922;12488:259542

10/18 更新
The new image replaces the previous one in Scene Image Preview.
Confirm, Cancel become available again.
User can regenerate again if they are not satisfied.
Once the new image is generated, the scene counts as synced, so Confirm will not show the sync reminder.
See ‘Sync Reminder’ here

## pm / 6-2_Edit Story Parts / I12691:62621;12488:259542

Confirm saves this scene and returns to Storyboard.
If the content has not been synced, or Regenerate photo is still enabled, remind the user to check whether they want to sync the content first. See here.

## pm / 6-2_Edit Story Parts / I12691:62933;12488:259542

The scene card on Storyboard shows the updated theme, summary and image.
Other scenes stay unchanged.

## pm / 6-2_Edit Story Parts / I14136:175790;12488:259542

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

## pm / 6-2_Edit Story Parts / 15799:13437

(12/03) Expand Summary / Script (Storyboard and Video Production Edit popups)
1. Clicking the expand icon opens a larger dialog with the field's current text. The UI and behavior follow the expand prompt dialog in AI Image Generator / AI Video Generator.
2. Edits made in the dialog are written back to the field only when the user clicks Confirm.
3. Closing with X, clicking outside, or pressing Esc after making changes asks "Discard Unsaved Changes?" (Cancel / Discard). With no changes, the dialog just closes.
4. The dialog keeps the field's character counter, limit (Summary 1000, Script 2000) and trash icon.
5. While a photo/video is regenerating, Summary and Script are locked: expand still opens the dialog so the user can read the text, but it can't be edited. While Edit with AI is updating a field, that field's expand icon is disabled, because its text is about to be replaced.

## pm / 6-2_Edit Story Parts / 15854:13579

(12/03) Expand Summary / Script (Storyboard and Video Production Edit popups)
1. Clicking the expand icon opens a larger dialog with the field's current text. The UI and behavior follow the expand prompt dialog in AI Image Generator / AI Video Generator.
2. Edits made in the dialog are written back to the field only when the user clicks Confirm.
3. Closing with X, clicking outside, or pressing Esc after making changes asks "Discard Unsaved Changes?" (Cancel / Discard). With no changes, the dialog just closes.
4. The dialog keeps the field's character counter, limit (Summary 1000, Script 2000) and trash icon.
5. While a photo/video is regenerating, Summary and Script are locked: expand still opens the dialog so the user can read the text, but it can't be edited. (12/07) While Edit with AI is updating, the expand icons of both Summary and Script are disabled, because either text may be replaced (replaces "that field's expand icon is disabled").

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / I12758:82919;12488:259542

10/19 更新
Regenerate Storyboard lets users apply their changes across the whole storyboard in one click,  so instead of regenerating parts one by one, users can regenerate all parts at once.
By default, regenerating storyboard updates each part’s photo, summary, script, and voice-over to keep all scenes synchronized.
不管有沒有修改任何內容，Regenerate Storyboard button 都會維持 enabled。只有在 regeneration 執行期間才會是 disabled。

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / I12758:82929;12488:259542

Every card shows the generating state at the same time.
Regenerate Storyboard and Generate Video stay disabled until regeneration finishes.
Story Preview cannot be played while regeneration is running. (10/29-2更新) 重生中不擋 Rename project（若 RD 認為存檔會衝突再調整）。

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / I12960:197837;12488:259542

Subtitle style for ‘Animatic Video’ should sync Storytelling’s default subtitle style.
(9/15更新) While playing the animatic, if the user selects a different version, playback will pause and the playhead will seek to the beginning of the selected part.
(10/29-2更新) 播放 animatic 時點選其他 scene：直接跳到該 scene 起點並接續播放（不暫停）
(10/29-2更新) Animatic 播放器有靜音／取消靜音。
播放中切換版本（取代 9/15 規則）：
(11/05更新) 因為版本改成整體切換，播放 animatic 時切換版本，所有 scene 一起切換到該版本。
(11/05更新) Playhead 留在原位：停在目前播放的同一個 scene，跳到該 scene 在新版本的起點（不同版本的 voice-over 長度可能不同，各 scene 的時間範圍會跟著變，所以不停在完全相同的秒數）。
(11/05更新) 維持原本的播放狀態：正在播放就繼續播放，暫停中就維持暫停（若不好做可以暫停）。

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11544

11/05 更新

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11545

Regenerate Storyboard 確認 dialog：
不論勾選幾個 parts，按下 Regenerate 後，所有 scene 的 voice-over 都會重新生成，以確保 Story Preview 裡同一個角色的聲音連貫。
勾選的 parts：theme、summary、script、story preview image、voice-over 全部依最新修改重新生成（同原規則）。
未勾選的 parts：theme、summary、script、圖片都沿用目前內容，只重新生成 voice-over。
所有 scene 都會新增一個版本（包含未勾選的 parts），不再是「只有勾選的 part 新增版本」。
(11/13) 點數：按鈕顯示的點數 = 勾選 parts 的點數 + 所有 scene 的 voice-over（Voice design＋STT）點數。需要加做定裝照或場景圖時，按下後先跳 Additional Generation Needed dialog（見 6-5）
Dialog 內文改為（取代原文案）： Selected parts (theme, summary, script, story preview image and voice-over) will be regenerated based on your latest changes. To keep voices consistent, the voice-over for all parts will also be regenerated, so every part gets a new version. Unselected parts keep their current content and image, only the voice-over changes. You can switch the whole storyboard back to a previous version later.
勾選、Select all、Regenerate N parts 按鈕規則不變。
Selecting at least one part is required to enable the Regenerate button. Cancel closes the dialog without making any changes.

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11548

11/05 更新

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11549

版本選擇器位置調整：
移除每張 scene card 上的版本選擇器（1 / 2），改成一個整體的版本選擇器，同時控制所有 scene。
一個版本 = 所有 scene 的 theme&summary&script + story preview image + voice-over。切換版本時，所有 scene 一起切換。
新版本預設選取，user 生成後直接看到結果（同原規則）。
版本選擇器在第一次 Regenerate Storyboard 之後才出現（只有 1 個版本時不顯示）。

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11552

11/05 更新

## pm / 6-3_Regenerate Storyboard (Photo&Text&Voiceover) + Version Controls / 14852:11553

取代原本的「User can switch version per story part. Story parts do not have to all use the same version.」：
不再支援各 scene 使用不同版本交錯播放，只能整份 storyboard 一起看版本 1、或一起看版本 2（以此類推）。
Story Preview 播放目前選取版本的所有 scene 與 voice-over，聲音保持連貫。
版本清單只增不減、切換不刪除任何版本、最新版本預設選取並 highlight（同原規則）。
「popup 內 Regenerate photo / Edit with AI 不新增版本」維持不變（Regenerate photo 的 voice-over 新規則見 6-2 #2 下方說明）。

## pm / 6-4_Generate Video / I12758:82905;12488:259542

User can click Generate Video to turn the storyboard into the final video.
The video is built from the currently selected version of every scene, and from the Model and Resolutionset in Video Settings.
User should check Video Settings before clicking, because these settings are applied to the whole video.
Generate Video stays disabled while any scene is still generating.

## pm / 6-4_Generate Video / I12827:26007;12488:259542

Confirm the spend before starting, since this is the most expensive action in the flow and cannot be undone.

## pm / 6-4_Generate Video / I12827:25933;12488:259542

A progress bar and percentage show how far the generation has got.
(10/29-3更新) If the user leaves the page, they can come back to this project from My Projects. 
(10/29-2更新) 進度條與百分比是模擬的（很難算出實際花費時間），不代表實際進度。
(11/16) 開拍 scene 前，系統先為每個角色生成 4 秒自介影片作為聲音參考（收費、不提示使用者）；失敗自動重試 1 次，仍失敗退回自介片點數、不擋，該角色不使用專屬聲音。

## pm / 6-4_Generate Video / 15805:13468

(12/03) Creating your drama video (also 8-1 Generate Video In New Project): rotating messages
1. Getting your cast ready…
2. Bringing your scenes to life…
3. Adding sound and dialogue…
4. Adding subtitles…
5. Polishing the details…
6. Lining up your final cut…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm / 6-4_Generate Video / 15848:13584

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

## pm / 8-3_flow: 2->1->2 / I12898:123206;12488:259542

User can click Previous at the Characters & Scenes step to go back and edit the Story Outline.
Editing is allowed as long as no storyboard has been generated yet.

## pm / 8-3_flow: 2->1->2 / I12898:128114;12488:259542

As long as no storyboard has been generated yet, Previous shows a confirmation dialog first, because editing the outline can replace every character and scene already created at this step.
Once a storyboard has been generated, the earlier steps become read-only, so this dialog is not shown.
The dialog can be turned off with Don't show again.

## pm / 8-3_flow: 2->1->2 / I14905:11525;12488:259542

Continue to Characters & Scenes takes the user forward again.
If the outline was changed, characters and scenes are regenerated from the new outline and replace the existing ones.
If the outline was not changed, the existing characters and scenes are kept and nothing is regenerated.
(11/05) If only the Title was changed and the outline was not, the existing characters and scenes are kept and nothing is regenerated; only the new Title is saved. (AI RD confirmed: the Title does not affect the story.)

## pm / 8-3_flow: 2->1->2 / I14912:11545;12488:259542

As long as no storyboard has been generated yet, Previous shows a confirmation dialog first, because editing the outline can replace every character and scene already created at this step.
Once a storyboard has been generated, the earlier steps become read-only, so this dialog is not shown.
The dialog can be turned off with Don't show again.
(11/05) Characters are no longer auto-matched; only scenes are. The dialog copy "the characters and scenes originally matched to your story" may need to change to fit (copy TBD).
(11/05) If the user edits the outline content, every character card is reset to the empty state on returning to Characters & Scenes, and the user chooses characters again. Changing only the Title does not reset anything.

## pm / 8-3_flow: 2->1->2 / 15793:13149

As long as no storyboard has been generated yet, Previous shows a confirmation dialog first, because editing the outline can replace every character and scene already created at this step. The dialog can be turned off with Don't show again.
(12/03) The Back to Outline? dialog is removed. Previous on Characters & Scenes goes straight back to Story Outline. Once a storyboard has been generated, the earlier steps are still read-only (no change).

## pm / 8-3_flow: 2->1->2 / 15793:13157

(12/03) When the user comes back to Story Outline after choosing at least one character or scene, a low-key hint appears near Continue to Characters & Scenes:
"Editing the outline may change the characters and scenes you've set."
If nothing was chosen in Characters & Scenes, no hint is shown. The reset rule itself is unchanged: editing the Outline content resets the character and scene cards to the empty state; changing only the Title does not. Exact position and style: UI designer.

## pm / 7-1_Preview / I12758:82998;12488:259542

User can play the video preview in the player, with a progress bar and fullscreen.
The volume control is mute / unmute only.
Mute only affects playback on this page. The exported video always keeps its original audio.
The timeline below shows one clip per scene, in story order, and each clip shows its own length.

## pm / 7-1_Preview / 15360:12395

If a scene video fails, show a Failed placeholder instead of its thumbnail.
The preview remains playable. The failed scene appears as a black screen for its original duration.
 (10/29-2更新) 有 scene 生成失敗時不擋下載（Export Video 仍可按）。
(11/16) 有 clip 或字幕失敗時，播放器下方顯示 global「部分內容失敗」提示＋Retry（同 Storyboard 的提示，文案改為 your video）。Retry 一起重做：失敗的 clip（只補缺的定裝照／場景圖，已有的沿用）；只有字幕失敗的 clip 只重做 STT、不重拍。不跳確認、不跳 6-5，按鈕顯示完整點數；失敗項目退點。個別 clip 仍可用 Edit Scene 的 Regenerate video。
(11/16) Retry 一律用每個失敗 clip「目前的內容」（含使用者手改的部分）重做，不做文字同步。單獨重做 STT 由 AP 直接呼叫 API（Jerry 11/16）。

## pm / 7-1_Preview / I12852:68972;12488:259542

(9/23更新) Subtitle settings (UI TBD) => default on. User can turn on/off subtitle, and the settings will affect Export result.
=> 無論如何都會幫 user gen STT  但 user 可以在 step 4 video production 選擇是否要顯示 subtitle
The elapsed and total time are shown next to the progress bar.
User can click a clip to select it. The player jumps to the start of that scene.
(10/30更新) 某一段的字幕（STT）做不了時，直接跳過、不扣點，那一段沒有字幕。 Step 4 播放與匯出時，那一段不顯示字幕，其他段照常，聲音不受影響。之後 Regenerate video 或 Regenerate All Videos 成功，字幕會恢復。
10/30-2 更新
某一段缺字幕時，在該段 hover 時顯示 tooltip：We couldn't generate the subtitles for this scene. Regenerate the video to try again.
(11/16) 某個 clip 字幕失敗時退回 STT 的點數，用 global Retry 只重做該 clip 的 STT，不需要重拍影片（取代「Regenerate the video to try again」）。

## pm / 7-1_Preview / I12852:73744;12488:259542

User can click Edit Scene to open a popup where user can regen selected scene.
Show tooltip when hover the pencil icon.
This is not a video editor. User cannot trim, reorder or replace a clip here.

## pm / 7-1_Preview / I12852:78515;12488:259542

Clicking Export Video downloads the finished video.
Previous goes back to Storyboard. The finished video is kept.

## pm / 7-1_Preview / I12960:198053;12488:259542

Subtitle style for video production is TBD.

## pm / 7-1_Preview / I15359:12400;12488:259542

(11/16) 有 clip 或字幕失敗時，播放器下方顯示 global「部分內容失敗」提示＋Retry（同 Storyboard，文案改為 your video）。
(11/16) Retry 一起重做失敗的 clip（只補缺的定裝照／場景圖，已有的沿用）；只有字幕失敗的 clip 只重做 STT、不重拍影片。
(11/16) 不跳確認、不跳 6-5，按鈕顯示完整點數；失敗項目退點。個別 clip 仍可用 Edit Scene 的 Regenerate video。

## pm / 7-2_Edit Video / I12758:83003;12488:259542

User can click Edit to open the Scene Edit popup for that scene.
This is the similar popup as 6-2 Edit at the Storyboard step. The differences are that the preview plays the generated video clip instead of a still image, and Regenerate photo is replaced by Regenerate video.

## pm / 7-2_Edit Video / 14176:11614

10/19 更新

## pm / 7-2_Edit Video / 14176:11615

Edit with AI works the same way as 6-2.
The preview plays the video clip generated for this scene, with that clip's own length shown instead of the whole video length.
Regenerate video is always enabled, whether or not the user has changed anything in this popup (unlike Regenerate photo in 6-2). 
Confirm saves the scene and returns to Video Production. Cancel or X leaves without saving.
Regenerate video regenerates this scene’s video and syncs its summary and script with the new video.
If the user has typed changes and then uses Edit with AI, show the same reminder as 6-2 (what the user typed may be lost or changed).
Theme is read-only here too, same as 6-2: only AI changes it, when the story differs a lot.
(11/13) Video Production 不另做 voice-over（聲音隨影片一起生成），Regenerate video 時會重做 STT（字幕）並收費；需要加做場景圖或定裝照時先跳 Additional Generation Needed（見 6-5），(11/16) 已成功的沿用、只補缺的；用到的定裝照或場景圖失敗時該 clip 不拍、算失敗並退點。
(11/16) Edit with AI 只改文字（只收 IRIS），不拍影片、不做 STT、不跳 6-5。

## pm / 7-2_Edit Video / 15799:13429

(12/03) Same as 6-2: Summary and Script have an expand icon at the bottom-right that opens a larger dialog, and the Script limit is 2000 characters (Summary stays at 1000).

## pm / 7-2_Edit Video / I12758:83013;12488:259542

After Confirm. and the user returns to the preview with the updated clip already in place.
If the regenerated clip has a different length, that clip's length and the total video length update accordingly.

## pm / 7-3_Regen All Videos & Version Control / 14188:11719

10/19 更新

## pm / 7-3_Regen All Videos & Version Control / 14188:11718

User can click Regenerate All Videos to rebuild every clip at once, instead of fixing them one by one through Edit.
The button is always enabled, whether or not any scene content has changed. It is only disabled while a regeneration is running.

## pm / 7-3_Regen All Videos & Version Control / I12888:88279;12488:259542

Every clip shows a generating card while regeneration is running.
The player, Export Video, Edit Scene and Regenerate All Videos are all unavailable in this state.

## pm / 7-3_Regen All Videos & Version Control / 14188:11724

10/19 更新

## pm / 7-3_Regen All Videos & Version Control / 14188:11723

Show a dialog to inform the user what will happen before paying: every selected clip is regenerated based on their latest changes, so the story stays consistent. Each clip’s script is updated together with its video, and text the user typed by hand is used as reference.
The dialog states that the current version is kept and the user can choose which version to use afterwards.
Cancel closes the dialog and keeps everything as it is.

## pm / 7-3_Regen All Videos & Version Control / I12888:88284;12488:259542

After regeneration, each clip gets a version selector showing which version is currently in use.
The dropdown only appears once a clip has more than one version. Before that there is nothing to choose from.
The newly generated version is selected by default, so the user sees the result straight away.
User can switch version per clip. Clips do not have to all use the same version.

## pm / 7-3_Regen All Videos & Version Control / 14188:11730

10/19 更新

## pm / 7-3_Regen All Videos & Version Control / 14188:11729

只有當 clip 目前選取的 version 仍在生成中時，才會顯示 generating card；切換到已生成完成的舊 version 後，就會立即顯示該 version。
只要有任一 clip 目前選取的 version 仍在生成中，player 和 Export Video 就會維持停用狀態。
滑鼠 hover 在 play button 上時，會顯示 tooltip，說明停用原因：「Some scenes are still generating. Switch them all to an earlier version to preview.」
Export Video uses the tooltip on hover as well：「Some scenes are still generating. Switch them all to an earlier version to export.」
只要 Regenerate All Videos 還在生成中，所有 clip 都不能 Edit，即使該 clip 沒有參與這次生成，或已切回生成完成的 version 也一樣（此為Iris的限制）
Regenerate All Videos stays disabled until the whole run finishes, so a second run cannot stack on top of the first.

## pm / 7-3_Regen All Videos & Version Control / 14188:11736

10/19 更新

## pm / 7-3_Regen All Videos & Version Control / 14188:11735

只要所有 clip 都切回已生成完成的 version，player 和 Export Video 就會恢復可用，即使新的 version 仍在背景生成中也一樣。
What the user plays or exports is always exactly the versions currently selected, so there is no risk of exporting something half-finished.
Regenerate All Videos stays disabled until the running generation finishes, regardless of which versions are selected.
Regenerate All Videos 完成後，會在各個 clip 的 version list 新增一個小版本。如果使用者在生成期間將 clip 切到其他 version，生成完成後就會維持使用者選擇的 version，不會自動切到新 version。

## pm / 7-3_Regen All Videos & Version Control / I12949:192795;12488:259542

User can run Regenerate All Videos again after a previous run has finished. Each run adds one more version to every clip.
While the new run is generating, every clip shows the generating card and its selector points at the version being generated.

## pm / 8-3_Error Handling / 15793:13165

(12/03) Case 1 (Previous from Characters & Scenes → Back to Outline? dialog) is removed. Previous goes straight back to Story Outline without a dialog; instead, a low-key hint near Continue to Characters & Scenes says editing the outline may change the characters and scenes the user set (see 8-3 flow).

## pm / 4-1_View Characters / 14937:11364

11/05 更新
(11/05) User can click "Choose Character" on an empty card, or "Change Character" on a card that already has a character, to open the Character Library pop-up.

## pm / 4-1_View Characters / 14937:11376

11/05 更新
(11/05) Characters are no longer auto-matched, because the character library is still small and auto-matching found few results with low accuracy. Scenes are still auto-matched.
(11/05) The system lists the characters from the Story Outline by name. Every character card starts in an empty state ("Pick one from the Character Library or create your own") with a Choose Character button.
(11/05) Page title: "Choose characters for your story".
The user can NOT play each character's voice profile directly.
At this stage, the user cannot add characters that were not mentioned earlier in the outline.
(11/05) If the user goes back and edits the Story Outline content, every character card is reset to the empty state when the user returns to this step. Changing only the Title does not reset the cards.

## pm / 4-1_View Characters / 15791:13144

(11/05) The system lists the characters from the Story Outline by name. Every character card starts in an empty state with a Choose Character button.
(12/03) Under the name, each card also shows the character description generated in the Story Outline. It is read-only plain text: not an input field and not styled as disabled. How long descriptions are handled (full text or a line limit) is up to the UI designer.
(12/03) The empty state changes to a title + subtitle, like the Scene cards: title "Choose a look for this character", subtitle "Pick one from the Character Library or create your own." Both are new strings for RD to add and send for translation.

## pm / 4-1_View Characters / I14937:11383;12488:259542

Users cannot rename the character.
Changing a character’s name won’t update the outline, which may cause the storyboard to use the wrong character.

## pm / 4-1_View Characters / 15791:13152

Users cannot rename the character.
(12/03) In the Character Library pop-up, the left panel shows the character description from the Story Outline under the character name, as read-only plain text. The description belongs to the role in the story, so it stays the same when the user picks a different character visual.

## pm / 4-2_Change Characters Visual / 14937:11404

11/05 更新
If a character is already selected, the pop-up opens on All Characters by default and automatically scrolls to the selected character.
All Characters: Users can view all characters, including presets and characters they have created.
For the display order, show User-created items first, followed by Presets.
User can click a character card to select that character.
(11/13) A "Current character" label is shown above the character visual on the left panel.

## pm / 4-2_Change Characters Visual / I14937:11412;12488:259542

Users can click Preset Characters to switch to the tab that displays preset characters only.
When users switch to this tab, the list automatically scrolls to the selected character if it is a preset character.
If the selected character is not a preset character, the list opens at the first row.
User can click a character card to select that character.

## pm / 4-2_Change Characters Visual / I14937:11426;12488:259542

Users can click My Characters to switch to the tab that displays user-generated characters only.
When users switch to this tab, the list automatically scrolls to the selected character if it is a user-generated character.
If the selected character is not a user-generated character, the list opens at the first row.
User can click a character card to select that character.

## pm / 4-2_Change Characters Visual / I14937:11450;12488:259542

User clicks Confirm to update the character, or Cancel / X to discard the change; the pop-up closes after either action. 
(10/29-2更新) 不支援點空白處關閉（避免編輯到一半誤關），只能用 Confirm、Cancel 或 X 關閉。

## pm / 4-2_Change Characters Visual / I14955:242953;12488:259542

(11/05) Clicking Choose Character on an empty card opens the Character Library with the Visual panel on the left in an empty state. (UI TBD)

## pm / 4-4_Create Character / I14937:11463;12488:259542

(11/13) Users can click [Create Character] to open the Create Character pop-up.

## pm / 4-4_Create Character / I14937:16131;12488:259542

Character Auto-selection After Generation
If the user remains on the All Characters Tab & My Characters Tab while character generation is in progress, the newly generated character is automatically selected when generation is complete. → This lets users continue with their new character right away without having to select it manually. 
If the user switches to Preset tab while generation is in progress, the newly generated character will not be automatically selected when generation is complete.
(11/05) The new character is selected for the card that opened the pop-up.

## pm / 4-4_Create Character / I14937:20848;12488:259542

Describe the character to create Users can enter a text prompt to describe the character they want to create. (9/23更新) The selected character details value will affect the TTI result.  (9/23更新) The selected character details value should be saved together with TTI image in the user’s cloud. 
Reference image Users can click the reference image area to upload an image, or drag and drop an image into the area. 
Character details Users can select tags for the character’s Gender, Ethnicity, and Age. (Tag TBD)
Generate After completing the required fields, users can click Generate to create the character.
Note: "Generate Character" is powered by GPT Image 2.

## pm / 4-4_Create Character / 15731:12412

Describe the character to create Users can enter a text prompt to describe the character they want to create. (9/23更新) The selected character details value will affect the TTI result.  (9/23更新) The selected character details value should be saved together with TTI image in the user’s cloud. 
Reference image Users can click the reference image area to upload an image, or drag and drop an image into the area. 
Character details Users can select tags for the character’s Gender, Ethnicity, and Age. (Tag TBD) (12/02) Tag options come from CMS (AIDrama_Character) instead of being fixed in the spec, so every UI language uses the CMS translations. Age is an exception: only Young Adult, Adult, and Older Adult are shown.
Generate After completing the required fields, users can click Generate to create the character.
Note: "Generate Character" is powered by GPT Image 2.

## pm / 4-4_Create Character / 15924:13575

Describe the character to create Users can enter a text prompt to describe the character they want to create. (9/23更新) The selected character details value will affect the TTI result.  (9/23更新) The selected character details value should be saved together with TTI image in the user’s cloud. 
Reference image Users can click the reference image area to upload an image, or drag and drop an image into the area. 
Character details Users can select tags for the character’s Gender, Ethnicity, and Age. (Tag TBD) (12/02) Tag options come from CMS (AIDrama_Character) instead of being fixed in the spec, so every UI language uses the CMS translations. Age is an exception: only Young Adult, Adult, and Older Adult are shown.
Generate After completing the required fields, users can click Generate to create the character.
Note: "Generate Character" is powered by GPT Image 2.
(12/08) Tag options are hardcoded in AP and no longer linked to CMS: Gender: Female, Male, Other. Ethnicity: East Asian, African, Hispanic, Arab, Indian, White, Indigenous, Mixed, Other. Age: Young Adult, Adult, Older Adult (Baby, Child, Teen are not offered). RD adds the display strings and sends them for translation.

## pm / 4-4_Create Character / I14937:25564;12488:259542

Users can remove the uploaded reference image by clicking the Delete icon.
Users can click ‘Generate’ to start generation.

## pm / 4-4_Create Character / I14937:30237;12488:259542

After the user clicks Generate:
If the user is on the Preset tab, close the popup and automatically switch to the My Characters tab.
If the user is already on the All Characters / My Characters tab, close the dialog and keep them on the current tab.
(11/13) Display the generating card as the first card in the view. (Show the card’s generation status as “Generating character...” until generation is complete.)
A character card in the generating state cannot be selected.
If the user switches to another tab and then returns to My Characters, the generating character card remains visible.
If the user closes the dialog and opens it again, the generating character card remains visible under All Characters Tab & My Characters Tab.

## pm / 4-5_Filter Character / 14937:30301

If no characters match the condition, display: no matching results (UI TBD)

## pm / 4-5_Filter Character / I14937:30312;12488:259542

User can filter only in All Characters and Preset Characters.
In Phase 1, user filters in either All Characters or Preset Characters return Preset Characters only. 
(10/29-2更新) Filter UI 暫定（選項多時，多國語言與大 DPI 可能破版）。
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.

## pm / 4-5_Filter Character / I15924:13579;12488:259542

User can filter only in All Characters and Preset Characters.
In Phase 1, user filters in either All Characters or Preset Characters return Preset Characters only. 
(10/29-2更新) Filter UI 暫定（選項多時，多國語言與大 DPI 可能破版）。
(10/29-4更新) Every filter dropdown has an "All" option at the top, selected by default. "All" means no filtering on that field. It is added by AP and does not come from CMS tags.
(12/08) Filter options are the same hardcoded tags as Create Character (Gender / Ethnicity / Age, Age without Baby, Child, Teen), not from CMS. "All" is still added by AP.

## pm / 4-6_Generate Storyboard / I14937:34981;12488:259542

11/05 更新
(11/05) Every character card starts in an empty state, so "Generate Storyboard" stays disabled until the user has chosen or created a visual for every character.
A hint "Complete all character cards to continue" is used to explain that every character needs a visual for next action.

## pm / 4-6_Generate Storyboard / I14937:39617;12488:259542

Show a generating page while generation.
Note: Scene’s visual selection is optional. Once visuals have been selected for all characters, users can click Generate Storyboard directly without switching to the Scene tab.
(11/13) 按下 Generate Storyboard 後，背後會：生成分鏡圖；為 animatic preview video 用 Voice design 生 voice-over（不用 TTS），並做 STT（字幕）；補生沒選圖的場景；視劇情需要加生角色定裝照（確保服裝在各 scene 一致）。加生的定裝照直接一起扣點，不跳 dialog、也不另外說明。
(12/10) 同一輪也會生成道具圖：整部劇固定一張九宮格（最多 9 個道具；超過 9 個時選最主要的 9 個），排在定裝照之後；已經畫在定裝照裡的道具不另外佔格子。背後生成、直接一起扣點，不跳 dialog、不說明。
(12/10) 道具圖存進使用者的帳號，這一版不在 UI 顯示，之後可能會顯示。
(12/10) 道具圖固定一張，之後重生不會因為出現新道具而再生；只有道具圖先前失敗、缺圖時，重生才會補生（同定裝照只補缺的，需要時跳 6-5）。失敗處理沿用定裝照：用到它的分鏡圖（或影片 clip）不畫、算失敗並退點，已成功的保留不退。

## pm / 4-6_Generate Storyboard / 15805:13460

(12/03) Creating your Storyboard (also 5-6): rotating messages
1. Writing the script for each scene…
2. Planning the camera shots…
3. Sketching the storyboard frames…
4. Building the scene settings…
5. Placing your characters in each scene…
6. Putting your story preview together…
A line under the progress bar shows these messages in order, switching at a fixed interval (suggest every 5 seconds). If generation finishes early, the rest are skipped; if all have been shown, the last one stays. All are new strings for RD to add and send for translation.

## pm / 4-6_Generate Storyboard / 15848:13581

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

## pm / 4-6_Generate Storyboard / I14937:39621;12488:259542

Once visuals have been selected for all characters, users can click Generate Storyboard.

## pm / (11/13 新增) 6-5_Additional Generation Needed / 15288:12406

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

## pm / (11/13 新增) 6-5_Additional Generation Needed / 15456:12392

(11/18) 修訂稿｜11/18 AI Mini Drama weekly meeting

## pm / (11/13 新增) 6-5_Additional Generation Needed / 15456:12393

原文保留不動；藍字＝11/18 新增或修改，灰色刪除線＝11/18 刪除。確認後再套用到原文。

## pm / (11/13 新增) 6-5_Additional Generation Needed / 15456:12394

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

## design / Video Production / 488:345789

10/19 更新

## design / Video Production / 488:345790

User can click Regenerate All Videos to rebuild every clip at once, instead of fixing them one by one through Edit.
The button is always enabled, whether or not any scene content has changed. It is only disabled while a regeneration is running.

## design / Video Production / 498:346392

10/19 更新

## design / Video Production / 498:346393

只有當 clip 目前選取的 version 仍在生成中時，才會顯示 generating card；切換到已生成完成的舊 version 後，就會立即顯示該 version。
只要有任一 clip 目前選取的 version 仍在生成中，player 和 Export Video 就會維持停用狀態。
滑鼠 hover 在 play button 上時，會顯示 tooltip，說明停用原因：「Some scenes are still generating. Switch them all to an earlier version to preview.」
Export Video uses the tooltip on hover as well：「Some scenes are still generating. Switch them all to an earlier version to export.」
只要 Regenerate All Videos 還在生成中，所有 clip 都不能 Edit，即使該 clip 沒有參與這次生成，或已切回生成完成的 version 也一樣（此為Iris的限制）
Regenerate All Videos stays disabled until the whole run finishes, so a second run cannot stack on top of the first.

## design / Video Production / 498:346396

10/19 更新

## design / Video Production / 498:346397

只要所有 clip 都切回已生成完成的 version，player 和 Export Video 就會恢復可用，即使新的 version 仍在背景生成中也一樣。
What the user plays or exports is always exactly the versions currently selected, so there is no risk of exporting something half-finished.
Regenerate All Videos stays disabled until the running generation finishes, regardless of which versions are selected.
Regenerate All Videos 完成後，會在各個 clip 的 version list 新增一個小版本。如果使用者在生成期間將 clip 切到其他 version，生成完成後就會維持使用者選擇的 version，不會自動切到新 version。

## design / Video Production / I866:284907;12488:259542

(11/16) 有 clip 或字幕失敗時，播放器下方顯示 global「部分內容失敗」提示＋Retry（同 Storyboard，文案改為 your video）。
(11/16) Retry 一起重做失敗的 clip（只補缺的定裝照／場景圖，已有的沿用）；只有字幕失敗的 clip 只重做 STT、不重拍影片。
(11/16) 不跳確認、不跳 6-5，按鈕顯示完整點數；失敗項目退點。個別 clip 仍可用 Edit Scene 的 Regenerate video。

## design / Storyboard / I514:338786;12488:259542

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