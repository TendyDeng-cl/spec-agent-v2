# Video Editor: Video Effect — requirements (web)
Spec: kc-video-editor-video-effect-20261228-db44699.md — the MyEdit Knowledge Center PM spec
`myedit/features/video-editor-video-effect.md`, version db4469948bda (PM Phoebe Chang, updated 2026-12-24,
spec_status ready_for_rd, Jira ME-1901), read with its linked question #dcaae94883e6 on 2026-12-28. Text spec set
`specs/2026-12-28`; its sections are written as `extracted/boards/kc-*.md` for the annotation trace.

**Waiting for the build.** RD started development on 2026-12-28 and https://demo.myedit.online has no build with this
feature yet. No row can run until QA confirms a demo build that has it; every row's Precondition starts with that.

Tags: [KC:<board>] a section of the spec (`extracted/boards/kc-*.md`); [KC:Q-dcaae] the answered question
#dcaae94883e6; [KB: KP-…] MyEdit domain knowledge; [Req: REQ-…] the request ledger.
Source order: the KC spec is the only source read. The Design is still pending (UJ, due 2027-01-08) and the Figma links
(PM boards E-1 – E-6, V-1 – V-4, rule tables R-E / R-A) were not read in this run by the requester's instruction, so
every row is PM-only (coverage pass 7: 「PM-only: no Design frame yet」) and quotes only the strings the spec text
quotes (Q-19). Platform: web, desktop Chrome at 1440 × 900 on MyEdit demo; no MUI section (REQ-001).

## Part 1 · Effects panel
- R-001 [KC:kc-2-p1-entry] The Video Editor left menu lists 「Uploads」, 「Creations」, 「Text」, 「Subtitles」, 「Stickers」, 「Stock」, 「Transitions」, 「Effects」 in this order with 「Projects」 at the bottom; 「Effects」 sits directly below 「Transitions」 with a sparkle icon.
- R-002 [KC:kc-2-p1-entry; KC:kc-7-shared] Clicking 「Effects」 opens the Effects panel with its categories from top to bottom: 「Recently Used」 first, then 「Retro」, 「Light」, 「Motion」, 「Entertainment」, 「Split」, 「Texture」, 「Atmosphere」, 「Nature」, 「Border」.
- R-003 [KC:kc-2-p1-entry] Each category shows one row of 3 templates with 「See All」 on its right.
- R-004 [KC:kc-2-p1-entry] 「See All」 shows every template of that category (Q-21).
- R-005 [KC:kc-2-p1-entry; KC:kc-7-shared] Hovering a template plays its animated thumbnail; at rest the normal thumbnail shows (as in Transitions).
- R-006 [KC:kc-2-p1-entry] A template has no selected state: after a template is clicked, no template in the panel is shown selected.
- R-007 [KC:kc-2-p1-entry] The Effects panel has no 「None」 item and no grid / list switch.
- R-008 [KC:kc-2-p1-entry; KC:kc-1-goal] 「Recently Used」 records effects, caps its count and orders them as Transitions' Recently Used does (Q-1).
- R-009 [KC:kc-1-goal; KC:kc-7-shared] The panel offers the 121 effects of the MyEdit Video Effects List (2026-12-15) across the nine categories (Q-2).

## Part 1 · Adding an effect
- R-010 [KC:kc-3-p1-add] Clicking a template with nothing selected adds an effect on the Effect track starting at the playhead, 5 seconds long.
- R-011 [KC:kc-3-p1-add] When less than 5 seconds remain from the playhead to the end of the main track, the new effect is shortened to end at the main track's end.
- R-012 [KC:kc-3-p1-add] A new effect is at least 0.1 second long (Q-3).
- R-013 [KC:kc-3-p1-add] Clicking a template with a main-track clip selected adds an effect that starts at the clip's start and is as long as the clip, whatever the playhead.
- R-014 [KC:kc-3-p1-add] With a PiP, a text, a sticker or an audio clip selected, the new effect likewise takes that item's time range.
- R-015 [KC:kc-3-p1-add; KC:kc-5-p1-params] Clicking a template while an effect is selected replaces that effect, keeping its start and length; its parameters and colour become the new template's defaults.
- R-016 [KC:kc-3-p1-add] Dragging a template into the timeline first pauses playback (as Transitions).
- R-017 [KC:kc-3-p1-add] While a template is dragged, the timeline grows upward and shows an Effect track as the drop area; the existing tracks are not affected.
- R-018 [KC:kc-3-p1-add] The drop time is the effect's start, and the effect always goes on the Effect track, also when dropped on the main track, the audio track or another track (Q-4).
- R-019 [KC:kc-3-p1-add] After an effect is added it is selected at once, the Effect track is expanded and the toolbar becomes the parameter bar; no toast appears.

