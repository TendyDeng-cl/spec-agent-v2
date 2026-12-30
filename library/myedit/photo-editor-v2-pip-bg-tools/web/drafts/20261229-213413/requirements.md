# Photo Editor V2: PiP BG Tools — requirements (web)
Spec: kc-photo-editor-v2-pip-bg-tools-20261229-d7aacbd.md — the Knowledge Center PM spec
`myedit/features/photo-editor-v2-pip-bg-tools.md` (PM Erin Chiu, `ready_for_rd`, updated 2026-12-24, Jira ME-872,
version token d7aacbd, read 2026-12-29 through cl-knowledge-center-myedit), a text spec with no PDF.

**Every row waits for the build.** RD has only just started: the test site https://demo.myedit.online has no build with
this feature yet (2026-12-29). Every row's Precondition begins 「The test site runs a build with this feature (confirmed
by QA)」; nothing here has been seen on a device, and the first run starts only after QA confirms such a build.

Tags: [Spec: <heading>] a heading of the spec; [KC#<id>] an answered Knowledge Center question; [KB: KP-…] product
knowledge (standing input 6); [Req: REQ-…] the request ledger. The Knowledge Center sources and their authority are in
`knowledge-center.md`, the calls in `mcp-checkpoints.md`.
Not read in this draft: the spec's Figma links (Design file 0mEboBdpPsDa6oodR38edR and PM boards 00–04 in
UPxQp333YeHO4XIJwUnxaQ) and the slide deck MyEdit_4_1_Photo_Editor-PiP_Background_Tools-1E p.21–55; they are not owed
for this draft (REQ-001), so control looks and positions come from the spec text only and every row is PM-only.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. MUI is not part of this draft.
Where the spec says a behaviour follows a standalone tool (Background Removal, AI People Background, AI Shadow, Photo
Editor's Enhance, Cutout), the row compares with that tool on the same build and account instead of quoting a value the
spec does not give.

## Entry and PiP toolbar
- R-001 [Spec: 適用範圍與入口] In Photo Editor V2, the toolbar of a selected PiP has 「BG Tools」 (primary entry).
- R-002 [Spec: 適用範圍與入口; KB: KP-044, KP-045] In AI Magic Designer, the toolbar of a selected PiP has 「BG Tools」 with the same name and the same three tools (the three editors share the PiP toolbar).
- R-003 [Spec: 適用範圍與入口; KB: KP-044, KP-045] In Create from Scratch, the toolbar of a selected PiP has 「BG Tools」 with the same name and the same three tools.
- R-004 [Spec: 適用範圍與入口] 「BG Tools」 appears only in the PiP toolbar, not in the toolbar of other selected objects.
- R-005 [Spec: 適用範圍與入口] 「BG Tools」 has no hover tooltip.
- R-006 [Spec: 適用範圍與入口] The PiP toolbar reads, in order: Replace, AI Tools, BG Tools, Enhance, Text Lift, Cutout, Crop/Rotate, Mask, Border, Corner, Adjust, Drop Shadow, Opacity, Flip, Order; Cutout, Border and Corner are kept unchanged.

## BG Tools menu and tool room
- R-007 [Spec: BG Tools 選單與小房間] Clicking 「BG Tools」 opens the BG Tools menu on the left (like the AI Tools menu), listing 「Remove Background」, 「Blur」 and 「AI Background」.
- R-008 [Spec: BG Tools 選單與小房間] The menu's X closes the BG Tools menu.
- R-009 [Spec: BG Tools 選單與小房間] Clicking a tool enters that tool's room, and the toolbar changes to 「Done」 / 「Discard」.
- R-010 [Spec: BG Tools 選單與小房間] 「Done」 applies the result and returns to the BG Tools menu.
- R-011 [Spec: BG Tools 選單與小房間] 「Discard」 applies nothing and returns to the BG Tools menu; the PiP stays as it was before entering.
- R-012 [Spec: BG Tools 選單與小房間] Inside a room, Undo / Redo undo and redo only the operations made in that room.
- R-013 [Spec: BG Tools 選單與小房間] After 「Done」, the whole room result is one step in the editor's Undo / Redo.
- R-062 [Spec: AI Background] AI Product Background is not added to BG Tools.

## PiP settings when entering a tool
- R-014 [Spec: 進入工具時 PiP 的處理] A background or AI Shadow applied earlier with BG Tools is flattened into the image, and the flattened image is the new input.
- R-015 [Spec: 進入工具時 PiP 的處理] Crop/Rotate, Mask and Adjust already on the PiP are flattened into the image on entering any BG Tools tool.
- R-016 [Spec: 進入工具時 PiP 的處理; Spec: Output Format] Border, Corner, Drop Shadow and Opacity are kept and go on applying to the result after 「Done」.
- R-017 [Spec: 進入工具時 PiP 的處理] Entering a tool again on the same PiP builds on the last result; Undo before re-entering brings back the original image as input.
- R-063 [Spec: Input Format; Spec: Output Format] The input is the selected PiP image, and 「Done」 applies the result back to that same PiP.

## Other toolbar functions
- R-018 [Spec: 與其他 toolbar 功能的關係] Enhance is disabled when the BG Tools result has a transparent background.
- R-019 [Spec: 與其他 toolbar 功能的關係] Enhance can be used on Blur, AI Background, solid colour, template and Custom background results.
- R-020 [Spec: 與其他 toolbar 功能的關係] After BG Tools 「Done」, Cutout returns to not enabled; clicking Cutout again cuts out the new image made by BG Tools.

## Remove Background
- R-021 [Spec: Remove Background] On entering, the PiP is cut out automatically and the background is 「Transparent」.
- R-022 [Spec: Remove Background] Each entry starts from 「Transparent」 with 「AI Shadow」 Off; the previous settings are not restored.
- R-023 [Spec: Remove Background] The left panel reads from top to bottom: 「AI Shadow」, Background (「Transparent」, 「Custom」), 「Color」, the template categories 「Greenery」, 「Wood」, 「Light & Shadow」, 「Leaves」; 「Color」 and each template category have 「See all」.
- R-024 [Spec: Remove Background] The panel title has no Back on its left.
- R-025 [Spec: Remove Background] Background options are single choice: only one of Transparent, Custom, a colour or a template is selected at a time, and the chosen one becomes the background.
- R-026 [Spec: Remove Background] 「Custom」 opens the system's native file picker directly; choosing an image and 「Open」 makes it the background.
- R-027 [Spec: Remove Background] Custom keeps no uploaded images: each click on 「Custom」 opens the file picker again.
- R-028 [Spec: Remove Background] Clicking a colour applies it as a solid background.
- R-029 [Spec: Remove Background] 「＋」 opens the colour picker (the same as the outer editor's, with an eyedropper); a custom colour is added to 「Recently Used」.
- R-030 [Spec: Remove Background; KC#0f75cbf3de3f] With no usage history, the three 「Color」 cells of the main panel show the same default colours as the standalone Background Removal; the white, pink and skin colours of Figma 02-6 are not the defaults.
- R-031 [Spec: Remove Background] Color's 「See all」 shows a back arrow and the title 「Color」 with no dropdown, and two parts 「Recently Used」 and 「Color Options」, 4 per row; the first cell of 「Color Options」 is 「＋」.
- R-032 [Spec: Remove Background] A template category's 「See all」 shows a back arrow and a dropdown of 「Greenery」, 「Wood」, 「Light & Shadow」, 「Leaves」 (no 「Color」), 2 per row, thumbnails 1:1.
- R-033 [Spec: Remove Background] On a 「See all」 page, clicking an option applies it at once, shows it selected and stays on the page; the selection is in step with the main panel.
- R-034 [Spec: Remove Background; KB: KP-024] The back arrow returns to the main panel, keeping the selection made on the 「See all」 page.
- R-035 [Spec: Remove Background] A 「See all」 page is still in the room: 「Done」 / 「Discard」 and 「Edit Cutout」 show as usual; 「AI Shadow」 is not shown.
- R-036 [Spec: Remove Background] 「Edit Cutout」 sits at the bottom left of the preview, in the same row as 「Fit」.
- R-037 [Spec: Remove Background] Clicking 「Edit Cutout」 changes the left panel to cutout editing: 「Eraser」 / 「Restore」, 「Size」, 「Clear Brush」, 「Cancel」 / 「Confirm」.
- R-038 [Spec: Remove Background] With no change made, 「Confirm」 is disabled.
- R-039 [Spec: Remove Background] In cutout editing, 「Edit Cutout」 at the bottom left of the preview is replaced by 「Mask」, which switches the display colour of the mask.
- R-040 [Spec: Remove Background] In the room the subject can be moved and scaled; after that the shadow is not regenerated by itself.
- R-045 [Spec: Remove Background] 「Done」 can be clicked right after entering (the cutout is made on entry).
- R-064 [Spec: Output Format] With 「Transparent」 chosen, the result keeps its transparent background.

## AI Shadow
- R-041 [Spec: Remove Background; Spec: Blur] 「AI Shadow」 is in Remove Background only; Blur and AI Background have none.
- R-042 [Spec: Remove Background] 「AI Shadow」 is Off by default; turning it on generates a shadow and shows 「Strength」.
- R-043 [Spec: Remove Background] The left panel has no regenerate button; with AI Shadow on, selecting the subject shows 「Regenerate Shadow」 above it.
- R-044 [Spec: Remove Background] Switching the background keeps the shadow.
- R-046 [Spec: AI Shadow 什麼時候重新生成] Turning AI Shadow on for the first time generates the shadow.
- R-047 [Spec: AI Shadow 什麼時候重新生成] 「Regenerate Shadow」 regenerates the shadow from the subject's current size and position, and 「Strength」 returns to its default.
- R-048 [Spec: AI Shadow 什麼時候重新生成] Changing the subject's size or position does not regenerate the shadow; the shadow moves with the subject.
- R-049 [Spec: AI Shadow 什麼時候重新生成] 「Confirm」 after a change in Edit Cutout regenerates the shadow from the new cutout by itself.
- R-050 [Spec: AI Shadow 什麼時候重新生成] 「Confirm」 in Edit Cutout with no change, or 「Cancel」, does not regenerate the shadow (Q-5).
- R-051 [Spec: AI Shadow 什麼時候重新生成] When the subject was changed while AI Shadow was off, turning it on again regenerates the shadow and 「Strength」 returns to its default.
- R-052 [Spec: AI Shadow 什麼時候重新生成] With no change at all, turning AI Shadow off and on shows the original shadow, and 「Strength」 keeps its last value.
- R-053 [Spec: AI Shadow 什麼時候重新生成] Switching the background or changing 「Strength」 does not regenerate the shadow.
- R-054 [Spec: AI Shadow 什麼時候重新生成] Undo / Redo bring back that step's cutout and shadow without regenerating.

## Blur
- R-055 [Spec: Blur] On entering, the PiP is cut out automatically and the default blur is applied (as Background Removal: range 1–100, default 50). Range ends: 1 and 100, default 50.
- R-056 [Spec: Blur] The 「Degree」 slider changes the amount of blur.

## AI Background
- R-058 [Spec: AI Background] AI Background behaves as the standalone AI People Background; inside BG Tools it is named 「AI Background」.
- R-059 [Spec: AI Background] Its panel has 「Styles」 and 「Recent Gen」.
- R-060 [Spec: AI Background] The style list comes from the CMS data of the GPT Image 2.5 Flare upgrade, so it matches the standalone AI People Background's style list on the same build.
- R-061 [Spec: AI Background] Before a generation, 「Done」 is disabled.

## Processing, errors and credits
- R-065 [Spec: Goal; Spec: Error Handle] The processing screens are the same as the standalone tools': Background Removal for Remove Background and Blur, AI People Background for AI Background, AI Shadow for AI Shadow.
- R-066 [Spec: Error Handle] Errors are handled as in the standalone Background Removal, AI People Background and AI Shadow.
- R-067 [Spec: Error Handle] Too few credits is handled as in the standalone AI People Background.

## Plans (tentative, Pricing Plan Differences is TBD: Q-1 – Q-4)
- R-068 [Spec: Pricing Plan Differences (TBD)] For a Free account, the BG Tools menu shows a crown beside 「Remove Background」 and 「Blur」 (the same crown as Cutout's), and none beside 「AI Background」.
- R-069 [Spec: Pricing Plan Differences (TBD)] For a Free account, Remove Background opens its room for a preview (automatic cutout, background change, AI Shadow) with a watermark on the preview; 「Done」 is replaced by 「Upgrade to apply」, which opens the upgrade dialog (as Photo Editor's Enhance does) and applies nothing.
- R-070 [Spec: Pricing Plan Differences (TBD)] For a Free account, Blur works as R-069: watermarked preview, 「Upgrade to apply」, upgrade dialog, nothing applied (Q-2).
- R-071 [Spec: Pricing Plan Differences (TBD)] Paid templates, Custom and AI Shadow carry no lock of their own, since the whole of Remove Background already needs Premium.
- R-072 [Spec: Pricing Plan Differences (TBD)] AI Background needs no Premium; each generation charges credits, and the credits are checked before generating.
- R-073 [Spec: Pricing Plan Differences (TBD)] Paid styles show a Premium mark; on a Free account, clicking one opens the upgrade dialog.
- R-074 [Spec: Pricing Plan Differences (TBD); KB: KP-041] A signed-out user is asked to sign in first, as everywhere on the site (Q-12).
- R-075 [Spec: Pricing Plan Differences] Creator Pro / Studio Pro: the Remove Background and Blur previews carry no watermark and 「Done」 applies as usual; paid templates and paid styles can be used directly.
- R-076 [Spec: Pricing Plan Differences] For Creator Pro / Studio Pro, AI Background also charges credits for each generation.
- R-077 [Spec: Pricing Plan Differences; Spec: Open Questions] Old Image Plan users are treated either as Creator Pro / Studio Pro or as Free; not decided yet (Q-4).
- R-078 [Spec: Pricing Plan Differences] AI Background is charged at the standalone AI People Background's current rate; after the GPT Image 2.5 Flare upgrade, that spec's rate applies (Q-3).

## Product rules (domain knowledge, standing input 6)
- R-079 [KB: KP-002, KP-006] A file chosen through Custom that cannot be used gets a clear message naming the problem and never stays processing (Q-8).
- R-080 [KB: KP-007, KP-008] The automatic cutout and an AI Background generation end in a final state (done or failed), never processing for ever; a progress shown starts at 0 and never goes back.
- R-081 [KB: KP-010] When a BG Tools job fails, the page does not reload and the PiP and the room stay usable for a retry.
- R-082 [KB: KP-012, KP-014] After 「Done」, the image downloaded from the editor matches the canvas (background, shadow, orientation) and its file extension matches its format.
- R-083 [KB: KP-013, KP-069] A PiP photo with EXIF orientation shows upright in the room, the cutout and the result.
- R-084 [KB: KP-025, KP-026] Leaving or reloading the editor while a room holds a result not yet applied asks first; staying keeps the room as it was (Q-9).
- R-085 [KB: KP-039, KP-040, KP-043] With enough credits no credit-shortage dialog shows for AI Background, the charge equals the credits shown, and the balance updates without a reload.
- R-086 [KB: KP-009] 「Discard」 while AI Background is generating leaves the room with no failure message; what it does to the running generation and its credits is not stated (Q-7).
- R-087 [KB: KP-050, KP-056] A disabled 「Done」 or 「Confirm」 looks disabled and does nothing when clicked.
- R-088 [KB: KP-051] Opening the BG Tools menu while the AI Tools menu is open leaves only one left menu open.
- R-089 [KB: KP-052, KP-053] At a 1280 × 720 window and at 150 % browser zoom, the room's panel, 「Done」 and 「Discard」 stay reachable (by scrolling if needed), and 「Regenerate Shadow」 never covers 「Done」 or 「Discard」.
- R-090 [KB: KP-058] The template 「See all」 dropdown opens beside its selector without covering it and shows all four categories.
- R-091 [KB: KP-028] Resizing the window in a room keeps the chosen background, AI Shadow and 「Strength」 / 「Degree」 values.

## Open questions
- Q-1 [R-068 – R-075; Spec: Open Questions ①] The plan rules are marked TBD by PM (final behaviour was due 2026-12-18 and is still TBD in the 2026-12-24 spec). Unsettled: should a Free account enter the room for a watermarked preview with 「Upgrade to apply」, or be stopped at the click like Cutout? Assumption: the tentative rule (preview, watermark, 「Upgrade to apply」) (TC-072 – TC-077).
- Q-2 [R-070; Spec: Open Questions ②] Is Blur free? Figma 00-4 says every BG tool is free, against the tentative rule that Blur needs Premium. Assumption: the tentative rule (crown, watermark, 「Upgrade to apply」) (TC-072, TC-075).
- Q-3 [R-078; Spec: Open Questions ③] The AI Background credits after the GPT Image 2.5 Flare upgrade are not set. Assumption: the charge equals the standalone AI People Background's for one generation on the same build and account (TC-058, TC-077).
- Q-4 [R-077; Spec: Open Questions ④; KC question #7de9db16876b, waiting for Web Commerce] Old Image Plan users: treated as Creator Pro / Studio Pro (no watermark, as the standalone Background Removal does for them) or as Free? No assumption: TC-082 records what the account sees, and any outcome is recorded as a Fail (question) for PM.
- Q-5 [R-038, R-050] The spec says 「Confirm」 is disabled while Edit Cutout has no change, yet its AI Shadow table has a case 「Confirm with no change」. Can 「Confirm」 be clicked when strokes were made and then undone or cleared, and does it regenerate the shadow? Assumption: Confirm stays disabled with no net change; if it can be clicked, the shadow is not regenerated (TC-045).
- Q-6 [R-036, R-055] The spec places 「Edit Cutout」 in Remove Background only and says nothing about it in the Blur room. Assumption: none; TC-054 records whether Blur shows 「Edit Cutout」 and either outcome is recorded as a Fail (question) for PM.
- Q-7 [R-086, R-061] What does 「Discard」 do while AI Background is still generating: stop the generation, keep it running into 「Recent Gen」, or wait? Are the credits charged or returned? Assumption: the room closes back to the BG Tools menu with the PiP unchanged and no failure message; the credits and 「Recent Gen」 are recorded for PM (TC-061).
- Q-8 [R-026, R-079] Custom: the spec states no accepted file types, size limit, or what cancelling the file picker does. Assumption: cancelling keeps the background selected before; an unusable file gets a clear message as in KP-006 (TC-025, TC-026).
- Q-9 [R-084] What happens to a room result not yet applied when the user reloads or leaves the editor? Assumption: the editor asks first, as product rule KP-025 says (TC-088).
- Q-10 [R-058, R-059] AI Background: when a generation gives more than one image, which image does 「Done」 apply (the one picked in 「Recent Gen」, the one on the preview)? Assumption: the image shown on the PiP preview when 「Done」 is clicked (TC-059).
- Q-11 [R-037] 「Size」, 「Eraser」 / 「Restore」 and 「Clear Brush」 are named but not described (range, default, what Clear Brush clears). Assumption: they behave like the same controls of the standalone Background Removal's cutout editing on the same build (TC-031).
- Q-12 [R-074] Where is a signed-out user asked to sign in: on clicking 「BG Tools」, on choosing a tool, or on 「Done」 / generating? Assumption: before any BG Tools result is made or applied; TC-081 records the point (TC-081).

## Added 2026-12-29 — coverage passes and standing inputs

### Entry points
- Photo Editor V2 › select a PiP › BG Tools — spec 適用範圍與入口; web; Sections 「Entry and toolbar」 to 「General」 — primary.
- AI Magic Designer › select a PiP › BG Tools — spec 適用範圍與入口; web; Section 「Entry › AI Magic Designer」 (UI pass, TC-090 – TC-092).
- Create from Scratch › select a PiP › BG Tools — spec 適用範圍與入口; web; Section 「Entry › Create from Scratch」 (UI pass, TC-093 – TC-095).
- `entry-points.ts` was not run: the product has no toolbar sheet (`product.json` has no `entry_points`); the spec names the three editors above and no other entry.

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 (this draft: new web table from the KC spec, rows wait for the build) | R-001 – R-091 |

### Job states

| Job | Processing | Done | Failure | Too few credits | Exit while processing |
|---|---|---|---|---|---|
| Remove Background cutout | TC-007 | TC-010 | TC-083 | n/a (the spec charges no credits for Remove Background; plan rules R-069) | n/a (spec silent on leaving during the cutout; TC-088 covers leaving with an unapplied result) |
| Blur cutout | TC-050 | TC-053 | n/a (same cutout path as Remove Background, TC-083) | n/a (no credits stated for Blur) | n/a (spec silent) |
| AI Shadow | TC-036 | TC-036 | n/a (no way to make the shadow alone fail; R-066 follows the standalone AI Shadow) | n/a (spec states no AI Shadow charge in BG Tools) | n/a (spec silent) |
| AI Background generation | TC-058 | TC-059 | TC-084 | TC-060 | TC-061 |
| Custom image | n/a (spec states no processing step) | TC-023 | TC-026 | n/a (no credits) | TC-025 |

### Error classes

| Job | Network failure | Too few credits | Sign-in needed | Upgrade needed |
|---|---|---|---|---|
| Remove Background | TC-083 | n/a (no credits) | TC-081 | TC-074 |
| Blur | n/a (same cutout path, TC-083) | n/a (no credits) | TC-081 | TC-075 |
| AI Background | TC-084 | TC-060 | TC-081 | TC-078 |

### Exit × stage

| Stage | Done | Discard | Back arrow | Cancel | Leave or reload the page |
|---|---|---|---|---|---|
| Room main panel | TC-010 | TC-011 | n/a (the main panel has no Back, R-024, TC-009) | n/a (no Cancel on the main panel) | TC-088 |
| See all page | TC-022 | n/a (the same Discard as the main panel, TC-011; TC-022 checks it shows on See all) | TC-017, TC-021 | n/a (no Cancel on See all) | n/a (same editor page as the room, TC-088) |
| Edit Cutout mode | n/a (spec silent on Done during cutout editing; TC-028 records the toolbar) | n/a (spec silent) | n/a (no back arrow in cutout editing) | TC-032, TC-044 | n/a (same editor page, TC-088) |
| AI Background generating | n/a (Done disabled before a result, TC-056) | TC-061 | n/a (no back arrow in the room) | n/a (no Cancel stated) | n/a (spec silent; Q-7 covers Discard) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-014 | An earlier BG Tools background and shadow become part of the image | Re-entering shows the earlier background in the new cutout's input, and the new room starts from Transparent / Off | TC-037, TC-064 |
| R-015 | Crop/Rotate, Mask and Adjust are flattened into the input | The room's input shows the crop, mask and colour change already in the picture | TC-062 |
| R-017 | Re-entry builds on the last result; Undo gives back the original | The second room's input, then Undo and re-entry | TC-055, TC-064 |
| R-027 | Images chosen through Custom are not kept | The second Custom click opens the file picker with no list of earlier images in the panel | TC-024 |
| R-060 | The styles come from the GPT Image 2.5 Flare CMS data | The style list compared with the standalone AI People Background's on the same build | TC-057 |
| R-072 | Credits are checked before generating | With too few credits no generation starts and nothing is charged | TC-060 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-018 | Transparent result: Enhance disabled | TC-065 |
| R-019 | Blur result | TC-066 |
| R-019 | AI Background result | TC-067 |
| R-019 | Solid colour result | TC-068 |
| R-019 | Template result | TC-069 |
| R-019 | Custom background result | TC-070 |
| R-041 | Remove Background has AI Shadow | TC-036 |
| R-041 | Blur has none | TC-052 |
| R-041 | AI Background has none | TC-056 |
| R-073 | Free account: upgrade dialog | TC-078 |
| R-073 | Creator Pro account: paid style used directly (R-075) | TC-079 |
| R-075 | Creator Pro account | TC-079 |
| R-075 | Studio Pro account | TC-080 |
| R-077 | Old Image Plan treated as Creator Pro / Studio Pro | TC-082 |
| R-077 | Old Image Plan treated as Free | TC-082 |
| R-023 | Template category Greenery | TC-018 |
| R-023 | Template category Wood | TC-018 |
| R-023 | Template category Light & Shadow | TC-018 |
| R-023 | Template category Leaves | TC-018 |

### Combinations
- Setting Background: Transparent, Custom, Color, Template
- Setting AI Shadow: Off, On

| Combination | Rows |
|---|---|
| Background=Transparent · AI Shadow=Off | TC-010 |
| Background=Custom · AI Shadow=Off | TC-023 |
| Background=Color · AI Shadow=Off | TC-013 |
| Background=Template · AI Shadow=Off | TC-018 |
| Background=Transparent · AI Shadow=On | TC-049 |
| Background=Custom · AI Shadow=On | TC-039 |
| Background=Color · AI Shadow=On | TC-039 |
| Background=Template · AI Shadow=On | TC-039 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-002, KP-006 | R-079 |
| KP-007, KP-008 | R-080 |
| KP-009 | R-086 |
| KP-010 | R-081 |
| KP-012, KP-014 | R-082 |
| KP-013, KP-069 | R-083 |
| KP-024 | R-034 |
| KP-025, KP-026 | R-084 |
| KP-028 | R-091 |
| KP-039, KP-040, KP-043 | R-085 |
| KP-041 | R-074 |
| KP-044, KP-045 | R-002, R-003 |
| KP-050, KP-056 | R-087 |
| KP-051 | R-088 |
| KP-052, KP-053 | R-089 |
| KP-058 | R-090 |
| KP-001 | n/a (no model choice) |
| KP-003 | n/a (no prompt field stated) |
| KP-004, KP-005 | n/a (sliders only; no number field or stepper stated) |
| KP-011 | n/a (inside a room the toolbar is only Done / Discard, R-009) |
| KP-015, KP-016 | n/a (no audio or duration) |
| KP-017 | n/a (export is the editor's own, unchanged by this spec; one download check is R-082) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 | n/a (no overlapping selection, timeline, text or project hand-over in this feature) |
| KP-027 | n/a (leaving with nothing changed is the editor's own behaviour; R-084 covers leaving with a change) |
| KP-029 | n/a (no media playback) |
| KP-030 | n/a (the spec says a template applies at once, R-033) |
| KP-031, KP-032, KP-033, KP-034, KP-035, KP-068 | n/a (the feature adds no saved item; project saving is the editor's own, unchanged by this spec) |
| KP-036, KP-066, KP-067 | n/a (no storage rule stated for BG Tools) |
| KP-037 | n/a (no model name shown) |
| KP-042 | n/a (no free trial) |
| KP-046 | n/a (no route of its own) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | n/a (the spec names no Agent skill) |
| KP-054, KP-055, KP-057 | n/a (the spec does not say the editor is a Light Mode page; Figma not read) |
| KP-059 | n/a (no category chips; categories are a dropdown, R-090) |
| KP-060 | n/a (no time codes) |
| KP-061, KP-062, KP-063 | n/a (MUI not part of this draft, REQ-001) |
| KP-064 | n/a (the table runs in Chrome only, run-web.md) |
| KP-070 | n/a (download naming is the editor's own) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool page: BG Tools lives in the PiP toolbar, with no card, menu entry, Pricing line or tab title of its own) |
