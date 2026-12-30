# Image to Video: Support Motion Path for Seedance 2.5 — requirements (web)
Spec: kc-image-to-video-support-motion-path-for-seedance-2-5-20261230-df83d0e.md (Knowledge Center
`myedit/features/image-to-video-support-motion-path-for-seedance-2-5.md`, version df83d0e, PM Christine Lin, updated
2026-12-11, status `ready_for_rd`, Jira ME-1876, Design: not needed; read 2026-12-30).

**The rows wait for the build.** RD has only just started: the test site https://demo.myedit.online has no build with
this feature yet, so no row can run until QA confirms a demo build that has it. Every row's Precondition starts with
「The test site runs a build with this feature (confirmed by QA)」.

Tags: [KC spec › <heading>] the spec above; [KC#7c0e15f5a929] its answered question (merged into the spec);
[KC: derived-…] a Knowledge Center page written from the code (「未經人確認」), which may not set an Expected Result
(product profile, standing input 7); [KB: KP-…] product domain knowledge. Sources and authority: `knowledge-center.md`.

**How the existing behaviour is checked.** The spec changes one part of an existing tool: Motion Path, live on
Seedance 2.0, is opened to Seedance 2.5. It names the existing behaviour's sources (the Figma 「-> Motion Path Spec」
page and the code-derived Motion Path page) instead of restating it. The Figma is not read in this run (not owed) and
the code-derived page may not set expected text, so the rows below check Seedance 2.5 **against Seedance 2.0 on the
same build** (parity): what Seedance 2.0 shows and does is the expected result, and no row quotes an on-screen text
the spec does not state. Platform: web, desktop Chrome at 1440 × 900 (product profile), signed in on demo.

## Motion Path availability
- R-001 [KC spec › Goal] On Image to Video's Custom tab with the model Seedance 2.5 chosen, the Motion Path card is shown (before this feature Seedance 2.5 users could not see it).
- R-002 [KC spec › Goal; KC: derived-image-to-video-motion-path › Entry and Availability] Seedance 2.0 keeps its Motion Path card: the existing behaviour is unchanged.
- R-003 [KC spec › Goal] Only Seedance 2.5 is added: models other than Seedance 2.0 and Seedance 2.5 still show no Motion Path card.
- R-004 [KC spec › Goal; KC: derived-video-generation-model-options] Seedance 2.5 shows the Motion Path card in both of its modes, Flash and Pro (Q-2).