## Part 1 · One effect at a time
- R-020 [KC:kc-3-p1-add] Only one effect can cover a moment and there is one Effect track: an effect added by click or drag that would overlap an existing one is not added and a toast (not a dialog) reads 「There's already an effect here. Try another spot.」 (Q-5).
- R-021 [KC:kc-3-p1-add] Moving an effect onto a place where it would overlap another shows the same toast and the effect returns to where it was.
- R-022 [KC:kc-3-p1-add] Lengthening an effect stops where it meets the neighbouring effect.

## Part 1 · Effect track
- R-023 [KC:kc-4-p1-track] The Effect track is at the top of the timeline, above the PiP rows; from top to bottom: Effect track, PiP rows, main track, audio track.
- R-024 [KC:kc-4-p1-track] A project with no effect shows no Effect track; it appears when a template is dragged into the timeline or the first effect is added, the timeline grows upward, the preview area gets shorter and the tracks below stay where they were.
- R-025 [KC:kc-4-p1-track] An effect is drawn on a dark background with the Effects icon and its name.
- R-026 [KC:kc-4-p1-track] An effect too short for its name shows only the icon; shorter still, only the dark background.
- R-027 [KC:kc-4-p1-track] A selected effect is expanded: its name shows and it can be dragged and resized.
- R-028 [KC:kc-4-p1-track] Clicking elsewhere on the timeline or the preview collapses it: the effect becomes a thin bar of about 5 px with no text, the Effect track keeps its height, the other tracks do not move and the toolbar returns to its default.
- R-029 [KC:kc-4-p1-track] Hovering a collapsed effect only shows it is clickable (pointer cursor): it does not expand or show its name; a click selects and expands it.
- R-030 [KC:kc-4-p1-track; KC:kc-2-p1-entry] An effect can be lengthened, shortened, moved, copied and pasted, and deleted (selected, then Delete or right-click 「Delete」) (Q-6).
- R-031 [KC:kc-4-p1-track] An effect cannot be split.
- R-032 [KC:kc-4-p1-track] Effects are not listed in the Layer panel, and the preview draws no selection box for them.
- R-033 [KC:kc-4-p1-track] Right-clicking an effect opens a menu of 「Copy」 (Ctrl+C), 「Paste」 (Ctrl+V) and 「Delete」 (DELETE), styled like the main-track clip menu with the same shortcuts; it has no 「Add Transition」 or 「Split」.
- R-034 [KC:kc-4-p1-track; KB: KP-050] 「Paste」 is greyed out and does nothing while the clipboard is empty.
- R-035 [KC:kc-4-p1-track] Right-clicking also selects the effect, expands the Effect track and switches the toolbar to the parameter bar.
- R-036 [KC:kc-4-p1-track; KC:kc-1-goal] An effect applies to the whole picture during its time range: the main track and every PiP (text, Photo PiP, sticker) get it; outside its range nothing changes.
- R-037 [KC:kc-4-p1-track] The timeline Display Settings filter keeps its four categories 「Subtitles」, 「Text」, 「Photo PIP」, 「Animated Stickers」, with no entry for effects.
- R-038 [KC:kc-4-p1-track] The Display Settings button (the layer icon at the left of the PiP rows) appears under the same conditions as before; a project whose only overlay items are effects does not show it.

