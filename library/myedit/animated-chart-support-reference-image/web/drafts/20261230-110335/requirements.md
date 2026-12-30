# Animated Chart: Support Reference Image — requirements (web)
Spec: kc-animated-chart-support-reference-image-20261230-ba88f31.md — the Knowledge Center text spec
`myedit/features/animated-chart-support-reference-image.md` (version ba88f31, PM Christine Lin, ready_for_rd, updated
2026-12-16, Jira ME-1907, Design not needed), read whole on 2026-12-30. Linked specs read for what it says stays as
before: `features/agent-skill-csv-to-chart.md` (the original Animated Chart) and `features/agent-skill-creative-reel.md`
› Video Style 選擇 (`specs/2026-12-30/extracted/linked-*.md`, `links.json`).

**These rows wait for the build.** RD has only just started (2026-12-30): the test site https://demo.myedit.online has
no build with this feature yet. Every row's Precondition starts 「The test site runs a build with this feature
(confirmed by QA)」; no row can run until QA confirms that build. KC planning: Alpha 2027-01-12, release with v6.1
(2027-01-28).

Tags: [KC:<section>] a section of the spec (boards `kc-1` – `kc-7` in `extracted/boards/`); [KC-orig] the original
Animated Chart spec; [KC-reel] the Creative Reel Video Style rule; [KB: KP-…] product domain knowledge; [Req: REQ-…]
the request ledger.
Figma: the spec's Figma links (the rules frame 15909-43197 and the copy table 15877-43195) are not read in this run and
not owed (run brief); every expected text is quoted from the KC text. MUI is not part of this draft.
Platform: web, desktop Chrome at 1440 × 900 on demo (product profile), MyEdit Agent with the Animated Chart skill.

