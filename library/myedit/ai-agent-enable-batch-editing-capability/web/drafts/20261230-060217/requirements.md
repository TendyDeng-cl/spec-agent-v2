# AI Agent: Enable batch editing capability — requirements (web)
Spec: kc-ai-agent-enable-batch-editing-capability-20261230-82e8c02.md (the Knowledge Center spec
`myedit/features/ai-agent-enable-batch-editing-capability.md`, version 82e8c02, PM Christine Lin, ready_for_rd, updated
2026-12-17, Jira ME-1914; text spec, read through `specs/2026-12-30/extracted/boards/kc-*.md`).

**The rows wait for the build.** RD has only just started (2026-12-30) and https://demo.myedit.online has no build with
this feature yet; the Knowledge Center lists it for v6.1 (2027-01-28). Every row's Precondition starts with 「The test
site runs a build with this feature (confirmed by QA)」; nothing here has been seen on the site.

Tags: [kc-1 … kc-7] the spec section (board file in `extracted/boards/`); [KB: KP-…] product domain knowledge;
[Req: REQ-…] the request ledger. Figma: the spec's two Figma links (Phase 1 page, single-audio page) are not read in
this run (task scope, not owed), so layout, icons and positions are not checked beyond what the spec text says.
Every on-screen text a row expects is quoted from the spec word for word; the Agent's reply wording is IRIS's (R-016),
so rows check what a reply says, never its words. Platform: web, desktop Chrome at 1440 × 900 unless a row says
otherwise, MyEdit Agent chat signed in with the default test account. MUI is not part of this draft.

## Scope and quantity
- R-001 [kc-1-goal-scope; Req: REQ-001] A request for several versions with a number (「Generate 4 images of…」) makes a batch of exactly that many results (2 or more).
- R-002 [kc-1-goal-scope] Uploading several files and asking for one task on all of them (example: remove the background from 3 photos) makes a batch with one result per uploaded file.
- R-003 [kc-1-goal-scope] A request that makes only 1 result looks like a single result: no index number and no status bar.
- R-004 [kc-1-goal-scope] A request that does not ask for more than one makes 1 result.
- R-005 [kc-1-goal-scope] A vague quantity (「some」, 「a few」, 「幾張」, or only the plural 「images」) is not generated at once: the Agent first asks in text how many to make (up to 10).
- R-006 [kc-1-goal-scope] When the user states a number (also as the answer to the quantity question), the Agent makes that many.
- R-007 [kc-1-goal-scope] A request mixing media types (example: 2 images + 2 videos) is not generated: the Agent says in text that it can do only one kind at a time and asks which to do first.
- R-008 [kc-1-goal-scope] A request for two features at once (example: remove background + upscale) is not generated: the Agent says in text that it can do only one at a time and asks which to do first.
- R-009 [kc-1-goal-scope] Batches exist only for Complete in Agent generation features (images, videos 16:9, audio: music and sound effects); Open Feature tools and Skills are out of scope (what a batch request to them does: Q-2).
- R-010 [kc-1-goal-scope] Phase 2 (limit 20, collapsing beyond 10) and the Save chat history timing are not part of this spec — NOT TESTABLE: scope and release notes; the Phase 1 limit is R-011.
- R-011 [kc-2-quantity-limit] At most 10 results per batch, the same limit for images, videos and audio: a request for exactly 10 is generated with no question.
- R-012 [kc-2-quantity-limit] Every result of a batch is shown expanded; none is collapsed or hidden behind a 「more」 control (layout per the UI design, not read here).
- R-013 [kc-2-quantity-limit] A request for more than 10 results first asks, before anything is generated, whether to make 10 instead; nothing is generated or charged until the user agrees (PM 12/17, over the Figma's 「make 10 and say so」).
- R-014 [kc-2-quantity-limit] When the user agrees to 10, the Agent makes a batch of 10.
- R-015 [kc-2-quantity-limit] Uploading more than 10 files for the same task is not processed: the Agent asks which 10 to use (the input takes up to 50 files, `knowledge-center.md`); after the user names them, those 10 are processed (Q-3).
- R-016 [kc-1-goal-scope] The replies drawn are examples and IRIS decides the wording — NOT TESTABLE: no reply wording is a fixed string; rows judge what a reply says.

## Generation flow
- R-017 [kc-3-generation-flow] After sending, N processing cells appear at once, in order, each with its index at the top left (「1/4」 …) and its own estimated time (the estimate values are not specified and not judged).
- R-018 [kc-3-generation-flow; kc-5-strings] While the batch generates, the status bar reads 「Generating {n} {noun} · {x} ready」; at the start of 4 images: 「Generating 4 images · 0 ready」.
- R-019 [kc-3-generation-flow] Each result shows in its own cell as soon as it finishes; cells are never reordered and every index stays at its position.
- R-020 [kc-3-generation-flow] The status bar's ready count updates live as results finish (「· 2 ready」), without a reload.
- R-021 [kc-3-generation-flow] A finished result can be previewed and downloaded while the rest still generate.
- R-022 [kc-3-generation-flow; kc-5-strings] When every result is done, the status bar reads 「{n} {noun} ready」 (「4 images ready」).
- R-023 [kc-3-generation-flow] At the end the Agent sends one reply holding the save sentence, its reply text and next-step suggestions; there is no reply per result.
- R-024 [kc-3-generation-flow] Leaving the page while a batch generates follows the single-result background rule: every result still finishes and is saved in Creations.
- R-025 [kc-3-generation-flow] Leaving mid-batch does not change the credits: charges and refunds are the same as when staying on the page.

## Preview popup
- R-026 [kc-3-generation-flow] The preview popup (images, videos) has ‹ › to move to the previous and next result of the same batch, and shows the index below the result (「2/4」).
- R-027 [kc-3-generation-flow] ‹ › skip failed results.
- R-028 [kc-3-generation-flow] On the first result the ‹ arrow is not shown; on the last result the › arrow is not shown.
- R-029 [kc-3-generation-flow; KB: KP-048, KP-012] 「Open in Editor」 and 「Download」 in the popup keep their current behaviour and act on the result shown (Open in Editor opens the editor tab with its hand-over progress, KP-048).
- R-030 [kc-3-generation-flow] Switching results in the popup while a video plays stops that video.

## Video and audio results
- R-031 [kc-4-video-audio; kc-1-goal-scope] Video results are 16:9 cells with the same states as images (processing with index and estimate, ready).
- R-032 [kc-4-video-audio] A video result opens the preview popup with left / right switching, as images do.
- R-033 [kc-4-video-audio] A video batch's final reply carries next-step suggestions (their content is IRIS's).
- R-034 [kc-4-video-audio] Audio results (music, sound effects) are audio cards: title = the result's name in Creations, a cloud icon, play and download; the index sits at the top left of the card's cover.
- R-035 [kc-4-video-audio] Audio plays inside its card, one card at a time: playing another card stops the previous one and returns it to the start.
- R-036 [kc-4-video-audio] Audio results have no preview popup.
- R-037 [kc-4-video-audio] An audio batch shows no CTA button; anything the user may do next is said in the reply text.