## Part 1 · Parameter bar
- R-039 [KC:kc-5-p1-params] Selecting an effect replaces the toolbar with the parameter bar: the effect's name │ 「Color」 (when the template has one) and its parameters in CMS order │ 「Reset」, 「Delete」; dividers split the three groups, buttons are spaced and styled as the clip toolbar's, and the bar is centred (Q-7).
- R-040 [KC:kc-5-p1-params; KC:Q-dcaae] Every parameter is shown, also beyond four: 「Old Movie」 shows 「Color」 and 「Degree」, 「Grain」, 「Jitter」, 「Flicker」, 「Hair」.
- R-041 [KC:kc-5-p1-params] Each parameter button shows an icon above the parameter's name.
- R-042 [KC:kc-5-p1-params] Clicking 「Color」 shows it selected and opens a small panel right below it (styled as the Fade In / Fade Out panel) with 12 preset colours and Custom (a colour picker and a HEX input); clicking a colour applies and previews it at once, and the Color button's icon shows the current colour (Q-9).
- R-043 [KC:kc-5-p1-params; KB: KP-056] Clicking another parameter shows it selected and opens a small panel right below it with the parameter's name, a slider, a number box and the unit; dragging previews live and a typed value applies (Q-10).
- R-044 [KC:kc-5-p1-params] The small panel stays open during playback, so a value can be changed while the video plays.
- R-045 [KC:kc-5-p1-params; KB: KP-051] Clicking outside closes the small panel; clicking another parameter replaces it with that parameter's panel.
- R-046 [KC:kc-5-p1-params] 「Reset」 returns every parameter and the colour to the template's defaults.
- R-047 [KC:kc-5-p1-params] 「Delete」 on the parameter bar deletes the effect.
- R-048 [KC:kc-5-p1-params; KC:kc-8-open-questions] Each template's parameter names, ranges, defaults, units, icons, colour and default colour are defined per template in the CMS — NOT TESTABLE: the values are not in the spec yet (RD to provide, Q-8); rows compare with a freshly added template and read the slider ends on screen.
- R-049 [KB: KP-004] A typed parameter value outside the slider's range is rejected or set to the nearest end, never to the opposite end.
- R-050 [KB: KP-020] After a parameter or the colour is changed, the preview, the effect on the timeline and the parameter bar (when the effect is selected again) all show the latest value.

## Part 2 · Clip Effects entry
- R-051 [KC:kc-6-p2] In this version Clip Effects is offered for main-track videos and main-track photos only; a PiP, a text or a sticker has no 「Clip Effects」. A clip holds one clip effect at a time: applying another replaces it.
- R-052 [KC:kc-6-p2] A selected main-track video shows the toolbar 「Split」, 「Trim」 │ 「Enhance」, 「Adjust」, 「Clip Effects」, 「Corner」, 「BG Blur」, 「Fade In」, 「Fade Out」, 「Audio」 │ 「Delete」, with dividers where │ is.
- R-053 [KC:kc-6-p2; KC:kc-8-open-questions] 「Enhance」 has its icon and text in a colour gradient (colours to come from Design, Q-11).
- R-054 [KC:kc-6-p2] A selected main-track photo shows 「Split」 │ 「Adjust」, 「Clip Effects」, 「Corner」, 「Cutout」, 「BG Blur」, 「Fade In」, 「Fade Out」 │ 「Delete」 (no Trim, Enhance or Audio; Cutout after Corner).
- R-055 [KC:kc-6-p2] Clicking 「Clip Effects」 (between 「Adjust」 and 「Corner」) shows it selected and opens the template list in the left panel with a title and ✕, laid out as the Effects panel; the left menu shows no item selected (Q-17).
- R-056 [KC:kc-6-p2] The top of the list is a single 「None」 cell, above 「Recently Used」.

## Part 2 · Clip Effects parameters
- R-057 [KC:kc-6-p2; KC:kc-1-goal] Clicking a template applies it to the clip and opens the next page with the effect's name and its parameters (「Color」 and the CMS parameters) stacked vertically; 「Back」 at the top left returns to the list; the top toolbar stays the clip toolbar and does not become the parameter bar (Q-20).
- R-058 [KC:kc-6-p2; KC:Q-dcaae] Every parameter is listed vertically; when they do not fit, the parameter area scrolls and 「Reset」 stays fixed at the bottom.
- R-059 [KC:kc-6-p2] Clicking 「None」 removes the clip's clip effect, the panel stays on the list, and the removal is one Undo step.
- R-060 [KC:kc-6-p2] The bottom of the parameter page holds only 「Reset」, with no button to remove the effect.
- R-061 [KC:kc-6-p2] A template with no parameters also opens the parameter page, showing its thumbnail and name and the grey text 「This effect has no adjustable settings.」 in the parameter area, and no button at the bottom.
- R-062 [KC:kc-6-p2] Clicking the template already applied to the clip goes straight to its parameter page with the adjusted values kept and adds no Undo step.
- R-063 [KC:kc-6-p2] With the panel open, selecting another main-track video or photo keeps the panel and shows that clip's content: its parameter page when it has a clip effect, the list when it has none.
- R-064 [KC:kc-6-p2] With the panel open, selecting any other item or clicking empty space closes the panel.
- R-065 [KC:kc-6-p2; KC:kc-5-p1-params; KC:kc-1-goal] 「Reset」 on the parameter page returns every parameter and the colour to the template's defaults (the shared parameter module).