Fixtures (made by QA before the run, kept out of git):
- `chart-sales.csv`: a valid CSV under 1 MB with at most 200 rows and 200 columns and its units named (so IRIS need not ask for them).
- A topic prompt with findable data, e.g. 「global EV sales by year」 (the original spec's example).
- Reference images with a clearly recognisable style (colour palette, background): `ref-a.png` 600 × 400, `ref-b.png` 600 × 400 in a different style, `ref-a.jpg`, `ref-a.jpeg`, `ref-a.webp` (600 × 400 each).
- Size fixtures: `big-landscape.png` 3000 × 2000, `big-portrait.png` 1000 × 3000, `edge-768.png` 768 × 512, `edge-769.png` 769 × 513, `exif-6.jpg` (a portrait photo stored landscape with EXIF Orientation 6, upright reference made first, KP-069).
- Unsupported or broken images: `ref.gif`, `ref.bmp`, `broken.png` (a text file renamed .png).

## Input box (Animated Chart selected)
- R-001 [KC:copy] With Animated Chart selected, the input box placeholder reads 「Upload a CSV or describe the data to look up. Add an image if you want a specific style.」
- R-002 [KC:copy] The Animated Chart guide card's Steps read 「Upload a CSV or describe a topic → pick a style or add your own image → get your video」.
- R-003 [KC:copy; KC-orig] The Skills dropdown item and the guide card's You'll get and Tags are unchanged: dropdown 「Turn your data or a topic into an animated chart video.」 with 「1 CSV file or a topic」 and 「CSV up to 1 MB」; You'll get 「An animated chart video from your CSV or data found online.」; tags 「1 CSV file or a topic → 1 video · 1080p」.
- R-004 [KC:user-flow 2] With Animated Chart selected, attaching an image is not blocked (as in the rest of the Agent).
- R-005 [KC:user-flow 2] The attached image shows in the input box as a normal image thumbnail.
- R-006 [KC:user-flow 2] The thumbnail's × removes the image before sending.
- R-007 [KC:user-flow 2; KC:error-handle] Format and count checks happen only after sending: a second image or an image of an unsupported format attaches with no message, popup or block.

## Input format
- R-008 [KC:user-flow 1; KC:input-format] The reference image is optional: 1 CSV or a topic with no image sends and the flow goes on (to the chart templates, R-012).
- R-009 [KC:input-format] jpg, jpeg, png and webp images are accepted as the reference image.
- R-010 [KC:input-format; KC:error-handle] An image whose long side is over 768 px is scaled in proportion to 768 px on the long side before upload (landscape: width, portrait: height); an image of 768 px or less on the long side is not scaled (Q-7).
- R-011 [KC:input-format; KC:error-handle] The resize is not an error: the user sees no notice, IRIS does not mention it, and the flow goes on as with a small image.

## Chart templates (no reference image)
- R-012 [KC:user-flow 3; KC:chart-templates] With no reference image, IRIS always shows the chart templates first and asks the user to pick one or to add their own image as the reference: with a CSV, with a topic, and also when the prompt describes a style in words.
- R-013 [KC:chart-templates; KC-reel] Hovering a template card plays its preview video.
- R-014 [KC:chart-templates; KC-reel] Clicking a template card sends the choice at once and goes to the next step, with no further confirm.
- R-015 [KC:chart-templates] After the choice is sent, the template options fold away.
- R-016 [KC-reel] The user's sent message shows the chosen template, and hovering it there plays its preview as well.
- R-017 [KC:chart-templates] The number and content of the templates follow the kick-off (module default chart images and preview videos) (Q-1).
- R-018 [KC:user-flow 3; KC:chart-templates] At the template step the user may add their own image instead of picking a template; that image is then the reference (Q-8).
- R-019 [KC:user-flow 4; KC:chart-templates; KC-orig] After a template or an own image, IRIS goes on to the video settings (Duration, Aspect Ratio, Language) for the user to confirm, as in the original flow; IRIS may ask about missing CSV information first (#c7890d3f9815).

## Reference image attached
- R-020 [KC:user-flow 3; KC:chart-templates] With a reference image attached to the message, the template step is skipped and IRIS confirms it received the CSV and the reference image (topic + image: Q-5).
- R-021 [KC:user-flow 4] IRIS then lists the video settings for confirmation, and generation starts once they are confirmed.

## Result
- R-022 [KC:user-flow 5] The AI makes the chart video in the style of the chosen template or of the reference image (Q-9).
- R-023 [KC:user-flow 5; KC:output-format; KC-orig] Result, My Library and EDM are unchanged: the result video shows in the chat with the note that it is saved to the Animated Chart folder; play opens the video result preview popup with 「Open in Editor」 and 「Download」; the video is saved in My Library › Video › Animated Chart; the result-ready mail has the subject 「Your Animated Chart Video result is ready!」 and the CTA 「Access Your Animated Chart Video」.
- R-038 [KC:user-flow 5; KC-orig] A failed reference-image generation sends the unchanged failure mail 「Your Animated Chart Video result failed to generate.」 — NOT TESTABLE: a failed generation cannot be forced on demo.
- R-024 [KC:output-format; KC-orig] Output, generation time and Cost are unchanged: an mp4 at 1080p, 5–20 s long, made in about 5–7 minutes under the existing Video Generation Processing UI; the credits charged with a reference image equal those charged without one for the same data and settings (Q-6).

## Error handling (after sending, in IRIS's reply)
- R-025 [KC:error-handle; KC:input-format] More than 1 image (at most 1 each time, the first message and a revision alike): after sending, IRIS's reply tells the user (example: asks which image to use) and no popup shows; the reply's wording is not fixed (Q-2).
- R-026 [KC:error-handle] An image of an unsupported format (not jpg, jpeg, png, webp): after sending, IRIS's reply tells the user and no popup shows (Q-3).
- R-027 [KC:error-handle] An image with no CSV and no topic: after sending, IRIS's reply tells the user and no popup shows (Q-4).
- R-028 [KC:error-handle] Other upload errors (an image file that cannot be read): after sending, IRIS's reply tells the user and no popup shows.

## Revision
- R-029 [KC:user-flow 6; KC:input-format] When revising a result in the chat, the user may attach 1 new reference image, and the new video uses the new image instead (after a reference-image result and after a template result).

## Product rules (domain knowledge, standing input 6)
- R-030 [KB: KP-013, KP-069] A reference image with EXIF orientation shows upright in the input box thumbnail, and the image used (after any resize) keeps that upright orientation.
- R-031 [KB: KP-007, KP-008] Generation with a reference image shows progress that never goes back and ends in a result or a failure, never stays processing.
- R-032 [KB: KP-029] A template preview playing on hover stops when the pointer leaves the card and once a template has been chosen; it never keeps playing in the background.
- R-033 [KB: KP-050, KP-056] A template card's hover state looks different from its normal state.
- R-034 [KB: KP-039, KP-040] With enough credits no credit-shortage or purchase dialog shows on starting a reference-image generation, and the balance shown updates after the charge without a reload.
- R-035 [KB: KP-031, KP-068] The reference-image result is still in My Library › Video › Animated Chart after a page reload.
- R-036 [KB: KP-006] A rejected image (unsupported or unreadable) never leaves the chat waiting: IRIS replies.
- R-037 [Rule 2: wait thresholds] While IRIS prepares the chart templates or a reply, a waiting animation shows; no wait over 5 s without animation, or over 10 s with one, before IRIS's reply starts.

## Open questions
- Q-1 [R-017] The template count and content are 「per the kick-off」, an RD document on the Figma page that this run could not open. Assumption: the rows record how many templates show and check each has a preview video; RD or PM to give the list (TC-007, TC-010).
- Q-2 [R-025] With 2 images the spec's example is that IRIS asks which one to use, but it does not say what follows. Assumption: after the user picks one, the flow goes on as with one attached image (template step skipped, then the video settings) (TC-031, TC-038).
- Q-3 [R-026] After IRIS says the image format is not supported, the spec does not say whether the flow waits for another image, goes on to the chart templates without the image, or generates. Assumption: no video is generated with the unsupported image; the row records the next step IRIS offers, and anything else is a Fail (question) for PM (TC-032, TC-033).
- Q-4 [R-027] With an image and no CSV or topic, the spec says only that IRIS tells the user. Assumption: no generation starts and IRIS asks for a CSV or a topic (TC-034).
- Q-5 [R-020] The spec says that with a reference image IRIS confirms it received 「the CSV and the reference image」; it does not say what IRIS confirms for a topic plus an image. Assumption: the template step is skipped there too and IRIS acknowledges the topic and the image (TC-018, TC-015).
- Q-6 [R-024] Cost 「follows the original spec」, but the original Animated Chart spec states no credit number. Assumption: the charge with a reference image equals the charge without one for the same CSV and settings; the rows do not check an absolute price (TC-030).
- Q-7 [R-010] The resize happens before upload and the user is told nothing, so it is visible only in what is sent. Assumption: the upload request in Chrome DevTools (Network) carries the image, whose pixel size can be read; RD to say where QA can see it if not (TC-022 – TC-025, TC-026).
- Q-8 [R-018] At the template step the user may 「upload their own image」, but the spec does not say how: through the input box with a message, or a control in the template list. Assumption: attach the image in the input box and send it (TC-014, TC-015).
- Q-9 [R-022] 「In the style of the template or reference image」 has no acceptance criterion. Assumption: judged by eye; the chart video's colours and look clearly follow the template preview or the image, and two different images give visibly different styles (TC-012 – TC-015, TC-017, TC-018, TC-036, TC-037).

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-038 (this draft; the build caveat in every Precondition) |

### Job states

| Job | Start / loading | Success | Failure | Leave and return | Longest wait |
|---|---|---|---|---|---|
| Chart template step | TC-007 | TC-011 | n/a (spec silent: no failure state of the template list is defined) | n/a (spec silent) | TC-007 |
| Generation with a reference image | TC-017 | TC-017 | n/a (a failed generation cannot be forced on demo; failure handling is the original spec's, unchanged) | TC-029 | TC-017 |
| Revision with a new reference image | TC-036 | TC-036 | n/a (cannot be forced) | n/a (spec silent) | TC-036 |

### Exit × stage

| Stage | Leave the Agent page |
|---|---|
| Chart templates showing | n/a (spec silent: the original spec states leaving only during generation) |
| Generating with a reference image | TC-029 |

### Error classes

| Class | Row |
|---|---|
| More than 1 image | TC-031, TC-038 |
| Unsupported format | TC-032, TC-033 |
| Image without CSV or topic | TC-034 |
| Other upload error | TC-035 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | None: 「Upload」 is part of the placeholder copy, nothing is sent | The placeholder read on screen | TC-001 |
| R-002 | None: 「Upload」 is part of the guide card copy, nothing is sent | The Steps read on screen | TC-002 |
| R-015 | None beyond the screen: the template choice is sent as a chat message | The sent message and the folded options on screen | TC-011 |
| R-007 | No format or count check before Send | The input box and page after each attach: no popup, toast or red state, the file stays attached | TC-006 |
| R-010 | The image is scaled before upload; what is sent is 768 px on the long side | Chrome DevTools Network: the uploaded image's pixel size (Q-7) | TC-022, TC-023, TC-024, TC-025 |
| R-011 | IRIS says nothing about the resize | Every IRIS reply up to the video settings read for any size or resize remark | TC-022 |
| R-024 | The charge does not change with a reference image | The credit ledger and the balance before and after two generations with the same CSV and settings | TC-030 |
| R-028 | An unreadable image is reported in IRIS's reply, not in a popup | The page after Send: no popup, IRIS's reply | TC-035 |
| R-030 | The resized image keeps the EXIF orientation | The uploaded image in DevTools Network compared with the upright reference | TC-026 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-009 | PNG (.png) | TC-016 |
| R-009 | JPG (.jpg) | TC-019 |
| R-009 | JPEG (.jpeg) | TC-020 |
| R-009 | WEBP (.webp) | TC-021 |
| R-010 | Landscape over 768 (3000 × 2000) | TC-022 |
| R-010 | Portrait over 768 (1000 × 3000) | TC-023 |
| R-010 | Exactly 768 on the long side (not scaled) | TC-024 |
| R-010 | 769 on the long side (just over) | TC-025 |
| R-012 | CSV only | TC-007 |
| R-012 | Topic only | TC-008 |
| R-012 | Prompt describing a style, no image | TC-009 |
| R-022 | Data=CSV | TC-012, TC-014, TC-017 |
| R-022 | Data=topic | TC-013, TC-015, TC-018 |
| R-022 | Style=template | TC-012, TC-013 |
| R-022 | Style=image at the template step | TC-014, TC-015 |
| R-022 | Style=attached image | TC-017, TC-018 |
| R-025 | 2 images with the first message | TC-031 |
| R-025 | 2 images while revising | TC-038 |
| R-026 | GIF | TC-032 |
| R-026 | BMP | TC-033 |
| R-029 | Revising a reference-image result | TC-036 |
| R-029 | Revising a template result | TC-037 |

### Combinations
- Setting Data: CSV, topic
- Setting Style: template, image at the template step, attached image

| Combination | Rows |
|---|---|
| Data=CSV · Style=template | TC-012 |
| Data=CSV · Style=image at the template step | TC-014 |
| Data=CSV · Style=attached image | TC-017 |
| Data=topic · Style=template | TC-013 |
| Data=topic · Style=image at the template step | TC-015 |
| Data=topic · Style=attached image | TC-018 |

### Entry points
- primary: MyEdit Agent › Skills dropdown › Animated Chart (spec, user flow 1) — every Section except the one below.
- My Library › Video › Animated Chart › 「Create New」 (original spec: opens the Agent in a new tab with the skill selected) — Section 「Entry › My Library › Animated Chart」, TC-039.
- My Library › Video › Animated Chart empty state › 「Start Now」 (original spec, same landing) — same Section, TC-040.
- My Library › Animated Chart failure card › retry (original spec) — not added: needs a failed generation, which cannot be forced (update-plan.md › Not added).

### Controls
Text spec, no Figma inventory (pass 11 traced by hand): Skills dropdown › Animated Chart (every row's Precondition, TC-003); input box placeholder (TC-001); attach image (TC-004); thumbnail × (TC-005); Send (TC-004, TC-007); guide card (TC-002, TC-003); template card hover (TC-010) and click (TC-011); chosen template in the sent message, hover (TC-011); 「Open in Editor」 / 「Download」 in the preview popup (seen, TC-027); My Library 「Create New」 (TC-039) and 「Start Now」 (TC-040).

### Domain rules

| Entry | Requirements |
|---|---|
| KP-006 | R-036 |
| KP-007, KP-008 | R-031 |
| KP-013, KP-069 | R-030 |
| KP-029 | R-032 |
| KP-031, KP-068 | R-035 |
| KP-039, KP-040 | R-034 |
| KP-050, KP-056 | R-033 |
| KP-002 | R-025, R-026 (the spec decides this tool's way: not blocked at attach, told in IRIS's reply after Send; the rule's 「never accepted silently」 is what those rows check) |
| KP-001, KP-003, KP-004, KP-005 | n/a (no model choice, prompt limit, numeric field or stepper in this change) |
| KP-009, KP-010, KP-011 | n/a (no cancel, no forced failure, and the input box during generation is not changed by this spec) |
| KP-012, KP-014, KP-015, KP-016, KP-017, KP-070 | n/a (result, download and file are unchanged from the original Animated Chart; this change adds no audio, duration or download rule) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023, KP-035 | n/a (no editor, timeline or project in this change) |
| KP-024, KP-025, KP-026, KP-027, KP-028 | n/a (the Agent chat's leave and layout behaviour is not changed by this spec) |
| KP-030 | n/a (a chart template sets the style; it overwrites no prompt or media) |
| KP-032, KP-033, KP-034, KP-036, KP-037 | n/a (My Library items unchanged; KP-036 is for images, this result is a video) |
| KP-041, KP-042, KP-043, KP-046 | n/a (sign-in, trial and pricing are not changed; the spec states no credit number, Q-6) |
| KP-044, KP-045, KP-047, KP-048, KP-049 | n/a (menus, Open in Editor hand-over and skill routing are not changed by this spec) |
| KP-051, KP-052, KP-053, KP-054, KP-055, KP-057, KP-058, KP-059, KP-060 | n/a (no new menu, chip or timecode; desktop Chrome at 1440 × 900; the spec states no theme for the Agent page) |
| KP-061, KP-062, KP-063 | n/a (MUI not part of this draft, run brief) |
| KP-064 | n/a (this table runs in Chrome only, run-web.md) |
| KP-066, KP-067 | n/a (the change adds no storage rule; the result saves as before) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: a change inside the existing Animated Chart skill) |
