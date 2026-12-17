# Import scope
See [companion coverage](companion-coverage.csv) for every rule assigned elsewhere and [feature-wide context](feature-catalog.md) for cross-suite decisions. Numbers outside this suite are source row IDs. The original snapshot is supplemented by MyEdit PM decisions through 2026-12-17. Dated PM rules supersede older mock data. Coverage is a mapping only.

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
- R-023 [PM: MyEdit AI Mini Drama 2026-12-17 review] Model order is Seedance 2.5 Flash, Seedance 2.5, Seedance 2.0. Default is Seedance 2.5 Flash at 720p on untouched settings.
- R-024 [PM:2-2 note box (10/18); KC Input Format] Duration offers 30s, 60s (default) and 90s only.
- R-025 [PM:2-2 note box (10/18); KC Input Format] Aspect Ratio offers 16:9 (default), 9:16 and 1:1.
- R-026 [PM: MyEdit AI Mini Drama 2026-12-17 review] Flash offers 480p and 720p. Seedance 2.5 adds 1080p. Seedance 2.0 adds 1080p and 4K to the Flash choices. Unsupported selections fall back to a supported value.
- R-027 [KC Input Format (PM 10/24)] Switching to a model that does not support the current resolution changes the resolution to one the new model supports.
- R-028 [PM:2-2 note box (10/18); KC Input Format] Language offers English, 日本語, 中文, Deutsch, Français, Español and 한국어, defaulting to the current UI language.
- R-029 [KC Input Format] Applying a template also sets its model.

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
- R-045 [PM: MyEdit AI Mini Drama 2026-12-17 review] Continue has no total character cap. At video generation and regeneration check capacity per scene for the selected model (Error Handle 48).
- R-046 [PM: MyEdit AI Mini Drama 2026-12-17 review] A Landing prompt explicitly naming six characters retains those roles in the generated Outline. Continue is not blocked by the total count.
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