## Part 2 · Clip effects on the timeline
- R-066 [KC:kc-6-p2] The project cover, the timeline thumbnail and the Layer panel thumbnail do not show the clip effect (the original picture), while the clip-effect mark on the clip still shows.
- R-067 [KC:kc-6-p2] Selecting a clip with a clip effect and clicking 「Clip Effects」 in the toolbar opens the panel on that clip effect's parameter page.
- R-068 [KC:kc-6-p2] The main-track clip right-click menu reads 「Split」 (S), 「Trim」, 「Enhance」, 「Edit Clip Effect」, 「Add Transition」, 「Delete」 (DELETE), styled as the current main-track menu; 「Edit Clip Effect」 appears only on a clip with a clip effect (Q-18).
- R-069 [KC:kc-6-p2] 「Edit Clip Effect」 selects the clip, shows 「Clip Effects」 selected in the toolbar and opens the effect's parameter page in the left panel.
- R-070 [KC:kc-6-p2] A clip with a clip effect shows a clip-effect icon at its bottom right; the icons read clip effect → Fade In → Fade Out, each only when applied, each over a translucent black backing like the Fade marks, and the Fade Out icon is the Fade In icon mirrored left to right.
- R-071 [KC:kc-6-p2] Clicking the clip-effect icon acts as clicking the clip; it does not open the parameter page.
- R-072 [KC:kc-6-p2] When the clip is shortened or the timeline zoomed out so the icons no longer fit (the clip-effect icon counted with the Fade icons), the whole group hides and returns when the clip is long enough again; the duration label hides the same way and the thumbnail is cropped, not squashed.
- R-073 [KC:kc-6-p2] With the icons hidden, the toolbar's 「Clip Effects」 and the right-click 「Edit Clip Effect」 still open the parameter page, however short the clip.
- R-074 [KC:kc-6-p2] After Split, both parts keep the same clip effect.
- R-075 [KC:kc-6-p2] Copy / Paste of clip effects is not part of this version — NOT TESTABLE: main-track clips have no Copy / Paste today, so nothing new can be checked.
- R-076 [KC:kc-6-p2; KC:kc-8-open-questions] A clip effect and a transition can be on the same clip; during the transition's 1 second both play together (Q-16).

## Undo, saving and export
- R-077 [KC:kc-7-shared] Adding, replacing and deleting an effect are each one Undo step, and Redo restores each.
- R-078 [KC:kc-7-shared] Applying, replacing and removing a clip effect are each one Undo step, and Redo restores each.
- R-079 [KC:kc-7-shared] On the parameter bar, releasing a slider and 「Reset」 are each one Undo step; closing the colour panel adds no step (Q-14).
- R-080 [KC:kc-7-shared] On the Clip Effects parameter page, releasing a slider and 「Reset」 are each one Undo step, as on the parameter bar.
- R-081 [KC:kc-7-shared; KB: KP-031; KB: KP-035; KB: KP-068] Effects, with their place, length, parameters and colour, are saved in the project and are there after a reload and when the project is reopened.
- R-082 [KC:kc-7-shared; KB: KP-012] The exported video shows each effect during its time range, as the preview does.
- R-083 [KC:kc-7-shared; KB: KP-031; KB: KP-035] Clip effects and their parameters are saved in the project and are there after a reload and when the project is reopened.
- R-084 [KC:kc-7-shared; KB: KP-012] The exported video shows each clip effect on its clip, as the preview does.
- R-085 [KC:kc-7-shared] GA: view_limitation_popup's category_ID gains 「effect」 and 「Clip Effects」, and each part sends an apply event with template ID and category — NOT TESTABLE: analytics events are not visible in the app.

