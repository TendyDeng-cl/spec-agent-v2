# Text to Sound Effect: Upgrade to ElevenLabs — requirements (web)
Spec: kc-text-to-sound-effect-upgrade-to-elevenlabs-20261229-12d0448.md — the Knowledge Center PM spec
`myedit/features/text-to-sound-effect-upgrade-to-elevenlabs.md` (version 12d0448, PM Christine Lin, ready_for_rd,
updated 2026-12-16, Jira ME-1844), read as text with its five answered questions. Text spec: no PDF boards; its Figma
links (PC E-1 – E-9, Mobile MA-1 – MA-6, Spec page, Draft page) are not read in this run (Q-2).

**Every row waits for the build.** RD has only just started; the test site (https://demo.myedit.online) has no build
with this feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」,
and no row can run before QA confirms such a build.

Tags: [Spec: <section>] the spec's section (Main changes = 主要改動, Settings = 生成設定, Generate = 生成, Results = 生成結果,
Creations = 存到 Creations, Inspiration, Mobile, Left toolbar = 左側工具列, Copy = 文案, Pricing = Pricing Plan Differences);
[KC#<id>] an answered question already merged into the spec; [KB: KP-…] product domain knowledge (standing input 6);
[Req: REQ-…] the request ledger. Knowledge Center sources and authority: `knowledge-center.md`.
Where the spec says 「同現況」 / 「照原功能」 (as now), the row checks that the behaviour is still there and records it; the
present behaviour comes from code-derived documents that cannot set an Expected Result.
Platform: web, desktop Chrome at 1440 × 900. The spec's Mobile rules are checked in the same Chrome at a 375 × 812
window (phone width, Q-4). MUI is not part of this draft (English only).

## Entry (left tool bar)
- R-001 [Spec: Left toolbar; Main changes] In the left tool bar, Text to Sound Effect has no open-in-new-tab icon beside it.
- R-002 [Spec: Left toolbar; Main changes] Clicking Text to Sound Effect in the left tool bar opens the tool in the same browser tab, like the other AI Generate tools.
- R-003 [Spec: Copy] The landing pages (Text to Sound Effect, Royalty-Free Sound Effects) keep their old claims (10 s per sound, Free 3 a day, unlimited with a subscription); SEO / marketing handle them outside this spec — NOT TESTABLE: no expected copy is defined.

## Prompt
- R-004 [Spec: Settings; Copy] The prompt title reads 「Describe what sound effect you want to generate *」, the 「*」 being the required mark.
- R-005 [Spec: Copy] The prompt placeholder reads 「Example: Many people clapping at the same time」.
- R-006 [Spec: Settings] The prompt is required and holds at most 800 characters (as now).
- R-007 [Spec: Main changes; Settings; Copy] The prompt field has a Clear All (trash) button whose tooltip reads 「Clear All」.
- R-008 [Spec: Settings] Clear All empties the prompt at once, with no confirmation.
- R-009 [Spec: Settings] After Clear All the cursor stays in the prompt field.
- R-010 [Spec: Settings] Clear All is disabled while the prompt has no text.

## Duration
- R-011 [Spec: Settings; Copy] The Duration title reads 「Select duration (s)」 and its unit 「sec」.
- R-012 [Spec: Settings] Duration ranges from 5 to 30 seconds in steps of 1 second, defaults to 5 and can never be 0.
- R-013 [Spec: Settings] Duration can be set by dragging the slider or by typing a number; the slider and the number stay in sync.
- R-014 [Spec: Settings] On leaving the input, a number over 30 becomes 30.
- R-015 [Spec: Settings] On leaving the input, a number under 5 (0 included) becomes 5.
- R-016 [Spec: Settings] On leaving the input, a decimal is rounded to the nearest whole number (half up).
- R-017 [Spec: Settings] On leaving an emptied input, the value goes back to what it was before the edit.

## Number of results
- R-018 [Spec: Settings; Copy] The number of results is a dropdown with 「1 result」, 「2 results」, 「3 results」, 「4 results」, 「5 results」, 「6 results」, defaulting to 「2 results」.

## Settings kept
- R-019 [Spec: Settings] During one use of the tool, Duration and the number of results keep the user's last choice.
- R-020 [Spec: Settings] Entering the tool again resets them to 5 seconds and 「2 results」 (Q-9 for a page reload).

## Generate button
- R-021 [Spec: Settings] Generate can be pressed once the prompt has content other than spaces.
- R-022 [Spec: Settings] Generate cannot be pressed while a generation is running (as now).
- R-023 [Spec: Main changes; Copy] The button always reads 「Generate」 and never switches to 「Generate More」.
- R-024 [Spec: Main changes; Settings] Signed in, the button shows the total credits this generation will cost, updated at once when Duration or the number of results changes.
- R-025 [Spec: Settings] Signed out, the button shows only 「Generate」, with no credits.
- R-026 [Spec: Pricing] Total credits = the credits of one result (set by Duration) × the number of results.

## Generate
- R-027 [Spec: Generate] Pressing Generate checks the credits first; only with enough credits does the generation start and the credits get deducted.
- R-028 [Spec: Generate] With too few credits, the site-wide buy-credits dialog (as on other credit tools) opens and no generation starts.
- R-029 [Spec: Generate; KB: KP-041] Signed out, Generate asks the user to sign in as the tool does now; nothing is generated or charged.
- R-030 [Spec: Generate; Main changes; Copy] While generating, the panel switches to Recent Gen and shows one generating card per result (as many as chosen), each with an animation and 「Generating your sound effect...」.
- R-031 [Spec: Generate] When Recent Gen already has results, the generating cards sit at the top.
- R-032 [Spec: Generate] Each result replaces its generating card as soon as it is done, without waiting for the whole batch.
- R-033 [Spec: Generate] While generating, the prompt, Duration and number of results can be changed; the changes apply only to the next generation.
- R-034 [Spec: Generate] When every result fails, all credits are refunded and the present failure flow and message show (Q-10).
- R-035 [Spec: Generate; Results; Copy; KC#2b2d6e545d92] When some results fail, only the successful ones are charged and the failed ones refunded; each failed one shows a 「Generation Failed」 card reading 「Due to a connection or server issue, we couldn't generate your sound effect. Your credits have been returned. Please try again later.」
- R-036 [Spec: Generate] Inappropriate content goes through the present content check with its present error message; a blocked generation is not charged.
- R-037 [Spec: Main changes; Pricing] The daily limits are gone: a Free account is no longer stopped after 3 generations a day (no limit dialog) and a Premium account no longer waits 60 seconds after 50 generations a day.

## Leaving the tool
- R-038 [Spec: Generate; Copy] Switching to another tool on the site while generating, or while Recent Gen has results, opens a dialog titled 「Discard current changes?」 reading 「Your current prompt and settings will not be saved. Your generated sound effects can be found in Creations.」 with 「Cancel」 and 「Discard」.
- R-039 [Spec: Generate; KB: KP-026] 「Discard」 leaves for the other tool and Recent Gen is emptied; the finished results are found in Creations.
- R-040 [Spec: Generate; KB: KP-026] 「Cancel」 closes the dialog and stays on the page.
- R-041 [Spec: Generate; Copy] 「Creations」 in the dialog text is a link to Creations › Audio, opening on All with no tool filter.
- R-042 [Spec: Generate; KC#a821d6097c93] Reloading or closing the tab leaves directly, with no dialog and no browser 「Leave site?」 prompt; only Recent Gen is emptied, the finished results stay in Creations.
- R-043 [Spec: Generate; KB: KP-027] With nothing generating and no results in Recent Gen, switching to another tool opens no dialog.

## Results (Recent Gen)
- R-044 [Spec: Results] Each generation adds as many cards as results chosen: result cards for the successful ones, 「Generation Failed」 cards for the failed ones.
- R-045 [Spec: Results] Cards are one per row, the newest batch at the top.
- R-046 [Spec: Results; KC#16a4980ba290] Each result is named like its Creations copy: 「Text to Sound Effect_YYMMDD_HHMM」, with -1, -2 … when one generation makes several (e.g. 「Text to Sound Effect_261211_1430-1」), never 「Sound 01」; the name is set when Generate is pressed and is the same on the generating, finished and failed card.
- R-047 [Spec: Results] A card shows the audio's real length (seconds rounded as now).
- R-048 [Spec: Results] Play, single download and the 「…」 menu's Download All work as now.
- R-049 [Spec: Results; Main changes; Copy] Before any generation, Recent Gen shows the present icon with 「Start by entering a prompt and generating your sound effect」 instead of 「Create sound effects with AI」.
- R-050 [Spec: Results] Recent Gen keeps at most 30 results; beyond that the oldest are removed, as many as exceed 30.

## Creations
- R-051 [Spec: Creations; Main changes] Every successful result is saved automatically to Creations › Audio, with no manual save.
- R-052 [Spec: Creations] Its Creations card has the name, date, play and download that the Creations rules give, the name matching R-046.
- R-053 [Spec: Creations] Failed or blocked results are not saved to Creations.
- R-054 [Spec: Creations] With cloud storage almost full, an almost-full reminder shows before Generate goes ahead, with a 「Don't show again」 option (site-wide short-task rule).
- R-055 [Spec: Creations; KB: KP-067] With cloud storage full, a storage-full dialog opens; 「Generate Anyway」 generates as usual and the results are not saved to the cloud.
- R-056 [Spec: Creations] The storage-full dialog's right button is 「Upgrade」 when a higher cloud plan exists and 「Manage」 on the top plan (Studio Pro).
- R-057 [Spec: Creations] Saving to Creations ships together with the Creations revamp (Cloud P2), never to the old My Library first — NOT TESTABLE as a rule of its own: the rows check Creations › Audio on the build under test.

## Inspiration
- R-058 [Spec: Inspiration] Examples and categories come from the CMS as now — NOT TESTABLE: where the list comes from is not visible; the rows use the examples shown.
- R-059 [Spec: Inspiration] Try Prompt puts only the example's prompt into the field; Duration and the number of results stay as they are.
- R-060 [Spec: Inspiration; KB: KP-030] With text already in the prompt, Try Prompt shows the present replace confirmation dialog, which has a don't-show-again option.
- R-061 [Spec: Inspiration] Example previews play as now.

## Phone width (spec Mobile)
- R-062 [Spec: Mobile; Main changes; Copy] The tabs are Magic, Inspiration and 「Recent Gen」 (renamed from Creation).
- R-063 [Spec: Mobile] The Magic tab has the prompt (with Clear All), Duration, number of results and Generate, with the same rules as on desktop.
- R-064 [Spec: Mobile] Generate on the Recent Gen tab generates again with the Magic tab's current prompt, Duration and number of results, and reads 「Generate」 with the credits.
- R-065 [Spec: Mobile] While generating, the Recent Gen tab shows one generating card per result, as on desktop.
- R-066 [Spec: Mobile] Before any generation, the Recent Gen tab shows the empty state (as on desktop).
- R-067 [Spec: Mobile; KC#332e0afc00ae] The Recent Gen tab shows no 「…」 (no Download All); each result is downloaded on its own.
- R-068 [Spec: Main changes; Copy] The prompt title and placeholder use the same strings as on desktop (R-004, R-005).

## Pricing
- R-069 [Spec: Pricing] The credits of one result depend on Duration; the rate and its rounding are not decided yet (Q-1).
- R-070 [Spec: Pricing; KC#d2a3c6969564] The charge uses feature id TextToSFX and action ID genaudio_10_sec_elevenlabs_eleventexttosoundv3 (ElevenLabs v3, one unit = 10 seconds), built on stage — NOT TESTABLE: the ids are not shown in the site.
- R-071 [Spec: Pricing] The Pricing page's credit table gets a 「Text to Sound Effect」 line in its AI Audio Tool part, written like the other tools there (wording waits for the rate).
- R-072 [Spec: Goal; Main changes] The model is ElevenLabs instead of MMAudio — NOT TESTABLE: the model is not named in the tool (better quality is not measurable by a row).

## Product rules (domain knowledge, standing input 6)
From `library/myedit/knowledge/` (team rules); they apply where the spec is silent, the spec winning for this tool.
- R-073 [KB: KP-007, KP-008] Every generating card ends as a result card or a 「Generation Failed」 card; none stays generating.
- R-074 [KB: KP-010] After a failure the page does not reload and the prompt, Duration and number of results stay for another try.
- R-075 [KB: KP-012, KP-014, KP-017, KP-070] A downloaded result plays the same sound and length as its card, its file extension matches its audio format, and downloading it again gives a playable file; the file name is recorded (single download is 「as now」, so the spec sets no new name).
- R-076 [KB: KP-016] A result's length matches the chosen Duration (tolerance not stated, Q-3).
- R-077 [KB: KP-029] A playing result stops when Generate is pressed.
- R-078 [KB: KP-031, KP-032, KP-034, KP-068] After a reload, the saved results are still in Creations › Audio, each with its finished status and the name and length of its result.
- R-079 [KB: KP-039, KP-040, KP-043] With enough credits no shortage dialog shows, the charge equals the total the button showed, and the balance shown updates without a reload.
- R-080 [KB: KP-028] Crossing between the desktop and the phone-width layout keeps the prompt, Duration and number of results.
- R-081 [KB: KP-050, KP-056] A disabled Generate or Clear All looks disabled and does nothing when clicked.
- R-082 [KB: KP-051, KP-058] The number-of-results dropdown opens beside its selector without covering it and shows all six options.
- R-083 [KB: KP-060] Lengths and play times never show xx:60 (60 seconds carry to the minute).
- R-084 [KB: KP-044, KP-045] The left tool bar entry is named Text to Sound Effect and lands in the Text to Sound Effect tool.

### Domain rules
- Cited above: KP-007, KP-008 (R-073); KP-010 (R-074); KP-012, KP-014, KP-017 (R-075); KP-016 (R-076); KP-029 (R-077); KP-031, KP-032, KP-034, KP-068 (R-078); KP-039, KP-040, KP-043 (R-079); KP-028 (R-080); KP-050, KP-056 (R-081); KP-051, KP-058 (R-082); KP-060 (R-083); KP-044, KP-045 (R-084); KP-041 (R-029); KP-026 (R-039, R-040); KP-027 (R-043); KP-030 (R-060: the spec keeps the present replace dialog); KP-067 (R-055, storage preconditions recorded on R-054 – R-056 rows).
- Already covered by spec requirements: KP-002, KP-004 (R-014 – R-016: out-of-range Duration goes to the nearest bound); KP-003 (R-006); KP-052 (R-062 – R-068 at phone width; zoom is not part of this draft); KP-073 (R-071).
- Spec decides otherwise: KP-025 (leave warnings on reload and tab close): the spec rules no dialog and no 「Leave site?」 on reload or tab close (R-042, PM answer #a821d6097c93); only switching tools asks (R-038).
- n/a: KP-001 (no model choice); KP-005 (the spec draws a slider and a number input, no stepper buttons); KP-006, KP-013, KP-069 (no file import); KP-009 (no cancel of a running generation); KP-011 (the spec lets the inputs change while generating, R-033); KP-015 (no audio on/off switch); KP-018, KP-019, KP-020, KP-021, KP-023, KP-024 (no canvas, timeline, editable text object or multi-step flow); KP-022, KP-035, KP-066 (the tool makes no project); KP-033 (no manual save: results save themselves, R-051); KP-036 (images only); KP-037 (no model name shown); KP-042 (no free trial); KP-046 (no access limit beyond sign-in, R-029); KP-047 (no nested submenu in this spec); KP-048 (no Open in Editor); KP-049 (the spec names no MyEdit Agent change); KP-053 (no overlay over the work area named by the spec); KP-054, KP-055, KP-057 (the spec does not say the tool is a Light Mode page; the Design is pending, Q-2; the required 「*」 is checked by R-004); KP-059 (Inspiration categories unchanged by this spec); KP-061, KP-062, KP-063 (UI languages and MUI are not part of this draft); KP-064 (Chrome only, run-web.md); KP-071, KP-072, KP-074, KP-075 (an existing tool with its present route, card and name, not a new tool).

## Open questions
- Q-1 [PM] The credits of one result for each Duration, and how they round (the action ID counts 10-second units), are not decided (the spec's own open question; stage only). The price rows check the stated formula, total = one result × number of results, and record the totals at 5, 17 and 30 seconds; the values are judged when PM sets the rate. Affects R-024, R-026, R-069, R-079; TC-022, TC-023, TC-024, TC-026. Assumption: the button's total is N × the 1-result total at the same Duration, and the deduction equals the button's total.
- Q-2 [PM / Design] The Design is pending (owner UJ, due 2026-12-31) and the spec's screens are PM mock-ups (「實際 UI 由 designer 定義」); the Figma links were not read in this run. Layout, the slider's look, the Clear All placement, the generating animation and the dialogs' look are not checked beyond the spec's words, and no control inventory exists. Affects every row's look. No row: no Design exists to compare with yet.
- Q-3 [PM / RD] How close a result's length must be to the chosen Duration is not stated. TC-028 and TC-029 record the length each card shows and the downloaded file's length. Affects R-047, R-076. Assumption: the shown length equals the chosen Duration in whole seconds.
- Q-4 [RD] The spec's Mobile rules are written for phones; at which browser width the site switches to the phone layout is not stated. The rows use a 375 × 812 Chrome window. Affects R-062 – R-068, R-080; TC-072. Assumption: 375 px wide shows the phone layout with the three tabs.
- Q-5 [PM] Two generations started within the same minute would get the same 「Text to Sound Effect_YYMMDD_HHMM」 name, and the spec does not say whose clock (time zone) sets YYMMDD_HHMM. TC-035 records the names. Affects R-046, R-052. Assumption: the date and time are the user's local time when Generate is pressed; same-minute names are recorded, not judged.
- Q-6 [PM] The spec does not give an allowed delay between dragging the Duration slider and the number following it. TC-011 checks several moments of the drag on a screen recording. Affects R-013. Assumption: the number keeps up with the slider with no visible lag.
- Q-7 [PM] What happens to results still generating when the user presses 「Discard」 or reloads is not stated: do they still finish and reach Creations? TC-055 and TC-059 record it. Affects R-039, R-042, R-051. Assumption: results that finish after leaving are still saved to Creations › Audio (any outcome is recorded for PM).
- Q-8 [PM] Whether 「Generation Failed」 cards count as 「results」 for the leave dialog is not stated. TC-062 records whether the dialog opens when Recent Gen holds only failed cards. Affects R-038. Assumption: none; any outcome is recorded as a Fail (question) for PM.
- Q-9 [PM] Whether a page reload counts as 「entering the tool again」 (reset to 5 seconds and 2 results) or as the same use is not stated. TC-070 records it. Affects R-019, R-020. Assumption: a reload resets to 5 seconds and 「2 results」.
- Q-10 [PM] When every result fails, the spec says 「照現行失敗流程與錯誤訊息」 (the present failure flow), while Results says every failed result takes a 「Generation Failed」 card. Which one shows when all fail is not settled. TC-048 records it. Affects R-034, R-044. Assumption: N 「Generation Failed」 cards with the general failure text and a full refund.

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-084 (this draft) |

### Job states

| Job | Start / loading | Success | Failure | Partial success | Retry | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|
| Generate (one batch) | TC-025 | TC-027 | TC-048 | TC-049 | n/a (spec names no retry; Generate again is a new batch, TC-031) | n/a (spec names no Stop) | TC-055, TC-058, TC-059 | TC-029 | n/a (spec silent: each card turns into its result, TC-027) |

### Error classes

| Job | Too few credits | All results fail | Some results fail | Content blocked | Storage almost full | Storage full | Signed out |
|---|---|---|---|---|---|---|---|
| Generate (one batch) | TC-046 | TC-048 | TC-049 | TC-050 | TC-043 | TC-044, TC-045 | TC-020 |

### Exit × stage

| Stage | Switch tool (left tool bar) | Reload | Close tab |
|---|---|---|---|
| Nothing generated yet | TC-061 | n/a (R-042: no prompt on reload in any stage; nothing to lose) | n/a (same rule as reload, R-042) |
| Generating | TC-053, TC-054, TC-055 | TC-059 | n/a (same rule as reload, R-042; checked with results in TC-060) |
| Results shown | TC-056, TC-057 | TC-058 | TC-060 |
| Only failed cards | TC-062 | n/a (same rule as reload, R-042; needs the failure fixture) | n/a (same rule as reload, R-042) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-027 | Credits are checked before anything starts, and deducted only when it starts | The balance before and after, and no generating card with too few credits | TC-026, TC-046 |
| R-033 | Changes made while generating apply only to the next generation | The running batch's card count and names unchanged, the next batch using the new values | TC-032 |
| R-034 | All credits come back when every result fails | The balance before Generate and after the failure | TC-048 |
| R-035 | Only successful results are charged | The balance drop compared with the button's total and the count of successes | TC-049 |
| R-036 | A blocked generation is not charged | The balance before and after the block | TC-050 |
| R-042 | Finished results survive a reload in Creations | Creations › Audio read after the reload | TC-058 |
| R-053 | Failed or blocked results are not saved | Creations › Audio read after the failure or block | TC-049, TC-050 |
| R-055 | 「Generate Anyway」 results are not saved to the cloud | Creations › Audio read after a reload | TC-044 |
| R-059 | Try Prompt leaves Duration and the number of results alone | The two settings read before and after Try Prompt | TC-063 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-037 | Free | TC-051 |
| R-037 | Premium | TC-052 |
| R-012 | Duration=5 | TC-022, TC-025 |
| R-012 | Duration=17 | TC-023 |
| R-012 | Duration=30 | TC-024, TC-029 |
| R-018 | Results=1 | TC-022, TC-030 |
| R-018 | Results=2 | TC-022, TC-025 |
| R-018 | Results=3 | TC-022, TC-032 |
| R-018 | Results=4 | TC-022 |
| R-018 | Results=5 | TC-022 |
| R-018 | Results=6 | TC-022, TC-029 |

### Combinations
Duration and the number of results are chosen together and both change the price; every combination of the Duration
values the rows take (the two ends of the range and a middle value) with every number of results is priced on the
Generate button (no credits spent). Generations cover 5 s × 1, 5 s × 2, 10 s × 3 and 30 s × 6.
- Setting Duration: 5, 17, 30
- Setting Results: 1, 2, 3, 4, 5, 6
- Not combined: Free, Premium (account plans, not settings chosen with Duration)

| Combination | Rows |
|---|---|
| Duration=5 · Results=1 | TC-022, TC-030 |
| Duration=5 · Results=2 | TC-022, TC-025 |
| Duration=5 · Results=3 | TC-022 |
| Duration=5 · Results=4 | TC-022 |
| Duration=5 · Results=5 | TC-022 |
| Duration=5 · Results=6 | TC-022 |
| Duration=17 · Results=1 | TC-023 |
| Duration=17 · Results=2 | TC-023 |
| Duration=17 · Results=3 | TC-023 |
| Duration=17 · Results=4 | TC-023 |
| Duration=17 · Results=5 | TC-023 |
| Duration=17 · Results=6 | TC-023 |
| Duration=30 · Results=1 | TC-024 |
| Duration=30 · Results=2 | TC-024 |
| Duration=30 · Results=3 | TC-024 |
| Duration=30 · Results=4 | TC-024 |
| Duration=30 · Results=5 | TC-024 |
| Duration=30 · Results=6 | TC-024, TC-029 |

### Entry points
- Left tool bar (the entry this spec changes): TC-001, TC-002. The tool's other entries (top menu, Launcher, landing page CTA) are unchanged by this spec and not part of this draft (update-plan.md › Not added); every other row starts from the tool already open.