## Motion Path on Seedance 2.5 behaves as on Seedance 2.0
- R-010 [KC spec › Spec Sources (existing Motion Path behaviour)] With no photo added, the Motion Path toggle on Seedance 2.5 cannot be turned on and gives the same reason as on Seedance 2.0.
- R-011 [KC spec › Spec Sources] On Seedance 2.5, Motion Path and the Last Frame option exclude each other as on Seedance 2.0: with one on, the other cannot be turned on and gives the same reason as on Seedance 2.0.
- R-012 [KC spec › Spec Sources] On Seedance 2.5 the Motion Path intro bubble and the tutorial appear, look and close as on Seedance 2.0; once seen in a browser they do not appear again for the other model (Q-5).
- R-013 [KC spec › Spec Sources] On Seedance 2.5 the path drawing dialog works as on Seedance 2.0: drawing, the eraser, the size slider, clearing all paths, Confirm (paths kept and drawn on the card's thumbnail), and Cancel or X (changes discarded).
- R-014 [KC spec › Spec Sources] With Motion Path on for Seedance 2.5, the prompt box shows the same placeholder and the same prompt chips as on Seedance 2.0, and each chip adds and removes the same sentence.
- R-015 [KC spec › Spec Sources] On Seedance 2.5 with a confirmed path, replacing the photo, cropping it and changing the aspect ratio show the same warnings as on Seedance 2.0 and clear or keep the paths the same way.

## Model and mode switching
- R-020 [KC spec › Goal; Q-3] Switching from Seedance 2.0 to Seedance 2.5 with Motion Path on and a confirmed path: what happens to the toggle and the path is not stated (Q-3).
- R-021 [KC spec › Goal; Q-3] Switching between Flash and Pro on Seedance 2.5 with Motion Path on keeps the toggle on and the confirmed path (Q-3 assumption).
- R-022 [KC spec › Goal; KB: KP-001] Switching from Seedance 2.5 with Motion Path on to a model without Motion Path hides the Motion Path card and its prompt chips, and the settings and price shown are that model's; whether the path returns on switching back is not stated (Q-3).
- R-023 [KB: KP-001; Q-7] With Motion Path on, Seedance 2.5 offers the same durations and aspect ratios as with Motion Path off (Q-7 assumption).

## Generate with Motion Path
- R-030 [KC spec › Goal] With Motion Path on and at least one confirmed path on Seedance 2.5, Generate makes a video in which the camera or subject moves along the drawn path.
- R-031 [KB: KP-007, KP-008] The generation's progress starts at 0, never goes back, and ends in a final state (done or failed).
- R-032 [KB: KP-016] The video has the chosen duration.
- R-033 [KB: KP-015] With Audio Off the video has no audio track; with Audio On it has one.
- R-034 [KB: KP-012] The downloaded video matches the preview in content, aspect ratio, duration and audio.
- R-035 [KC spec › Spec Sources] With Motion Path on but no path drawn, Seedance 2.5 behaves as Seedance 2.0 does in the same state: the price on Generate and the kind of generation (ordinary or Motion Path) are the same as on Seedance 2.0.

## Credits
- R-040 [KC spec › Pricing Plan Differences; KC#7c0e15f5a929] A Motion Path generation on Seedance 2.5 is charged under its own credit action ID, separate from the action ID of an ordinary Seedance 2.5 generation.
- R-041 [KC spec › Pricing Plan Differences; KC#7c0e15f5a929] The credits for a Seedance 2.5 Motion Path generation are not yet given ("updated once the action ID is opened"); the price per mode, audio and duration is Q-1.
- R-042 [KB: KP-039, KP-040, KP-043] With enough credits no shortage dialog appears, the credits charged equal the credits shown on Generate, and the balance shown updates without a reload.
- R-043 [KC spec › Pricing Plan Differences; Q-4] Whether a Seedance 2.5 Motion Path generation can use the account's one free trial is not stated (Q-4 assumption: as on Seedance 2.0).
- R-044 [KC spec › Spec Sources; KB: KP-010] A failed Seedance 2.5 Motion Path generation is handled as a failed Seedance 2.0 Motion Path generation: an understandable message, the page not reloaded, the inputs kept, and the credits returned where Seedance 2.0 returns them.

## My Library
- R-050 [KC spec › Spec Sources; KB: KP-031, KP-032, KP-068] A Seedance 2.5 Motion Path video is saved in My Library in the same folder as a Seedance 2.0 Motion Path video, and is still there with its current status after a reload.
- R-051 [KB: KP-037, KP-034] The saved video's preview from My Library's Recent Creations and from its folder both name the model 「Seedance 2.5」, and its thumbnail and duration belong to that video.

## Other entries
- R-060 [KC spec › Goal; Q-6] The AI Agent's Motion Path button opens Image to Video with a model preselected; whether it is still Seedance 2.0 or now Seedance 2.5 is not stated (Q-6).

## Image to Video website page
- R-070 [KC spec › User Flow (PM 2026-12-09)] The Image to Video SEO page's Motion Path selling point no longer limits Motion Path to the Seedance 2.0 model: it names no model, or names both Seedance 2.0 and Seedance 2.5 (Q-8).

## Not testable
- R-080 [KC spec › Goal] Seedance 2.0 is used less than Seedance 2.5, so more users should see and use Motion Path — NOT TESTABLE: the reason for the feature, no app behaviour.

## Open questions
- Q-1 [R-041, R-040] Credits: the spec says a Seedance 2.5 Motion Path generation gets its own action ID, to be updated once it is opened, and gives no price. How many credits per second does it cost in Flash and in Pro, with Audio On and Off? Assumption: none; TC-027 records the prices Generate shows and is a Fail (question) until PM gives the numbers. TC-020 – TC-023 check only that the charge equals the price shown.
- Q-2 [R-004] Modes: the spec says Seedance 2.5 gets Motion Path but not whether both modes (Flash and Pro) offer it. Assumption: both do (TC-001, TC-002, TC-020 – TC-023).
- Q-3 [R-020, R-021, R-022] Switching: the spec does not say what happens to the Motion Path toggle and a confirmed path when the user switches from Seedance 2.0 to Seedance 2.5 (or back), between Flash and Pro, or to a model without Motion Path and back. Assumption: Flash ↔ Pro keeps both (TC-017); for the other switches nothing is assumed, TC-018 and TC-019 record what happens as a Fail (question).
- Q-4 [R-043] Free trial: the spec does not say whether a Seedance 2.5 Motion Path generation can use the account's one free trial (on Seedance 2.0 the Knowledge Center's code-derived page says Motion Path does not). Assumption: as on Seedance 2.0 (TC-028).
- Q-5 [R-012] Intro bubble and tutorial: the spec does not say whether a user who has already seen them on Seedance 2.0 sees them again on Seedance 2.5. Assumption: once per browser for both models (TC-005, TC-006).
- Q-6 [R-060] AI Agent: today the Agent's Motion Path button preselects Seedance 2.0 (code-derived page); the spec does not say whether it should now preselect Seedance 2.5. Assumption: nothing assumed; TC-032 records the model as a Fail (question).
- Q-7 [R-023] Settings with Motion Path: the spec does not say whether turning Motion Path on limits Seedance 2.5's durations, aspect ratios or prompt length. Assumption: no limit, the same options as with Motion Path off (TC-034).
- Q-8 [R-070] Website copy: the spec allows two wordings (no model named, or Seedance 2.0 and 2.5) and does not say which, nor whether every site language changes. Assumption: either wording passes on the English page (TC-033).

## Added 2026-12-30 — coverage passes and standing inputs

Reading: a text spec (Markdown, from the Knowledge Center): the PDF steps 2–7 and 10 do not apply (no boards, OCR,
arrows or Figma inventory; the Figma links are not read in this run). Step 9, *Follow every link*: the Motion Path
page it names was read (`knowledge-center.md`); the Figma pages were not. No `arrows.json`, `inventory.json` or
`figma-frames.json`, so passes 1 and 11 have nothing to trace.
Standing inputs: 1 request ledger (REQ-001); 2 tickets: `list_ebugs` refused in this run, no ticket rows; 3 build notes:
no build or TR yet; 4 template roster: n/a (no templates in the feature); 5 run findings: none (no earlier run);
6 domain knowledge (`knowledge.md`, *Domain rules* below); 7 Knowledge Center (`knowledge-center.md`, `mcp-checkpoints.md`).
Pass 12 (entry points): the feature adds no entry; Image to Video's own entries are unchanged; the AI Agent's
Motion Path entry is R-060.

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-080 (this draft) |

### Job states

| Job | Start / loading | Success | Failure (copy and refund) | Retry | Stop | Leave and return | Done notice |
|---|---|---|---|---|---|---|---|
| Motion Path generation (Seedance 2.5) | TC-020 | TC-020, TC-021, TC-022, TC-023 | TC-029 | n/a (spec silent; Image to Video's retry is unchanged by this spec) | n/a (spec names no Stop) | n/a (spec silent; Image to Video's generation flow is unchanged) | n/a (spec silent) |

### Error classes

| Job | Content blocked | Server busy | Connection |
|---|---|---|---|
| Motion Path generation (Seedance 2.5) | TC-029 | n/a (cannot be forced on demo) | n/a (cannot be forced on demo) |

### Exit × stage

| Stage | Cancel | X | Leave the page |
|---|---|---|---|
| Path dialog with unconfirmed changes | TC-012 | TC-012 | n/a (the dialog is modal; spec silent) |
| Generating | n/a (spec names no cancel) | n/a (no dialog) | n/a (Image to Video's generation flow is unchanged by this spec) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-040 | The Motion Path generation uses its own credit action ID | The generation request's action ID in Chrome DevTools › Network, compared with an ordinary Seedance 2.5 generation's | TC-026 |
| R-035 | With no path drawn the generation is ordinary, not Motion Path | The price on Generate and the request (DevTools › Network) compared with Seedance 2.0 in the same state | TC-025 |
| R-042 | The charge equals the price shown | The balance before and after (`device-web.ts credits`) and the credit ledger | TC-020, TC-021, TC-022, TC-023 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Mode=Flash | TC-001, TC-020, TC-021 |
| R-004 | Mode=Pro | TC-002, TC-022, TC-023 |
| R-033 | Audio=On | TC-020, TC-022 |
| R-033 | Audio=Off | TC-021, TC-023 |

### Combinations
- Setting Mode: Flash, Pro
- Setting Audio: On, Off

| Combination | Rows |
|---|---|
| Mode=Flash · Audio=On | TC-020 |
| Mode=Flash · Audio=Off | TC-021 |
| Mode=Pro · Audio=On | TC-022 |
| Mode=Pro · Audio=Off | TC-023 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-001 | R-022, R-023 |
| KP-002 | n/a (no input limit is changed by this spec) |
| KP-003 | n/a (the prompt limit is Q-7, R-023; no limit stated) |
| KP-004 | n/a (no numeric field is added) |
| KP-005 | n/a (no stepper is added) |
| KP-006 | n/a (no import is added) |
| KP-007 | R-031 |
| KP-008 | R-031 |
| KP-009 | n/a (spec names no cancel of a generation) |
| KP-010 | R-044 |
| KP-011 | n/a (spec silent on inputs during generation; Image to Video unchanged) |
| KP-012 | R-034 |
| KP-013 | n/a (orientation handling is not changed by this spec) |
| KP-014 | n/a (download format is not changed by this spec) |
| KP-015 | R-033 |
| KP-016 | R-032 |
| KP-017 | n/a (repeated export is not changed by this spec) |
| KP-018 | n/a (no selectable overlapping objects) |
| KP-019 | n/a (no timeline) |
| KP-020 | n/a (the path is shown in the dialog and the card thumbnail, R-013) |
| KP-021 | n/a (no editable text on a canvas) |
| KP-022 | n/a (no project) |
| KP-023 | n/a (no timeline) |
| KP-024 | n/a (one-page tool) |
| KP-025 | n/a (leaving Image to Video is unchanged by this spec) |
| KP-026 | n/a (no leave dialog added) |
| KP-027 | n/a (leaving Image to Video is unchanged by this spec) |
| KP-028 | n/a (desktop window only; layout switching is not changed by this spec) |
| KP-029 | n/a (preview playback is not changed by this spec) |
| KP-030 | n/a (templates are not changed by this spec; replacing the photo is R-015) |
| KP-031 | R-050 |
| KP-032 | R-050 |
| KP-033 | n/a (results save themselves) |
| KP-034 | R-051 |
| KP-035 | n/a (no project) |
| KP-036 | n/a (images only; this tool makes videos) |
| KP-037 | R-051 |
| KP-039 | R-042 |
| KP-040 | R-042 |
| KP-041 | n/a (sign-in and plan gates are not changed by this spec) |
| KP-042 | n/a (the free trial for this generation is Q-4, R-043) |
| KP-043 | R-042 |
| KP-044 | n/a (no entry added; the Agent entry is R-060) |
| KP-045 | n/a (no menu name changes) |
| KP-046 | n/a (no route limit added) |
| KP-047 | n/a (no menu changes) |
| KP-048 | n/a (Open in Editor is not changed by this spec) |
| KP-049 | n/a (not a new Agent skill; the Agent entry is R-060) |
| KP-050 | R-010, R-011 |
| KP-051 | n/a (no menu group added) |
| KP-052 | n/a (desktop Chrome table at 1440 × 900, REQ-001) |
| KP-053 | n/a (no overlay added beyond Seedance 2.0's, compared in R-012) |
| KP-054 | n/a (the Motion Path look is compared with Seedance 2.0, R-012 – R-015) |
| KP-055 | n/a (as KP-054) |
| KP-056 | R-010, R-011 |
| KP-057 | n/a (as KP-054) |
| KP-058 | n/a (no dropdown added) |
| KP-059 | n/a (no category chips) |
| KP-060 | n/a (no time code added) |
| KP-061 | n/a (MUI is not part of this draft, REQ-001) |
| KP-062 | n/a (MUI is not part of this draft, REQ-001) |
| KP-063 | n/a (MUI is not part of this draft, REQ-001) |
| KP-064 | n/a (desktop Chrome only, REQ-001) |
| KP-066 | n/a (no project) |
| KP-067 | n/a (storage is not changed by this spec) |
| KP-068 | R-050 |
| KP-069 | n/a (import orientation is not changed by this spec) |
| KP-070 | n/a (download naming is not changed by this spec) |
| KP-071 | n/a (not a new tool) |
| KP-072 | n/a (not a new tool) |
| KP-073 | n/a (not a new tool; prices are Q-1) |
| KP-074 | n/a (no new route) |
| KP-075 | n/a (no tool card changes) |
