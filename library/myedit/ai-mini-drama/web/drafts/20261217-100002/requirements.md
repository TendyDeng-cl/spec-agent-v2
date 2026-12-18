# Import scope
See [companion coverage](companion-coverage.csv) for every rule assigned elsewhere and [feature-wide context](feature-catalog.md) for cross-suite decisions. Numbers outside this suite are source row IDs. The original snapshot is supplemented by MyEdit PM decisions through 2026-12-17. Dated PM rules supersede older mock data. Coverage is a mapping only.

# AI Mini Drama — requirements (web)
Spec: AI Mini Drama - PM Figma 12399-124100.md (PM Figma Spec page, read 2026-11-30); Knowledge Center myedit/features/ai-mini-drama.md (ready_for_rd, 2026-11-27)

Source tags: `PM:<section>` = the Figma Spec page section; `KC …` = the Knowledge Center Spec (or a derived page, marked observed); `KB: KP-…` = product domain knowledge. A rule only the Knowledge Center states is kept (user, 2026-11-30) and its rows say 「KC only」.

## Entry and availability
- R-001 [PM:1-Entrance; KC User Flow 入口] AI Mini Drama is reached from the Video Tools menu and opens the AI Mini Drama room on its Landing page.
- R-004 [PM:99-Agent Harness; KC User Flow 入口] When the user mentions Mini Drama in the MyEdit Agent, the Agent replies 「To access more controls for generating drama videos, continue in AI Mini Drama.」 with a CTA 「Open AI Mini Drama」 that opens the room in its empty state.
- R-005 [KB: KP-074] The browser tab title names AI Mini Drama.