## Strings
- R-038 [kc-5-strings] With 2 or more results and at least 1 success, the final reply holds the save sentence of its media: images 「Your images are ready. Saved to Creations.」, videos 「Your videos are ready. Saved to Creations.」, music 「Your tracks are ready. Saved to Creations.」, sound effects 「Your sound effects are ready. Saved to Creations.」
- R-039 [kc-5-strings] 「Creations」 in the save sentence is a link to the matching Creations tab: Image for images, Video for videos, Audio for music and sound effects.
- R-040 [kc-5-strings] The status bar's noun follows the media: 「images」, 「videos」, 「tracks」 (music), 「sound effects」.
- R-041 [kc-5-strings] The status bar has four forms: 「Generating {n} {noun} · {x} ready」 while generating, 「{n} {noun} ready」 when all succeeded, 「{x} of {n} ready · {y} failed」 when some failed, 「Couldn’t create {n} {noun}」 when all failed.

## Errors and redo
- R-042 [kc-6-errors] In a batch of 2 or more where some fail, each failed cell stays in its place with its index and shows 「!」 and 「Failed」; there is no Retry.
- R-043 [kc-6-errors] A failed audio card in such a batch shows 「Generation Failed」 and a reason.
- R-044 [kc-6-errors] Some failed: the status bar reads 「{x} of {n} ready · {y} failed」 (「3 of 4 ready · 1 failed」).
- R-045 [kc-6-errors] Some failed: the save sentence still shows, and the reply says in text that some were not made and the user can simply ask to redo them.
- R-046 [kc-6-errors] All of a batch of 2 or more failed: every cell shows failed, the status bar reads 「Couldn’t create {n} {noun}」 (「Couldn’t create 3 videos」), there is no save sentence, and the reply explains the reason and what the user can do.
- R-047 [kc-6-errors] A request for 1 result that fails behaves like a single result: the processing card is removed and the failure is explained in text.
- R-048 [kc-6-errors] There is no Retry button; the user asks in text (「Try #2 again」) and the Agent makes a new result, leaving the original batch unchanged.

## Use a specific result
- R-049 [kc-7-specific-credits] There is no button to pick a result: the user names it by index in the prompt (「Turn #3 into a video」, 「把第 2 張改成動漫風」) and the Agent uses that result.
- R-050 [kc-7-specific-credits] The processing message's first line names the result used (example 「Turning Image 3 into a video.」; wording by IRIS).
- R-051 [kc-7-specific-credits] When the new result is a single one, it shows no index and no status bar.
- R-052 [kc-7-specific-credits] When the user does not say which result, the Agent asks in one sentence which one, may hint to answer by index, and shows no per-result buttons; nothing is generated until the user answers.
- R-053 [kc-7-specific-credits] When the user says 「all」, 「each」 or 「全部」, every result is processed, making a new batch.
- R-054 [kc-7-specific-credits; kc-1-goal-scope] An all / each request still allows only one task: asking two tasks for all of them follows R-008 (not generated, asks which first).

## Credits
- R-055 [kc-7-specific-credits] A batch costs the single-result credits × N.
- R-056 [kc-7-specific-credits] With too few credits for the batch, the current insufficient-credits flow (MX) applies, as for a single result (Q-5).
- R-057 [kc-7-specific-credits] Credits of failed results are refunded, as in each tool (Q-4).
- R-058 [kc-7-specific-credits] Results blocked by moderation are not charged, as in each tool (Q-9).

## Product rules (domain knowledge, standing input 6)
From `library/myedit/knowledge/` (KP-001 – KP-075). They apply where the spec is silent; applicability per rule: *Domain rules* below.
- R-059 [KB: KP-007, KP-008] Every cell of a batch ends ready or failed (none stays processing), and the status bar's ready count never goes down.
- R-060 [KB: KP-012, KP-014, KP-017] A downloaded batch result matches its preview (content, aspect ratio, length), its file extension matches its format, and downloading it again still gives a playable or viewable file.
- R-061 [KB: KP-031, KP-032, KP-034, KP-068] After a reload of Creations, every successful result of the batch is listed in the matching tab, each thumbnail belonging to its result.
- R-062 [KB: KP-039, KP-040, KP-043] With enough credits for the whole batch no credit-shortage dialog shows, and the balance shown updates after the charge without a reload.
- R-063 [KB: KP-052, KP-053] In a 1280 × 720 window a batch of 10 stays usable: every result can be reached by scrolling and nothing covers a result's controls.
- R-064 [KB: KP-060] The audio card's play time never shows xx:60; 60 seconds carry to the minute.

## Open questions
- Q-1 [R-013] The spec says a request for more than 10 asks whether to make 10 and generates only when the user agrees; it does not say what happens when the user refuses (insists on 11 or says no). Assumption: no batch of more than 10 is made; what the Agent does instead is recorded for PM (TC-013).
- Q-2 [R-009] Batches are for Complete in Agent features only; the spec does not say what the Agent does when a user asks an Open Feature tool or a Skill for several results (one result, open the tool, or a text answer). Assumption: no batch cells and no status bar; the Agent's answer is recorded for PM (TC-022, TC-023).
- Q-3 [R-015] For more than 10 uploaded files the spec says the Agent asks which 10 to use, but not what happens after the user answers. Assumption: those 10 files are processed as a batch of 10 (TC-027).
- Q-4 [R-057, R-044] 「失敗退點」: the spec does not say whether, in a partly failed batch, exactly the failed results' credits come back (net charge = successful results × single cost) and when. Assumption: each failed result's credits are refunded, so the net charge is the successful count × single cost (TC-067).
- Q-5 [R-056] With enough credits for fewer results than asked but not for the whole batch, the spec says only 「點數不足走現行 MX」. Assumption: the current insufficient-credits flow for the whole batch, nothing generated or charged; the Agent does not offer a smaller batch (TC-076).
- Q-6 [R-024] Leaving mid-batch follows the single-result background rule, but the spec does not say what the chat shows on return (the cells, the status bar and the final reply, or nothing, before Save chat history exists). Assumption: none; the row records it for PM (TC-071).
- Q-7 [R-038, R-040] The noun table lists music as 「tracks」; a single Lyrics to Song result says 「Your song is ready.」 (Agent: Support audio tools). Assumption: a Lyrics to Song batch also uses 「tracks」 and 「Your tracks are ready. Saved to Creations.」 (TC-053).
- Q-8 [R-031] The spec lists video as 16:9; it does not say what happens when a user asks for a batch of another ratio (e.g. 9:16). Assumption: none; the row records the cells, the results and the reply for PM (TC-040).
- Q-9 [R-058] The spec says moderation-blocked results are not charged but not how such a result shows in a batch (a failed cell, a removed cell) or how the status bar counts it. Assumption: it shows as a failed cell and counts as failed (TC-068).

## Added 2026-12-30 — coverage passes and standing inputs

### Domain rules
- Cited above: KP-007, KP-008 (R-059); KP-012, KP-014, KP-017 (R-060; KP-012 also R-029); KP-031, KP-032, KP-034, KP-068 (R-061); KP-039, KP-040, KP-043 (R-062); KP-048 (R-029); KP-052, KP-053 (R-063); KP-060 (R-064).
- Already covered by spec requirements: KP-002 (R-013, R-015: over-limit requests are stopped and the 10 limit named); KP-044 (R-039: the Creations link opens the matching tab); KP-049 (R-009: tool routing itself is not part of this spec, batches only reach Complete in Agent tools).
- n/a: KP-001 (no model choice in a batch request); KP-003 (prompt length rules belong to the Agent input, unchanged by this spec); KP-004, KP-005 (no numeric field or stepper: quantity is typed in the prompt); KP-006 (no import validation in this spec; uploads keep their current checks, `knowledge-center.md`); KP-009 (the spec names no cancel); KP-010 (the failure rows R-042 – R-047 state what stays); KP-011 (no input that a running batch uses can be replaced from the batch); KP-013, KP-069 (each tool keeps its own input handling; a batch adds no orientation rule); KP-015, KP-016 (no audio switch or duration option in this spec); KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 (no timeline, canvas or editable objects); KP-024 (one chat page, no multi-step flow); KP-025, KP-026, KP-027 (leaving mid-batch continues in the background by the spec, R-024; no leave dialog stated); KP-028 (no settings panel); KP-029 (the spec states its own playback rules, R-030, R-035); KP-030 (no templates); KP-033 (results save themselves); KP-035 (no project); KP-036, KP-066, KP-067 (cloud storage limits belong to the separate spec AI Agent: Handle Cloud Storage Limitations, not this one); KP-037 (no model name in a batch); KP-041 (sign-in rules of the Agent are unchanged by this spec); KP-042 (no trial); KP-045, KP-046, KP-047 (no new menu entry or route); KP-050, KP-056 (the only stated control state is the popup arrows, R-028); KP-051, KP-058, KP-059 (no menus, dropdowns or chips); KP-054, KP-055, KP-057 (the Agent page's theme is not stated and Figma is not read); KP-061, KP-062, KP-063 (MUI is not part of this draft); KP-064 (this table runs in Chrome only); KP-070 (the spec defines no download file name); KP-071, KP-072, KP-073, KP-074, KP-075 (not a new tool: a capability of the existing Agent).

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | This draft: R-001 – R-064 |

### Job states

| Job | Start / processing | Success | Some failed | All failed | Redo by text | Leave and return | Credits |
|---|---|---|---|---|---|---|---|
| Image batch (versions) | TC-002 | TC-005 | TC-063 | n/a (one rule for every media, checked on videos: TC-065) | TC-062 | TC-069, TC-071 | TC-072, TC-067 |
| Image batch (uploaded files) | TC-024 | TC-024 | n/a (same failed-cell rule, TC-063) | n/a (TC-065) | n/a (same redo rule, TC-062) | n/a (same background rule, TC-069) | n/a (same × N rule, TC-072) |
| Video batch | TC-034 | TC-035 | n/a (same failed-cell rule, TC-063) | TC-065 | n/a (TC-062) | n/a (TC-069) | TC-073 |
| Music batch | TC-041 | TC-042 | TC-064 | n/a (TC-065) | n/a (TC-062) | n/a (TC-069) | TC-074 |
| Sound effect batch | TC-047 | TC-047 | n/a (audio failed card, TC-064) | n/a (TC-065) | n/a (TC-062) | n/a (TC-069) | TC-075 |
| One picked result | TC-054 | TC-054 | n/a (a single result: TC-066) | TC-066 | n/a (spec silent) | n/a (single-result rules, unchanged) | n/a (single-result price, unchanged) |
| All / each batch | TC-058 | TC-058 | n/a (same failed-cell rule, TC-063) | n/a (TC-065) | n/a (TC-062) | n/a (TC-069) | n/a (same × N rule, TC-072) |

### Error classes

| Job | Generation failure (the spec names no error classes) | Moderation block |
|---|---|---|
| Image batch | TC-063 | TC-068 |
| Video batch | TC-065 | n/a (one rule for every media, TC-068) |
| Audio batch | TC-064 | n/a (TC-068) |
| Single result | TC-066 | n/a (spec silent beyond the charge) |

### Exit × stage

| Stage | Leave the page |
|---|---|
| Generating, 0 ready | TC-069, TC-071 |
| Some ready | n/a (the same background rule as 0 ready, TC-069) |
| All done | n/a (nothing left running; results already in Creations, TC-007) |
| Quantity or which-result question open | n/a (nothing generating; the spec states no rule) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-002 | One result per uploaded file, from that file | Each result compared with its source photo | TC-024 |
| R-015 | More than 10 uploaded files are not processed until the user names 10 | No processing cell and no charge after the question; the 10 results compared with the named files | TC-026, TC-027 |
| R-013 | Nothing is generated or charged before the user agrees | Balance read before and after the question; no processing cell | TC-011 |
| R-019 | Cells never reorder | Screen recording of the batch from send to done | TC-003 |
| R-023 | No reply per result | The chat read after the batch: one reply only | TC-005 |
| R-024 | Results finish and are saved while the user is away | Creations › Image after the longest estimate | TC-069 |
| R-025 | Leaving changes no charge | Balance before send and after the batch | TC-070 |
| R-027 | Failed results are skipped in the popup | The index shown after › next to a failed cell | TC-033 |
| R-048 | The original batch stays unchanged after a redo | The 4 original cells compared before and after | TC-062 |
| R-055 | Charge = single cost × N | Balance before and after a single result and a batch | TC-072, TC-073, TC-074, TC-075 |
| R-057 | Failed results are refunded | Balance after the refund arrives | TC-067 |
| R-058 | Moderation-blocked results are not charged | Balance before and after | TC-068 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | 「some」 | TC-014 |
| R-005 | 「a few」 | TC-015 |
| R-005 | 「幾張」 | TC-016 |
| R-005 | only the plural 「images」 | TC-017 |
| R-011 | images | TC-009 |
| R-011 | images from 10 uploaded files | TC-025 |
| R-011 | videos | TC-038 |
| R-011 | music | TC-049 |
| R-011 | sound effects | TC-051 |
| R-013 | images | TC-011 |
| R-013 | videos | TC-039 |
| R-013 | music | TC-050 |
| R-013 | sound effects | TC-052 |
| R-013 | over 10 as the answer to the quantity question | TC-019 |
| R-038 | images | TC-005 |
| R-038 | videos | TC-035 |
| R-038 | music | TC-042 |
| R-038 | sound effects | TC-047 |
| R-038 | Lyrics to Song (Q-7) | TC-053 |
| R-039 | Image tab | TC-006 |
| R-039 | Video tab | TC-036 |
| R-039 | Audio tab from music | TC-043 |
| R-039 | Audio tab from sound effects | TC-048 |
| R-040 | images | TC-002 |
| R-040 | videos | TC-034 |
| R-040 | tracks | TC-041 |
| R-040 | sound effects | TC-047 |
| R-049 | English prompt 「Turn #3 into a video」 | TC-054 |
| R-049 | Chinese prompt 「把第 2 張改成動漫風」 | TC-055 |
| R-053 | 「each」 | TC-058 |
| R-053 | 「all」 | TC-061 |
| R-053 | 「全部」 | TC-060 |
| R-055 | images | TC-072 |
| R-055 | videos | TC-073 |
| R-055 | music | TC-074 |
| R-055 | sound effects | TC-075 |

### Combinations
- Setting Media: images, videos, tracks, sound effects
- Setting Count: 2–9, 10, 11

| Combination | Rows |
|---|---|
| Media=images · Count=2–9 | TC-002 |
| Media=images · Count=10 | TC-009 |
| Media=images · Count=11 | TC-011 |
| Media=videos · Count=2–9 | TC-034 |
| Media=videos · Count=10 | TC-038 |
| Media=videos · Count=11 | TC-039 |
| Media=tracks · Count=2–9 | TC-041 |
| Media=tracks · Count=10 | TC-049 |
| Media=tracks · Count=11 | TC-050 |
| Media=sound effects · Count=2–9 | TC-047 |
| Media=sound effects · Count=10 | TC-051 |
| Media=sound effects · Count=11 | TC-052 |
