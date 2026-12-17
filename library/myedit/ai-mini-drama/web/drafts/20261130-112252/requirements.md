# AI Mini Drama — requirements (web)
Spec: AI Mini Drama - PM Figma 12399-124100.md (PM Figma Spec page, read 2026-11-30); Knowledge Center myedit/features/ai-mini-drama.md (ready_for_rd, 2026-11-27)

Source tags: `PM:<section>` = the Figma Spec page section; `KC …` = the Knowledge Center Spec (or a derived page, marked observed); `KB: KP-…` = product domain knowledge. A rule only the Knowledge Center states is kept (user, 2026-11-30) and its rows say 「KC only」.

## Entry and availability
- R-001 [PM:1-Entrance; KC User Flow 入口] AI Mini Drama is reached from the Video Tools menu and opens the AI Mini Drama room on its Landing page.
- R-002 [KB: KP-071; KC derived-launcher-navigation.md (observed)] The AI Video page (Video Tools) shows an 「AI Mini Drama」 card after AI Video Storytelling with a 「NEW」 tag; on a computer it opens the room in the same tab.
- R-003 [PM:96 Supported Devices; KC Input Format 支援裝置] AI Mini Drama supports PC only (「PC Only」). On a mobile device the editing room is not available.
- R-004 [PM:99-Agent Harness; KC User Flow 入口] When the user mentions Mini Drama in the MyEdit Agent, the Agent replies 「To access more controls for generating drama videos, continue in AI Mini Drama.」 with a CTA 「Open AI Mini Drama」 that opens the room in its empty state.
- R-005 [KB: KP-074] The browser tab title names AI Mini Drama.
- R-006 [KC User Flow] The room shows a 4-step indicator: Story Outline → Characters & Scenes → Storyboard → Video Production, updated when the user enters the next step.
- R-210 [User decision 2026-12-01 (REQ-020)] Demo Pricing Compare All Plans lists the tool name AI Mini Drama. The Check only evaluates listing presence.