## Scenes and Create Scene
- R-079 [PM:5-1_View Scenes; KC 5-1 (11/13)] The Scenes tab lists the outline's scenes, every card empty (「AI will create your scene」 / 「Or pick one from the Scene Library to control the look.」 + Choose Scene, not emphasised); a chosen card shows Change Scene.
- R-081 [PM:5-3; KC 5-1] Scenes cannot be added or renamed.
- R-082 [PM:5-2] The Scene Library popup has All Scenes / Preset Scenes / My Scenes with the same order, empty-state and Confirm / Cancel / X rules as characters (Create Scene card for a first-time user).
- R-083 [PM:5-5; KC 4-5/5-5] Scene Filter is on All Scenes and Preset Scenes only, with Space, Time, Weather, Season, Era; no match shows 「No matching results」.
- R-084 [PM:5-4_Create Scene] Create your own scene opens 「Create your scene」 with 「Describe the scene to create*」 (placeholder 「Describe the scene's setting, environment, lighting, or atmosphere.」), a 0/1000 counter, 「Reference images (0/5)」 and Scene details Space, Time of Day, Weather, Season, Era.
- R-085 [KC Input Format] Up to 5 reference images, newest first left to right, same formats and limits as characters, removable with Delete.
- R-087 [PM:5-4_Error Handling #1] Files past the 5-image limit are ignored; files up to the limit upload.

## Generate Storyboard
- R-096 [KC #36 (PM 10/24)] When everything in the first Generate Storyboard fails, the user stays on Characters & Scenes and all credits are refunded. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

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
- R-112 [PM: MyEdit AI Mini Drama 2026-12-17 review] Edit with AI Send is disabled when empty and accepts a click or Enter with text. The lower-left secondary hint inside the Storyboard input reads 「At least N credits per request」 without a credit icon.
- R-113 [KC AI Mini Drama, 2026-12-08 revision] While Edit with AI runs, Summary and Script both show processing, both fields are read-only, and both expand controls and Regenerate photo are disabled. The results write back to their respective fields. Ctrl+Z can undo the edit; the storyboard image is unchanged.
- R-114 [PM:6-2 (11/18); PM:6-5] Edit with AI never shows Additional Generation Needed: extra content it needs is generated and charged directly.
- R-119 [PM:6-2] Regenerate photo stays disabled until Summary or Script changes; a scene already regenerated by Regenerate Storyboard keeps it disabled; a failed scene keeps it enabled.
- R-122 [PM:6-2] Confirm without regenerating is allowed; Regenerate photo is still enabled the next time the popup opens.
- R-124 [PM:6-2_Error Handling #1] X or Cancel after an edit shows 「Discard your changes?」 / 「Your changes to this scene will be lost. This cannot be undone.」 / Cancel · Discard; no edit closes directly.
- R-125 [PM:6-2_Error Handling #2] Confirm while Regenerate photo is still enabled shows 「Refine Before Continuing?」 / 「You've made changes that may affect other scene content. Let AI refine the related content for consistency before continuing, or continue with your changes as they are.」 / Continue Anyway · Refine with AI; Refine with AI (charged) syncs and stays, Continue Anyway saves; not shown when in sync.
- R-206 [PM:0-1 (Step 3)] Manual Summary / Script edits saved with Confirm (Continue Anyway) charge no credits.

## Partial failure and Retry
- R-132 [PM:6-3_Error Handling #4 (11/13, 11/16)] When background items (voice-over, subtitles, costume photos, scene images) still fail after one automatic retry, a global notice above Story Preview reads 「Some parts of your storyboard couldn't be generated. Click Retry to generate them again.」 with 「Retry ⓒ N」; scene cards show none. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-133 [PM:6-3_FAQ; PM:6-3_Error Handling #4] A failed voice-over keeps every scene on the previous voice-over (silent when none), counts as partial success, refunds its credits and does not block Generate Video. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-134 [PM:6-3_Error Handling #4 (11/16)] Retry regenerates only the failed items with each scene's current text (manual edits kept), with no confirmation and no Additional Generation Needed, adds no version; meanwhile Retry, Story Preview, Regenerate Storyboard and Generate Video are disabled; on success the notice goes away. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-135 [KC #43 (11/27, #ffce3ce37f06)] The Edit popup shows the same notice below Storyboard Image Preview with a 「Retry ⓒ N」 button that works like the Storyboard Retry. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-136 [PM:6-3_Error Handling #4] A content-policy failure shows 「The content may violate our Terms of Service. Revise the Summary or Script manually or using Edit with AI, then try again.」. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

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
- R-203 [PM:7-2 (10/19)] In Video Production Edit Scene, sending Edit with AI after typing in Summary or Script shows the same 「Your Edits May Change」 reminder as on Storyboard.

## Open in Editor
- R-166 [PM: MyEdit AI Mini Drama 2026-12-17 review] Open in Editor opens a new Video Editor tab with individual main-track clips and editable subtitles. The original tab remains at Video Production.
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

## Credits
- R-186 [KB: KP-043; KC Pricing] Every charged action (Create Character / Scene, Generate Storyboard, Regenerate photo, Edit with AI, Refine with AI, Regenerate Storyboard, Generate Video, Regenerate video / All Videos, Generate Video In New Project) charges the credits its button showed (plus N when Additional Generation Needed was accepted).
- R-187 [PM:0-1; KC Pricing] Send, editing the outline and Continue to Characters & Scenes charge nothing.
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
- Q-2 Closing the page while something generates: KC Q4 remains pending RD confirmation. Assumption: by user direction (2026-12-01, REQ-014), generation continues on the server after leaving. TC-103 requires an independently timestamped signal while the project room is closed; reopening verifies the result separately. The custom app dialog is checked on in-app navigation. [companion entry 5](companion-coverage.csv), R-054, [companion entry 22](companion-coverage.csv), [companion entry 36](companion-coverage.csv), R-144, [companion entry 46](companion-coverage.csv) (TC-028, TC-113, TC-103).
- Q-4 Scene Filter and Create Scene tags: Figma 5-5 draws Space, Time, Weather, Season, Era with no options; KC says the options come from the CMS and the fields are still TBD. Assumption: the five fields; options as the CMS has them. R-083, R-084 (TC-066).
- Q-7 Cloud almost-full threshold for Studio Pro: Figma 10 gives 300 MB (Free) and 900 MB (Creator / Audio Pro) and leaves Studio Pro empty; KC says 300 MB non-Pro, 900 MB Pro. Assumption: Studio Pro 900 MB. R-184 (TC-147).
- Q-8 Where projects open: the Knowledge Center's code-derived My Projects page says an AI Mini Drama project opens only on the computer and browser that created it; no spec states it (the 11/23 saving dialog speaks of other devices). Assumption: none, no row; asked before a cross-device row is written. R-172 (TC-133).


## Answered questions (user, 2026-11-30, REQ-003, REQ-004)
- Q-9 MUI languages: 「先不用ui」: no MUI section (mui.json languages: []) and no Design check; the raw-string-key spot check R-200 stays (「這條可以先測」).
- Server-side failures: 「這個不用做」: partial storyboard, voice-over and clip failures, all clips failing and the emails / thumbnails they cause are not tested (rows dropped, requirements not testable). Q-1 (email when all fail), Q-5 (first storyboard failing) and Q-6 (voice-over failure reasons) no longer affect a row. Browser-side failures run with device-web.ts fault, moderation failures with rejected content.
- Environment: 「就是在demo」: every row runs on MyEdit demo (the tool is demo-only for now).
- Q-10 Creator Pro full-storage CTA: Manage per KC #44 and PM #071192197b37, explicitly selected by the user on 2026-12-01 (REQ-014). R-182 (TC-144).

## Knowledge Center rules (standing input 7, 2026-11-30)
The Knowledge Center Spec myedit/features/ai-mini-drama.md (ready_for_rd, updated 2026-11-27 by Christine Lin) was compared with the Figma page section by section. Rules it states that the Figma page (text and note boxes, figma-note-boxes.md) lacks or states older were added and tagged KC: R-027, R-029, R-039, R-046, R-068, [companion entry 20](companion-coverage.csv), R-096, R-100, R-135, R-154, R-158, R-173, R-178, R-179, [companion entry 48](companion-coverage.csv), R-189, R-190. (Duration / aspect / language defaults, the empty-card library and Create Character behaviour were first taken as KC-only; the note boxes read later state them too.) Where both state a rule, the newer one is used: KC 11/27 Retry button in the Edit popup over Figma 6-2's text-only notice (R-135); KC 11/27 Processing thumbnail over Figma 9's 「no Generating state」 (R-179). Not testable on the page and left out: STT / TTS unit pricing (KC #b2a012506094), Age-to-years mapping sent to the engine (KC #6b442bf03bec), costume photos stored per user (KC 11/18), CMS upload rules (Figma 91).

## Added 2026-11-30 — coverage passes and standing inputs

### Domain rules
- Cited above: KP-007, KP-008 (R-199); KP-012, KP-014, KP-016, KP-070 (R-198); KP-025, KP-026 (R-196); KP-031, KP-068 (R-197); KP-040 (R-191); KP-043 (R-186); KP-061, KP-062 (R-200); KP-071 (R-002); KP-074 (R-005).
- Already covered by spec requirements: KP-002, KP-006 (R-071, R-072, R-073, [companion entry 13](companion-coverage.csv): each upload limit is blocked with a dialog); KP-003 (R-021: the spec rules out a visible limit, so only enforcement is checked); KP-001 (R-027); KP-010 ([companion entry 3](companion-coverage.csv), [companion entry 27](companion-coverage.csv): the page and input stay after a failure); KP-011 ([companion entry 28](companion-coverage.csv), R-113: inputs locked while a job runs); KP-019, KP-023 (R-148, R-102); KP-022 (R-166); KP-024 (R-040, R-152); KP-027 (R-124: no dialog without changes); KP-029 (R-007); KP-030 (R-015); KP-035 (R-175); KP-036, KP-066, KP-067 (R-182); KP-039, KP-041 (R-189); KP-042 (R-190: no trial at all); KP-044, KP-049 (R-001, R-004); KP-048 (R-153: the new tab shows progress); KP-034 (R-177).
- n/a: KP-004, KP-005 (no number fields or steppers); KP-009 (no user cancel of a job); KP-013, KP-069 (orientation: reference images only feed generation; kept for a later run note); KP-015 (no audio switch); KP-017 (export twice is in R-198's row); KP-018, KP-020, KP-021 (no canvas objects; text fields only); KP-028, KP-052 (PC only at 1440 × 900; narrow layout not specified); KP-032, KP-033, KP-037 (no My Library save in this tool); KP-045, KP-046, KP-047, KP-051, KP-058, KP-059 (menus of the site shell, not this tool); KP-050, KP-053, KP-056 (general UI checks, left to the design check); KP-054, KP-055, KP-057 (AI Mini Drama is not a Light Mode tool, KC derived-ai-mini-drama-tool-registration.md); KP-060 (timecodes stay under 90 s); KP-063 (no MUI section for now, REQ-003); KP-064 (Chrome only; Safari is blocked by R-003); KP-072, KP-073, KP-075 (launch checks for production, the tool is demo-only for now).

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-022 | Enter while an IME composes does not send | an IME candidate committed with Enter | TC-203 |
| R-070 | the files after the first are dropped silently | the count stays 1/1 | TC-212 |
| R-071 | the reference area stays as it was | the area after Got it | TC-212 |
| R-072 | nothing is uploaded | the area after Got it | TC-212 |
| R-073 | nothing is uploaded | the area after Got it | TC-212 |
| R-087 | files past the limit are ignored silently | the counter 5/5 | TC-214 |
| R-134 | hand edits kept; no new version | the Summary and the version selector after Retry | n/a (server-side failure, not tested: REQ-004) |
| R-184 | Continue still charges and saves | the balance and the new character | TC-235 |
| R-195 | email also when all fail (Q-1) | the mailbox | n/a (server-side failure, not tested: REQ-004) |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-184 | Free (≤ 300 MB) | TC-235 |
| R-184 | Creator / Audio Pro (≤ 900 MB) | n/a (one account state per run; Free covers the dialog, Q-7 for Pro) |
| R-182 | Free: Upgrade | TC-232 |
| R-182 | Pro: Manage | TC-233 |
| R-023 | each of the three models | TC-204 |
| R-024 | 30s / 60s / 90s | TC-204, TC-207, TC-208 |

### Job states

| Job | Running | Done | Failed | Partial | Left mid-way |
|---|---|---|---|---|---|
| Outline | n/a (companion source rows 023) | TC-206 (companion source rows 023) | n/a (companion source rows 027) | n/a (all or nothing) | n/a (companion source rows 028) |
| Characters & Scenes | TC-207 | TC-209 | TC-208 | n/a | TC-208 |
| Create Character | n/a (companion source rows 059) | n/a (companion source rows 059, 060) | n/a (companion source rows 063) | n/a | n/a (runs on in the popup) |
| Create Scene | n/a (companion source rows 070) | n/a (companion source rows 070) | n/a (companion source rows 072) | n/a | n/a |
| Generate Storyboard | n/a (companion source rows 074) | TC-217 | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | n/a (companion source rows 076) |
| Regenerate Storyboard | n/a (companion source rows 101) | n/a (companion source rows 101) | n/a (companion source rows 102) | n/a (server-side failure, not tested: REQ-004) | n/a (companion source rows 103) |
| Generate Video | TC-222 | TC-223 | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | TC-222 |
| Regenerate All Videos | n/a (companion source rows 125) | n/a (companion source rows 125, 163) | n/a (companion source rows 126) | n/a (companion source rows 126) | n/a (companion source rows 127) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (user, 2026-11-30: test cases from the Figma spec, Knowledge Center for unknowns) | all |
| REQ-003 (user, 2026-11-30: no MUI or Design check for now, run on demo) | R-200 |
| REQ-005 (user, 2026-11-30: check the Landing default video settings in one row) | R-023, R-024, R-025, R-026, R-028 |
| REQ-004 (user, 2026-11-30: keep the raw-key spot check, drop server-side failures, test browser-side and moderation failures) | R-200, R-053 |
| REQ-002 (user, 2026-11-30: add what the Knowledge Center states and the spec lacks) | R-027, R-029, R-039, R-046, R-068, R-158, R-173, R-179, R-190 |
| REQ-007 (user, 2026-11-30: apply the verified findings of the independent check) | R-201, R-202, R-203, R-206 |
| REQ-006 (user, 2026-11-30: the Figma note boxes missed by the first read, every section) | R-063, R-064, R-101, R-147, R-156 |
| REQ-012 (user, 2026-12-01: revise S1 cases without execution) | R-001, R-005, R-002, R-210, R-004, R-003, R-006, R-035, R-187, R-196, R-043, R-044, R-197, R-045, R-046, R-048, R-049, R-052, R-186, R-119, R-105, R-140, R-141, R-143, R-199, R-154, R-142, R-144, R-175, R-146, R-148, R-147, R-149, R-151, R-198, R-152, R-153, R-155, R-156, R-157, R-158, R-159, R-203, R-166, R-167, R-168, R-169, R-201, R-171, R-170, R-202, R-174, R-176, R-181, R-177, R-179, R-180, R-182, R-183, R-185, R-189, R-190 |
| REQ-013 (user, 2026-12-01: S1 fixtures, independent outcomes and evidence checkpoints) | R-001, R-005, R-045, R-186, R-119, R-196, R-140, R-141, R-143, R-199, R-154, R-153, R-157, R-166, R-167, R-168, R-201, R-174, R-197, R-175, R-177, R-182, R-185, R-189, R-190 |
| REQ-014 (user, 2026-12-01: Creator Pro Manage; Q4 interim server-side continuation) | R-182, R-144 |
| REQ-015 (user, 2026-12-01: complete actionable S1 design gaps) | R-002, R-210, R-003, R-035, R-187, R-043, R-044, R-197, R-045, R-046, R-186, R-119, R-142, R-153, R-157, R-168, R-169, R-171, R-170, R-202, R-174, R-175, R-176, R-181, R-177, R-180, R-182, R-185, R-189, R-190 |
| REQ-016 (user, 2026-12-01: bind existing Demo fixtures using read-only inventory) | R-002, R-210, R-003, R-035, R-187, R-043, R-044, R-197, R-045, R-046, R-186, R-119, R-142, R-153, R-157, R-168, R-169, R-171, R-170, R-202, R-174, R-175, R-176, R-181, R-177, R-180, R-182, R-185, R-189, R-190 |
| REQ-017 (user, 2026-12-01: verify mobile cannot enter the tool and exclude Mac Safari) | R-003 |
| REQ-018 (user, 2026-12-01: self-prepare one TC-222 project at execution time) | R-141 |
| REQ-019 (user, 2026-12-01: prepare S1 fixtures during authorized execution) | R-006, R-035, R-187, R-196, R-043, R-044, R-197, R-045, R-046, R-048, R-049, R-052, R-186, R-119, R-105, R-140, R-141, R-143, R-199, R-154, R-144, R-175, R-146, R-148, R-147, R-149, R-151, R-198, R-152, R-153, R-155, R-156, R-157, R-158, R-159, R-203, R-168, R-169, R-201, R-171, R-170, R-202, R-174, R-176, R-181, R-177, R-179, R-180, R-182, R-185 |
| REQ-020 (user, 2026-12-01: only require Demo Pricing listing presence; nine S1 cases assigned to user) | R-210 |


## Navigation covered here

- R-501 [DS: flow arrow 12405-53918-1 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12405-53918] Video Tools → Landing. Open the Mini Drama room. Walked by: TC-201.

- R-502 [DS: flow arrow 12410-10414-2 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12410-10414] Template detail → Landing. Apply the selected template and settings. Walked by: TC-202.

- R-504 [DS: flow arrow 12487-131672-4 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Outline → Previous confirmation. Ask before returning immediately after generation. Walked by: TC-206.

- R-505 [DS: flow arrow 12487-131672-5 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Confirmation → Cancel. Stay on Outline. Walked by: TC-206.

- R-506 [DS: flow arrow 12487-131672-6 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Confirmation → Continue. Restore the Landing prompt and settings. Walked by: TC-206.

- R-507 [DS: flow arrow 12437-106384-7 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-106384] Outline → Characters & Scenes. Load role and scene assignment. Walked by: TC-207.

- R-509 [DS: flow arrow 12640-18066-9 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18066] Storyboard → Video confirmation. Show the current estimate. Walked by: TC-222.

- R-510 [DS: flow arrow 12713-68417-10 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12713-68417] Video confirmation → Cancel. Stay on Storyboard without generation. Walked by: TC-222.

- R-511 [DS: flow arrow 12640-18066-11 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18066] Video confirmation → Video Production. Start the video job. Walked by: TC-222.

- R-512 [DS: flow arrow 12664-18368-12 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12664-18368] Video Production → Storyboard. Keep generated videos and settings on Previous. Walked by: TC-223.

- R-513 [DS: flow arrow 12665-37740-13 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12665-37740] Storyboard → Video Production via Next. Restore the same timeline and videos. Walked by: TC-223.

- R-514 [DS: flow arrow 12827-30994-14 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12827-30994] Storyboard → child Video Production. Open a new project in a new tab. Walked by: TC-223.

- R-515 [DS: flow arrow 12718-73103-15 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12718-73103] Storyboard → Characters & Scenes. Keep the storyboard and assignments. Walked by: TC-227.

- R-516 [DS: flow arrow 12718-82471-16 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12718-82471] Characters & Scenes → locked Outline. Return to the retained Outline after Storyboard. Walked by: TC-227.

- R-517 [DS: flow arrow 15793-13138-17 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15793-13138] Characters & Scenes → editable Outline. Before Storyboard return directly without confirmation. Walked by: TC-227.

- R-518 [DS: flow arrow 14905-11525-18 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=14905-11525] Unchanged Outline → Characters & Scenes. Keep previous selections. Walked by: TC-227.

- R-519 [DS: flow arrow 14905-11525-19 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=14905-11525] Changed Outline → Characters & Scenes. Reset assignments without deleting owned assets. Walked by: TC-227.

- R-520 [DS: flow arrow 12437-78010-20 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-78010] Video Production → Video Editor. Open separate clips and editable subtitles in a new tab. Walked by: TC-226.

- R-521 [DS: flow arrow 12484-6196-21 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12484-6196] My Projects → last generated stage. Restore saved state for each generated stage. Walked by: TC-230.

## Navigation assigned to other suites

Use the companion table for these transitions. They are not credited to this suite.

[DS: flow arrow 12437-25692-3 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-25692] Send → Story Outline. Show the generated Title and Outline. See manual TC-023.

[DS: flow arrow 12601-285930-8 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12601-285930] Characters & Scenes → Storyboard. Start generation with eligible assignments. See manual TC-074.

## Web evidence matrix

Only TC-prefixed entries are local assertions. Other suite references identify the owner. A coverage gap means the table has no separate assertion and is not evidence of a pass. Web behavior is grouped by specified failure type rather than assuming mobile error codes.

### Exit × stage

| Stage | Logo | Top menu | Refresh / close tab | Previous or popup exit |
|---|---|---|---|---|
| Unsent Landing | TC-312 | TC-312 | TC-312 | TC-203: cancel replace |
| Creating Outline | manual 028: cancel / leave TC-311 | TC-311 | TC-311 | n/a: no popup |
| Editable Outline | TC-310: unsaved | TC-310: unsaved | TC-310: unsaved | TC-206: cancel / continue |
| Calculating characters and scenes | TC-208: leave and reopen TC-311 | TC-311 | TC-311 | n/a: loading |
| Assignments before Storyboard | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-227: direct return |
| Character or scene creation | TC-311 | TC-311 | TC-311 | Other suite: manual 061: background character |
| Creating Storyboard | manual 076: cancel TC-311: leave | TC-311 | TC-311 | n/a: loading |
| Storyboard saved | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-230: reopen only | TC-227: review assignments |
| Storyboard edit draft | TC-310 | TC-310 | TC-310 | TC-218: cancel / discard |
| Photo, video or AI update | TC-311 | TC-311 | TC-311 | TC-218 TC-224: disabled during generation |
| Batch storyboard regeneration | Other suite: manual 103: leave and reopen | TC-311 | TC-311 | n/a: job in progress |
| Video generation | TC-222: leave and reopen TC-311 | TC-311 | TC-311 | n/a: generating |
| Video Production saved | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-230: reopen only | TC-223: Previous / Next |
| Video edit draft | TC-310 | TC-310 | TC-310 | TC-224: cancel / X |
| Batch video regeneration | manual 127: confirmation TC-311: leave | TC-311 | TC-311 | n/a: job in progress |
| Storyboard Retry | TC-311 | TC-311 | TC-311 | n/a: running |
| Video Production Retry | TC-311 | TC-311 | TC-311 | n/a: job in progress |
| Partial Storyboard failure | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-241: reload / reopen | n/a (coverage gap: no dedicated assertion) |
| Autosave in progress | TC-228: leave to Home | TC-228: cancel | n/a (coverage gap: no dedicated assertion) | n/a: cloud state |
| Export in progress | TC-312 | TC-312 | TC-312 | n/a: download |

### Error classes

| Job | Invalid input or moderation | Service failure or partial output | Storage or balance | Recovery or charge check |
|---|---|---|---|---|
| Send / Outline | Other suite: manual 025 manual 026 | Other suite: manual 027 | TC-232 | manual 027: prompt retained TC-232: no debit |
| Continue / duration adjustment | TC-206 TC-208 | TC-208 | Other suite: manual 166 | TC-208: original Outline |
| Create Character | TC-212: file manual 062: celebrity manual 063: moderation (4002) | Other suite: manual 063: failure card | TC-233 | Other suite: manual 062: no charge manual 063: refund |
| Create Scene | Other suite: manual 069: mixed uploads manual 071: celebrity control | Other suite: manual 072 | n/a (coverage gap: no dedicated assertion) | Other suite: manual 072: refund |
| Generate Storyboard | Other suite: manual 073: required roles | n/a: initial server failure excluded by REQ-004 | manual 166 TC-238 | manual 075: surcharge cancel TC-238: no debit |
| Story Preview | n/a: playback | TC-217 TC-241: partial state | n/a: playback | TC-241: reload persisted scene |
| Edit with AI | Other suite: manual 093 manual 094 manual 095 | Other suite: manual 096 | n/a (coverage gap: no dedicated assertion) | Other suite: manual 096: fields and ledger |
| Regenerate photo | n/a (coverage gap: no dedicated assertion) | Other suite: manual 098 | n/a (coverage gap: no dedicated assertion) | Other suite: manual 098: refund manual 108: cancel |
| Regenerate Storyboard | n/a (coverage gap: no dedicated assertion) | Other suite: manual 102: partial | n/a (coverage gap: no dedicated assertion) | Other suite: manual 102: refund manual 164: cancel |
| Generate Video | TC-301: model limit | n/a: server failure excluded by REQ-004 | Other suite: manual 145 | TC-301: no debit TC-305: separate image fees |
| New project video | TC-302: model limit | n/a (coverage gap: no dedicated assertion) | Other suite: manual 166 | TC-302: no debit |
| Regenerate clip | TC-303: model limit | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-303: no debit manual 164: cancel |
| Regenerate All Videos | TC-304: model limit | Other suite: manual 126: partial | Other suite: manual 166 | Other suite: manual 126: refund / retry manual 164: cancel |
| Save project | n/a: automatic | TC-229: failed save icon | TC-229 | n/a (coverage gap: no dedicated assertion) |
| Export / Editor | n/a: completed result | n/a (coverage gap: no dedicated assertion) | Other suite: manual 146 | Other suite: manual 146: export available / Editor blocked |

### Q-48
If extra images were created before scene-limit rejection, separate their ledger entries pending PM clarification. No video charge is expected. See TC-305.


## Imported journey checks
Source: Casebook myedit-ai-mini-drama main suite. Use the current draft rows and their linked checks, including any supplemental section.
- R-301 [Casebook: TC-ME-MINIDRAMA-01-ENTRY-AND-AVAILABILITY] Journey checks for Entry and availability.
  [TC-001] The AI Mini Drama room opens on its Landing page [TC-001] The prompt box and 「Select a Template」 show [TC-001] The browser tab title names AI Mini Drama [TC-002] Step 2: the card sits after AI Video Storytelling and carries 「NEW」 [TC-002] Step 3: the AI Mini Drama room opens in the same tab [TC-002] Step 5: AI Mini Drama is listed in the loaded Demo Compare All Plans section [TC-003] Step 2: the Agent replies 「To access more controls for generating drama videos, continue in AI Mini Drama.」 with the CTA 「Open AI Mini Drama」 [TC-003] Step 3: the AI Mini Drama room opens in its empty state (empty prompt, default settings) [TC-005] It shows Story Outline → Characters & Scenes → Storyboard → Video Production [TC-005] Story Outline is the current step The Launcher top Video Tools menu opens the AI Mini Drama editor. Pricing Compare All Plans lists AI Mini Drama under Video Tools.
- R-342 [Casebook: TC-ME-MINIDRAMA-01-ENTRY-AND-AVAILABILITY-MOBILE] Journey checks for Entry and availability.
  [TC-004] The tool is not offered: the room does not open for editing (PC only)
- R-302 [Casebook: TC-ME-MINIDRAMA-02-LANDING-TEMPLATES-AND-PROMPT-1] Journey checks for Landing: templates and prompt.
  [TC-006] Step 1: it plays muted in a loop with no controls [TC-006] Step 2: playback stops [TC-006] Step 3: it plays again from the start [TC-007] Step 1: the Template Detail popup opens [TC-007] Step 2: the video autoplays with sound [TC-007] Step 2: play/pause, mute/unmute, seeking and fullscreen work [TC-008] Model, Duration, Language and the full prompt show [TC-008] None of them can be edited [TC-008] There is no previous / next control to switch templates [TC-009] Steps 1–3: the popup closes each time [TC-009] Steps 1–3: the prompt stays empty and the settings stay at their defaults [TC-010] Step 2: no Replace dialog shows (empty prompt) [TC-010] Step 2: applying each template sets its matching prompt, Model, Duration, Aspect Ratio, Resolution and Language [TC-010] Step 2: the popup closes and the page is scrolled back to the top [TC-011] Steps 1–3: each change is accepted [TC-011] Steps 1–3: Generate stays enabled [TC-012] Step 2: 「Replace your current prompt?」 shows with 「Applying this template will replace your current prompt, Model and Video Output Settings.」 and Cancel / Replace [TC-012] Step 3: the template's prompt and settings replace mine [TC-012] Step 3: the popup closes and the page is at the top
- R-303 [Casebook: TC-ME-MINIDRAMA-03-LANDING-TEMPLATES-AND-PROMPT-2] Journey checks for Landing: templates and prompt.
  [TC-013] Steps 2–5: the Replace dialog closes [TC-013] Steps 2–5: the Template Detail popup stays open [TC-013] Steps 2–5: the prompt still reads 「My own story」 and Model matches the recorded pre-Apply selection [TC-014] No Replace dialog shows [TC-014] Template B's prompt and settings are applied [TC-015] Step 1: Generate is disabled [TC-015] Step 2: Generate is enabled [TC-015] Step 3: Generate is disabled after the prompt is cleared with the keyboard [TC-016] Step 1: the prompt retains only 1000 characters and accepts no more input [TC-016] Step 2: the filled prompt shows neither a character counter nor a trash button [TC-017] Step 1: nothing is sent [TC-017] Step 2: the prompt shows two lines [TC-017] Step 3: the prompt is sent with no confirmation and 「Crafting your Story Outline ...」 shows [TC-018] Step 1: the candidate is committed and nothing is sent [TC-018] Step 2: the prompt is sent The empty landing prompt lists only input methods available in that prompt.
- R-304 [Casebook: TC-ME-MINIDRAMA-04-LANDING-VIDEO-SETTINGS] Journey checks for Landing: video settings.
  [TC-155] Model: Seedance 2.5 Flash [TC-155] Duration: 60s [TC-155] Aspect Ratio: 16:9 [TC-155] Resolution: 720p [TC-155] Language: English (the UI language) [TC-019] The only models in order are Seedance 2.5 Flash, Seedance 2.5, Seedance 2.0 [TC-019] Seedance 2.5 Flash is selected by default [TC-019] The descriptions in order are 「Balanced quality and speed for multi-shot stories.」, 「Stronger scene continuity and precise control for multi-shot stories.」 and 「Detailed visuals and refined motion for cinematic scenes.」 [TC-019] Seedance 2.5 Flash has no NEW label [TC-020] Step 1: 30s, 60s, 90s only, 60s selected [TC-020] Step 2: 16:9, 9:16, 1:1, 16:9 selected [TC-021] Step 1: the menu offers exactly 480p and 720p, with 720p selected [TC-021] Step 2: the menu offers exactly 480p, 720p, 1080p and 4K [TC-021] Step 4: the selected resolution changes from 4K to one supported by Seedance 2.5 Flash [TC-021] Step 4: Seedance 2.5 Flash offers exactly 480p and 720p [TC-021] Step 5: the 1080p selection automatically becomes 480p or 720p on Seedance 2.5 Flash [TC-021] Step 6: Seedance 2.5 offers exactly 480p, 720p and 1080p [TC-022] It lists English, 日本語, 中文, Deutsch, Français, Español, 한국어 [TC-022] 日本語 is selected by default Arrow keys move through every enabled language option in visible list order.
- R-306 [Casebook: TC-ME-MINIDRAMA-06-STORY-OUTLINE] Journey checks for Story Outline.
  [TC-029] Step 1: a new line is added [TC-029] Step 3: the step does not go on while the Title is empty (Continue disabled or a required notice) [TC-030] Step 1: the Outline holds 4000 characters and shows 4000/4000 [TC-030] Step 2: the Outline has no expand button [TC-030] Step 4: the flow does not advance with an empty Outline [TC-031] The Title holds 150 characters [TC-032] Step 2: the Outline is empty [TC-032] Step 3: the Outline is back [TC-032] Step 4: the Title edit is undone too [TC-033] No duration (e.g. 60s) is shown on Story Outline [TC-034] Step 1: 「Back to previous step?」 / 「Your content is saved automatically. You can find this project in My Projects at any time.」 / Cancel · Continue shows [TC-034] Step 2: Story Outline stays [TC-034] Step 4: Landing shows with the earlier prompt and settings [TC-035] My Projects opens on the Mini Drama (Drama) tab [TC-036] The project opens on Story Outline [TC-036] No Previous button shows
- R-307 [Casebook: TC-ME-MINIDRAMA-07-CONTINUE-TO-CHARACTERS-AND-SCENES-1] Journey checks for Continue to Characters & Scenes.
  [TC-037] Step 2: 「Creating your Characters and Scenes...」 shows [TC-037] Step 2: the step indicator moves to Characters & Scenes [TC-037] Step 2: the balance is unchanged [TC-037] Step 3: the Title reads 「Rainy Friends」 [TC-037] Step 3: the saved Outline text matches the baseline [TC-037] Step 2: progress text uses the Characters and Scenes sequence from the 12/07 specification, cycling from the first line if the generation remains active at the end of the sequence [TC-038] Step 2: the outline keeps all six characters [TC-038] Continue proceeds to Characters & Scenes without an Outline-wide character-count warning [TC-038] All six named roles remain present and the balance is unchanged [TC-039] Step 2: Characters & Scenes opens with Ann, Ben, Cara, Dan and Eve, with no Finn card [TC-157] The silent sixth person does not block Continue to Characters & Scenes [TC-157] Exactly the five named speaking roles are listed and the location is not a character [TC-040] Step 2: 「Adjust Your Outline」 / 「Your story needs about [60] seconds, but you selected [30] seconds. You can change the duration to [60] seconds or try shortening your outline.」 with Change to [60] seconds · Revise Outline [TC-040] Step 3: the dialog closes, the outline is unchanged and the user stays on Story Outline [TC-040] Step 4: Continue then proceeds without the dialog [TC-041] The dialog closes and the user stays on Story Outline with the outline unchanged
- R-308 [Casebook: TC-ME-MINIDRAMA-08-CONTINUE-TO-CHARACTERS-AND-SCENES-2] Journey checks for Continue to Characters & Scenes.
  [TC-042] 「Adjust Your Outline」 / 「Your story is too long. The longest drama is 90 seconds, so try shortening your outline.」 / Got it shows [TC-042] No duration option is offered [TC-043] 「Adjust Your Outline」 / 「Your story is too short. The shortest drama is 30 seconds, so try adding more to your outline.」 / Got it shows [TC-043] No duration option is offered [TC-044] 「No Characters Found」 / 「We couldn't find any characters in your outline. Please add at least one character and try again.」 / Got it shows [TC-044] Story Outline stays with the outline unchanged [TC-045] Step 2: 「Something went wrong」 / 「Please try again.」 / Got it shows [TC-045] Step 3: Story Outline stays (step indicator still Step 1) [TC-158] Step 3: 「Something went wrong」 / 「Please try again.」 / Got it shows [TC-158] Step 4: Story Outline stays and the duration is still 30s [TC-046] Step 2: 「Do you want to leave the room?」 / 「Your characters and scenes are still being created. You can come back to this project from My Projects.」 / Cancel · Leave [TC-046] Step 4: the project opens with its characters and scenes
- R-309 [Casebook: TC-ME-MINIDRAMA-09-CHARACTERS-1] Journey checks for Characters.
  [TC-047] Title 「Choose characters for your story」 [TC-047] One card per outline character, by name [TC-047] Each unassigned card shows 「Choose a look for this character」 and 「Pick one from the Character Library or create your own.」 with Choose Character [TC-047] No voice label or play control on any card [TC-047] No add-character control, names cannot be edited [TC-047] The role card displays the matching read-only description from the Story Outline [TC-048] The Character Library opens on All Characters at the first row [TC-048] No character is selected and the left Visual is empty [TC-048] The Character Library popup displays the role’s matching read-only Outline description [TC-049] Step 2: All Characters lists own characters first, presets after them [TC-049] Step 3: Preset Characters lists presets only [TC-049] Step 4: My Characters lists own characters plus a Create Character button
- R-310 [Casebook: TC-ME-MINIDRAMA-10-CHARACTERS-2] Journey checks for Characters.
  [TC-050] An empty state with a Create Character card shows
- R-311 [Casebook: TC-ME-MINIDRAMA-11-CHARACTERS-3] Journey checks for Characters.
  [TC-051] Step 2: it is selected [TC-051] Step 3: the popup stays open [TC-051] Step 4: the popup closes and Victor's card shows the preset with Change Character [TC-052] Step 2: All Characters is shown scrolled to preset A, with 「Current character」 above the left visual [TC-052] Steps 3–4: the card still shows preset A [TC-156] Step 2: the list is scrolled to Victor's preset [TC-156] Step 3: the list opens at the first row [TC-156] Step 6: the list opens at the first row [TC-156] Step 7: the list is scrolled to Mara's own character [TC-053] Step 1: every filter dropdown starts on 「All」 (top of its list) [TC-053] Steps 1–2: only preset characters that match show [TC-053] Step 3: no Filter is offered [TC-053] Step 4: 「No matching results」 shows Each focusable Character Library All-tab filter opens with Enter and Space.
- R-312 [Casebook: TC-ME-MINIDRAMA-12-CREATE-CHARACTER-1] Journey checks for Create Character.
  [TC-054] 「Create your character」 opens [TC-054] 「Describe the character to create*」 with the placeholder 「Describe the character's appearance, hairstyle, outfit, or expression.」 and 0/1000 [TC-054] 「Reference image (0/1)」 [TC-054] Character details Gender *, Ethnicity *, Age * [TC-055] Step 1: Gender matches the visible labels and order in the matching Demo AIDrama_Character CMS configuration, with no Not specified option [TC-055] Step 2: Ethnicity matches the visible labels and order in the matching Demo AIDrama_Character CMS configuration, with no Not specified option [TC-055] Step 3: Age offers only Young Adult, Adult and Older Adult [TC-055] Step 3: Age does not offer Not specified [TC-055] Steps 4–5: Generate is unavailable before choosing Age and becomes available after choosing Age with all other fields unchanged [TC-056] Step 1: the field holds 1000 and the counter reads 1000/1000 [TC-056] Step 2: Generate is not available with an empty description [TC-057] Step 1: 「Reference image (1/1)」 with the JPG [TC-057] Step 2: the image is removed (0/1) [TC-057] Step 3: only the PNG (the first file) is uploaded [TC-058] Step 1: 「Unsupported File Format」 / 「The file was not uploaded due to unsupported file format. Supported file formats: JPG, PNG, WebP.」 / Got it [TC-058] Step 2: 「File Size Too Large」 / 「The file was not uploaded because it exceeds the file size limit. Maximum file size: 50 MB.」 / Got it [TC-058] Step 3: 「Unsupported Photo Resolution」 / 「The file was not uploaded because it exceeds the resolution limit. Maximum resolution: 16384 x 16384 pixels.」 / Got it [TC-058] Steps 1–3: the reference area stays empty
- R-314 [Casebook: TC-ME-MINIDRAMA-14-SCENES-AND-CREATE-SCENE-1] Journey checks for Scenes and Create Scene.
  [TC-064] One card per outline scene, every card empty [TC-064] Copy 「AI will create your scene」 and 「Or pick one from the Scene Library to control the look.」 [TC-064] Choose Scene is not emphasised [TC-064] No add or rename control [TC-065] Step 2: tabs and order follow the characters' rules [TC-065] Step 3: the card shows the scene with Change Scene [TC-159] Step 1: the Scene Library opens on All Scenes, own scenes first then presets, scrolled to scene 1's preset [TC-159] Step 2: the list is scrolled to scene 1's preset [TC-159] Step 3: the list opens at the first row [TC-159] Step 4: scene 1 keeps its scene [TC-159] Step 5: All Scenes is scrolled to scene 2's own scene [TC-159] Step 6: scene 2 keeps its scene [TC-066] Step 1: Space, Time, Weather, Season, Era filters show, each starting on 「All」 [TC-066] Steps 1–2: only matching preset scenes show, never the user's own scenes [TC-066] Step 3: no Filter [TC-066] Step 4: 「No matching results」 [TC-067] 「Create your scene」 with 「Describe the scene to create*」, placeholder 「Describe the scene's setting, environment, lighting, or atmosphere.」 and 0/1000 [TC-067] 「Reference images (0/5)」 [TC-067] Scene details Space, Time of Day, Weather, Season, Era [TC-068] Step 1: 「Reference images (4/5)」, newest first left to right [TC-068] Step 2: one more is uploaded (5/5), the rest ignored [TC-068] Step 3: 4/5 Each focusable Scene Library All-tab filter opens with Enter and Space. Keyboard focus scrolls the scene list enough to show the full focused card action.
- R-317 [Casebook: TC-ME-MINIDRAMA-17-STORYBOARD-OVERVIEW-AND-STORY-PREVIEW] Journey checks for Storyboard overview and Story Preview.
  [TC-078] Each card shows its number, time range, storyboard image, Theme and Summary [TC-078] The scene card count matches the planned scenes in the project [TC-078] Card time ranges use the final-video plan and are read-only; the preview player retains its own playback duration [TC-078] The first card is selected [TC-078] There is no add, delete or drag-to-reorder control [TC-079] Step 1: it stays selected (one card is always selected) [TC-079] Step 2: card 2 is selected and highlighted, card 1 is not [TC-080] Step 1: the animatic plays with voice-over, each storyboard held still until the next [TC-080] Step 2: the sound mutes and unmutes [TC-080] Step 3: playback jumps to scene 3's start and keeps playing [TC-080] Step 4: fullscreen works [TC-080] The text 「Check how your story flows with storyboard images and narration. Your characters' motion and voices come to life when you generate the video.」 appears under Story Preview [TC-080] Step 5: the next scene card becomes selected automatically when playback crosses the scene boundary [TC-081] Step 2: the selected Storyboard settings are Seedance 2.0 and 1080p [TC-081] Step 2: the Storyboard settings do not include Subtitles [TC-081] Step 1: Seedance 2.0 lists exactly 480p, 720p, 1080p and 4K in Storyboard settings [TC-082] No version selector shows (one version) [TC-083] Step 1: one selector with Version 1 and 2, Version 2 selected and highlighted [TC-083] Step 3: every card shows version 1 and the playhead moves to scene 3’s start in that version; playback may continue or pause [TC-083] Step 5: every card shows version 2 and playback stays paused A Storyboard partial-failure banner that instructs Retry exposes an enabled Retry action.
- R-318 [Casebook: TC-ME-MINIDRAMA-18-EDIT-SCENE-POPUP-STORYBOARD-1] Journey checks for Edit scene popup (Storyboard).
  [TC-085] Step 1: a tooltip shows [TC-085] Step 2: Theme is read-only and the Summary and Script each show a counter, trash and expand control; the image preview and Edit with AI are present and Regenerate photo is disabled [TC-085] Step 3: the Summary is empty and Regenerate photo is enabled [TC-085] Step 4: the Script is empty [TC-085] Step 6: the draft appears in the Summary field after confirming the expanded editor [TC-085] Step 7: the expanded Script counter shows 2001 and Confirm is disabled while the over-limit warning is visible. At 2000 the warning clears and Confirm is available [TC-085] Step 8: Discard Unsaved Changes? appears [TC-085] Step 9: the expanded editor closes and the unconfirmed Script draft is absent from the underlying field [TC-086] Step 2: Regenerate photo becomes enabled [TC-086] Step 3: the popup stays open [TC-086] Step 4: the popup closes, the Summary is saved, the image is unchanged [TC-086] Step 4: the balance is unchanged [TC-086] Step 5: the voice-over is unchanged [TC-086] No new version appears [TC-087] Regenerate photo is still enabled [TC-088] Step 2: 「Discard your changes?」 / 「Your changes to this scene will be lost. This cannot be undone.」 / Cancel · Discard [TC-088] Step 3: the popup stays with the edit [TC-088] Step 4: the popup closes and the Script is as before [TC-089] The popup closes with no dialog [TC-090] Step 1: 「Refine Before Continuing?」 / 「You've made changes that may affect other scene content. Let AI refine the related content for consistency before continuing, or continue with your changes as they are.」 / Continue Anyway · Refine with AI [TC-090] Step 2: the content syncs, the popup stays and credits are charged [TC-091] Step 1: placeholder 「Describe what you'd like to change in this scene (e.g. Summary, Script)」, tags 「+ Sync the summary and script」, 「+ Make the scene more emotional」, 「+ Add more dialogue」 [TC-091] Step 1: send is disabled and 「At least N credits per request」 appears in secondary text inside the lower left of the input with numeric N and no credit icon [TC-091] Steps 2–3: the box holds the tag text plus my words [TC-091] Step 4: send is disabled again [TC-092] Step 1: no 「Your Edits May Change」 dialog (nothing was typed) [TC-092] Step 2: both Summary and Script show updating and are read-only, and Regenerate photo is disabled [TC-092] Step 2: Confirm, Cancel, X, the tags and send cannot be used until it finishes [TC-092] Step 2: no Additional Generation Needed dialog shows [TC-092] Step 3: the image matches its baseline [TC-092] Step 4: the change is undone [TC-092] The credits charged are at least N [TC-092] Step 2: both expanded-editor icons are disabled throughout Edit with AI [TC-092] Step 3: processing ends on both fields, with each rewritten value applied to its own field In Storyboard, adding a suggestion respects the same Edit with AI character limit as manual input.
- R-322 [Casebook: TC-ME-MINIDRAMA-22-GENERATE-VIDEO] Journey checks for Generate Video.
  [TC-110] Step 1: disabled [TC-110] Step 2: 「Ready to generate your video?」 / 「Your video will be generated using the current scenes and settings. Please review everything before continuing.」 / Cancel · Generate Video with credits [TC-110] Step 3: Storyboard stays unchanged, nothing charged [TC-111] Step 1: the step indicator moves to Video Production [TC-111] Step 2: 「Creating your drama video ...」 shows a progress bar and percentage [TC-111] Step 2: the percentage starts at 0 and never goes back [TC-111] The credits charged equal the price shown [TC-111] Step 3: the clips follow version 1's scenes [TC-111] Step 3: the MP4 is 480p (854 × 480 for 16:9) [TC-111] Step 2: the five current Video Production progress lines appear below the progress bar in order, then restart at the first line if generation is still active [TC-112] Step 2: additional visuals are disclosed inside Ready to generate your video?, with no separate Additional Generation Needed dialog [TC-112] Step 2: the confirmation quote includes the extra visuals [TC-112] Step 3: Cancel returns to the same Storyboard without submitting video generation [TC-113] Step 1: 「Do you want to leave the room?」 / 「Your video is still being generated. You can come back to this project from My Projects.」 / Cancel · Leave [TC-113] Step 3: the project opens on Video Production
- R-323 [Casebook: TC-ME-MINIDRAMA-23-VIDEO-PRODUCTION] Journey checks for Video Production.
  [TC-115] Step 1: it plays with a progress bar, the elapsed and total time beside it (e.g. 00:05 / 01:00) [TC-115] Step 2: the only volume control is mute / unmute [TC-115] Step 3: fullscreen works [TC-115] Step 4: clip 3 is selected and playback jumps to its start [TC-115] One clip per scene in story order, each with its length [TC-116] Step 1: on by default [TC-116] Step 2: the MP4 shows subtitles and is named MyEdit_{project_name}.mp4 [TC-116] Step 3: the MP4 has no subtitles and still has audio [TC-116] Both files are real MP4s whose length matches the preview [TC-118] Step 1: Storyboard opens [TC-118] Step 2: Generate Video In New Project and Next [TC-118] Step 3: Video Production shows the same videos, timeline and settings [TC-119] Step 1: a new tab opens on Video Production with progress [TC-119] Step 1: the old project is unchanged [TC-119] Step 2: the video plays [TC-119] Step 2: Export Video and Regenerate All Videos are available [TC-119] Step 3: Previous and Regenerate Storyboard work as before [TC-119] Step 5: both child projects use the original parent base name with consecutive suffixes, without a nested suffix
- R-324 [Casebook: TC-ME-MINIDRAMA-24-EDIT-SCENE-AND-REGENERATE-ALL-VIDEOS-1] Journey checks for Edit Scene and Regenerate All Videos.
  [TC-120] Step 1: a tooltip shows [TC-120] Step 2: Edit Scene shows Theme (read-only), Summary, Script, Edit with AI and Regenerate video (enabled with no change) [TC-120] Step 2: no trim, reorder or replace control for the clip [TC-120] Step 3: the preview plays clip 2 with its own length (e.g. 00:00 / 00:15) [TC-120] Step 4: the expanded Summary starts with the underlying value and writes the draft back upon Confirm [TC-120] Step 5: the expanded Script counter shows 2001 and Confirm is disabled while the over-limit warning is visible. At 2000 the warning clears and Confirm is available [TC-120] Step 6: discarding closes the expanded editor and keeps the underlying Script at its earlier value [TC-121] Step 2: clip 2 has a regenerated video and synchronized Summary and Script [TC-121] Step 3: the timeline clip length and total reflect the regenerated clip, including when the clip duration remains the same [TC-121] Step 8: the three matching ledger debits equal each regeneration’s quote [TC-121] Step 5: Cancel retains clip 3’s completed regenerated video and synchronized Summary and Script [TC-121] Step 7: X retains clip 4’s completed regenerated video and synchronized Summary and Script [TC-121] Step 1: Confirm, Cancel and X are disabled during regeneration [TC-121] Step 2: Confirm, Cancel and X are restored after regeneration [TC-121] Step 4: clip 3’s new video and synchronized text are visible in the open popup before Cancel [TC-121] Step 6: clip 4’s new video and synchronized text are visible in the open popup before X [TC-122] The new clip and synced text are applied [TC-122] Edit Scene does not reopen [TC-123] 「At least N credits per request」 appears below send with a numeric N and no credit icon [TC-123] Only the text changes [TC-123] The video is not regenerated [TC-123] No Additional Generation Needed dialog [TC-162] Step 2: 「Your Edits May Change」 / 「You've typed changes in the [Script]. If Edit with AI rewrites it, your typed text may be replaced with the AI's version. Do you want to continue?」 / Cancel · Continue [TC-162] Step 3: the typed Script stays and nothing runs [TC-162] Step 4: Edit with AI runs In Video Production, adding a suggestion respects the same Edit with AI character limit as manual input.
- R-326 [Casebook: TC-ME-MINIDRAMA-26-OPEN-IN-EDITOR] Journey checks for Open in Editor.
  [TC-128] Step 1: Video Editor opens in a new browser tab with the Drama result while the original tab stays on the same project in Video Production [TC-128] Step 2: each scene is a separate main-track clip in the original order [TC-128] Steps 3–4: all recorded cues are present on the separate subtitle track and every cue can be edited and restored independently [TC-129] No Continue Editing for the drama result
- R-327 [Casebook: TC-ME-MINIDRAMA-27-NAVIGATION-BETWEEN-STEPS] Journey checks for Navigation between steps.
  [TC-130] Step 1: Previous opens Story Outline directly without a 「Back to Outline?」 dialog [TC-130] Step 2: 「Editing the outline may change the characters and scenes you’ve set.」 appears near Continue to Characters & Scenes [TC-130] Step 3: the prior selected card is retained when the Outline was unchanged [TC-131] Step 1: the previously selected target role and owned scene remain selected [TC-131] Step 1: only the Title changes [TC-131] Step 2: every character and scene card is empty again [TC-131] Step 2: the own scene is still in Scene Library › My Scenes [TC-165] Step 1: Previous opens Story Outline directly without a 「Back to Outline?」 dialog [TC-165] Step 2: the outline-editing hint is absent near Continue to Characters & Scenes when no character or scene was selected [TC-132] Step 1: Characters & Scenes opens [TC-132] Step 1: nothing is deleted [TC-132] Step 2: Change Character and Change Scene are disabled [TC-132] Step 3: Title and Outline are read-only with no counter or clear icon, and 「Your story outline might reflect changes made in later steps, so it may differ from the original version.」 shows [TC-132] Step 4: Landing opens with the originally entered prompt and settings
- R-328 [Casebook: TC-ME-MINIDRAMA-28-SAVING-AND-LEAVING-1] Journey checks for Saving and leaving.
  [TC-133] Step 2: 「Do you want to leave the room?」 / 「Your latest changes are still being saved. If you leave now, they'll finish saving the next time you open this project on this device. Until then, they won't appear on other devices.」 / Cancel · Leave [TC-133] Step 3: the user stays in the project [TC-133] Step 4: the same dialog shows [TC-133] Step 5: Home opens
- R-329 [Casebook: TC-ME-MINIDRAMA-29-SAVING-AND-LEAVING-2] Journey checks for Saving and leaving.
  [TC-134] The full-storage dialog shows [TC-134] The top-bar cloud shows the red cloud with a warning triangle [TC-134] Hovering it reads 「Couldn't save」
- R-330 [Casebook: TC-ME-MINIDRAMA-30-SAVING-AND-LEAVING-3] Journey checks for Saving and leaving.
  [TC-135] Step 1: the Storyboard project reopens with the same scenes and version [TC-135] Step 2: the Outline project reopens with the same title and outline [TC-135] Step 3: the Characters & Scenes project reopens with the same roster and scene cards [TC-135] Step 4: the Video Production project reopens with the same clips and selected versions [TC-135] Step 1: Storyboard reached Saved automatically in the bound preparation record [TC-135] Step 2: Outline reached Saved automatically in the bound preparation record [TC-135] Step 3: Characters & Scenes reached Saved automatically in the bound preparation record [TC-135] Step 4: Video Production reached Saved automatically in the bound preparation record
- R-341 [Casebook: TC-ME-MINIDRAMA-41-STORYBOARD-PARTIAL-FAILURE-REOPEN] Journey checks for Storyboard partial failure and reopen.
  Reloading a saved Storyboard with a partial generation failure returns to the same project on Storyboard with its previously saved scenes and selected version. Opening the same saved partial-failure project from My Projects returns to Storyboard with its previously saved scenes and selected version.
- R-331 [Casebook: TC-ME-MINIDRAMA-31-MY-PROJECTS] Journey checks for My Projects.
  [TC-136] It opens on Video Production (the last generated step) [TC-137] Step 2: Rename and Delete only, no Duplicate [TC-137] Step 3: the card shows 「Rain test」 [TC-137] Step 4: the card disappears from the tab [TC-138] Step 1: both early-stage project cards show the default thumbnail and no duration [TC-138] Step 2: the Storyboard project shows the scene 1 image and a duration [TC-138] Step 3: the Video Production project shows the first frame of part 1 and a duration [TC-139] The thumbnail shows version 2's scene 1 image [TC-141] Step 1: the in-flight card displays 「Generation unfinished」 and 「Open this project to continue generating.」 together on the thumbnail [TC-141] Step 1: the completed idle Step 1 card has no unfinished-generation text [TC-141] Step 2: after generation completes, the two labels disappear from the existing list tab in about one to two seconds [TC-141] Step 3: after refreshing, the completed card still has no unfinished-generation text [TC-142] Tab B opens the project [TC-142] Tab A goes to My Projects with 「Project opened in another tab」 / 「This project is now open in another tab. To prevent editing conflicts, we've returned this tab to My Projects.」 / Got it
- R-332 [Casebook: TC-ME-MINIDRAMA-32-CLOUD-STORAGE-1] Journey checks for Cloud storage.
  [TC-143] Step 1: 「You've reached your cloud storage limit.」 with Cancel · Upgrade [TC-143] Step 1: no project created, nothing charged, no Generate Anyway [TC-143] Step 2: Landing stays with the prompt [TC-143] Step 3: the dialog shows again
- R-333 [Casebook: TC-ME-MINIDRAMA-33-CLOUD-STORAGE-2] Journey checks for Cloud storage.
  [TC-144] Step 1: the Creator Pro full-storage dialog shows Cancel and Manage [TC-144] Step 1: nothing generated or charged [TC-144] Step 2: the preset is chosen normally
- R-335 [Casebook: TC-ME-MINIDRAMA-35-CLOUD-STORAGE-4] Journey checks for Cloud storage.
  [TC-147] Step 1: 「Your cloud storage is almost full.」 with Continue and Upgrade [TC-147] Step 2: the character generates and is charged [TC-147] Step 3: no almost-full dialog
- R-336 [Casebook: TC-ME-MINIDRAMA-36-CLOUD-STORAGE-5] Journey checks for Cloud storage.
  [TC-167] 「You've reached your cloud storage limit.」 shows (Don't show again only hides the almost-full dialog)
- R-337 [Casebook: TC-ME-MINIDRAMA-37-CREDITS-1] Journey checks for Credits.
  [TC-148] The balance drops by the shown price without a reload
- R-338 [Casebook: TC-ME-MINIDRAMA-38-CREDITS-2] Journey checks for Credits.
  [TC-149] Step 2: a visible MyEdit insufficient-credits message identifies why the action cannot proceed [TC-149] Step 3: the project remains on Characters & Scenes and no new Storyboard exists [TC-149] Step 3: the same-account Demo ledger records no debit for the rejected attempt
- R-339 [Casebook: TC-ME-MINIDRAMA-39-NOTIFICATION-EMAIL] Journey checks for Notification email.
  [TC-150] Step 1: 「Your AI Mini Drama result is ready!」 arrived [TC-150] Step 2: Access Your AI Mini Drama opens the intended Mini Drama destination on Demo, with its URL and any visible project linkage preserved [TC-152] Step 1: a result notification can be attributed to the completed Regenerate All Videos operation [TC-152] Step 2: a distinct result notification can be attributed to the completed child-project generation
- R-340 [Casebook: TC-ME-MINIDRAMA-40-PRODUCT-RULES] Journey checks for Product rules.
  [TC-154] No raw string key (e.g. 「modal.leave_editing_room」) shows
## Additional PM and Design checks
- R-401 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=16045-11] Per-scene reference limits
  TC-301 Step 1: The affected scene exceeds its verified model limit by one reference and all other prerequisites pass Step 2: 「Too Many Characters in a Scene」 appears with 「One or more scenes have more characters than the selected model supports. Please edit those scenes to include fewer characters and try again.」 and Got it Step 3: The current stage is preserved with no video started for any targeted scene and no debit Step 4: The limit warning is absent and the eligible request is accepted
  TC-302 Step 1: The affected scene exceeds its verified model limit by one reference and all other prerequisites pass Step 2: 「Too Many Characters in a Scene」 appears with 「One or more scenes have more characters than the selected model supports. Please edit those scenes to include fewer characters and try again.」 and Got it Step 3: The current stage is preserved with no video started for any targeted scene and no debit Step 4: The limit warning is absent and the eligible request is accepted
  TC-303 Step 1: The affected scene exceeds its verified model limit by one reference and all other prerequisites pass Step 2: 「Too Many Characters in a Scene」 appears with 「One or more scenes have more characters than the selected model supports. Please edit those scenes to include fewer characters and try again.」 and Got it Step 3: The current stage is preserved with no video started for any targeted scene and no debit Step 4: The limit warning is absent and the eligible request is accepted
  TC-304 Step 1: The affected scene exceeds its verified model limit by one reference and all other prerequisites pass Step 2: 「Too Many Characters in a Scene」 appears with 「One or more scenes have more characters than the selected model supports. Please edit those scenes to include fewer characters and try again.」 and Got it Step 3: The current stage is preserved with no video started for any targeted scene and no debit Step 4: The limit warning is absent and the eligible request is accepted
  TC-305 Step 1: The scene limit stops the entire video request without starting any clip Step 2: No video debit occurs and any earlier supplemental image generation or charge is recorded separately as unresolved pending PM confirmation
- R-402 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15805-13422] Video Settings parity
  TC-306 Step 1: Default is Seedance 2.5 Flash at 720p and the only choices in order are Seedance 2.5 Flash, Seedance 2.5, Seedance 2.0 Step 2: Descriptions are 「Balanced quality and speed for multi-shot stories.」, 「Stronger scene continuity and precise control for multi-shot stories.」 and 「Detailed visuals and refined motion for cinematic scenes.」 Step 3: Only 480p and 720p are available Step 4: Only 480p, 720p, 1080p and 4K are available Step 5: Selection falls back automatically to one of exactly 480p, 720p and 1080p Step 6: Resolution automatically becomes 480p or 720p
  TC-307 Step 1: Default is Seedance 2.5 Flash at 720p and the only choices in order are Seedance 2.5 Flash, Seedance 2.5, Seedance 2.0 Step 2: Descriptions are 「Balanced quality and speed for multi-shot stories.」, 「Stronger scene continuity and precise control for multi-shot stories.」 and 「Detailed visuals and refined motion for cinematic scenes.」 Step 3: Only 480p and 720p are available Step 4: Only 480p, 720p, 1080p and 4K are available Step 5: Selection falls back automatically to one of exactly 480p, 720p and 1080p Step 6: Resolution automatically becomes 480p or 720p
- R-403 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15788-13149] Project naming
  TC-308 Step 1: Characters & Scenes opens on the same project and its top-bar name remains unchanged Step 2: Its name still equals the recorded project name Step 3: The same card is named B Step 4: The project name is B and the saved Title is still A
  TC-309 Step 1: The temporary name is YYYYMMDD-2 using the creation date Step 2: The temporary name is replaced by the Title with a numeric suffix only for a Title collision Step 3: The card matches the final top-bar name
- R-404 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15968-18448] Leaving and unsaved changes
  TC-310 Step 1: An in-app confirmation offers Cancel and Leave with 「You have unsaved changes. If you leave now, they'll be lost.」 unless a dedicated generation message applies Step 2: Navigation is cancelled and the existing state is retained Step 3: Navigation proceeds without an implicit confirmation of pending edits Step 4: The browser shows its native exit warning on both paths Step 5: The original tab and project remain open
  TC-311 Step 1: An in-app confirmation offers Cancel and Leave with 「Generation is still in progress. You can reopen this project from My Projects to continue.」 unless a dedicated generation message applies Step 2: Navigation is cancelled and the existing state is retained Step 3: Navigation proceeds without an implicit confirmation of pending edits Step 4: The browser shows its native exit warning on both paths Step 5: The original tab and project remain open
  TC-312 Step 1: No leave confirmation interrupts navigation Step 2: No unsaved-change browser warning appears
- R-406 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12484-6196] Loading projects
  TC-313 Step 1: Only the icon and 「Loading Project...」 appear during loading without a progress bar Step 2: The latest generated stage is restored without a generation progress bar
  TC-314 Step 1: Only the icon and 「Loading Project...」 appear during loading without a progress bar Step 2: The existing generation progress resumes directly with no duplicate job
- R-407 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12758-82995] Preview and thumbnail fit
  TC-315 Step 1: The frame follows the media aspect ratio without gray padding Step 2: The preview keeps a 16:9 frame with gray padding around the fitted media
  TC-316 Step 1: The frame follows the media aspect ratio without gray padding Step 2: The preview keeps a 16:9 frame with gray padding around the fitted media
  TC-317 Step 1: The image fills the card using cover without side strips Step 2: Contain shows the complete thumbnail without cropping
- R-408 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15974-13580] Subtitle position
  TC-318 Step 1: Both ratios place the bottom at approximately 7% of video height above the bottom edge Step 2: The gap is approximately 18% of video height Step 3: The lower anchor remains steady and the second line extends upward
  TC-319 Step 1: Both ratios place the bottom at approximately 7% of video height above the bottom edge Step 2: The gap is approximately 18% of video height Step 3: The lower anchor remains steady and the second line extends upward
- R-409 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12948-135553] Launcher and Agent
  TC-320 Step 1: It returns home without a ripple effect Step 2: It is a button without a destination URL on hover Step 3: An empty Mini Drama room opens
- R-410 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=14937-11355] Character and scene controls
  TC-321 Step 1: No delete action is offered for the generated character Step 2: The role name is read-only Step 3: There is no separate Inspirations feature in the creation window
  TC-322 Step 1: There is no action to clear the assignment back to automatic generation Step 2: The new selection replaces the first without returning to the empty state
- R-412 [Review https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18049] Storyboard controls
  TC-323 Step 1: Export is absent at this stage Step 2: There is no added duration mismatch warning Step 3: 「At least N credits per request」 uses a numeric N and secondary text inside the lower left of the input without a credit icon
- R-413 [Review https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=64-1808] Prompt height
  TC-324 Step 1: The initial height accommodates four lines Step 2: The input grows smoothly to fit up to eight lines Step 3: The visible height remains capped at eight lines Step 4: The input returns to four-line height without losing the prompt
  TC-325 Step 1: The initial height accommodates four lines Step 2: The input grows smoothly to fit up to eight lines Step 3: The visible height remains capped at eight lines Step 4: The input returns to four-line height without losing the prompt
  TC-326 Step 1: The initial height accommodates four lines Step 2: The input grows smoothly to fit up to eight lines Step 3: The visible height remains capped at eight lines Step 4: The input returns to four-line height without losing the prompt
- R-414 [Review https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=64-1805] Prompt width and motion
  TC-327 Step 1: The border animation is visible Step 2: The border animation disappears Step 3: Generate becomes enabled with its gradient animation Step 4: Width follows 55% of screen width with a 60% maximum Step 5: The input shrinks to preserve 60px padding from the panel
- R-415 [Review https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=1078-274379] Video Production RWD
  TC-328 Step 1: Preview is 710×399 with a 470-wide progress bar and 199×145 cards at 16 spacing Step 2: Preview is 612×344 and progress bar width is 312 Step 3: Cards are 150×122 with spacing 20 and the arrow size is 50 Step 4: Controls scale without clipping and the 32 and 24 fixed vertical gaps remain unchanged
  TC-329 Step 1: Preview is 710×399 with a 470-wide progress bar and 199×145 cards at 16 spacing Step 2: Preview is 426×240 and progress bar width is 66 Step 3: Cards are 150×122 with spacing 24 and the arrow size is 60 Step 4: Controls scale without clipping and the 32 and 24 fixed vertical gaps remain unchanged
