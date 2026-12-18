# Import scope
See [companion coverage](companion-coverage.csv) for every rule assigned elsewhere and [feature-wide context](feature-catalog.md) for cross-suite decisions. Numbers outside this suite are source row IDs. The original snapshot is supplemented by MyEdit PM decisions through 2026-12-17. Dated PM rules supersede older mock data. Coverage is a mapping only.

# AI Mini Drama — requirements (web)
Spec: AI Mini Drama - PM Figma 12399-124100.md (PM Figma Spec page, read 2026-11-30); Knowledge Center myedit/features/ai-mini-drama.md (ready_for_rd, 2026-11-27)

Source tags: `PM:<section>` = the Figma Spec page section; `KC …` = the Knowledge Center Spec (or a derived page, marked observed); `KB: KP-…` = product domain knowledge. A rule only the Knowledge Center states is kept (user, 2026-11-30) and its rows say 「KC only」.

## Submit and project creation
- R-030 [PM:2-3_Submit Request] Send shows the transition screen 「Crafting your Story Outline ...」.
- R-031 [PM: MyEdit AI Mini Drama 2026-12-17 review] Before Outline generation completes the project uses YYYYMMDD. Completion sets the generated Title. Resolve duplicate names using -1, -2. Later edits of either name are independent.
- R-032 [PM:2-3_Error Handling #2] When the outline fails to generate, the user stays on Landing and sees 「Unable to Create Your Story Outline」 / 「Something went wrong while creating your story outline. Please try again.」 / Got it.
- R-033 [PM:2-3_Error Handling #3] A prompt asking for an unsupported aspect ratio, resolution or model, a script language outside English, Traditional Chinese, Japanese, Korean, German, French, Spanish, or for a next episode keeps the user on Landing with 「Request Not Supported」 / 「We detected that your prompt includes a request that isn't supported yet. Please revise or remove it from your prompt.」 / Got it.
- R-034 [PM:2-3_Error Handling #1 (10/29-3)] Leaving the room while the outline is being created asks 「Do you want to leave the room?」 / 「Your story outline is still being created. If you leave now, your project may not be saved.」 / Cancel · Leave.

## Story Outline
- R-035 [PM:3-1] After generation Story Outline shows the generated Title and Outline, both editable; the Outline takes several lines (Enter inserts a line break).

## Continue to Characters & Scenes
- R-047 [PM:3-2_Error Handling #3] An outline needing more than 90 seconds is blocked with 「Adjust Your Outline」 / 「Your story is too long. The longest drama is 90 seconds, so try shortening your outline.」 / Got it.
- R-050 [PM:3-2_Error Handling #4-1 (11/05)] With 30s selected and a story needing about 15 seconds, the user sees 「Adjust Your Outline」 / 「Your story is too short. The shortest drama is 30 seconds, so try adding more to your outline.」 / Got it, with no duration option.
- R-051 [PM:3-2_Error Handling #6 (11/05)] An outline with no character is blocked with 「No Characters Found」 / 「We couldn't find any characters in your outline. Please add at least one character and try again.」 / Got it.
- R-054 [PM:3-2_Error Handling #5 (10/29-3)] Leaving while characters and scenes are being created asks 「Do you want to leave the room?」 / 「Your characters and scenes are still being created. You can come back to this project from My Projects.」 / Cancel · Leave; the project can be reopened from My Projects.

## Create Character
- R-069 [PM:4-4; KC Input Format] One reference image (JPG, PNG, WebP, up to 50 MB and 16384 × 16384) is added by click or drag-and-drop and removed with the Delete icon.
- R-070 [PM:4-4_Error Handling #1] Dropping or picking more than one file uploads the first only.
- R-074 [PM:4-4 note box (11/13); KC 4-4] Generate closes the window; from Preset Characters the popup switches to My Characters, from All / My Characters it stays; the generating card is first, reads 「Generating character...」 and cannot be selected.
- R-075 [PM:4-4 (9/15)] While a character generates, Create Character is disabled, but the user can do other things and go to the next step; the generating card survives a tab switch or closing and reopening the popup.
- R-076 [PM:4-4 note box (11/05); KC 4-4] If the user stays on All / My Characters, the new character is selected for the card that opened the popup when it finishes; not if the user moved to Preset Characters.
- R-077 [PM:4-4_Error Handling (11/26); KC #11, #de10e9f7f5ba] A celebrity in the reference image or description (e.g. 「looks like <celebrity>」) blocks Generate before it starts: no credits, the window stays open with every input, and 「Unable to Create This Character」 / 「We detected that this character may resemble a celebrity. Please update the reference image or description before generating.」 / Got it shows.
- R-078 [PM:4-4_Error Handling #6; KC #12] A failed character (incl. moderation 4002) shows 「Unable to Create This Character」 / 「We couldn't complete the generation because the submitted content may violate our Terms of Service. The credits have been refunded. Revise your input and try again.」 / Got it at once, removes the card from My Characters and refunds the credits; the window does not reopen.

## Scenes and Create Scene
- R-080 [PM:5-1, 5-6 note boxes (11/13); KC #6b8a73b690b2] Choosing scenes is optional: unchosen scenes do not block Generate Storyboard and are generated in the background then.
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
- R-105 [PM:6-3 (11/05)] Each Regenerate Storyboard adds a version for every scene; the one Version selector in the Story Preview header (Version 1 / 2 …) appears only with two or more versions, the newest selected and highlighted; the list only grows.
- R-107 [KC #16; PM:6-1 (10/28)] A failed scene image shows the previous successful version when one exists, else a Failed card (Theme and Summary kept) whose hover tooltip says why and that credits were refunded; clicking it opens that scene's Edit popup; Story Preview plays that scene black and silent when it never succeeded. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Edit scene popup (Storyboard)
- R-115 [PM:6-2_Error Handling #6] Sending Edit with AI after typing in Summary or Script shows 「Your Edits May Change」 / 「You've typed changes in the [Summary / Script]. If Edit with AI rewrites it, your typed text may be replaced with the AI's version. Do you want to continue?」 / Cancel · Continue; Cancel keeps the typed text and runs nothing.
- R-116 [KC AI Mini Drama, 2026-12-08 revision] A request to add a character follows the usual AI rewrite. The scene may include an extra such as a passerby; no Can’t Add Characters warning appears and the project character roster does not change. This also applies in Step 4.
- R-117 [PM:6-2_Error Handling #8] Asking Edit with AI to restore a previous version changes nothing and shows 「Restore Not Supported」 / 「We detected that your request asks to restore a previous version, which isn't supported at this step. Please revise or remove it from your request.」 / Got it, keeping the instruction.
- R-118 [PM:6-2_Error Handling #4; KC #20] An Edit with AI request that cannot be applied keeps Theme, Summary and Script as they were, shows 「Invalid request」 / 「We couldn't apply that change. Try describing it differently.」, re-enables send and refunds.
- R-119 [PM:6-2] Regenerate photo stays disabled until Summary or Script changes; a scene already regenerated by Regenerate Storyboard keeps it disabled; a failed scene keeps it enabled.
- R-120 [PM:6-2] Regenerate photo regenerates this scene's image and every scene's voice-over (other scenes' text and images unchanged, no new version); meanwhile the preview shows 「Generating your image...」, Confirm, Cancel, X, Regenerate photo and Edit with AI send are disabled and Summary / Script are not editable.
- R-121 [KC AI Mini Drama, 2026-12-08 revision] Successful Regenerate photo applies the new image and synchronized Summary and Script, disables Regenerate photo until another edit, and removes the Refine reminder upon Confirm. Cancel or X retains the applied result and discards only subsequent unsynchronized manual changes.
- R-123 [PM:6-2_Error Handling #5] A failed Regenerate photo shows 「Generation Unsuccessful」 / 「We couldn't complete the generation because the submitted content may violate our Terms of Service. The credits have been refunded. Revise your input and try again.」 / Got it, keeps the previous image, refunds and re-enables Confirm, Cancel and Regenerate photo.

## Regenerate Storyboard
- R-126 [PM: MyEdit AI Mini Drama 2026-12-17 review] Regenerate Storyboard is available even without changes and is disabled during the run. Cost is shown on the confirmation CTA only. Confirmed regeneration incurs credits even without edits.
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
- R-145 [PM:6-4_Error Handling #3] When every clip fails the user stays on Storyboard with 「Unable to Generate Your Video」 / 「Something went wrong while generating your video. Your credits have been refunded. Please try again.」 / Got it. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-211 [PM:6-4 (11/18); REQ-004 exclusion] A failed image in the selected version disables Generate Video, while a voice-over-only failure does not. — NOT TESTABLE: both server-failure-state branches are excluded by the user (REQ-004).

## Video Production
- R-150 [PM:7-1 (11/16)] A failed clip shows a Failed placeholder and plays black for its length; a notice under the player reads 「Some parts of your video couldn't be generated. Click Retry to generate them again.」 with 「Retry ⓒ N」 (no confirmation); a subtitle-only failure redoes subtitles only. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Edit Scene and Regenerate All Videos
- R-160 [KC AI Mini Drama, 2026-12-08 revision] Regenerate All Videos creates a new also-selected version for a failed clip, retains its preceding video and marks failure. Retry writes only to that new version; the older version can still be selected and keeps its content.
- R-161 [PM:7-3] Regenerate All Videos is always enabled except while it runs.
- R-162 [PM:7-3_Error Handling #1] It is the only confirmation: 「Regenerate All Videos?」 with its message, Select all, per-part checkboxes and 「Regenerate N Parts」; Cancel keeps everything.
- R-163 [PM:7-3] Each clip gets a version selector once it has two versions, the new one selected; clips may use different versions; the selector works during regeneration and a user-chosen version stays after it finishes.
- R-164 [PM:7-3] While a selected version is generating the clip shows a generating card and the player and Export Video are disabled with 「Some scenes are still generating. Switch them all to an earlier version to preview.」 / 「… to export.」 tooltips; switching all clips to finished versions re-enables them; no clip can be edited until the run ends.
- R-165 [PM:7-3_Error Handling #4] Leaving while it runs asks 「Do you want to leave the room?」 / 「Your videos are still being regenerated. You can come back to this project from My Projects.」 / Cancel · Leave.

## My Projects
- R-178 [KC 9 (11/27, #f371d1993cd7)] When the first scene image or part video failed, the thumbnail uses the first successful one in order; all failed shows the default thumbnail. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-179 [KC AI Mini Drama, 2026-12-08 revision] An unfinished-generation card shows 「Generation unfinished」 and 「Open this project to continue generating.」 directly on the thumbnail. An idle Step 1 card has neither label. The status updates on refresh or re-entry, propagates across tabs in the same browser in about one to two seconds, and has no cross-device polling.

## Cloud storage
- R-182 [PM:10. Cloud Storage; KC #44] With not enough cloud space for the action, Send, Continue to Characters & Scenes, Create Character / Scene, Generate Storyboard, Edit with AI, Regenerate photo, Refine with AI, Regenerate Storyboard, Generate Video (checked before its confirmation), Generate Video In New Project and Regenerate video / All Videos are blocked: no generation, no credits, no Generate Anyway; 「You've reached your cloud storage limit.」 with Cancel · Upgrade (Manage for a Pro user).
- R-185 [PM:10; KC #44] Export Video, switching versions, previewing and choosing preset or existing characters and scenes still work with full storage.
- R-209 [KC Error Handle #44 (#071192197b37)] With cloud storage full, Open in Editor cannot save a new Video Editor project and the blocked action charges no credits.

## Credits
- R-186 [KB: KP-043; KC Pricing] Every charged action (Create Character / Scene, Generate Storyboard, Regenerate photo, Edit with AI, Refine with AI, Regenerate Storyboard, Generate Video, Regenerate video / All Videos, Generate Video In New Project) charges the credits its button showed (plus N when Additional Generation Needed was accepted).
- R-187 [PM:0-1; KC Pricing] Send, editing the outline and Continue to Characters & Scenes charge nothing.
- R-188 [KC Pricing 失敗退點] Failed items are refunded: a failed character, scene, storyboard image, Edit with AI, regeneration, clip (only the failed clips) and voice-over / subtitles.

## Notification email
- R-193 [PM:95; KC Output Format] When some videos fail, the email 「Your AI Mini Drama is partially complete」 arrives, pointing to My Projects › AI Mini Drama. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-195 [PM:95 (10/27) vs PM:6-4_Error Handling #3 and KC #37] When every video fails, an email is sent (Figma 95, 10/27 note: the newest); Q-1. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Product rules
- R-196 [KB: KP-025, KP-026] A leave dialog does what was chosen: Cancel keeps the room as it was, Leave goes where the user asked.

## Open questions
- Q-2 Closing the page while something generates: KC Q4 remains pending RD confirmation. Assumption: by user direction (2026-12-01, REQ-014), generation continues on the server after leaving. TC-103 requires an independently timestamped signal while the project room is closed; reopening verifies the result separately. The custom app dialog is checked on in-app navigation. R-034, R-054, R-095, R-131, [companion entry 92](companion-coverage.csv), R-165 (TC-028, TC-113, TC-103).
- Q-4 Scene Filter and Create Scene tags: Figma 5-5 draws Space, Time, Weather, Season, Era with no options; KC says the options come from the CMS and the fields are still TBD. Assumption: the five fields; options as the CMS has them. [companion entry 66](companion-coverage.csv), [companion entry 67](companion-coverage.csv) No row: Scene tags require the Create Scene flow, covered by main TC-214 outside this subset.
- Q-7 Cloud almost-full threshold for Studio Pro: Figma 10 gives 300 MB (Free) and 900 MB (Creator / Audio Pro) and leaves Studio Pro empty; KC says 300 MB non-Pro, 900 MB Pro. Assumption: Studio Pro 900 MB. [companion entry 124](companion-coverage.csv) No row: The threshold requires a nearly full account, covered by main TC-235 outside this subset.
- Q-8 Where projects open: the Knowledge Center's code-derived My Projects page says an AI Mini Drama project opens only on the computer and browser that created it; no spec states it (the 11/23 saving dialog speaks of other devices). Assumption: none, no row; asked before a cross-device row is written. [companion entry 115](companion-coverage.csv) No row: Project reopening requires a saved project on the source device, covered by main TC-228 outside this subset.


## Answered questions (user, 2026-11-30, REQ-003, REQ-004)
- Q-9 MUI languages: 「先不用ui」: no MUI section (mui.json languages: []) and no Design check; the raw-string-key spot check [companion entry 133](companion-coverage.csv) stays (「這條可以先測」).
- Server-side failures: 「這個不用做」: partial storyboard, voice-over and clip failures, all clips failing and the emails / thumbnails they cause are not tested (rows dropped, requirements not testable). Q-1 (email when all fail), Q-5 (first storyboard failing) and Q-6 (voice-over failure reasons) no longer affect a row. Browser-side failures run with device-web.ts fault, moderation failures with rejected content.
- Environment: 「就是在demo」: every row runs on MyEdit demo (the tool is demo-only for now).
- Q-10 Creator Pro full-storage CTA: Manage per KC #44 and PM #071192197b37, explicitly selected by the user on 2026-12-01 (REQ-014). R-182 (TC-144).

## Knowledge Center rules (standing input 7, 2026-11-30)
The Knowledge Center Spec myedit/features/ai-mini-drama.md (ready_for_rd, updated 2026-11-27 by Christine Lin) was compared with the Figma page section by section. Rules it states that the Figma page (text and note boxes, figma-note-boxes.md) lacks or states older were added and tagged KC: [companion entry 28](companion-coverage.csv), [companion entry 30](companion-coverage.csv), [companion entry 34](companion-coverage.csv), [companion entry 41](companion-coverage.csv), [companion entry 59](companion-coverage.csv), R-093, R-096, [companion entry 71](companion-coverage.csv), R-135, [companion entry 100](companion-coverage.csv), [companion entry 104](companion-coverage.csv), [companion entry 116](companion-coverage.csv), R-178, R-179, R-188, [companion entry 125](companion-coverage.csv), [companion entry 126](companion-coverage.csv). (Duration / aspect / language defaults, the empty-card library and Create Character behaviour were first taken as KC-only; the note boxes read later state them too.) Where both state a rule, the newer one is used: KC 11/27 Retry button in the Edit popup over Figma 6-2's text-only notice (R-135); KC 11/27 Processing thumbnail over Figma 9's 「no Generating state」 (R-179). Not testable on the page and left out: STT / TTS unit pricing (KC #b2a012506094), Age-to-years mapping sent to the engine (KC #6b442bf03bec), costume photos stored per user (KC 11/18), CMS upload rules (Figma 91).

## Added 2026-11-30 — coverage passes and standing inputs

### Domain rules
- Cited above: KP-007, KP-008 ([companion entry 132](companion-coverage.csv)); KP-012, KP-014, KP-016, KP-070 ([companion entry 131](companion-coverage.csv)); KP-025, KP-026 (R-196); KP-031, KP-068 ([companion entry 130](companion-coverage.csv)); KP-040 ([companion entry 127](companion-coverage.csv)); KP-043 (R-186); KP-061, KP-062 ([companion entry 133](companion-coverage.csv)); KP-071 ([companion entry 2](companion-coverage.csv)); KP-074 ([companion entry 5](companion-coverage.csv)).
- Already covered by spec requirements: KP-002, KP-006 ([companion entry 60](companion-coverage.csv), [companion entry 61](companion-coverage.csv), [companion entry 62](companion-coverage.csv), R-088: each upload limit is blocked with a dialog); KP-003 ([companion entry 22](companion-coverage.csv): the spec rules out a visible limit, so only enforcement is checked); KP-001 ([companion entry 28](companion-coverage.csv)); KP-010 (R-032, R-118: the page and input stay after a failure); KP-011 (R-120, [companion entry 82](companion-coverage.csv): inputs locked while a job runs); KP-019, KP-023 ([companion entry 95](companion-coverage.csv), [companion entry 73](companion-coverage.csv)); KP-022 ([companion entry 107](companion-coverage.csv)); KP-024 ([companion entry 35](companion-coverage.csv), [companion entry 98](companion-coverage.csv)); KP-027 ([companion entry 85](companion-coverage.csv): no dialog without changes); KP-029 ([companion entry 8](companion-coverage.csv)); KP-030 ([companion entry 16](companion-coverage.csv)); KP-035 ([companion entry 118](companion-coverage.csv)); KP-036, KP-066, KP-067 (R-182); KP-039, KP-041 ([companion entry 125](companion-coverage.csv)); KP-042 ([companion entry 126](companion-coverage.csv): no trial at all); KP-044, KP-049 ([companion entry 1](companion-coverage.csv), [companion entry 4](companion-coverage.csv)); KP-048 ([companion entry 99](companion-coverage.csv): the new tab shows progress); KP-034 ([companion entry 120](companion-coverage.csv)).
- n/a: KP-004, KP-005 (no number fields or steppers); KP-009 (no user cancel of a job); KP-013, KP-069 (orientation: reference images only feed generation; kept for a later run note); KP-015 (no audio switch); KP-017 (export twice is in [companion entry 131](companion-coverage.csv)'s row); KP-018, KP-020, KP-021 (no canvas objects; text fields only); KP-028, KP-052 (PC only at 1440 × 900; narrow layout not specified); KP-032, KP-033, KP-037 (no My Library save in this tool); KP-045, KP-046, KP-047, KP-051, KP-058, KP-059 (menus of the site shell, not this tool); KP-050, KP-053, KP-056 (general UI checks, left to the design check); KP-054, KP-055, KP-057 (AI Mini Drama is not a Light Mode tool, KC derived-ai-mini-drama-tool-registration.md); KP-060 (timecodes stay under 90 s); KP-063 (no MUI section for now, REQ-003); KP-064 (Chrome only; Safari is blocked by [companion entry 3](companion-coverage.csv)); KP-072, KP-073, KP-075 (launch checks for production, the tool is demo-only for now).

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-070 | the files after the first are dropped silently | the count stays 1/1 | n/a (companion source rows 057) |
| R-078 | credits refunded; the window does not reopen | the balance and the popup after Got it | TC-063 |
| R-087 | files past the limit are ignored silently | the counter 5/5 | n/a (companion source rows 068) |
| R-088 | valid files of the same pick still upload | the counter after the dialogs | TC-069 |
| R-089 | credits refunded; Create re-enabled | the balance and the button | TC-072 |
| R-090 | no pre-generation check for scenes | generation starts | TC-071 |
| R-123 | credits refunded; previous image kept | the balance and the preview | TC-098 |
| R-134 | hand edits kept; no new version | the Summary and the version selector after Retry | n/a (server-side failure, not tested: REQ-004) |
| R-188 | only the failed parts are refunded | the balance after each failure row | TC-063, TC-072, TC-096, TC-098, TC-102, TC-126 |
| R-195 | email also when all fail (Q-1) | the mailbox | n/a (server-side failure, not tested: REQ-004) |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-182 | Free: Upgrade | n/a (companion source rows 143) |
| R-182 | Pro: Manage | n/a (companion source rows 144) |
| R-033 | unsupported setting / language / next episode | TC-025, TC-026 |

### Job states

| Job | Running | Done | Failed | Partial | Left mid-way |
|---|---|---|---|---|---|
| Outline | TC-023 | TC-023 (companion source rows 029) | TC-027 | n/a (all or nothing) | TC-028 |
| Characters & Scenes | n/a (companion source rows 037) | n/a (companion source rows 047) | n/a (companion source rows 045, 158) | n/a | TC-208 |
| Create Character | TC-059 | TC-059, TC-060 | TC-063 | n/a | n/a (runs on in the popup) |
| Create Scene | TC-070 | TC-070 | TC-072 | n/a | n/a |
| Generate Storyboard | TC-074 | n/a (companion source rows 078) | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | TC-076 |
| Regenerate Storyboard | TC-101 | TC-101 | TC-102 | n/a (server-side failure, not tested: REQ-004) | TC-103 |
| Generate Video | n/a (companion source rows 111) | n/a (companion source rows 115, 116) | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | n/a (companion source rows 113) |
| Regenerate All Videos | TC-125 | TC-125, TC-163 | TC-126 | TC-126 | TC-127 |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (user, 2026-11-30: test cases from the Figma spec, Knowledge Center for unknowns) | all |
| REQ-003 (user, 2026-11-30: no MUI or Design check for now, run on demo) | See companion coverage |
| REQ-005 (user, 2026-11-30: check the Landing default video settings in one row) | See companion coverage |
| REQ-004 (user, 2026-11-30: keep the raw-key spot check, drop server-side failures, test browser-side and moderation failures) | R-032 |
| REQ-002 (user, 2026-11-30: add what the Knowledge Center states and the spec lacks) | R-093, R-179 |
| REQ-007 (user, 2026-11-30: apply the verified findings of the independent check) | R-204, R-205, R-207, R-208 |
| REQ-006 (user, 2026-11-30: the Figma note boxes missed by the first read, every section) | R-121 |
| REQ-012 (user, 2026-12-01: revise S1 cases without execution) | R-030, R-031, R-035, R-187, R-033, R-032, R-034, R-196, R-074, R-075, R-076, R-186, R-077, R-078, R-188, R-088, R-086, R-205, R-090, R-089, R-091, R-092, R-093, R-080, R-208, R-094, R-139, R-095, R-115, R-116, R-117, R-118, R-120, R-121, R-123, R-119, R-126, R-127, R-207, R-128, R-129, R-105, R-130, R-131, R-137, R-138, R-161, R-162, R-163, R-164, R-160, R-165, R-179, R-182, R-185, R-209 |
| REQ-013 (user, 2026-12-01: S1 fixtures, independent outcomes and evidence checkpoints) | R-033, R-076, R-075, R-088, R-091, R-120, R-121, R-186, R-130, R-119, R-188, R-131, R-196, R-137, R-139, R-162, R-163, R-164, R-161, R-182, R-185, R-209 |
| REQ-014 (user, 2026-12-01: Creator Pro Manage; Q4 interim server-side continuation) | R-182, R-131, R-165 |
| REQ-015 (user, 2026-12-01: complete actionable S1 design gaps) | R-030, R-031, R-035, R-187, R-074, R-075, R-076, R-186, R-088, R-091, R-094, R-139, R-118, R-188, R-120, R-121, R-130, R-119, R-137, R-160, R-182, R-185 |
| REQ-016 (user, 2026-12-01: bind existing Demo fixtures using read-only inventory) | R-030, R-031, R-035, R-187, R-074, R-075, R-076, R-186, R-088, R-091, R-094, R-139, R-118, R-188, R-120, R-121, R-130, R-119, R-137, R-160, R-182, R-185 |
| REQ-017 (user, 2026-12-01: verify mobile cannot enter the tool and exclude Mac Safari) | See companion coverage |
| REQ-018 (user, 2026-12-01: self-prepare one outside subset (112) project at execution time) | See companion coverage |
| REQ-019 (user, 2026-12-01: prepare S1 fixtures during authorized execution) | R-030, R-031, R-035, R-187, R-034, R-196, R-074, R-075, R-076, R-186, R-088, R-086, R-205, R-090, R-091, R-092, R-093, R-080, R-208, R-094, R-139, R-095, R-115, R-116, R-117, R-118, R-188, R-120, R-121, R-123, R-119, R-126, R-127, R-207, R-128, R-129, R-105, R-130, R-131, R-137, R-138, R-161, R-162, R-163, R-164, R-160, R-165, R-179, R-182, R-185, R-209 |
| REQ-020 (user, 2026-12-01: only require Demo Pricing listing presence; nine S1 cases assigned to user) | See companion coverage |


## Navigation covered here

- R-503 [DS: flow arrow 12437-25692-3 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-25692] Send → Story Outline. Show the generated Title and Outline. Walked by: TC-023.

- R-508 [DS: flow arrow 12601-285930-8 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12601-285930] Characters & Scenes → Storyboard. Start generation with eligible assignments. Walked by: TC-074.

## Navigation assigned to other suites

Use the companion table for these transitions. They are not credited to this suite.

[DS: flow arrow 12405-53918-1 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12405-53918] Video Tools → Landing. Open the Mini Drama room. See main TC-201.

[DS: flow arrow 12410-10414-2 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12410-10414] Template detail → Landing. Apply the selected template and settings. See main TC-202.

[DS: flow arrow 12487-131672-4 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Outline → Previous confirmation. Ask before returning immediately after generation. See main TC-206.

[DS: flow arrow 12487-131672-5 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Confirmation → Cancel. Stay on Outline. See main TC-206.

[DS: flow arrow 12487-131672-6 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Confirmation → Continue. Restore the Landing prompt and settings. See main TC-206.

[DS: flow arrow 12437-106384-7 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-106384] Outline → Characters & Scenes. Load role and scene assignment. See main TC-207.

[DS: flow arrow 12640-18066-9 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18066] Storyboard → Video confirmation. Show the current estimate. See main TC-222.

[DS: flow arrow 12713-68417-10 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12713-68417] Video confirmation → Cancel. Stay on Storyboard without generation. See main TC-222.

[DS: flow arrow 12640-18066-11 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18066] Video confirmation → Video Production. Start the video job. See main TC-222.

[DS: flow arrow 12664-18368-12 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12664-18368] Video Production → Storyboard. Keep generated videos and settings on Previous. See main TC-223.

[DS: flow arrow 12665-37740-13 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12665-37740] Storyboard → Video Production via Next. Restore the same timeline and videos. See main TC-223.

[DS: flow arrow 12827-30994-14 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12827-30994] Storyboard → child Video Production. Open a new project in a new tab. See main TC-223.

[DS: flow arrow 12718-73103-15 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12718-73103] Storyboard → Characters & Scenes. Keep the storyboard and assignments. See main TC-227.

[DS: flow arrow 12718-82471-16 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12718-82471] Characters & Scenes → locked Outline. Return to the retained Outline after Storyboard. See main TC-227.

[DS: flow arrow 15793-13138-17 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15793-13138] Characters & Scenes → editable Outline. Before Storyboard return directly without confirmation. See main TC-227.

[DS: flow arrow 14905-11525-18 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=14905-11525] Unchanged Outline → Characters & Scenes. Keep previous selections. See main TC-227.

[DS: flow arrow 14905-11525-19 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=14905-11525] Changed Outline → Characters & Scenes. Reset assignments without deleting owned assets. See main TC-227.

[DS: flow arrow 12437-78010-20 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-78010] Video Production → Video Editor. Open separate clips and editable subtitles in a new tab. See main TC-226.

[DS: flow arrow 12484-6196-21 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12484-6196] My Projects → last generated stage. Restore saved state for each generated stage. See main TC-230.

## Web evidence matrix

Only TC-prefixed entries are local assertions. Other suite references identify the owner. A coverage gap means the table has no separate assertion and is not evidence of a pass. Web behavior is grouped by specified failure type rather than assuming mobile error codes.

### Exit × stage

| Stage | Logo | Top menu | Refresh / close tab | Previous or popup exit |
|---|---|---|---|---|
| Unsent Landing | Other suite: main 312 | Other suite: main 312 | Other suite: main 312 | Other suite: main 203: cancel replace |
| Creating Outline | TC-028: cancel / leave main 311 | Other suite: main 311 | Other suite: main 311 | n/a: no popup |
| Editable Outline | Other suite: main 310: unsaved | Other suite: main 310: unsaved | Other suite: main 310: unsaved | Other suite: main 206: cancel / continue |
| Calculating characters and scenes | TC-208: leave and reopen main 311 | Other suite: main 311 | Other suite: main 311 | n/a: loading |
| Assignments before Storyboard | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | Other suite: main 227: direct return |
| Character or scene creation | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | TC-061: background character |
| Creating Storyboard | TC-076: cancel main 311: leave | Other suite: main 311 | Other suite: main 311 | n/a: loading |
| Storyboard saved | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | Other suite: main 230: reopen only | Other suite: main 227: review assignments |
| Storyboard edit draft | Other suite: main 310 | Other suite: main 310 | Other suite: main 310 | Other suite: main 218: cancel / discard |
| Photo, video or AI update | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | Other suite: main 218 main 224: disabled during generation |
| Batch storyboard regeneration | TC-103: leave and reopen | Other suite: main 311 | Other suite: main 311 | n/a: job in progress |
| Video generation | Other suite: main 222: leave and reopen main 311 | Other suite: main 311 | Other suite: main 311 | n/a: generating |
| Video Production saved | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | Other suite: main 230: reopen only | Other suite: main 223: Previous / Next |
| Video edit draft | Other suite: main 310 | Other suite: main 310 | Other suite: main 310 | Other suite: main 224: cancel / X |
| Batch video regeneration | TC-127: confirmation main 311: leave | Other suite: main 311 | Other suite: main 311 | n/a: job in progress |
| Storyboard Retry | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | n/a: running |
| Video Production Retry | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | n/a: job in progress |
| Partial Storyboard failure | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) |
| Autosave in progress | Other suite: main 228: leave to Home | Other suite: main 228: cancel | n/a (coverage gap: no dedicated assertion) | n/a: cloud state |
| Export in progress | Other suite: main 312 | Other suite: main 312 | Other suite: main 312 | n/a: download |

### Error classes

| Job | Invalid input or moderation | Service failure or partial output | Storage or balance | Recovery or charge check |
|---|---|---|---|---|
| Send / Outline | TC-025 TC-026 | TC-027 | Other suite: main 232 | TC-027: prompt retained main 232: no debit |
| Continue / duration adjustment | main 206 TC-208 | TC-208 | TC-166 | TC-208: original Outline |
| Create Character | main 212: file TC-062: celebrity TC-063: moderation (4002) | TC-063: failure card | Other suite: main 233 | TC-062: no charge TC-063: refund |
| Create Scene | TC-069: mixed uploads TC-071: celebrity control | TC-072 | n/a (coverage gap: no dedicated assertion) | TC-072: refund |
| Generate Storyboard | TC-073: required roles | n/a: initial server failure excluded by REQ-004 | TC-166 main 238 | TC-075: surcharge cancel main 238: no debit |
| Story Preview | n/a: playback | Other suite: main 217: playback | n/a: playback | n/a (coverage gap: no dedicated assertion) |
| Edit with AI | TC-093 TC-094 TC-095 | TC-096 | n/a (coverage gap: no dedicated assertion) | TC-096: fields and ledger |
| Regenerate photo | n/a (coverage gap: no dedicated assertion) | TC-098 | n/a (coverage gap: no dedicated assertion) | TC-098: refund TC-108: cancel |
| Regenerate Storyboard | n/a (coverage gap: no dedicated assertion) | TC-102: partial | n/a (coverage gap: no dedicated assertion) | TC-102: refund TC-164: cancel |
| Generate Video | Other suite: main 301: model limit | n/a: server failure excluded by REQ-004 | TC-145 | Other suite: main 301: no debit main 305: separate image fees |
| New project video | Other suite: main 302: model limit | n/a (coverage gap: no dedicated assertion) | TC-166 | Other suite: main 302: no debit |
| Regenerate clip | Other suite: main 303: model limit | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | main 303: no debit TC-164: cancel |
| Regenerate All Videos | Other suite: main 304: model limit | TC-126: partial | TC-166 | TC-126: refund / retry TC-164: cancel |
| Save project | n/a: automatic | Other suite: main 229: failed save icon | Other suite: main 229 | n/a (coverage gap: no dedicated assertion) |
| Export / Editor | n/a: completed result | n/a (coverage gap: no dedicated assertion) | TC-146 | TC-146: export available / Editor blocked |
## Manual only
Manual cases only. Human execution only.
- R-308 [Casebook: TC-ME-MINIDRAMA-08-CONTINUE-TO-CHARACTERS-AND-SCENES-2] Journey checks for Continue to Characters & Scenes.
  [TC-042] 「Adjust Your Outline」 / 「Your story is too long. The longest drama is 90 seconds, so try shortening your outline.」 / Got it shows [TC-042] No duration option is offered [TC-043] 「Adjust Your Outline」 / 「Your story is too short. The shortest drama is 30 seconds, so try adding more to your outline.」 / Got it shows [TC-043] No duration option is offered [TC-044] 「No Characters Found」 / 「We couldn't find any characters in your outline. Please add at least one character and try again.」 / Got it shows [TC-044] Story Outline stays with the outline unchanged [TC-046] Step 2: 「Do you want to leave the room?」 / 「Your characters and scenes are still being created. You can come back to this project from My Projects.」 / Cancel · Leave [TC-046] Step 4: the project opens with its characters and scenes