## Generate Storyboard
- R-096 [KC #36 (PM 10/24)] When everything in the first Generate Storyboard fails, the user stays on Characters & Scenes and all credits are refunded. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Storyboard overview and Story Preview
- R-107 [KC #16; PM:6-1 (10/28)] A failed scene image shows the previous successful version when one exists, else a Failed card (Theme and Summary kept) whose hover tooltip says why and that credits were refunded; clicking it opens that scene's Edit popup; Story Preview plays that scene black and silent when it never succeeded. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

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

## Navigation between steps
- R-168 [KC AI Mini Drama, 2026-12-08 revision] Before a Storyboard exists, Previous opens Story Outline directly. If a user selected at least one character or scene, a hint near Continue says 「Editing the outline may change the characters and scenes you've set.」 Continuing without Outline edits retains assignments.
- R-169 [KC 8-3 (11/05, 11/13, #68be88a57915)] Continuing after an edited outline resets every character and scene card to empty (own characters and scenes stay in My Characters / My Scenes); an unchanged outline keeps them; a Title-only edit keeps them and only updates the Title.
- R-170 [PM:8-2 (10/16); KC 8-2] Once a storyboard exists, Characters & Scenes is view-only (Change Character / Change Scene disabled) and Story Outline is read-only with no counter or clear icon, showing 「Your story outline might reflect changes made in later steps, so it may differ from the original version.」.
- R-171 [KC 8-2] Previous on Storyboard returns to Characters & Scenes and deletes nothing.
- R-201 [KC AI Mini Drama, 2026-12-08 revision] Before a Storyboard exists, Previous opens Story Outline directly. If the user has never selected any character or scene, the outline-editing hint is absent.
- R-202 [PM:8-2 note box] On the read-only Story Outline (storyboard exists), Previous goes back to Landing with the originally entered input kept, as in 3-3.

## Saving and leaving
- R-174 [KC Output Format 專案進度] The project saves automatically through Steps 1–4 and can be found again in My Projects.

## My Projects
- R-175 [PM:9 MyProjects] A reopened project opens on the step where content was last generated; going back to an earlier step does not change it.
- R-178 [KC 9 (11/27, #f371d1993cd7)] When the first scene image or part video failed, the thumbnail uses the first successful one in order; all failed shows the default thumbnail. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Credits
- R-186 [KB: KP-043; KC Pricing] Every charged action (Create Character / Scene, Generate Storyboard, Regenerate photo, Edit with AI, Refine with AI, Regenerate Storyboard, Generate Video, Regenerate video / All Videos, Generate Video In New Project) charges the credits its button showed (plus N when Additional Generation Needed was accepted).

## Notification email
- R-193 [PM:95; KC Output Format] When some videos fail, the email 「Your AI Mini Drama is partially complete」 arrives, pointing to My Projects › AI Mini Drama. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)
- R-195 [PM:95 (10/27) vs PM:6-4_Error Handling #3 and KC #37] When every video fails, an email is sent (Figma 95, 10/27 note: the newest); Q-1. — NOT TESTABLE: a server-side failure, not tested (user, 2026-11-30, REQ-004)

## Product rules
- R-197 [KB: KP-031, KP-068] A project's Title, Outline, chosen characters and scenes and versions are still there after a reload.
- R-198 [KB: KP-012, KP-014, KP-016, KP-070] The exported MP4 is a real MP4 whose content, aspect ratio and length match the preview and the chosen duration, with audio.
- R-199 [KB: KP-007, KP-008] The Video Production percentage starts at 0, never goes back and ends with the result or a failure.

## Open questions
- Q-2 Closing the page while something generates: KC Q4 remains pending RD confirmation. Assumption: by user direction (2026-12-01, REQ-014), generation continues on the server after leaving. TC-103 requires an independently timestamped signal while the project room is closed; reopening verifies the result separately. The custom app dialog is checked on in-app navigation. [companion entry 32](companion-coverage.csv), [companion entry 52](companion-coverage.csv), [companion entry 95](companion-coverage.csv), [companion entry 131](companion-coverage.csv), R-144, [companion entry 141](companion-coverage.csv) (TC-028, TC-113, TC-103).
- Q-4 Scene Filter and Create Scene tags: Figma 5-5 draws Space, Time, Weather, Season, Era with no options; KC says the options come from the CMS and the fields are still TBD. Assumption: the five fields; options as the CMS has them. [companion entry 81](companion-coverage.csv), [companion entry 82](companion-coverage.csv) No row: Scene tags require the Create Scene flow, covered by main TC-214 outside this subset.
- Q-7 Cloud almost-full threshold for Studio Pro: Figma 10 gives 300 MB (Free) and 900 MB (Creator / Audio Pro) and leaves Studio Pro empty; KC says 300 MB non-Pro, 900 MB Pro. Assumption: Studio Pro 900 MB. [companion entry 152](companion-coverage.csv) No row: The threshold requires a nearly full account, covered by main TC-235 outside this subset.
- Q-8 Where projects open: the Knowledge Center's code-derived My Projects page says an AI Mini Drama project opens only on the computer and browser that created it; no spec states it (the 11/23 saving dialog speaks of other devices). Assumption: none, no row; asked before a cross-device row is written. [companion entry 143](companion-coverage.csv) No row: Project reopening requires a saved project on the source device, covered by main TC-228 outside this subset.


## Answered questions (user, 2026-11-30, REQ-003, REQ-004)
- Q-9 MUI languages: 「先不用ui」: no MUI section (mui.json languages: []) and no Design check; the raw-string-key spot check [companion entry 163](companion-coverage.csv) stays (「這條可以先測」).
- Server-side failures: 「這個不用做」: partial storyboard, voice-over and clip failures, all clips failing and the emails / thumbnails they cause are not tested (rows dropped, requirements not testable). Q-1 (email when all fail), Q-5 (first storyboard failing) and Q-6 (voice-over failure reasons) no longer affect a row. Browser-side failures run with device-web.ts fault, moderation failures with rejected content.
- Environment: 「就是在demo」: every row runs on MyEdit demo (the tool is demo-only for now).
- Q-10 Creator Pro full-storage CTA: Manage per KC #44 and PM #071192197b37, explicitly selected by the user on 2026-12-01 (REQ-014). [companion entry 150](companion-coverage.csv) (TC-144).

## Knowledge Center rules (standing input 7, 2026-11-30)
The Knowledge Center Spec myedit/features/ai-mini-drama.md (ready_for_rd, updated 2026-11-27 by Christine Lin) was compared with the Figma page section by section. Rules it states that the Figma page (text and note boxes, figma-note-boxes.md) lacks or states older were added and tagged KC: [companion entry 25](companion-coverage.csv), [companion entry 27](companion-coverage.csv), [companion entry 37](companion-coverage.csv), [companion entry 44](companion-coverage.csv), [companion entry 66](companion-coverage.csv), [companion entry 93](companion-coverage.csv), R-096, [companion entry 100](companion-coverage.csv), R-135, R-154, R-158, [companion entry 144](companion-coverage.csv), R-178, [companion entry 147](companion-coverage.csv), [companion entry 156](companion-coverage.csv), [companion entry 157](companion-coverage.csv), [companion entry 158](companion-coverage.csv). (Duration / aspect / language defaults, the empty-card library and Create Character behaviour were first taken as KC-only; the note boxes read later state them too.) Where both state a rule, the newer one is used: KC 11/27 Retry button in the Edit popup over Figma 6-2's text-only notice (R-135); KC 11/27 Processing thumbnail over Figma 9's 「no Generating state」 ([companion entry 147](companion-coverage.csv)). Not testable on the page and left out: STT / TTS unit pricing (KC #b2a012506094), Age-to-years mapping sent to the engine (KC #6b442bf03bec), costume photos stored per user (KC 11/18), CMS upload rules (Figma 91).

## Added 2026-11-30 — coverage passes and standing inputs

### Domain rules
- Cited above: KP-007, KP-008 (R-199); KP-012, KP-014, KP-016, KP-070 (R-198); KP-025, KP-026 ([companion entry 162](companion-coverage.csv)); KP-031, KP-068 (R-197); KP-040 ([companion entry 159](companion-coverage.csv)); KP-043 (R-186); KP-061, KP-062 ([companion entry 163](companion-coverage.csv)); KP-071 ([companion entry 1](companion-coverage.csv)); KP-074 (R-005).
- Already covered by spec requirements: KP-002, KP-006 ([companion entry 69](companion-coverage.csv), [companion entry 70](companion-coverage.csv), [companion entry 71](companion-coverage.csv), [companion entry 86](companion-coverage.csv): each upload limit is blocked with a dialog); KP-003 ([companion entry 19](companion-coverage.csv): the spec rules out a visible limit, so only enforcement is checked); KP-001 ([companion entry 25](companion-coverage.csv)); KP-010 ([companion entry 30](companion-coverage.csv), [companion entry 117](companion-coverage.csv): the page and input stay after a failure); KP-011 ([companion entry 119](companion-coverage.csv), [companion entry 112](companion-coverage.csv): inputs locked while a job runs); KP-019, KP-023 (R-148, [companion entry 102](companion-coverage.csv)); KP-022 (R-166); KP-024 ([companion entry 38](companion-coverage.csv), R-152); KP-027 ([companion entry 123](companion-coverage.csv): no dialog without changes); KP-029 ([companion entry 5](companion-coverage.csv)); KP-030 ([companion entry 13](companion-coverage.csv)); KP-035 (R-175); KP-036, KP-066, KP-067 ([companion entry 150](companion-coverage.csv)); KP-039, KP-041 ([companion entry 157](companion-coverage.csv)); KP-042 ([companion entry 158](companion-coverage.csv): no trial at all); KP-044, KP-049 (R-001, R-004); KP-048 (R-153: the new tab shows progress); KP-034 ([companion entry 146](companion-coverage.csv)).
- n/a: KP-004, KP-005 (no number fields or steppers); KP-009 (no user cancel of a job); KP-013, KP-069 (orientation: reference images only feed generation; kept for a later run note); KP-015 (no audio switch); KP-017 (export twice is in R-198's row); KP-018, KP-020, KP-021 (no canvas objects; text fields only); KP-028, KP-052 (PC only at 1440 × 900; narrow layout not specified); KP-032, KP-033, KP-037 (no My Library save in this tool); KP-045, KP-046, KP-047, KP-051, KP-058, KP-059 (menus of the site shell, not this tool); KP-050, KP-053, KP-056 (general UI checks, left to the design check); KP-054, KP-055, KP-057 (AI Mini Drama is not a Light Mode tool, KC derived-ai-mini-drama-tool-registration.md); KP-060 (timecodes stay under 90 s); KP-063 (no MUI section for now, REQ-003); KP-064 (Chrome only; Safari is blocked by [companion entry 2](companion-coverage.csv)); KP-072, KP-073, KP-075 (launch checks for production, the tool is demo-only for now).

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-134 | hand edits kept; no new version | the Summary and the version selector after Retry | n/a (server-side failure, not tested: REQ-004) |
| R-195 | email also when all fail (Q-1) | the mailbox | n/a (server-side failure, not tested: REQ-004) |

### Variants

| Requirement | Variant | Rows |
|---|---|---|

### Job states

| Job | Running | Done | Failed | Partial | Left mid-way |
|---|---|---|---|---|---|
| Outline | n/a (companion source rows 023) | n/a (companion source rows 023, 029) | n/a (companion source rows 027) | n/a (all or nothing) | n/a (companion source rows 028) |
| Characters & Scenes | n/a (companion source rows 037) | n/a (companion source rows 047) | n/a (companion source rows 045, 158) | n/a | n/a (companion source rows 046) |
| Create Character | n/a (companion source rows 059) | n/a (companion source rows 059, 060) | n/a (companion source rows 063) | n/a | n/a (runs on in the popup) |
| Create Scene | n/a (companion source rows 070) | n/a (companion source rows 070) | n/a (companion source rows 072) | n/a | n/a |
| Generate Storyboard | n/a (companion source rows 074) | n/a (companion source rows 078) | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | n/a (companion source rows 076) |
| Regenerate Storyboard | n/a (companion source rows 101) | n/a (companion source rows 101) | n/a (companion source rows 102) | n/a (server-side failure, not tested: REQ-004) | n/a (companion source rows 103) |
| Generate Video | TC-222 | TC-223 | n/a (server-side failure, not tested: REQ-004) | n/a (server-side failure, not tested: REQ-004) | TC-222 |
| Regenerate All Videos | n/a (companion source rows 125) | n/a (companion source rows 125, 163) | n/a (companion source rows 126) | n/a (companion source rows 126) | n/a (companion source rows 127) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (user, 2026-11-30: test cases from the Figma spec, Knowledge Center for unknowns) | all |
| REQ-003 (user, 2026-11-30: no MUI or Design check for now, run on demo) | See companion coverage |
| REQ-005 (user, 2026-11-30: check the Landing default video settings in one row) | See companion coverage |
| REQ-004 (user, 2026-11-30: keep the raw-key spot check, drop server-side failures, test browser-side and moderation failures) | See companion coverage |
| REQ-002 (user, 2026-11-30: add what the Knowledge Center states and the spec lacks) | R-158 |
| REQ-007 (user, 2026-11-30: apply the verified findings of the independent check) | R-201, R-202, R-203 |
| REQ-006 (user, 2026-11-30: the Figma note boxes missed by the first read, every section) | R-147, R-156 |
| REQ-012 (user, 2026-12-01: revise S1 cases without execution) | R-001, R-005, R-004, R-197, R-186, R-140, R-141, R-143, R-199, R-154, R-142, R-144, R-175, R-146, R-148, R-147, R-149, R-151, R-198, R-152, R-153, R-155, R-156, R-157, R-158, R-159, R-203, R-166, R-168, R-169, R-201, R-171, R-170, R-202, R-174 |
| REQ-013 (user, 2026-12-01: S1 fixtures, independent outcomes and evidence checkpoints) | R-001, R-005, R-186, R-140, R-141, R-143, R-199, R-154, R-153, R-157, R-166, R-168, R-201, R-174, R-197, R-175 |
| REQ-014 (user, 2026-12-01: Creator Pro Manage; Q4 interim server-side continuation) | R-144 |
| REQ-015 (user, 2026-12-01: complete actionable S1 design gaps) | R-197, R-186, R-142, R-153, R-157, R-168, R-169, R-171, R-170, R-202, R-174, R-175 |
| REQ-016 (user, 2026-12-01: bind existing Demo fixtures using read-only inventory) | R-197, R-186, R-142, R-153, R-157, R-168, R-169, R-171, R-170, R-202, R-174, R-175 |
| REQ-017 (user, 2026-12-01: verify mobile cannot enter the tool and exclude Mac Safari) | See companion coverage |
| REQ-018 (user, 2026-12-01: self-prepare one TC-222 project at execution time) | R-141 |
| REQ-019 (user, 2026-12-01: prepare S1 fixtures during authorized execution) | R-197, R-186, R-140, R-141, R-143, R-199, R-154, R-144, R-175, R-146, R-148, R-147, R-149, R-151, R-198, R-152, R-153, R-155, R-156, R-157, R-158, R-159, R-203, R-168, R-169, R-201, R-171, R-170, R-202, R-174 |
| REQ-020 (user, 2026-12-01: only require Demo Pricing listing presence; nine S1 cases assigned to user) | See companion coverage |


## Navigation covered here

- R-501 [DS: flow arrow 12405-53918-1 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12405-53918] Video Tools → Landing. Open the Mini Drama room. Walked by: TC-201.

- R-509 [DS: flow arrow 12640-18066-9 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18066] Storyboard → Video confirmation. Show the current estimate. Walked by: TC-222.

- R-510 [DS: flow arrow 12713-68417-10 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12713-68417] Video confirmation → Cancel. Stay on Storyboard without generation. Walked by: TC-222.

- R-511 [DS: flow arrow 12640-18066-11 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18066] Video confirmation → Video Production. Start the video job. Walked by: TC-222.

- R-512 [DS: flow arrow 12664-18368-12 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12664-18368] Video Production → Storyboard. Keep generated videos and settings on Previous. Walked by: TC-223.

- R-513 [DS: flow arrow 12665-37740-13 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12665-37740] Storyboard → Video Production via Next. Restore the same timeline and videos. Walked by: TC-223.

- R-514 [DS: flow arrow 12827-30994-14 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12827-30994] Storyboard → child Video Production. Open a new project in a new tab. Walked by: TC-223.

- R-515 [DS: flow arrow 12718-73103-15 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12718-73103] Storyboard → Characters & Scenes. Keep the storyboard and assignments. Walked by: TC-227.

- R-517 [DS: flow arrow 15793-13138-17 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15793-13138] Characters & Scenes → editable Outline. Before Storyboard return directly without confirmation. Walked by: TC-227.

- R-518 [DS: flow arrow 14905-11525-18 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=14905-11525] Unchanged Outline → Characters & Scenes. Keep previous selections. Walked by: TC-227.

- R-519 [DS: flow arrow 14905-11525-19 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=14905-11525] Changed Outline → Characters & Scenes. Reset assignments without deleting owned assets. Walked by: TC-227.

- R-520 [DS: flow arrow 12437-78010-20 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-78010] Video Production → Video Editor. Open separate clips and editable subtitles in a new tab. Walked by: TC-226.

- R-521 [DS: flow arrow 12484-6196-21 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12484-6196] My Projects → last generated stage. Restore saved state for each generated stage. Walked by: TC-230.

## Navigation assigned to other suites

Use the companion table for these transitions. They are not credited to this suite.

[DS: flow arrow 12410-10414-2 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12410-10414] Template detail → Landing. Apply the selected template and settings. See main TC-202.

[DS: flow arrow 12437-25692-3 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-25692] Send → Story Outline. Show the generated Title and Outline. See manual TC-023.

[DS: flow arrow 12487-131672-4 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Outline → Previous confirmation. Ask before returning immediately after generation. See main TC-206.

[DS: flow arrow 12487-131672-5 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Confirmation → Cancel. Stay on Outline. See main TC-206.

[DS: flow arrow 12487-131672-6 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12487-131672] Confirmation → Continue. Restore the Landing prompt and settings. See main TC-206.

[DS: flow arrow 12437-106384-7 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-106384] Outline → Characters & Scenes. Load role and scene assignment. See main TC-207.

[DS: flow arrow 12601-285930-8 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12601-285930] Characters & Scenes → Storyboard. Start generation with eligible assignments. See manual TC-074.

[DS: flow arrow 12718-82471-16 https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12718-82471] Characters & Scenes → locked Outline. Return to the retained Outline after Storyboard. See main TC-227.

## Web evidence matrix

Only TC-prefixed entries are local assertions. Other suite references identify the owner. A coverage gap means the table has no separate assertion and is not evidence of a pass. Web behavior is grouped by specified failure type rather than assuming mobile error codes.

### Exit × stage

| Stage | Logo | Top menu | Refresh / close tab | Previous or popup exit |
|---|---|---|---|---|
| Unsent Landing | Other suite: main 312 | Other suite: main 312 | Other suite: main 312 | Other suite: main 203: cancel replace |
| Creating Outline | Other suite: manual 028: cancel / leave main 311 | Other suite: main 311 | Other suite: main 311 | n/a: no popup |
| Editable Outline | Other suite: main 310: unsaved | Other suite: main 310: unsaved | Other suite: main 310: unsaved | Other suite: main 206: cancel / continue |
| Calculating characters and scenes | Other suite: manual 208: leave and reopen main 311 | Other suite: main 311 | Other suite: main 311 | n/a: loading |
| Assignments before Storyboard | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-227: direct return |
| Character or scene creation | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | Other suite: manual 061: background character |
| Creating Storyboard | Other suite: manual 076: cancel main 311: leave | Other suite: main 311 | Other suite: main 311 | n/a: loading |
| Storyboard saved | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-230: reopen only | TC-227: review assignments |
| Storyboard edit draft | Other suite: main 310 | Other suite: main 310 | Other suite: main 310 | Other suite: main 218: cancel / discard |
| Photo, video or AI update | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | main 218 TC-224: disabled during generation |
| Batch storyboard regeneration | Other suite: manual 103: leave and reopen | Other suite: main 311 | Other suite: main 311 | n/a: job in progress |
| Video generation | TC-222: leave and reopen main 311 | Other suite: main 311 | Other suite: main 311 | n/a: generating |
| Video Production saved | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | TC-230: reopen only | TC-223: Previous / Next |
| Video edit draft | Other suite: main 310 | Other suite: main 310 | Other suite: main 310 | TC-224: cancel / X |
| Batch video regeneration | Other suite: manual 127: confirmation main 311: leave | Other suite: main 311 | Other suite: main 311 | n/a: job in progress |
| Storyboard Retry | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | n/a: running |
| Video Production Retry | Other suite: main 311 | Other suite: main 311 | Other suite: main 311 | n/a: job in progress |
| Partial Storyboard failure | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) |
| Autosave in progress | Other suite: main 228: leave to Home | Other suite: main 228: cancel | n/a (coverage gap: no dedicated assertion) | n/a: cloud state |
| Export in progress | Other suite: main 312 | Other suite: main 312 | Other suite: main 312 | n/a: download |

### Error classes

| Job | Invalid input or moderation | Service failure or partial output | Storage or balance | Recovery or charge check |
|---|---|---|---|---|
| Send / Outline | Other suite: manual 025 manual 026 | Other suite: manual 027 | Other suite: main 232 | Other suite: manual 027: prompt retained main 232: no debit |
| Continue / duration adjustment | Other suite: main 206 manual 208 | Other suite: manual 208 | Other suite: manual 166 | Other suite: manual 208: original Outline |
| Create Character | Other suite: main 212: file manual 062: celebrity manual 063: moderation (4002) | Other suite: manual 063: failure card | Other suite: main 233 | Other suite: manual 062: no charge manual 063: refund |
| Create Scene | Other suite: manual 069: mixed uploads manual 071: celebrity control | Other suite: manual 072 | n/a (coverage gap: no dedicated assertion) | Other suite: manual 072: refund |
| Generate Storyboard | Other suite: manual 073: required roles | n/a: initial server failure excluded by REQ-004 | Other suite: manual 166 main 238 | Other suite: manual 075: surcharge cancel main 238: no debit |
| Story Preview | n/a: playback | Other suite: main 217: playback | n/a: playback | n/a (coverage gap: no dedicated assertion) |
| Edit with AI | Other suite: manual 093 manual 094 manual 095 | Other suite: manual 096 | n/a (coverage gap: no dedicated assertion) | Other suite: manual 096: fields and ledger |
| Regenerate photo | n/a (coverage gap: no dedicated assertion) | Other suite: manual 098 | n/a (coverage gap: no dedicated assertion) | Other suite: manual 098: refund manual 108: cancel |
| Regenerate Storyboard | n/a (coverage gap: no dedicated assertion) | Other suite: manual 102: partial | n/a (coverage gap: no dedicated assertion) | Other suite: manual 102: refund manual 164: cancel |
| Generate Video | Other suite: main 301: model limit | n/a: server failure excluded by REQ-004 | Other suite: manual 145 | Other suite: main 301: no debit main 305: separate image fees |
| New project video | Other suite: main 302: model limit | n/a (coverage gap: no dedicated assertion) | Other suite: manual 166 | Other suite: main 302: no debit |
| Regenerate clip | Other suite: main 303: model limit | n/a (coverage gap: no dedicated assertion) | n/a (coverage gap: no dedicated assertion) | Other suite: main 303: no debit manual 164: cancel |
| Regenerate All Videos | Other suite: main 304: model limit | Other suite: manual 126: partial | Other suite: manual 166 | Other suite: manual 126: refund / retry manual 164: cancel |
| Save project | n/a: automatic | Other suite: main 229: failed save icon | Other suite: main 229 | n/a (coverage gap: no dedicated assertion) |
| Export / Editor | n/a: completed result | n/a (coverage gap: no dedicated assertion) | Other suite: manual 146 | Other suite: manual 146: export available / Editor blocked |

## Imported journey checks
Source: Casebook myedit-ai-mini-drama S1 retest. Use the current draft rows and their linked checks, including any supplemental section.
- R-301 [Casebook: TC-ME-MINIDRAMA-01-ENTRY-AND-AVAILABILITY] Journey checks for Entry and availability.
  [TC-001] The prompt box and 「Select a Template」 show [TC-001] The browser tab title names AI Mini Drama [TC-003] Step 2: the Agent replies 「To access more controls for generating drama videos, continue in AI Mini Drama.」 with the CTA 「Open AI Mini Drama」 [TC-003] Step 3: the AI Mini Drama room opens in its empty state (empty prompt, default settings)
- R-322 [Casebook: TC-ME-MINIDRAMA-22-GENERATE-VIDEO] Journey checks for Generate Video.
  [TC-110] Step 1: disabled [TC-110] Step 2: 「Ready to generate your video?」 / 「Your video will be generated using the current scenes and settings. Please review everything before continuing.」 / Cancel · Generate Video with credits [TC-110] Step 3: Storyboard stays unchanged, nothing charged [TC-111] Step 1: the step indicator moves to Video Production [TC-111] Step 2: 「Creating your drama video ...」 shows a progress bar and percentage [TC-111] Step 2: the percentage starts at 0 and never goes back [TC-111] The credits charged equal the price shown [TC-111] Step 3: the clips follow version 1's scenes [TC-111] Step 3: the MP4 is 480p (854 × 480 for 16:9) [TC-112] Step 2: additional visuals are disclosed inside Ready to generate your video?, with no separate Additional Generation Needed dialog [TC-112] Step 2: the confirmation quote includes the extra visuals [TC-112] Step 3: Cancel returns to the same Storyboard without submitting video generation [TC-113] Step 1: 「Do you want to leave the room?」 / 「Your video is still being generated. You can come back to this project from My Projects.」 / Cancel · Leave [TC-113] Step 3: the project opens on Video Production
- R-323 [Casebook: TC-ME-MINIDRAMA-23-VIDEO-PRODUCTION] Journey checks for Video Production.
  [TC-115] Step 1: it plays with a progress bar, the elapsed and total time beside it (e.g. 00:05 / 01:00) [TC-115] Step 2: the only volume control is mute / unmute [TC-115] Step 3: fullscreen works [TC-115] Step 4: clip 3 is selected and playback jumps to its start [TC-115] One clip per scene in story order, each with its length [TC-116] Step 1: on by default [TC-116] Step 2: the MP4 shows subtitles and is named MyEdit_{project_name}.mp4 [TC-116] Step 3: the MP4 has no subtitles and still has audio [TC-116] Both files are real MP4s whose length matches the preview [TC-118] Step 1: Storyboard opens [TC-118] Step 2: Generate Video In New Project and Next [TC-118] Step 3: Video Production shows the same videos, timeline and settings [TC-119] Step 1: a new tab opens on Video Production with progress [TC-119] Step 1: the old project is unchanged [TC-119] Step 2: the video plays [TC-119] Step 2: Export Video and Regenerate All Videos are available [TC-119] Step 3: Previous and Regenerate Storyboard work as before [TC-119] Step 5: both child projects use the original parent base name with consecutive suffixes, without a nested suffix
- R-324 [Casebook: TC-ME-MINIDRAMA-24-EDIT-SCENE-AND-REGENERATE-ALL-VIDEOS-1] Journey checks for Edit Scene and Regenerate All Videos.
  [TC-120] Step 1: a tooltip shows [TC-121] Step 1: clip 2 regenerates and Summary / Script sync to it [TC-121] The clip and total lengths reflect the resulting media at displayed precision even if the duration stays equal [TC-121] Each attributable debit matches the corresponding regeneration quote [TC-121] Cancel retains the completed clip 3 regeneration and synchronized Summary and Script and discards only the subsequent unsaved edit [TC-121] X retains the completed clip 4 regeneration and synchronized Summary and Script and discards only the subsequent unsaved edit [TC-122] The new clip and synced text are applied [TC-122] Edit Scene does not reopen [TC-123] Only the text changes [TC-123] The video is not regenerated [TC-123] No Additional Generation Needed dialog [TC-162] Step 2: 「Your Edits May Change」 / 「You've typed changes in the [Script]. If Edit with AI rewrites it, your typed text may be replaced with the AI's version. Do you want to continue?」 / Cancel · Continue [TC-162] Step 3: the typed Script stays and nothing runs [TC-162] Step 4: Edit with AI runs
- R-326 [Casebook: TC-ME-MINIDRAMA-26-OPEN-IN-EDITOR] Journey checks for Open in Editor.
  [TC-128] Step 1: Video Editor opens in a new browser tab with the Drama result while the original tab stays on the same project in Video Production [TC-128] Step 2: each scene is a separate main-track clip in the original order [TC-128] Steps 3–4: all recorded cues are present on the separate subtitle track and every cue can be edited and restored independently
- R-327 [Casebook: TC-ME-MINIDRAMA-27-NAVIGATION-BETWEEN-STEPS] Journey checks for Navigation between steps.
  [TC-130] Previous opens Story Outline directly with intact fields and 「Editing the outline may change the characters and scenes you’ve set.」 near Continue, retaining the selection on unchanged Continue [TC-131] Step 1: the previously selected target role and owned scene remain selected [TC-131] Step 1: only the Title changes [TC-131] Step 2: every character and scene card is empty again [TC-131] Step 2: the own scene is still in Scene Library › My Scenes [TC-165] Previous opens Story Outline directly without a 「Back to Outline?」 dialog [TC-165] No outline-editing hint appears near Continue when no assignment has been made [TC-132] Step 1: nothing is deleted [TC-132] Step 4: Landing opens with the originally entered prompt and settings
- R-330 [Casebook: TC-ME-MINIDRAMA-30-SAVING-AND-LEAVING-3] Journey checks for Saving and leaving.
  [TC-135] Step 1: the Storyboard project reopens with the same scenes and version [TC-135] Step 4: the Video Production project reopens with the same clips and selected versions [TC-135] Step 1: Storyboard reached Saved automatically in the bound preparation record [TC-135] Step 2: Outline reached Saved automatically in the bound preparation record [TC-135] Step 3: Characters & Scenes reached Saved automatically in the bound preparation record [TC-135] Step 4: Video Production reached Saved automatically in the bound preparation record