## Landing: templates and prompt
- R-007 [PM:2-1_Start with Templates (10/29-2)] Under 「Select a Template」, hovering a thumbnail plays it muted in a loop with no controls, from the start on every hover, and stops when the pointer leaves.
- R-008 [PM:2-1] The whole template card is clickable and opens the Template Detail popup.
- R-009 [PM:2-1] In the Template Detail popup the video autoplays unmuted, with play/pause, mute/unmute, seeking and fullscreen.
- R-010 [PM:2-1] The Template Detail popup shows the Model, Duration, Language and full prompt it will apply, all read-only.
- R-011 [PM:2-1] X, the dimmed background and ESC close the Template Detail popup and apply nothing.
- R-012 [PM:2-1] The Template Detail popup has no previous / next switching between templates.
- R-013 [PM:2-1] Apply sets the prompt, Model and video output settings in one click, closes the popup and scrolls the page back to the top.
- R-014 [PM:2-1] After applying a template the user can still edit the prompt, Model and Video Output Settings.
- R-015 [PM:2-1_Error Handling #1] Apply while the prompt box has text shows 「Replace your current prompt?」 / 「Applying this template will replace your current prompt, Model and Video Output Settings.」 / Cancel · Replace; Replace applies, closes the popup and scrolls to the top.
- R-016 [PM:2-1_Error Handling #1] In the Replace dialog, Cancel, X, the dimmed background and ESC keep the original prompt and settings and leave the Template Detail popup open.
- R-017 [PM:2-1_Error Handling #1] With an empty prompt box, Apply applies the template directly with no Replace dialog.
- R-018 [PM:2-1_Error Handling #1] Switching between Inspiration templates consecutively (applying one template after another) does not show the Replace dialog.
- R-019 [PM:2-1] Generate (Send) is disabled while the prompt is empty and enabled once it has content.
- R-020 [PM:2-1] The trash icon clears the prompt.
- R-021 [KC AI Mini Drama, 2026-12-08 revision] The Landing prompt holds at most 1000 characters, cannot accept further input at the limit, and has no character counter or trash button.
- R-022 [PM:2-1 (11/26); KC #6bfcc87617d7] On desktop Enter submits the prompt like the Send button, with no confirmation; Shift+Enter adds a line; Enter does not submit while an IME is composing or when the prompt is empty.

## Landing: video settings
- R-023 [KC AI Mini Drama, 2026-12-08 revision] The model menu lists Seedance 2.0 Mini (default), Seedance 2.0 Fast, Seedance 2.5 Flash, Seedance 2.0 and Seedance 2.5 in ascending credit order. The 2.5 Flash description is 「Balanced quality and speed for multi-shot stories.」 and it has no NEW label.
- R-024 [PM:2-2 note box (10/18); KC Input Format] Duration offers 30s, 60s (default) and 90s only.
- R-025 [PM:2-2 note box (10/18); KC Input Format] Aspect Ratio offers 16:9 (default), 9:16 and 1:1.
- R-026 [KC AI Mini Drama, 2026-12-08 revision] Resolution shows only options supported by the selected model. Mini, Fast and Flash offer 480p and 720p; Seedance 2.0 offers 480p, 720p, 1080p and 4K; Seedance 2.5 offers 480p, 720p and 1080p. The Landing default is 720p.
- R-027 [KC Input Format (PM 10/24)] Switching to a model that does not support the current resolution changes the resolution to one the new model supports.
- R-028 [PM:2-2 note box (10/18); KC Input Format] Language offers English, 日本語, 中文, Deutsch, Français, Español and 한국어, defaulting to the current UI language.
- R-029 [KC Input Format] Applying a template also sets its model.

## Submit and project creation
- R-030 [PM:2-3_Submit Request] Send shows the transition screen 「Crafting your Story Outline ...」.
- R-031 [KC AI Mini Drama, 2026-12-08 revision] Once Story Outline is generated, the generated Title becomes the default project name. If it is already used, append -1, -2 and so on. Later project-name and story-title edits are independent.
- R-032 [PM:2-3_Error Handling #2] When the outline fails to generate, the user stays on Landing and sees 「Unable to Create Your Story Outline」 / 「Something went wrong while creating your story outline. Please try again.」 / Got it.
- R-033 [PM:2-3_Error Handling #3] A prompt asking for an unsupported aspect ratio, resolution or model, a script language outside English, Traditional Chinese, Japanese, Korean, German, French, Spanish, or for a next episode keeps the user on Landing with 「Request Not Supported」 / 「We detected that your prompt includes a request that isn't supported yet. Please revise or remove it from your prompt.」 / Got it.
- R-034 [PM:2-3_Error Handling #1 (10/29-3)] Leaving the room while the outline is being created asks 「Do you want to leave the room?」 / 「Your story outline is still being created. If you leave now, your project may not be saved.」 / Cancel · Leave.

## Story Outline
- R-035 [PM:3-1] After generation Story Outline shows the generated Title and Outline, both editable; the Outline takes several lines (Enter inserts a line break).
- R-036 [KC AI Mini Drama, 2026-12-08 revision] Title and Outline are required for Continue. The Outline holds at most 4000 characters, shows N/4000, and provides no expand control.
- R-037 [PM:3-1] The Title takes at most 150 characters.
- R-038 [PM:3-1 (10/29-2)] The trash icon clears the Outline; Ctrl+Z restores it, and Ctrl+Z undo covers both Title and Outline.
- R-039 [KC User Flow (#af551d977676)] Story Outline does not show the video duration.
- R-040 [PM:3-3_Back to Previous] Right after generation, Previous on Story Outline shows 「Back to previous step?」 / 「Your content is saved automatically. You can find this project in My Projects at any time.」 / Cancel · Continue; Continue returns to Landing with the earlier input kept.
- R-041 [PM:3-3 (10/29-2)] The My Projects link in the Back to previous step? dialog opens My Projects on the Drama tab.
- R-042 [PM:3-3] A project reopened from My Projects shows no Previous button on Story Outline.

## Continue to Characters & Scenes
- R-043 [PM:3-2_Continue to Cast; PM:0-1] Continue to Characters & Scenes is free and saves the current Title and Outline (saved to the cloud on the button, not while typing).
- R-044 [PM:3-2] After the checks pass, the transition 「Creating your Characters and Scenes...」 shows and the step indicator moves to Step 2.
- R-045 [PM:3-2_Error Handling #1; KC #04f2e394e112] An outline with more than 5 characters (non-speaking characters count, environments do not) is blocked with 「Too Many Characters」 / 「Your outline includes [N] characters, but a drama can have up to 5. Please edit your outline so it has 5 or fewer.」 / Got it; the user stays on Story Outline, the outline unchanged and no character dropped.
- R-046 [KC #04f2e394e112 (11/27)] A Landing prompt naming 6 characters gives an outline that keeps all 6; the block comes only on Continue.
- R-047 [PM:3-2_Error Handling #3] An outline needing more than 90 seconds is blocked with 「Adjust Your Outline」 / 「Your story is too long. The longest drama is 90 seconds, so try shortening your outline.」 / Got it.
- R-048 [PM:3-2_Error Handling #4] An outline needing a different supported duration is blocked with 「Adjust Your Outline」 / 「Your story needs about [60] seconds, but you selected [30] seconds. You can change the duration to [60] seconds or try shortening your outline.」 / Change to [60] seconds · Revise Outline; the outline is unchanged.
- R-049 [PM:3-2_Error Handling #4 補充 (11/05)] 「Change to [N] seconds」 closes the dialog, applies that duration without clearing the outline and stays on Story Outline; the user clicks Continue again to proceed.
- R-050 [PM:3-2_Error Handling #4-1 (11/05)] With 30s selected and a story needing about 15 seconds, the user sees 「Adjust Your Outline」 / 「Your story is too short. The shortest drama is 30 seconds, so try adding more to your outline.」 / Got it, with no duration option.
- R-051 [PM:3-2_Error Handling #6 (11/05)] An outline with no character is blocked with 「No Characters Found」 / 「We couldn't find any characters in your outline. Please add at least one character and try again.」 / Got it.
- R-052 [PM:3-2_Error Handling #2 (11/10 removed); KC #d2e90c275b9c] There is no separate 「Too Many Scenes」 check: too many or too few scenes fall under the length check.
- R-053 [PM:2-3_Error Handling #4 (11/06); KC #45] A system failure with no dedicated copy (e.g. on Continue to Characters & Scenes or Change to N seconds) keeps the current screen with 「Something went wrong」 / 「Please try again.」 / Got it.
- R-054 [PM:3-2_Error Handling #5 (10/29-3)] Leaving while characters and scenes are being created asks 「Do you want to leave the room?」 / 「Your characters and scenes are still being created. You can come back to this project from My Projects.」 / Cancel · Leave; the project can be reopened from My Projects.

## Characters
- R-055 [PM:4-1_View Characters (11/05)] The Characters tab is titled 「Choose characters for your story」 and lists the outline's characters by name, every card empty (「Pick one from the Character Library or create your own」 + Choose Character); nothing is auto-matched.
- R-056 [PM:4-1 (11/05)] A card with a character shows Change Character; Choose Character and Change Character open the Character Library popup.
- R-057 [KC AI Mini Drama, 2026-12-08 revision] An unassigned role card shows its new empty-state heading and subheading, plus Choose Character. Role cards show the matching read-only Outline description.
- R-058 [KC AI Mini Drama, 2026-12-08 revision] Character Library opens on All Characters and shows the selected role’s read-only Outline description.
- R-059 [PM:4-2 (11/05, 11/13)] With a character chosen, the popup opens on All Characters scrolled to it, and the left panel shows 「Current character」 above the visual.
- R-060 [PM:4-2] All Characters lists the user's own characters first, then presets; Preset Characters lists presets only; My Characters lists own characters only.
- R-061 [PM:4-2] My Characters shows a first-time user an empty state with a Create Character card, and a user with own characters their characters plus a Create Character button.
- R-062 [PM:4-2; KC 4-2 (10/29-2)] Clicking a card selects it; Confirm applies it to the card, Cancel and X discard the change; clicking outside does not close the popup.
- R-063 [PM:4-2, 5-2 note boxes] Switching to Preset Characters (Preset Scenes) scrolls to the chosen item when it is a preset, else opens at the first row; My Characters (My Scenes) scrolls to it when it is user-made, else the first row.
- R-064 [PM:4-5, 5-5 note boxes (10/29-4)] Every filter dropdown has an 「All」 option at the top, selected by default, meaning no filtering on that field.
- R-065 [PM:4-5_Filter Character (10/16)] Filter (no AI search) is offered only on All Characters and Preset Characters and returns preset characters only; no match shows 「No matching results」.

## Create Character
- R-066 [PM:4-4_Create Character; KC 4-4 (11/13)] 「Create Character」 opens 「Create your character」 with 「Describe the character to create*」 (placeholder 「Describe the character's appearance, hairstyle, outfit, or expression.」), a 0/1000 counter, 「Reference image (0/1)」 and Character details Gender *, Ethnicity *, Age *.
- R-067 [KC Input Format] The description is required and takes at most 1000 characters.
- R-068 [KC AI Mini Drama, 2026-12-08 revision] Gender and Ethnicity follow the applicable CMS AIDrama_Character labels and ordering. Age offers only Young Adult, Adult and Older Adult. All three are required and none offers Not specified.
- R-069 [PM:4-4; KC Input Format] One reference image (JPG, PNG, WebP, up to 50 MB and 16384 × 16384) is added by click or drag-and-drop and removed with the Delete icon.
- R-070 [PM:4-4_Error Handling #1] Dropping or picking more than one file uploads the first only.
- R-071 [PM:4-4_Error Handling #2] A file that is not JPG, PNG or WebP is not uploaded: 「Unsupported File Format」 / 「The file was not uploaded due to unsupported file format. Supported file formats: JPG, PNG, WebP.」 / Got it; the reference area stays as it was.
- R-072 [PM:4-4_Error Handling #3] A file over 50 MB is not uploaded: 「File Size Too Large」 / 「The file was not uploaded because it exceeds the file size limit. Maximum file size: 50 MB.」 / Got it.
- R-073 [PM:4-4_Error Handling #4] An image over 16384 × 16384 is not uploaded: 「Unsupported Photo Resolution」 / 「The file was not uploaded because it exceeds the resolution limit. Maximum resolution: 16384 x 16384 pixels.」 / Got it.
- R-074 [PM:4-4 note box (11/13); KC 4-4] Generate closes the window; from Preset Characters the popup switches to My Characters, from All / My Characters it stays; the generating card is first, reads 「Generating character...」 and cannot be selected.
- R-075 [PM:4-4 (9/15)] While a character generates, Create Character is disabled, but the user can do other things and go to the next step; the generating card survives a tab switch or closing and reopening the popup.
- R-076 [PM:4-4 note box (11/05); KC 4-4] If the user stays on All / My Characters, the new character is selected for the card that opened the popup when it finishes; not if the user moved to Preset Characters.
- R-077 [PM:4-4_Error Handling (11/26); KC #11, #de10e9f7f5ba] A celebrity in the reference image or description (e.g. 「looks like <celebrity>」) blocks Generate before it starts: no credits, the window stays open with every input, and 「Unable to Create This Character」 / 「We detected that this character may resemble a celebrity. Please update the reference image or description before generating.」 / Got it shows.
- R-078 [PM:4-4_Error Handling #6; KC #12] A failed character (incl. moderation 4002) shows 「Unable to Create This Character」 / 「We couldn't complete the generation because the submitted content may violate our Terms of Service. The credits have been refunded. Revise your input and try again.」 / Got it at once, removes the card from My Characters and refunds the credits; the window does not reopen.

## Scenes and Create Scene
- R-079 [PM:5-1_View Scenes; KC 5-1 (11/13)] The Scenes tab lists the outline's scenes, every card empty (「AI will create your scene」 / 「Or pick one from the Scene Library to control the look.」 + Choose Scene, not emphasised); a chosen card shows Change Scene.
- R-080 [PM:5-1, 5-6 note boxes (11/13); KC #6b8a73b690b2] Choosing scenes is optional: unchosen scenes do not block Generate Storyboard and are generated in the background then.
- R-081 [PM:5-3; KC 5-1] Scenes cannot be added or renamed.
- R-082 [PM:5-2] The Scene Library popup has All Scenes / Preset Scenes / My Scenes with the same order, empty-state and Confirm / Cancel / X rules as characters (Create Scene card for a first-time user).
- R-083 [PM:5-5; KC 4-5/5-5] Scene Filter is on All Scenes and Preset Scenes only, with Space, Time, Weather, Season, Era; no match shows 「No matching results」.
- R-084 [PM:5-4_Create Scene] Create your own scene opens 「Create your scene」 with 「Describe the scene to create*」 (placeholder 「Describe the scene's setting, environment, lighting, or atmosphere.」), a 0/1000 counter, 「Reference images (0/5)」 and Scene details Space, Time of Day, Weather, Season, Era.
- R-085 [KC Input Format] Up to 5 reference images, newest first left to right, same formats and limits as characters, removable with Delete.
- R-086 [KC 5-4] Generate closes the window and switches to My Scenes from any tab; the generating card reads 「Generating your scene...」 and cannot be selected; Create is disabled meanwhile; staying on My Scenes auto-selects the new scene.
- R-087 [PM:5-4_Error Handling #1] Files past the 5-image limit are ignored; files up to the limit upload.
- R-088 [PM:5-4_Error Handling #2–#4] Invalid files are skipped and valid ones uploaded, then 「Unsupported File Format」 / 「File Size Too Large」 / 「Unsupported Photo Resolution」 shows with 「One or more files were not uploaded …」 copy.
- R-089 [PM:5-4_Error Handling #5] A failed scene shows 「Unable to Create This Scene」 / 「We couldn't complete the generation because the submitted content may violate our Terms of Service. The credits have been refunded. Revise your input and try again.」 / Got it, removes the card, refunds and re-enables Create your own scene.
- R-090 [PM:4-4_Error Handling (11/26)] Create Scene does not run the celebrity check.
- R-204 [PM:5-4 note box; KC Input Format] The scene description is required and takes at most 1000 characters; Generate is available only when the required fields are filled.
- R-205 [PM:5-4 note boxes] While a scene generates, the generating card stays under My Scenes after switching tabs and after closing and reopening the library; a scene finished while the user was on another tab is not auto-selected.

## Generate Storyboard
- R-091 [PM:4-6/5-6_Generate Storyboard; KC User Flow (2026-12-01, #3c9d1a209266)] Generate Storyboard is disabled while any character card is empty on either tab. Figma 4-6 specifies the inline red hint 「Complete all character cards to continue」. Empty scene cards do not disable the button.
- R-092 [PM:4-6] With every character chosen, Generate Storyboard shows 「Creating your Storyboard ...」 and the step indicator moves to Step 3.
- R-093 [KC 4-6 (#a1087076c0f4)] Scenes left without a visual get an environment image within the Generate Storyboard price, with no extra confirmation; it appears on the Scenes tab and in Scene Library › My Scenes.
- R-094 [PM:4-6 (11/18); PM:6-5] When extra content is needed (costume photos, scene images, character description update), Generate Storyboard first shows Additional Generation Needed; Cancel stays on Characters & Scenes and charges nothing.
- R-095 [PM:5-6_Error Handling #1] Leaving while the first storyboard generates asks 「Do you want to leave the room?」 / 「Your storyboard is still being created. You can come back to this project from My Projects.」 / Cancel · Leave.
- R-096 [KC #36 (PM 10/24)] When everything in the first Generate Storyboard fails, the user stays on Characters & Scenes and all credits are refunded. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-208 [PM:4-6 / 0-1 (11/18); KC Output Format] Costume photos generated in the background are not shown in the first version of the UI (no extra cards in My Characters or on the character cards).

## Storyboard overview and Story Preview
- R-097 [KC AI Mini Drama, 2026-12-08 revision] Storyboard cards show their order, planned final-video time range, image, Theme and Summary. The Story Preview player shows its actual playback time. Scene-length planning remains open in Q10.
- R-098 [KC 6-1] The first scene card is selected after generation and one card always stays selected.
- R-099 [KC AI Mini Drama, 2026-12-08 revision] Story Preview plays the animatic with voice-over and supports fullscreen and mute. The explanation is 「Check how your story flows with storyboard images and narration. Your characters' motion and voices come to life when you generate the video.」 Playback selects the next scene card at each scene boundary.
- R-100 [KC 6-1 (#1f86074ed03d)] The animatic holds each storyboard still until the next one, with no character motion or camera move.
- R-101 [PM:6-1 note box] Clicking a scene card selects it and highlights it.
- R-102 [KC 6-1 (10/29-2)] Clicking another scene during playback jumps to its start and keeps playing.
- R-103 [PM:6-3; KC 6-1] Storyboard Video Settings let the user change Model and Resolution (no Subtitles setting).
- R-104 [KC 6-1] Scene cards cannot be added, deleted or reordered.
- R-105 [PM:6-3 (11/05)] Each Regenerate Storyboard adds a version for every scene; the one Version selector in the Story Preview header (Version 1 / 2 …) appears only with two or more versions, the newest selected and highlighted; the list only grows.
- R-106 [PM:6-3 (11/05); KC 6-1] Switching version switches every scene together; during playback the playhead stays on the same scene at its start in the new version and keeps the play / pause state.
- R-107 [KC #16; PM:6-1 (10/28)] A failed scene image shows the previous successful version when one exists, else a Failed card (Theme and Summary kept) whose hover tooltip says why and that credits were refunded; clicking it opens that scene's Edit popup; Story Preview plays that scene black and silent when it never succeeded. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Edit scene popup (Storyboard)
- R-108 [KC AI Mini Drama, 2026-12-08 revision] The Storyboard pencil opens the scene Edit popup with read-only Theme. Summary and Script each have counters, trash and expand controls. Script has a 2000-character limit. Expanded edits are written back via Confirm, and closing changed expanded text prompts for discard.
- R-109 [PM:6-2] Confirm saves and returns to Storyboard; Cancel and X leave without saving; clicking outside does not close it; edits in the popup add no version.
- R-110 [PM:6-2 (10/18, 11/05)] Manual Summary / Script edits change neither the storyboard image nor the voice-over.
- R-111 [PM:6-2] Edit with AI has the placeholder 「Describe what you'd like to change in this scene (e.g. Summary, Script)」 and tags 「+ Sync the summary and script」, 「+ Make the scene more emotional」, 「+ Add more dialogue」 that fill the box and stay editable.
- R-112 [KC AI Mini Drama, 2026-12-08 revision] The send button is disabled while the box is empty, sends on click or Enter, and shows 「At least N credits per request」 below it without a credit icon.
- R-113 [KC AI Mini Drama, 2026-12-08 revision] While Edit with AI runs, Summary and Script both show processing, both fields are read-only, and both expand controls and Regenerate photo are disabled. The results write back to their respective fields. Ctrl+Z can undo the edit; the storyboard image is unchanged.
- R-114 [PM:6-2 (11/18); PM:6-5] Edit with AI never shows Additional Generation Needed: extra content it needs is generated and charged directly.
- R-115 [PM:6-2_Error Handling #6] Sending Edit with AI after typing in Summary or Script shows 「Your Edits May Change」 / 「You've typed changes in the [Summary / Script]. If Edit with AI rewrites it, your typed text may be replaced with the AI's version. Do you want to continue?」 / Cancel · Continue; Cancel keeps the typed text and runs nothing.
- R-116 [KC AI Mini Drama, 2026-12-08 revision] A request to add a character follows the usual AI rewrite. The scene may include an extra such as a passerby; no Can’t Add Characters warning appears and the project character roster does not change. This also applies in Step 4.
- R-117 [PM:6-2_Error Handling #8] Asking Edit with AI to restore a previous version changes nothing and shows 「Restore Not Supported」 / 「We detected that your request asks to restore a previous version, which isn't supported at this step. Please revise or remove it from your request.」 / Got it, keeping the instruction.
- R-118 [PM:6-2_Error Handling #4; KC #20] An Edit with AI request that cannot be applied keeps Theme, Summary and Script as they were, shows 「Invalid request」 / 「We couldn't apply that change. Try describing it differently.」, re-enables send and refunds.
- R-119 [PM:6-2] Regenerate photo stays disabled until Summary or Script changes; a scene already regenerated by Regenerate Storyboard keeps it disabled; a failed scene keeps it enabled.
- R-120 [PM:6-2] Regenerate photo regenerates this scene's image and every scene's voice-over (other scenes' text and images unchanged, no new version); meanwhile the preview shows 「Generating your image...」, Confirm, Cancel, X, Regenerate photo and Edit with AI send are disabled and Summary / Script are not editable.
- R-121 [KC AI Mini Drama, 2026-12-08 revision] Successful Regenerate photo applies the new image and synchronized Summary and Script, disables Regenerate photo until another edit, and removes the Refine reminder upon Confirm. Cancel or X retains the applied result and discards only subsequent unsynchronized manual changes.
- R-122 [PM:6-2] Confirm without regenerating is allowed; Regenerate photo is still enabled the next time the popup opens.
- R-123 [PM:6-2_Error Handling #5] A failed Regenerate photo shows 「Generation Unsuccessful」 / 「We couldn't complete the generation because the submitted content may violate our Terms of Service. The credits have been refunded. Revise your input and try again.」 / Got it, keeps the previous image, refunds and re-enables Confirm, Cancel and Regenerate photo.
- R-124 [PM:6-2_Error Handling #1] X or Cancel after an edit shows 「Discard your changes?」 / 「Your changes to this scene will be lost. This cannot be undone.」 / Cancel · Discard; no edit closes directly.
- R-125 [PM:6-2_Error Handling #2] Confirm while Regenerate photo is still enabled shows 「Refine Before Continuing?」 / 「You've made changes that may affect other scene content. Let AI refine the related content for consistency before continuing, or continue with your changes as they are.」 / Continue Anyway · Refine with AI; Refine with AI (charged) syncs and stays, Continue Anyway saves; not shown when in sync.
- R-206 [PM:0-1 (Step 3)] Manual Summary / Script edits saved with Confirm (Continue Anyway) charge no credits.

## Regenerate Storyboard
- R-126 [PM:6-3; KC 6-3] Regenerate Storyboard is enabled whether or not anything changed, shows its credits, charges even with no change, and is disabled only while it runs.
- R-127 [PM:6-3 (11/05)] It opens 「Regenerate Storyboard?」 with the 11/05 message, Select all, per-part checkboxes (「6 of 6 selected」) and 「Regenerate N parts」, enabled only with at least one part; Cancel changes nothing.
- R-128 [PM:6-3 (11/05)] Selected parts regenerate theme, summary, script, image and voice-over; unselected parts keep their text and image and only get a new voice-over; every scene gets a new version.
- R-129 [KC 6-3] While it runs every card shows generating, Regenerate Storyboard and Generate Video are disabled and Story Preview cannot play; Rename project still works.
- R-130 [PM:6-3_Error Handling #1] When a selected part fails, succeeded parts keep the new version (selected), failed scenes keep the previous one with a failed state, and 「Regeneration Incomplete」 / 「One or more parts couldn't be regenerated. The credits for those parts have been refunded. Please revise the content and try again.」 / Got it shows.
- R-131 [PM:6-3_Error Handling #2] Leaving while it runs asks 「Do you want to leave the room?」 / 「Your storyboard is still being regenerated. You can come back to this project from My Projects.」 / Cancel · Leave; regeneration goes on.
- R-207 [PM:6-3 (11/13)] The 「Regenerate N parts」 button price is the ticked parts plus the voice-over and subtitles of every scene, so it changes with the ticks and stays above zero with one part ticked.

## Partial failure and Retry
- R-132 [PM:6-3_Error Handling #4 (11/13, 11/16)] When background items (voice-over, subtitles, costume photos, scene images) still fail after one automatic retry, a global notice above Story Preview reads 「Some parts of your storyboard couldn't be generated. Click Retry to generate them again.」 with 「Retry ⓒ N」; scene cards show none. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-133 [PM:6-3_FAQ; PM:6-3_Error Handling #4] A failed voice-over keeps every scene on the previous voice-over (silent when none), counts as partial success, refunds its credits and does not block Generate Video. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-134 [PM:6-3_Error Handling #4 (11/16)] Retry regenerates only the failed items with each scene's current text (manual edits kept), with no confirmation and no Additional Generation Needed, adds no version; meanwhile Retry, Story Preview, Regenerate Storyboard and Generate Video are disabled; on success the notice goes away. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-135 [KC #43 (11/27, #ffce3ce37f06)] The Edit popup shows the same notice below Storyboard Image Preview with a 「Retry ⓒ N」 button that works like the Storyboard Retry. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-136 [PM:6-3_Error Handling #4] A content-policy failure shows 「The content may violate our Terms of Service. Revise the Summary or Script manually or using Edit with AI, then try again.」. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Additional Generation Needed
- R-137 [PM:6-5 (11/18)] When a generating button (Generate Storyboard, Regenerate photo / video, Regenerate Storyboard / All Videos) needs extra content, 「Additional Generation Needed」 / 「To keep your characters and scenes consistent across your story, some extra content needs to be generated. This will cost additional credits.」 / Cancel · Generate ⓒ N shows; not shown when nothing extra is needed.
- R-138 [PM:6-5] Generate charges the button price plus N and runs; there is no option to continue without the extra content.
- R-139 [PM:6-5 (11/18)] Cancel runs nothing, charges nothing and returns to the screen with input kept, undoing any Summary / Script update made before the dialog.

## Generate Video
- R-140 [PM:6-4 (11/18)] Generate Video is disabled while any scene generates.
- R-141 [PM:6-4_Error Handling #1] Generate Video shows 「Ready to generate your video?」 / 「Your video will be generated using the current scenes and settings. Please review everything before continuing.」 / Cancel · Generate Video with its credits; Cancel stays on Storyboard unchanged.
- R-142 [PM:6-4_Error Handling #1 (11/13)] When extra visuals are needed the same dialog adds 「To keep your characters and scenes consistent, a few extra visuals will also be generated.」 and the extra credits to the button; no separate dialog.
- R-143 [PM:6-4; KC Step 4] Generate Video moves the step indicator to Video Production with 「Creating your drama video ...」, a simulated progress bar and percentage, built from the selected version and the Storyboard Video Settings.
- R-144 [PM:6-4_Error Handling #2] Leaving while the video is created asks 「Do you want to leave the room?」 / 「Your video is still being generated. You can come back to this project from My Projects.」 / Cancel · Leave.
- R-145 [PM:6-4_Error Handling #3] When every clip fails the user stays on Storyboard with 「Unable to Generate Your Video」 / 「Something went wrong while generating your video. Your credits have been refunded. Please try again.」 / Got it. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-211 [PM:6-4 (11/18); REQ-004 exclusion] A failed image in the selected version disables Generate Video, while a voice-over-only failure does not. — NOT TESTABLE: both server-failure-state branches are excluded by the user (REQ-004).

## Video Production
- R-146 [PM:7-1; KC 7-1] The player has a progress bar, fullscreen and mute / unmute only; mute affects page playback only, never the export.
- R-147 [PM:7-1 note box] The elapsed and total time are shown next to the progress bar.
- R-148 [KC 7-1] The timeline has one clip per scene in story order, each with its own length; clicking a clip selects it and jumps to its start.
- R-149 [KC 7-1 (#fb67b87b7eaa)] Subtitles are on by default, can be switched off, and the setting applies to the export.
- R-150 [PM:7-1 (11/16)] A failed clip shows a Failed placeholder and plays black for its length; a notice under the player reads 「Some parts of your video couldn't be generated. Click Retry to generate them again.」 with 「Retry ⓒ N」 (no confirmation); a subtitle-only failure redoes subtitles only. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-151 [PM:7-1; PM:97; KC Output Format] Export Video downloads MyEdit_{project_name}.mp4; it waits for every clip but a failed clip does not block it.
- R-152 [PM:8-1; KC 8-1] Previous on Video Production returns to Storyboard keeping the videos, timeline and settings; Storyboard then shows Generate Video In New Project and Next, Next returning to the videos.
- R-153 [PM:8-1; PM:97 (10/29); KC #27ecd52ecd7d] Generate Video In New Project opens a new browser tab with a new project on Video Production showing progress, named {project_name}(N) with N counting up and no nested brackets (20261130 → 20261130(1) → 20261130(2)).
- R-154 [KC #42; PM:0-1] Before the first clips, a 4-second introduction video per character is generated (charged) without telling the user.

## Edit Scene and Regenerate All Videos
- R-155 [PM:7-2_Edit Video (10/19)] The clip pencil opens Edit Scene: Video Preview plays this clip with its own length, Theme read-only, Summary, Script, Edit with AI like Storyboard, and Regenerate video always enabled.
- R-156 [PM:7-1 note box] Hovering a clip's pencil shows a tooltip; Edit Scene is not a video editor: a clip cannot be trimmed, reordered or replaced there.
- R-157 [KC AI Mini Drama, 2026-12-08 revision] Regenerate video applies the new clip and synchronized Summary and Script. Cancel and X preserve completed regeneration, discarding only subsequent manual edits that have not been regenerated. If clip duration changes, the clip and overall duration update.
- R-158 [KC #0d4a6c26ccd4] Closing the page after Regenerate video without Confirm applies the new clip and synced text on reopening, without reopening Edit Scene.
- R-159 [KC AI Mini Drama, 2026-12-08 revision] Edit with AI on Video Production only edits text, without regenerating video or subtitles. It shows 「At least N credits per request」 without a credit icon and does not show Additional Generation Needed.
- R-160 [KC AI Mini Drama, 2026-12-08 revision] Regenerate All Videos creates a new also-selected version for a failed clip, retains its preceding video and marks failure. Retry writes only to that new version; the older version can still be selected and keeps its content.
- R-161 [PM:7-3] Regenerate All Videos is always enabled except while it runs.
- R-162 [PM:7-3_Error Handling #1] It is the only confirmation: 「Regenerate All Videos?」 with its message, Select all, per-part checkboxes and 「Regenerate N Parts」; Cancel keeps everything.
- R-163 [PM:7-3] Each clip gets a version selector once it has two versions, the new one selected; clips may use different versions; the selector works during regeneration and a user-chosen version stays after it finishes.
- R-164 [PM:7-3] While a selected version is generating the clip shows a generating card and the player and Export Video are disabled with 「Some scenes are still generating. Switch them all to an earlier version to preview.」 / 「… to export.」 tooltips; switching all clips to finished versions re-enables them; no clip can be edited until the run ends.
- R-165 [PM:7-3_Error Handling #4] Leaving while it runs asks 「Do you want to leave the room?」 / 「Your videos are still being regenerated. You can come back to this project from My Projects.」 / Cancel · Leave.
- R-203 [PM:7-2 (10/19)] In Video Production Edit Scene, sending Edit with AI after typing in Summary or Script shows the same 「Your Edits May Change」 reminder as on Storyboard.

## Open in Editor
- R-166 [PM:93; KC Output Format (11/06)] Open in Editor beside Export Video brings the result into Video Editor with each scene clip separate on the main track (not merged) and the subtitles as editable subtitles.
- R-167 [PM:94] Other rooms (e.g. Video Merger) offer no Continue Editing for the drama result.

## Navigation between steps
- R-168 [KC AI Mini Drama, 2026-12-08 revision] Before a Storyboard exists, Previous opens Story Outline directly. If a user selected at least one character or scene, a hint near Continue says 「Editing the outline may change the characters and scenes you've set.」 Continuing without Outline edits retains assignments.
- R-169 [KC 8-3 (11/05, 11/13, #68be88a57915)] Continuing after an edited outline resets every character and scene card to empty (own characters and scenes stay in My Characters / My Scenes); an unchanged outline keeps them; a Title-only edit keeps them and only updates the Title.
- R-170 [PM:8-2 (10/16); KC 8-2] Once a storyboard exists, Characters & Scenes is view-only (Change Character / Change Scene disabled) and Story Outline is read-only with no counter or clear icon, showing 「Your story outline might reflect changes made in later steps, so it may differ from the original version.」.
- R-171 [KC 8-2] Previous on Storyboard returns to Characters & Scenes and deletes nothing.
- R-201 [KC AI Mini Drama, 2026-12-08 revision] Before a Storyboard exists, Previous opens Story Outline directly. If the user has never selected any character or scene, the outline-editing hint is absent.
- R-202 [PM:8-2 note box] On the read-only Story Outline (storyboard exists), Previous goes back to Landing with the originally entered input kept, as in 3-3.

## Saving and leaving
- R-172 [PM:2-3_Error Handling #5 (11/23)] Clicking the Logo or a top menu while the top bar shows saving asks 「Do you want to leave the room?」 / 「Your latest changes are still being saved. If you leave now, they'll finish saving the next time you open this project on this device. Until then, they won't appear on other devices.」 / Cancel · Leave.
- R-173 [KC #44 (#8dd45d8a3073)] When saving fails (cloud 100 % full, or the server keeps failing) the top-bar cloud shows the red cloud with a warning triangle and the hover text 「Couldn't save」.
- R-174 [KC Output Format 專案進度] The project saves automatically through Steps 1–4 and can be found again in My Projects.

## My Projects
- R-175 [PM:9 MyProjects] A reopened project opens on the step where content was last generated; going back to an earlier step does not change it.
- R-176 [PM:9] Hovering a project card shows a more menu with Rename and Delete, no Duplicate.
- R-177 [PM:9; KC 9] Steps 1–2 show the default thumbnail without duration; Step 3 the first scene's storyboard image with duration; Step 4 the first frame of the first part with duration; version 1 by default, the newest after a regeneration.
- R-178 [KC 9 (11/27, #f371d1993cd7)] When the first scene image or part video failed, the thumbnail uses the first successful one in order; all failed shows the default thumbnail. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-179 [KC AI Mini Drama, 2026-12-08 revision] An unfinished-generation card shows 「Generation unfinished」 and 「Open this project to continue generating.」 directly on the thumbnail. An idle Step 1 card has neither label. The status updates on refresh or re-entry, propagates across tabs in the same browser in about one to two seconds, and has no cross-device polling.
- R-180 [PM:9-1] Opening the same project in tab B after tab A sends tab A back to My Projects with 「Project opened in another tab」 / 「This project is now open in another tab. To prevent editing conflicts, we've returned this tab to My Projects.」 / Got it.
- R-181 [KC derived-my-projects.md (observed, 11/27)] Delete removes the drama project from the Drama tab.

## Cloud storage
- R-182 [PM:10. Cloud Storage; KC #44] With not enough cloud space for the action, Send, Continue to Characters & Scenes, Create Character / Scene, Generate Storyboard, Edit with AI, Regenerate photo, Refine with AI, Regenerate Storyboard, Generate Video (checked before its confirmation), Generate Video In New Project and Regenerate video / All Videos are blocked: no generation, no credits, no Generate Anyway; 「You've reached your cloud storage limit.」 with Cancel · Upgrade (Manage for a Pro user).
- R-183 [PM:10] The full dialog shows every time, regardless of Don't show again; Cancel keeps the screen and input.
- R-184 [PM:10; KC #44] With little space left but enough for the action (≤ 300 MB Free, ≤ 900 MB Creator / Audio Pro), the action shows 「Your cloud storage is almost full.」 with Continue and Upgrade (Manage for Studio Pro) and a Don't show again box; Continue generates and charges as usual.
- R-185 [PM:10; KC #44] Export Video, switching versions, previewing and choosing preset or existing characters and scenes still work with full storage.
- R-209 [KC Error Handle #44 (#071192197b37)] With cloud storage full, Open in Editor cannot save a new Video Editor project and the blocked action charges no credits.

## Credits
- R-186 [KB: KP-043; KC Pricing] Every charged action (Create Character / Scene, Generate Storyboard, Regenerate photo, Edit with AI, Refine with AI, Regenerate Storyboard, Generate Video, Regenerate video / All Videos, Generate Video In New Project) charges the credits its button showed (plus N when Additional Generation Needed was accepted).
- R-187 [PM:0-1; KC Pricing] Send, editing the outline and Continue to Characters & Scenes charge nothing.
- R-188 [KC Pricing 失敗退點] Failed items are refunded: a failed character, scene, storyboard image, Edit with AI, regeneration, clip (only the failed clips) and voice-over / subtitles.
- R-189 [KC Pricing 點數不足 (PM 10/24)] Not enough credits follows MyEdit's usual credit-shortage handling.
- R-190 [KC Pricing 首次試用 (11/05)] There is no free trial, Generate Storyboard included.
- R-191 [KB: KP-040] The credit balance updates after a charge or refund without a reload.

## Notification email
- R-192 [KC AI Mini Drama, 2026-12-08 revision] After all Step 4 videos succeed, the result email offers an Access Your AI Mini Drama control tied to the generated result. The project versus list destination remains unspecified for that exact control.
- R-193 [PM:95; KC Output Format] When some videos fail, the email 「Your AI Mini Drama is partially complete」 arrives, pointing to My Projects › AI Mini Drama. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-194 [PM:95 (10/24)] Regenerate All Videos and Generate Video In New Project also send the email when done.
- R-195 [PM:95 (10/27) vs PM:6-4_Error Handling #3 and KC #37] When every video fails, an email is sent (Figma 95, 10/27 note: the newest); Q-1. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Product rules
- R-196 [KB: KP-025, KP-026] A leave dialog does what was chosen: Cancel keeps the room as it was, Leave goes where the user asked.
- R-197 [KB: KP-031, KP-068] A project's Title, Outline, chosen characters and scenes and versions are still there after a reload.
- R-198 [KB: KP-012, KP-014, KP-016, KP-070] The exported MP4 is a real MP4 whose content, aspect ratio and length match the preview and the chosen duration, with audio.
- R-199 [KB: KP-007, KP-008] The Video Production percentage starts at 0, never goes back and ends with the result or a failure.
- R-200 [KB: KP-061, KP-062] With the UI in another language, the room shows no raw string keys.

## Open questions
- Q-2 Closing the page while something generates: KC Q4 remains pending RD confirmation. Assumption: by user direction (2026-12-01, REQ-014), generation continues on the server after leaving. TC-103 requires an independently timestamped signal while the project room is closed; reopening verifies the result separately. The custom app dialog is checked on in-app navigation. R-034, R-054, R-095, R-131, R-144, R-165 (TC-028, TC-113, TC-103).
- Q-4 Scene Filter and Create Scene tags: Figma 5-5 draws Space, Time, Weather, Season, Era with no options; KC says the options come from the CMS and the fields are still TBD. Assumption: the five fields; options as the CMS has them. R-083, R-084 (TC-066).
- Q-7 Cloud almost-full threshold for Studio Pro: Figma 10 gives 300 MB (Free) and 900 MB (Creator / Audio Pro) and leaves Studio Pro empty; KC says 300 MB non-Pro, 900 MB Pro. Assumption: Studio Pro 900 MB. R-184 (TC-147).
- Q-8 Where projects open: the Knowledge Center's code-derived My Projects page says an AI Mini Drama project opens only on the computer and browser that created it; no spec states it (the 11/23 saving dialog speaks of other devices). Assumption: none, no row; asked before a cross-device row is written. R-172 (TC-133).


## Answered questions (user, 2026-11-30, REQ-003, REQ-004)
- Q-9 MUI languages: 「先不用ui」: no MUI section (mui.json languages: []) and no Design check; the raw-string-key spot check R-200 stays (「這條可以先測」).
- Server-side failures: 「這個不用做」: partial storyboard, voice-over and clip failures, all clips failing and the emails / thumbnails they cause are not tested (rows dropped, requirements not testable). Q-1 (email when all fail), Q-5 (first storyboard failing) and Q-6 (voice-over failure reasons) no longer affect a row. Browser-side failures run with device-web.ts fault, moderation failures with rejected content.
- Environment: 「就是在demo」: every row runs on MyEdit demo (the tool is demo-only for now).
- Q-10 Creator Pro full-storage CTA: Manage per KC #44 and PM #071192197b37, explicitly selected by the user on 2026-12-01 (REQ-014). R-182 (TC-144).

## Knowledge Center rules (standing input 7, 2026-11-30)
The Knowledge Center Spec myedit/features/ai-mini-drama.md (ready_for_rd, updated 2026-11-27 by Christine Lin) was compared with the Figma page section by section. Rules it states that the Figma page (text and note boxes, figma-note-boxes.md) lacks or states older were added and tagged KC: R-027, R-029, R-039, R-046, R-068, R-093, R-096, R-100, R-135, R-154, R-158, R-173, R-178, R-179, R-188, R-189, R-190. (Duration / aspect / language defaults, the empty-card library and Create Character behaviour were first taken as KC-only; the note boxes read later state them too.) Where both state a rule, the newer one is used: KC 11/27 Retry button in the Edit popup over Figma 6-2's text-only notice (R-135); KC 11/27 Processing thumbnail over Figma 9's 「no Generating state」 (R-179). Not testable on the page and left out: STT / TTS unit pricing (KC #b2a012506094), Age-to-years mapping sent to the engine (KC #6b442bf03bec), costume photos stored per user (KC 11/18), CMS upload rules (Figma 91).

## Added 2026-11-30 — coverage passes and standing inputs

### Domain rules
- Cited above: KP-007, KP-008 (R-199); KP-012, KP-014, KP-016, KP-070 (R-198); KP-025, KP-026 (R-196); KP-031, KP-068 (R-197); KP-040 (R-191); KP-043 (R-186); KP-061, KP-062 (R-200); KP-071 (R-002); KP-074 (R-005).
- Already covered by spec requirements: KP-002, KP-006 (R-071, R-072, R-073, R-088: each upload limit is blocked with a dialog); KP-003 (R-021: the spec rules out a visible limit, so only enforcement is checked); KP-001 (R-027); KP-010 (R-032, R-118: the page and input stay after a failure); KP-011 (R-120, R-113: inputs locked while a job runs); KP-019, KP-023 (R-148, R-102); KP-022 (R-166); KP-024 (R-040, R-152); KP-027 (R-124: no dialog without changes); KP-029 (R-007); KP-030 (R-015); KP-035 (R-175); KP-036, KP-066, KP-067 (R-182); KP-039, KP-041 (R-189); KP-042 (R-190: no trial at all); KP-044, KP-049 (R-001, R-004); KP-048 (R-153: the new tab shows progress); KP-034 (R-177).
- n/a: KP-004, KP-005 (no number fields or steppers); KP-009 (no user cancel of a job); KP-013, KP-069 (orientation: reference images only feed generation; kept for a later run note); KP-015 (no audio switch); KP-017 (export twice is in R-198's row); KP-018, KP-020, KP-021 (no canvas objects; text fields only); KP-028, KP-052 (PC only at 1440 × 900; narrow layout not specified); KP-032, KP-033, KP-037 (no My Library save in this tool); KP-045, KP-046, KP-047, KP-051, KP-058, KP-059 (menus of the site shell, not this tool); KP-050, KP-053, KP-056 (general UI checks, left to the design check); KP-054, KP-055, KP-057 (AI Mini Drama is not a Light Mode tool, KC derived-ai-mini-drama-tool-registration.md); KP-060 (timecodes stay under 90 s); KP-063 (no MUI section for now, REQ-003); KP-064 (Chrome only; Safari is blocked by R-003); KP-072, KP-073, KP-075 (launch checks for production, the tool is demo-only for now).

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-022 | Enter while an IME composes does not send | an IME candidate committed with Enter | TC-017, TC-018 |
| R-070 | the files after the first are dropped silently | the count stays 1/1 | TC-057 |
| R-071 | the reference area stays as it was | the area after Got it | TC-058 |
| R-072 | nothing is uploaded | the area after Got it | TC-058 |
| R-073 | nothing is uploaded | the area after Got it | TC-058 |
| R-078 | credits refunded; the window does not reopen | the balance and the popup after Got it | TC-063 |
| R-087 | files past the limit are ignored silently | the counter 5/5 | TC-068 |
| R-088 | valid files of the same pick still upload | the counter after the dialogs | TC-069 |
| R-089 | credits refunded; Create re-enabled | the balance and the button | TC-072 |
| R-090 | no pre-generation check for scenes | generation starts | TC-071 |
| R-123 | credits refunded; previous image kept | the balance and the preview | TC-098 |
| R-134 | hand edits kept; no new version | the Summary and the version selector after Retry | n/a (server-side failure, not tested: REQ-004) |
| R-184 | Continue still charges and saves | the balance and the new character | TC-147 |
| R-188 | only the failed parts are refunded | the balance after each failure row | TC-063, TC-072, TC-096, TC-098, TC-102, TC-126 |
| R-195 | email also when all fail (Q-1) | the mailbox | n/a (server-side failure, not tested: REQ-004) |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-184 | Free (≤ 300 MB) | TC-147 |
| R-184 | Creator / Audio Pro (≤ 900 MB) | n/a (one account state per run; Free covers the dialog, Q-7 for Pro) |
| R-182 | Free: Upgrade | TC-143 |
| R-182 | Pro: Manage | TC-144 |
| R-023 | each of the four models | TC-155, TC-019 |
| R-024 | 30s / 60s / 90s | TC-155, TC-020, TC-040, TC-041, TC-043 |
| R-033 | unsupported setting / language / next episode | TC-025, TC-026 |

### Job states

| Job | Running | Done | Failed | Partial | Left mid-way |
|---|---|---|---|---|---|
| Outline | TC-023 | TC-023, TC-029 | TC-027 | n/a (all or nothing) | TC-028 |
| Characters & Scenes | TC-037 | TC-047 | TC-045, TC-158 | n/a | TC-046 |
| Create Character | TC-059 | TC-059, TC-060 | TC-063 | n/a | n/a (runs on in the popup) |
| Create Scene | TC-070 | TC-070 | TC-072 | n/a | n/a |
| Generate Storyboard | TC-074 | TC-078 | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | TC-076 |
| Regenerate Storyboard | TC-101 | TC-101 | TC-102 | n/a (server-side failure, not tested: REQ-004) | TC-103 |
| Generate Video | TC-111 | TC-115, TC-116 | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | TC-113 |
| Regenerate All Videos | TC-125 | TC-125, TC-163 | TC-126 | TC-126 | TC-127 |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (user, 2026-11-30: test cases from the Figma spec, Knowledge Center for unknowns) | all |
| REQ-003 (user, 2026-11-30: no MUI or Design check for now, run on demo) | R-200 |
| REQ-005 (user, 2026-11-30: check the Landing default video settings in one row) | R-023, R-024, R-025, R-026, R-028 |
| REQ-004 (user, 2026-11-30: keep the raw-key spot check, drop server-side failures, test browser-side and moderation failures) | R-200, R-032, R-053, R-096, R-107, R-132, R-145, R-150, R-195 |
| REQ-002 (user, 2026-11-30: add what the Knowledge Center states and the spec lacks) | R-027, R-029, R-039, R-046, R-068, R-093, R-135, R-158, R-173, R-178, R-179, R-190 |
| REQ-007 (user, 2026-11-30: apply the verified findings of the independent check) | R-201, R-202, R-203, R-204, R-205, R-206, R-207, R-208 |
| REQ-006 (user, 2026-11-30: the Figma note boxes missed by the first read, every section) | R-063, R-064, R-101, R-121, R-147, R-156 |
| REQ-012 (user, 2026-12-01: revise Runner S1 cases without execution) | R-001, R-005, R-002, R-210, R-004, R-003, R-006, R-030, R-031, R-035, R-187, R-033, R-032, R-034, R-196, R-043, R-044, R-197, R-045, R-046, R-048, R-049, R-052, R-074, R-075, R-076, R-186, R-077, R-078, R-188, R-088, R-086, R-205, R-090, R-089, R-091, R-092, R-093, R-080, R-208, R-094, R-139, R-095, R-115, R-116, R-117, R-118, R-120, R-121, R-123, R-119, R-126, R-127, R-207, R-128, R-129, R-105, R-130, R-131, R-137, R-138, R-140, R-141, R-143, R-199, R-154, R-142, R-144, R-175, R-146, R-148, R-147, R-149, R-151, R-198, R-152, R-153, R-155, R-156, R-157, R-158, R-159, R-203, R-161, R-162, R-163, R-164, R-160, R-165, R-166, R-167, R-168, R-169, R-201, R-171, R-170, R-202, R-174, R-176, R-181, R-177, R-179, R-180, R-182, R-183, R-185, R-209, R-189, R-190 |
| REQ-013 (user, 2026-12-01: S1 fixtures, independent outcomes and evidence checkpoints) | R-001, R-005, R-033, R-045, R-076, R-075, R-088, R-091, R-120, R-121, R-186, R-130, R-119, R-188, R-131, R-196, R-137, R-139, R-140, R-141, R-143, R-199, R-154, R-153, R-157, R-162, R-163, R-164, R-161, R-166, R-167, R-168, R-201, R-174, R-197, R-175, R-177, R-182, R-185, R-209, R-189, R-190 |
| REQ-014 (user, 2026-12-01: Creator Pro Manage; Q4 interim server-side continuation) | R-182, R-131, R-144, R-165 |
| REQ-015 (user, 2026-12-01: complete actionable S1 design gaps) | R-002, R-210, R-003, R-030, R-031, R-035, R-187, R-043, R-044, R-197, R-045, R-046, R-074, R-075, R-076, R-186, R-088, R-091, R-094, R-139, R-118, R-188, R-120, R-121, R-130, R-119, R-137, R-142, R-153, R-157, R-160, R-168, R-169, R-171, R-170, R-202, R-174, R-175, R-176, R-181, R-177, R-180, R-182, R-185, R-189, R-190 |
| REQ-016 (user, 2026-12-01: bind existing Demo fixtures using read-only inventory) | R-002, R-210, R-003, R-030, R-031, R-035, R-187, R-043, R-044, R-197, R-045, R-046, R-074, R-075, R-076, R-186, R-088, R-091, R-094, R-139, R-118, R-188, R-120, R-121, R-130, R-119, R-137, R-142, R-153, R-157, R-160, R-168, R-169, R-171, R-170, R-202, R-174, R-175, R-176, R-181, R-177, R-180, R-182, R-185, R-189, R-190 |
| REQ-017 (user, 2026-12-01: verify mobile cannot enter the tool and exclude Mac Safari) | R-003 |
| REQ-018 (user, 2026-12-01: self-prepare one TC-112 project at execution time) | R-141 |
| REQ-019 (user, 2026-12-01: prepare S1 fixtures during authorized execution) | R-006, R-030, R-031, R-035, R-187, R-034, R-196, R-043, R-044, R-197, R-045, R-046, R-048, R-049, R-052, R-074, R-075, R-076, R-186, R-088, R-086, R-205, R-090, R-091, R-092, R-093, R-080, R-208, R-094, R-139, R-095, R-115, R-116, R-117, R-118, R-188, R-120, R-121, R-123, R-119, R-126, R-127, R-207, R-128, R-129, R-105, R-130, R-131, R-137, R-138, R-140, R-141, R-143, R-199, R-154, R-144, R-175, R-146, R-148, R-147, R-149, R-151, R-198, R-152, R-153, R-155, R-156, R-157, R-158, R-159, R-203, R-161, R-162, R-163, R-164, R-160, R-165, R-168, R-169, R-201, R-171, R-170, R-202, R-174, R-176, R-181, R-177, R-179, R-180, R-182, R-185, R-209 |
| REQ-020 (user, 2026-12-01: only require Demo Pricing listing presence; nine S1 cases assigned to user) | R-210 |