## Template list shared by both parts
- R-086 [KC:kc-1-goal; KC:kc-7-shared] Effects and Clip Effects offer the same template list: the Clip Effects list has the same categories in the same order and the same templates as the Effects panel.
- R-087 [KC:kc-7-shared] In the Clip Effects list too, hovering a template plays its animated thumbnail.
- R-088 [KC:kc-1-goal] The Clip Effects list's 「Recently Used」 records applied clip effects as Transitions' does (Q-12).

## Premium templates
- R-089 [KC:kc-7-shared] Templates whose Usage in the list is Purchase carry the Premium mark in the Effects panel and the Clip Effects list; templates whose Usage is Free carry none (Q-2, Q-13).
- R-090 [KC:kc-7-shared; KB: KP-041] An account without the matching right still sees Premium templates; clicking one in the Effects panel opens the upgrade dialog (Transitions' Premium style) and adds no effect.
- R-091 [KC:kc-7-shared] For that account, dragging a Premium template into the timeline opens the upgrade dialog and adds no effect.
- R-092 [KC:kc-7-shared] For that account, clicking a Premium template in the Clip Effects list opens the upgrade dialog and applies nothing.
- R-093 [KC:kc-7-shared] An account with the matching right applies Premium templates in both parts with no upgrade dialog (Q-13).

## Open questions
- Q-1 Recently Used of Effects. The spec says only 「何時記錄、筆數上限、排序都同 Transitions」; no approved spec read here gives Transitions' rule (the code-derived KC page, not confirmed by anyone, says it is recorded on apply, holds up to 48, newest first, kept in the browser). Is it shown while empty? Assumption: Effects' Recently Used behaves exactly as Transitions' on the same build. R-008, TC-009. Ask: PM.
- Q-2 The template list 「MyEdit Video Effects List.xlsx」 (SharePoint, 2026-12-15, 121 effects) was not opened in this run: which templates are in each category, which are Usage = Purchase, which have a colour or no parameters. Assumption: the panel totals 121 templates across the nine categories; rows pick templates from what the panel shows and record their names. R-009, R-089, TC-005, TC-124. Ask: QA (access to the list) / PM.
- Q-3 Minimum length. The spec says 「最短 0.1 秒」 but not what happens when the playhead is less than 0.1 s before the main track's end, or at or after it. Assumption: none; TC-015 records what the app does, and any outcome goes to PM as a question. R-012, TC-014, TC-015. Ask: PM.
- Q-4 Length of a dragged effect. The spec sets only its start (the drop time). Assumption: 5 seconds, shortened to the main track's end like a click. R-018, TC-025 – TC-028. Ask: PM.
- Q-5 The overlap toast is marked 「文案草稿」 (PM, 2026-12-15). Is 「There's already an effect here. Try another spot.」 final? Assumption: this text word for word. R-020, TC-029. Ask: PM.
- Q-6 Paste of an effect: where does the copy go (at the playhead, right after the original?), and what if it would overlap? Assumption: it starts at the playhead with the same length, and an overlapping paste shows the R-020 toast. R-030, TC-045, TC-051. Ask: PM.
- Q-7 A Part 1 template with no parameters and no colour: what does the parameter bar show, and is 「Reset」 there (Part 2 hides its buttons in that case)? Assumption: the name │ 「Reset」, 「Delete」, with no middle group; TC-074 records it. R-039, TC-074. Ask: PM.
- Q-8 Parameter definitions (the spec's own open question to RD): names, ranges, defaults, units, colour and icons per template. Until RD gives them, rows compare values with a freshly added template and read ranges from the slider ends. R-048, R-049, TC-066, TC-067, TC-071. Ask: RD.
- Q-9 Custom HEX input: what does an invalid HEX do, and does it apply on Enter or as typed? Assumption: a valid HEX applies on Enter; an invalid one is not applied and the previous colour stays. R-042, TC-062, TC-063. Ask: PM.
- Q-10 Live preview while dragging a slider (「拖曳即時預覽」): how much delay is allowed? Assumption: no visible lag; the preview keeps up with the knob. R-043, TC-065, TC-087. Ask: PM.
- Q-11 Enhance gradient colours and the parameter icons are open with Design (spec open question). Assumption: Enhance's icon and text are a colour gradient, unlike the other black icons; colours and icons are not judged. R-053, TC-079. Ask: Design.
- Q-12 「兩部分共用 … Recently Used」: do Effects and Clip Effects share one Recently Used list, or does each keep its own? Assumption: none; TC-131 records whether an effect applied in one part appears in the other's list. R-088, TC-131. Ask: PM.
- Q-13 Premium right: which plan counts as 「對應權限」, and does an account with it still see the Premium mark? Assumption: the main test account can apply Premium templates, and the mark is shown to it as Transitions shows its own; TC-129 records it. R-089, R-093, TC-129, TC-130. Ask: PM.
- Q-14 Undo of colour and typed values: the spec counts slider release and Reset and says closing the colour panel adds no step. Is each colour click one step, and is one typed number one step? Assumption: yes to both. R-079, TC-121, TC-133. Ask: PM.
- Q-15 Order of an effect, a clip effect, Adjust and BG Blur (the spec's open question to RD; PM suggests the effect after Adjust, and the BG Blur background also gets the effect). Assumption: the PM suggestion; TC-112 records the look. R-036, TC-112. Ask: RD.
- Q-16 A transition and a clip effect playing together for the transition's 1 second (the spec's open question to RD: can it be done?). Assumption: the spec rule; TC-109 records it. R-076, TC-109. Ask: RD.
- Q-17 The Clip Effects panel title: the spec says 「標題＋✕」 but gives no text. Assumption: the title names the panel; the text is recorded. R-055, TC-082. Ask: PM / Design.
- Q-18 Right-click menu of a main-track photo with a clip effect: the spec's menu (with 「Trim」 and 「Enhance」) is the video's, and photos have neither. Assumption: the photo's current menu with 「Edit Clip Effect」 added; TC-102 records the items. R-068, TC-102. Ask: PM.
- Q-19 Figma not read in this run (Design pending, UJ, due 2027-01-08; PM boards E-1 – E-6, V-1 – V-4 and rule tables R-E / R-A): every row is PM-only, layouts are not compared with a frame, and strings come only from the spec text. No row: the Figma read belongs to the next draft, which may change rows.
- Q-20 Clip Effects parameter controls: the spec stacks 「Color」 and the parameters vertically but does not say whether 「Color」 offers the same 12 colours + Custom or whether each parameter has a number box. Assumption: the same controls as the parameter bar (「參數模組」 shared by both parts). R-057, TC-087. Ask: PM.
- Q-21 「See All」: how does the user get back to the categories, and does the category page keep the panel's layout? Assumption: none; TC-004 records the way back. R-004, TC-004. Ask: PM.

## Added 2026-12-28 — coverage passes and standing inputs

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft: every requirement above (web, demo, rows wait for the build, no MUI) |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-001 | n/a (no model choice in this feature) |
| KP-002 | n/a (no count, size or storage limit on inputs) |
| KP-003 | n/a (no prompt) |
| KP-004 | R-049 |
| KP-005 | n/a (the parameter panels have a slider and a number box; the spec draws no stepper buttons) |
| KP-006 | n/a (no import in this feature) |
| KP-007 | n/a (no async job: effects apply locally; export progress is the export feature's) |
| KP-008 | n/a (no async job) |
| KP-009 | n/a (no cancellable job) |
| KP-010 | n/a (no job that can fail) |
| KP-011 | n/a (no running job) |
| KP-012 | R-082, R-084 |
| KP-013 | n/a (no import; orientation is the upload feature's) |
| KP-014 | n/a (file naming is the export feature's) |
| KP-015 | n/a (no audio setting) |
| KP-016 | n/a (no chosen result duration) |
| KP-017 | n/a (repeated export is the export feature's) |
| KP-018 | n/a (effects sit on their own track and overlap no other object; R-029 checks the click) |
| KP-019 | n/a (the spec does not link selecting an effect to the playhead) |
| KP-020 | R-050 |
| KP-021 | n/a (no text input on a canvas) |
| KP-022 | n/a (no generated project) |
| KP-023 | n/a (timeline playback is unchanged by this feature) |
| KP-024 | n/a (no multi-step flow) |
| KP-025 | n/a (leaving the editor is not part of this feature) |
| KP-026 | n/a (no leave dialog in this feature) |
| KP-027 | n/a (no leave dialog in this feature) |
| KP-028 | n/a (no layout switch in this feature) |
| KP-029 | n/a (the spec states its own pause rule, R-016, and keeps panels open during playback, R-044) |
| KP-030 | n/a (templates here replace an effect, not a prompt or media; R-015 states the reset) |
| KP-031 | R-081, R-083 |
| KP-032 | n/a (no library or history item) |
| KP-033 | n/a (no saving of results) |
| KP-034 | n/a (no library item) |
| KP-035 | R-081, R-083 |
| KP-036 | n/a (no generation) |
| KP-037 | n/a (no model name) |
| KP-039 | n/a (no credits) |
| KP-040 | n/a (no credits) |
| KP-041 | R-090 |
| KP-042 | n/a (no trial) |
| KP-043 | n/a (no credits) |
| KP-044 | n/a (no entry from another page; entries are inside the editor) |
| KP-045 | n/a (no launcher or menu entry outside the editor) |
| KP-046 | n/a (no route of its own) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | n/a (not a MyEdit Agent skill) |
| KP-050 | R-034 |
| KP-051 | R-045 |
| KP-052 | n/a (desktop Chrome at 1440 × 900 only, REQ-001) |
| KP-053 | n/a (the spec places the small panels under their buttons; no overlay over needed controls is stated) |
| KP-054 | n/a (Video Editor is not a Light Mode tool page) |
| KP-055 | n/a (Video Editor is not a Light Mode tool page) |
| KP-056 | R-043 |
| KP-057 | n/a (Video Editor is not a Light Mode tool page) |
| KP-058 | n/a (no dropdown) |
| KP-059 | n/a (categories are stacked sections, not chips) |
| KP-060 | n/a (the spec shows no timecode) |
| KP-061 | n/a (MUI is not part of this draft, REQ-001) |
| KP-062 | n/a (MUI is not part of this draft, REQ-001) |
| KP-063 | n/a (MUI is not part of this draft, REQ-001) |
| KP-064 | n/a (desktop Chrome only, REQ-001) |
| KP-066 | n/a (no Project-producing tool) |
| KP-067 | n/a (no storage-full case) |
| KP-068 | R-081 |
| KP-069 | n/a (no import) |
| KP-070 | n/a (file naming is the export feature's) |
| KP-071 | n/a (not a new tool: a panel inside Video Editor) |
| KP-072 | n/a (not a new tool) |
| KP-073 | n/a (not a new tool; Pricing is not named by the spec) |
| KP-074 | n/a (no route of its own) |
| KP-075 | n/a (no tool card) |

### Job states

| Job | Start | Done | Failure | Leave and return |
|---|---|---|---|---|
| Export with effects | TC-076 | TC-076 | n/a (spec silent; export failure is the export feature's) | n/a (spec silent) |
| Export with clip effects | TC-110 | TC-110 | n/a (spec silent; export failure is the export feature's) | n/a (spec silent) |
| Project saved with effects and clip effects | TC-077, TC-111 | TC-077, TC-111 | n/a (spec silent) | TC-077, TC-111 (reload and reopen) |

### Error classes

| Job | Error copy |
|---|---|
| Effects and Clip Effects | n/a (local edits: the spec names no error, credit or server job) |

### Exit × stage

| Stage | ✕ or click outside | Back | Select another item | Click empty space |
|---|---|---|---|---|
| Clip Effects list | TC-082 | n/a (the list has no Back) | TC-093, TC-095 | TC-096 |
| Clip Effects parameter page | TC-096 | TC-085 | TC-094, TC-095 | TC-096 |
| Parameter bar colour panel | TC-069 | n/a (no Back) | TC-070 | TC-069 |
| Parameter bar parameter panel | TC-069 | n/a (no Back) | TC-070 | TC-069 |
| See All page of a category | n/a (spec silent, Q-21) | TC-004 | n/a (spec silent) | n/a (spec silent) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | None: 「Uploads」 is a menu name, not a file transfer | The left menu read on screen | TC-001 |
| R-066 | The engine makes thumbnails without the clip effect | The project cover in My Projects, the timeline thumbnail and the Layer panel thumbnail after applying | TC-097 |
| R-081 | The effect settings are kept with the project, not only on the page | Reload the page and reopen the project from My Projects | TC-077 |
| R-083 | The clip-effect settings are kept with the project | Reload the page and reopen the project from My Projects | TC-111 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-013 | main-track video selected | TC-016 |
| R-013 | main-track photo selected | TC-017 |
| R-014 | Photo PiP selected | TC-018 |
| R-014 | text selected | TC-019 |
| R-014 | sticker selected | TC-020 |
| R-014 | audio selected | TC-021 |
| R-018 | dropped on the Effect track | TC-025 |
| R-018 | dropped on the main track | TC-026 |
| R-018 | dropped on the audio track | TC-027 |
| R-018 | dropped on a PiP row | TC-028 |
| R-020 | click with the playhead inside an effect | TC-029 |
| R-020 | click whose 5 s would reach an effect | TC-030 |
| R-020 | click with a clip selected over an effect | TC-031 |
| R-020 | drag onto an effect | TC-032 |
| R-022 | right handle towards the next effect | TC-034 |
| R-022 | left handle towards the previous effect | TC-035 |
| R-028 | click on the timeline | TC-039 |
| R-028 | click on the preview | TC-040 |
| R-030 | right handle | TC-042 |
| R-030 | left handle | TC-043 |
| R-030 | move | TC-044 |
| R-030 | Copy and Paste by keys | TC-045 |
| R-030 | Delete by key | TC-046 |
| R-033 | menu Copy and Paste | TC-051 |
| R-033 | menu Delete | TC-052 |
| R-036 | main track, Photo PiP, text, sticker | TC-053 |
| R-036 | outside the range | TC-054 |
| R-042 | preset colour | TC-060 |
| R-042 | Custom colour picker | TC-061 |
| R-042 | Custom HEX | TC-062 |
| R-040 | Degree, Grain, Jitter, Flicker, Hair | TC-064, TC-073 |
| R-051 | main-track video | TC-084 |
| R-051 | main-track photo | TC-094 |
| R-051 | Photo PiP, video PiP, text, sticker (no Clip Effects) | TC-081 |
| R-063 | another video without a clip effect | TC-093 |
| R-063 | a photo with a clip effect | TC-094 |
| R-064 | another item selected | TC-095 |
| R-064 | empty space clicked | TC-096 |
| R-077 | add | TC-113 |
| R-077 | replace | TC-114 |
| R-077 | delete | TC-115 |
| R-078 | apply | TC-116 |
| R-078 | replace | TC-117 |
| R-078 | remove with None | TC-118 |
| R-089 | Free template, Effects panel and Clip Effects list | TC-124, TC-125 |
| R-089 | Premium template (Usage Purchase), Effects panel and Clip Effects list | TC-124, TC-125 |
| R-093 | Effects panel | TC-129 |
| R-093 | Clip Effects list | TC-130 |

### Entry points
- `Video Editor › left menu › Effects` — primary for Part 1 (spec, kc-2-p1-entry); web; Sections 「Effects panel」 to 「Effects parameter bar」.
- `Video Editor › select a main-track video or photo › toolbar › Clip Effects` — primary for Part 2 (spec, kc-6-p2); web; Sections 「Clip Effects entry」 to 「Clip effects on the timeline」.
- `Video Editor › right-click a main-track clip with a clip effect › Edit Clip Effect` — second Part 2 entry (spec, kc-6-p2): TC-099, TC-101, TC-102, TC-107 reach the parameter page from it.
- Drag of a template from the Effects panel into the timeline — second Part 1 entry (spec, kc-3-p1-add): TC-023 – TC-028, TC-032.
- No toolbar sheet: `product.json` for myedit has no `entry_points`, so `entry-points.ts` has nothing to read; the spec names no other entry (the KC Enhance spec says the clip menu also opens from the clip's ⋯ button and the canvas: those menus are the same menu, recorded by TC-099).

### Build checks
- None yet: no demo build with this feature and no RD Note to read (standing input 3).
