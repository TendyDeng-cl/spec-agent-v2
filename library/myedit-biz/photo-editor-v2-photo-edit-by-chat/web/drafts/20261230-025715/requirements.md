# Photo Editor V2: Photo edit by chat — requirements (web)
Spec: kc-photo-editor-v2-photo-edit-by-chat-20261230-f6b7034.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/photo-editor-v2-photo-edit-by-chat.md`, PM Erin Chiu, `ready_for_rd`, updated 2026-12-29, Jira MB-513,
version f6b7034e47dc02550a3753d197695158629acad5, read 2026-12-30 with get_document, exact text). Text-only spec set
`specs/2026-12-30`: no PDF, no Figma (the spec has no Figma link: the Biz Design is still being drawn, MB-513 Design
pending).

**Waiting for the build.** RD has only just started (2026-12-30). The test site https://business-demo.myedit.online
has no build with this feature yet, so no row can run until QA confirms one: every row's Precondition starts with
「The test site runs a build with this feature (confirmed by QA)」. Nothing here was checked on the site.

Tags: [KC] the KC spec (board `kc-spec`, one line per spec table row; `extracted/board-notes.md`); [KC:#ceddb545a537] the
PM answer folded into the spec (2026-12-29); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is no MyEdit Biz Design yet, so every row is PM-only (Notes 「PM-only: no Design frame yet」,
coverage pass 7). Code-derived Knowledge Center documents (「未經人確認」) are context only (`knowledge-center.md`): they
point at what the spec leaves unsaid and never set an expected result.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. Accounts and test images:
`web/fixtures.md` (to be written before the first run: a Biz Pro account with credits and cloud room, a Biz Free account
with credits, a low-credit account, a storage-full account, a Photo Editor project with a photo of a person outdoors
under a sky, a photo whose long edge is over 1024 px).
MUI: not part of this draft (REQ-002).

## Entry (primary: AI Tools on a selected photo)
- R-001 [KC] With a photo selected in Photo Editor V2, the 「AI Tools」 side panel lists 「Photo Edit by Chat」 right after 「AI Extender」.
- R-002 [KC] With a background image selected, the AI Tools panel also lists 「Photo Edit by Chat」 (as it does AI Replace and AI Removal); its place in that list is not stated (Q-3).
- R-003 [KC] On a photo that has had Cutout applied, 「Photo Edit by Chat」 is greyed out and cannot be clicked, as the other Biz AI Tools.
- R-004 [KC] Opening Photo Edit by Chat switches to single-tool mode: the layer panel is hidden.
- R-005 [KC] In the tool, exporting is not possible.
- R-006 [KC] In the tool, the top bar shows 「Done」, 「Discard」 and 「Show Original」.
- R-007 [KC] Out of scope for Biz (PM 2026-12-11): the tool shows no 「Download All」, no download of the current image from the canvas and no 「Open in Editor」.

## Chat panel
- R-008 [KC] The panel has the AI model dropdown at the top, with the chat area and the input below it.
- R-009 [KC] The results list is shown above the canvas (Q-16).
- R-010 [KC] Before any round, the chat area shows 「Start editing with AI by typing your ideas below 🎨」.
- R-011 [KC] The input's title is 「Describe your edits」.
- R-012 [KC] The input's placeholder is 「e.g. Change the sky to night with stars.」.
- R-013 [KC] Beside the input, 「{credit} credits per generation」 shows the credits of the current model and edit type (Q-5).
- R-014 [KC] Enter in the input sends the description.
- R-015 [KC] Shift+Enter adds a new line and does not send.
- R-016 [KC] Enter pressed to pick a character during Chinese IME composition does not send.

## Send and generate
- R-017 [KC] The generate button is disabled while the description is blank (Q-14).
- R-018 [KC] The generate button is disabled while a result is generating.
- R-019 [KC] When the description is longer than the current model's limit (for example after switching to a model with a lower limit), the generate button is disabled and red text under the input reads 「Your text is too long for the selected model. Please shorten it.」
- R-020 [KC] Once the description is within the current model's limit again (shortened, or a model with a higher limit chosen), the red text is gone and the generate button is enabled.
- R-021 [KC] Each send generates 1 image.
- R-022 [KC] Before sending, the 「Confirm Credit Usage」 dialog asks 「Generating this result will consume {credits} credits.」 (Q-6).
- R-023 [KC] After the dialog's don't-show-again box is ticked, later sends go straight through with no dialog (Q-6).
- R-024 [KC] When cloud storage is not enough, Biz's current cloud-storage limit prompt appears first, before generating (Q-10).
- R-025 [KC] While a result is generating, every control is disabled.
- R-026 [KC] On success, the result is added to the chat.
- R-027 [KC] On success, the canvas switches to the new result.
- R-028 [KC] On success, the input is cleared.
- R-029 [KC] On success, the painted area is cleared.
- R-030 [KC] When generating fails, that round is taken out of the chat (Q-7).
- R-031 [KC] When generating fails, the canvas goes back to the previous image.
- R-032 [KC] When generating fails, the description stays in the input and can be edited and sent again.
- R-033 [KC] When there are not enough credits, the same happens as on a failure: the round is taken out, the canvas goes back, the description stays (Q-7).
- R-034 [Rule 2: wait thresholds] While generating, no stretch longer than 5 s with nothing moving, or 10 s with only an animation and no progress, leaves the user waiting with no useful action.

## Continuous edits
- R-035 [KC] Every round edits the image now on the canvas: the previous round's result is the next round's input, so edits build on each other.
- R-036 [KC] Clicking an older result in the chat shows it on the canvas, and the next round starts from it.
- R-037 [KC] Clicking an older result in the results list shows it on the canvas, and the next round starts from it.
- R-038 [KC] Clicking 「Original」 shows the original image on the canvas, and the next round starts from it (Q-16).
- R-039 [KC] Each result keeps its own painted area, restored when the user switches back to it.
- R-040 [KC] The chat history is cleared after leaving the tool with Done.
- R-041 [KC] The chat history is cleared after leaving the tool with Discard.

## Select Area
- R-042 [KC] 「Select Area」 is shown only while a brush-capable model is chosen (Q-4).
- R-043 [KC] With Qwen Image Edit, Qwen Image 3 Pro or Qwen Image 3 chosen, 「Select Area」 is not shown.
- R-044 [KC] Switching to Qwen Image Edit, Qwen Image 3 Pro or Qwen Image 3 while painting an area ends the area selection by itself.
- R-045 [KC] Sending with Select Area on changes only the painted area.
- R-046 [KC] Sending with Select Area turned off edits the whole image.
- R-047 [KC] Whole-image and area edits are two different charging items: the credits beside the input switch when Select Area is turned on or off (Q-5).

## Done, Discard, Show Original
- R-048 [KC] 「Done」 is enabled only when a finished result other than 「Original」 that is not inappropriate content is selected (disabled with no result, while generating, on 「Original」 and on an inappropriate result).
- R-049 [KC] 「Done」 puts the current result back on the canvas in place of the original image, as the other Biz AI Tools do.
- R-050 [KC] After Done, the image keeps its position, angle, opacity, flip, mask, filter and layer order.
- R-051 [KC] When the result's aspect ratio differs, Done keeps the length of the image's longer side (Q-13).
- R-052 [KC] 「Discard」 leaves the tool at once with no confirmation and drops this session's results: the canvas image is unchanged.
- R-053 [KC] After Discard, the results already generated remain in My Generated Assets.
- R-054 [KC] 「Show Original」 is enabled only when there is a result, or while an area is being selected and something has been painted.
- R-055 [KC] Pressing and holding 「Show Original」 shows the original image (Q-17).

## Output
- R-056 [KC] Every result is saved in My Generated Assets, in the 「Photo Edit by Chat」 folder (Q-11).
- R-057 [KC] That folder is the one the Agent's Photo Edit by Chat uses, and its name has no 「(Agent)」.
- R-058 [KC] A result that is inappropriate content is covered, is not put on the canvas, and 「Done」 stays disabled (as Biz Photo Editor AI Replace) (Q-9).

## Models
- R-059 [KC:#ceddb545a537] The default model, model list, groups and order follow MyEdit's latest menu and change when MyEdit's does — NOT TESTABLE: a future MyEdit change cannot be checked now; the rows check the 2026-12-29 menu the spec lists (Q-15).
- R-060 [KC:#ceddb545a537] The default model is Nano Banana 3.
- R-061 [KC:#ceddb545a537] The group 「Featured」 lists 7 models in this order: GPT Image 2.6 Sunburst, GPT Image 2.6 Flare, Nano Banana 3, Kling Image 4.0, FLUX 3.1 Image, Seedream 5.5, Qwen Image 3 Pro.
- R-062 [KC:#ceddb545a537] The group 「Others」 lists 13 models in this order: GPT Image 2.5 Sunburst, GPT Image 2.5 Flare, GPT Image 2, Qwen Image 3, Qwen Image Edit, Nano Banana Pro, Nano Banana 2.1, Nano Banana 2 Lite, Nano Banana 2, Kling O3, Seedream 5 Pro, Seedream 5 Lite, Flux 2 Pro.
- R-063 [KC; KC:#ceddb545a537] Description limits by model (characters): 600 Seedream 5.5, Seedream 5 Pro, Seedream 5 Lite · 1000 Qwen Image Edit · 2500 GPT Image 2, Nano Banana 3, Nano Banana Pro, Nano Banana 2.1, Nano Banana 2 Lite, Nano Banana 2, Kling O3, FLUX 3.1 Image, Flux 2 Pro · 4500 Qwen Image 3 Pro, Qwen Image 3 · 21000 Kling Image 4.0 · 32000 GPT Image 2.6 Sunburst, GPT Image 2.6 Flare, GPT Image 2.5 Sunburst, GPT Image 2.5 Flare (Q-18). Grid line: each model at its limit (allowed) and at limit + 1 (blocked).
- R-064 [KC] Qwen Image Edit takes images with a long edge of at most 1024 px (Q-12).
- R-065 [KC] Qwen Image Edit always edits the whole image.
- R-066 [KC] Models other than Qwen Image Edit have no long-edge limit of their own: a photo with a long edge over 1024 px is edited with no size message.
- R-067 [KC] Every plan (Free and Pro) is charged by model for each generation.
- R-068 [KC] The credits charged per model are the same as in the Biz Agent's Photo Edit by Chat (Q-5).
- R-069 [KC; Rule: credit numbers binding] The credits beside the input, the credits in 「Confirm Credit Usage」 and the credits taken from the balance are the same number.

## Errors
- R-070 [KC] A description with a disallowed word shows the profanity hint (Q-8).
- R-071 [KC] When the generation is blocked, the app shows 「Unable to generate result」 with 「Your prompt may have triggered certain system restrictions. Please try rephrasing or using a different prompt.」 (Q-9).

## Open questions
- Q-1 The spec says behaviour follows MyEdit's live Photo Edit by Chat and names two MyEdit documents as its reference (conversation flow, model limits). They are in the MyEdit Knowledge Center, which this run cannot read (only the MyEdit Biz connection is used). Which MyEdit behaviours that the Biz spec does not write down also apply to Biz? Assumption: only what the Biz spec states is expected; anything else a run sees is recorded and asked. No row: the two documents are not readable from this project, so no row can rest on them.
- Q-2 There is no MyEdit Biz Design yet (MB-513 Design pending): layout, icons, colours and the generate button's look are not drawn. Assumption: rows quote only the spec's strings and check layout only as the spec words it; every row is checked again when the Design arrives (coverage pass 7). All rows; TC-004.
- Q-3 With a background image selected, AI Tools has no AI Extender (code-derived KC doc), so 「after AI Extender」 cannot apply. Where does Photo Edit by Chat sit in the background list? Assumption: it is listed; its place is recorded. R-002; TC-104.
- Q-4 The spec names only the three models without Select Area (Qwen Image Edit, Qwen Image 3 Pro, Qwen Image 3). Do all 17 other models support the brush? Assumption: yes, each shows Select Area. R-042; TC-011, TC-070.
- Q-5 The spec gives no credit numbers: not per model, not for whole-image versus Select Area, only 「the same as the Biz Agent's Photo Edit by Chat」. How many credits does each model charge for each edit type, and on which plan? Assumption: rows record the number shown, check it is the same beside the input, in the dialog and on the balance, and the same as the Agent shows for that model. R-013, R-047, R-068, R-069; TC-014, TC-023, TC-031.
- Q-6 「Confirm Credit Usage」: the spec gives its title and sentence only. Which buttons does it have, what does cancelling or closing it do (is the description kept, is nothing charged), what does the don't-show-again box say, and is the tick kept per account, per browser or per session (and for whole and area alike)? Assumption: cancelling sends nothing and charges nothing, the description stays; the tick lasts at least for the session. R-022, R-023; TC-022, TC-107.
- Q-7 On a failed generation or not enough credits the spec says the round is taken out and the description kept, but not whether a message is shown (and its text), nor whether credits taken for a failed round are given back. Assumption: the balance after a failure is the same as before the send; any message is recorded. R-030 – R-033; TC-041, TC-042.
- Q-8 The text of the 「profanity hint」 and the words that trigger it are not given. Is it the same hint as other Biz AI tools, and is the send blocked (nothing charged, round not added)? Assumption: the hint appears, nothing generates and nothing is charged; its text is recorded. R-070; TC-043.
- Q-9 How can QA make the server block a prompt (R-071) or return an inappropriate result (R-058) on demand, and in the server-block case is the round taken out like a failure, with the credits given back? Assumption: both rows wait for a trigger from RD; the dialog text is checked word for word. R-058, R-071; TC-040, TC-044.
- Q-10 「Biz's current cloud-storage limit prompt」 is not quoted in the spec. The code-derived KC document describes prompts with 「Generate Anyway」. Which prompt (almost full / full, per plan) applies here, and if the user generates anyway, is the result still kept in the chat and usable with Done though not saved? Assumption: the prompt appears before any generation; its text and buttons are recorded, not judged. R-024; TC-045.
- Q-11 The Launcher 「Creations」 UI revamp (same v2.1 release) renames My Generated Assets to 「Creations」. Where should Photo Edit by Chat results be looked for at release: My Generated Assets › 「Photo Edit by Chat」 or Creations? Assumption: the folder 「Photo Edit by Chat」 exists under whichever name the account menu shows; the name is recorded. R-056, R-057; TC-039.
- Q-12 Qwen Image Edit's 1024 px long-edge limit: what happens with a larger photo (scaled down before editing, refused with a message, model greyed out)? Assumption: the edit runs and the result's long edge is at most 1024 px; what the app does is recorded. R-064; TC-047.
- Q-13 Done 「keeps the longer side」 when the aspect ratio changed, but a chat edit does not choose the result's size: how can QA get a result with another aspect ratio, and does 「keep the longer side」 mean its on-canvas length? Assumption: a prompt asking for a wider image is tried; when the result's ratio differs, the on-canvas length of the longer side is the same as before Done. R-051; TC-036.
- Q-14 Does a description of only spaces or line breaks count as 「blank」? Assumption: yes, the generate button stays disabled. R-017; TC-020.
- Q-15 The menu follows MyEdit's latest. If MyEdit changes its menu between 2026-12-29 and the run, which list is right? Assumption: rows check the 2026-12-29 list in the spec; a difference is recorded and asked. R-059 – R-062; TC-008, TC-009, TC-010.
- Q-16 Where is 「Original」 clicked (in the results list, the chat, or both), and is the results list shown before the first result? Assumption: 「Original」 is the first item of the results list above the canvas; the list's state before a result is recorded. R-009, R-038; TC-004, TC-027.
- Q-17 Does 「Show Original」 show the photo as it was when the tool opened, or the input of the result on screen (after several rounds, or after switching back to an older result)? Assumption: the photo as it was when the tool opened. R-055; TC-038.
- Q-18 How are description characters counted for the limits (spaces, line breaks, emoji, Chinese characters)? Assumption: plain ASCII letters count one each; the limit rows use only them. R-063; TC-049.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. No code-derived document sets an expected result here;
they only raised Q-3, Q-10 and Q-11.

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 CyberLink, myedit-biz or feature entries for this feature) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (R-001 – R-071); the build wait above and in every Precondition; Q-1 – Q-18 for what the spec does not settle |
| REQ-002 | MUI not part of this draft: no MUI section, no mui.json (update-plan › Not added) |

### Entry points
Coverage pass 12. No toolbar sheet is read for a website table; the entries are the two the spec names.

| Entry | Source | Platforms | Section |
|---|---|---|---|
| Photo Editor V2 › select a photo › AI Tools › Photo Edit by Chat (primary) | KC spec 入口 › AI Tools 面板 | web | every Section except 「Entry › Background image」 |
| Photo Editor V2 › select the background image › AI Tools › Photo Edit by Chat | KC spec 入口 › 背景圖 | web | Entry › Background image (TC-104 – TC-106) |

### Controls (text-read)
No Figma inventory (no Design): the controls the spec names, traced by hand (pass 11 owed until the Design arrives).

| Control | Pressed by |
|---|---|
| AI Tools › 「Photo Edit by Chat」 (photo) | TC-001, TC-003 |
| AI Tools › 「Photo Edit by Chat」 (background image) | TC-104, TC-105 |
| Model dropdown (「Featured」, 「Others」) | TC-008 – TC-010, TC-049 – TC-068 |
| Description input (type, paste, Enter, Shift+Enter, IME) | TC-014, TC-017 – TC-021 |
| Generate button | TC-014, TC-016 |
| 「Confirm Credit Usage」 confirm / cancel / don't-show-again | TC-014, TC-022, TC-107 |
| 「Select Area」 toggle and brush | TC-031 – TC-033, TC-013 |
| Result in the chat | TC-025 |
| Result in the results list | TC-026 |
| 「Original」 | TC-027 |
| 「Done」 | TC-035, TC-105 |
| 「Discard」 | TC-037, TC-106 |
| 「Show Original」 (press and hold) | TC-038, TC-033 |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Second failure | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|
| Generate (whole image) | TC-015 | TC-016 | TC-041 | TC-041 | n/a (spec silent) | n/a (the spec draws no Stop) | n/a (spec silent: every control is disabled while generating, TC-015) | TC-015 | n/a (spec states no notice: the canvas switches, TC-016) |
| Generate (Select Area) | TC-031 | TC-031 | n/a (one failure rule for every send, checked in TC-041) | n/a (one rule for every send, TC-041) | n/a (spec silent) | n/a (the spec draws no Stop) | n/a (spec silent) | TC-031 | n/a (spec states no notice) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failure cases it lists.

| Job | Generation failure | Not enough credits | Disallowed word | Server block | Inappropriate result | Cloud storage limit |
|---|---|---|---|---|---|---|
| Generate (whole image) | TC-041 | TC-042 | TC-043 | TC-044 | TC-040 | TC-045 |
| Generate (Select Area) | n/a (same rule for every send, TC-041) | n/a (same rule, TC-042) | n/a (checked before sending, TC-043) | n/a (same dialog, TC-044) | n/a (same rule, TC-040) | n/a (prompt comes before any send, TC-045) |

### Exit × stage
Coverage pass 8: the tool's two exits × every stage.

| Stage | Done | Discard |
|---|---|---|
| No result yet | TC-006 | TC-106 |
| Generating | TC-015 | TC-015 |
| A result selected | TC-035 | TC-037 |
| 「Original」 selected | TC-027 | n/a (Discard does not depend on the selection, TC-037) |
| Inappropriate result shown | TC-040 | n/a (spec silent) |
| Area painted, no result yet | TC-033 | n/a (spec silent) |
| 「Confirm Credit Usage」 open | n/a (the dialog is in front, Q-6, TC-022) | n/a (the dialog is in front, Q-6, TC-022) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-035 | the next round's input is the current result, not the original | the second result still shows the first round's change | TC-024 |
| R-039 | each result's painted area is kept apart | switching results restores each one's own area | TC-028 |
| R-047 | whole and area are two charging items | the label and the balance with Select Area on and off | TC-031, TC-032 |
| R-053 | Discarded results stay in My Generated Assets | the 「Photo Edit by Chat」 folder after Discard | TC-037 |
| R-057 | one folder shared with the Agent | an Agent result and a Photo Editor result in the same folder | TC-039 |
| R-065 | Qwen Image Edit never edits an area | no Select Area, and the whole image changes | TC-012, TC-087 |
| R-068 | the same price as the Biz Agent | the Agent's credits for the same model | TC-023 |

### Variants
Coverage pass 10: one line per model, edit type and plan the rules name.

| Requirement | Variant | Rows |
|---|---|---|
| R-063 | Model=GPT Image 2.6 Sunburst | TC-049 |
| R-063 | Model=GPT Image 2.6 Flare | TC-050 |
| R-063 | Model=Nano Banana 3 | TC-051 |
| R-063 | Model=Kling Image 4.0 | TC-052 |
| R-063 | Model=FLUX 3.1 Image | TC-053 |
| R-063 | Model=Seedream 5.5 | TC-054 |
| R-063 | Model=Qwen Image 3 Pro | TC-055 |
| R-063 | Model=GPT Image 2.5 Sunburst | TC-056 |
| R-063 | Model=GPT Image 2.5 Flare | TC-057 |
| R-063 | Model=GPT Image 2 | TC-058 |
| R-063 | Model=Qwen Image 3 | TC-059 |
| R-063 | Model=Qwen Image Edit | TC-060 |
| R-063 | Model=Nano Banana Pro | TC-061 |
| R-063 | Model=Nano Banana 2.1 | TC-062 |
| R-063 | Model=Nano Banana 2 Lite | TC-063 |
| R-063 | Model=Nano Banana 2 | TC-064 |
| R-063 | Model=Kling O3 | TC-065 |
| R-063 | Model=Seedream 5 Pro | TC-066 |
| R-063 | Model=Seedream 5 Lite | TC-067 |
| R-063 | Model=Flux 2 Pro | TC-068 |
| R-042 | Model=Nano Banana 3 | TC-011, TC-031 |
| R-042 | Model=GPT Image 2.6 Sunburst | TC-070 |
| R-042 | Model=GPT Image 2.6 Flare | TC-072 |
| R-042 | Model=Kling Image 4.0 | TC-074 |
| R-042 | Model=FLUX 3.1 Image | TC-076 |
| R-042 | Model=Seedream 5.5 | TC-078 |
| R-042 | Model=GPT Image 2.5 Sunburst | TC-081 |
| R-042 | Model=GPT Image 2.5 Flare | TC-083 |
| R-042 | Model=GPT Image 2 | TC-085 |
| R-042 | Model=Nano Banana Pro | TC-089 |
| R-042 | Model=Nano Banana 2.1 | TC-091 |
| R-042 | Model=Nano Banana 2 Lite | TC-093 |
| R-042 | Model=Nano Banana 2 | TC-095 |
| R-042 | Model=Kling O3 | TC-097 |
| R-042 | Model=Seedream 5 Pro | TC-099 |
| R-042 | Model=Seedream 5 Lite | TC-101 |
| R-042 | Model=Flux 2 Pro | TC-103 |
| R-043 | Model=Qwen Image Edit | TC-012 |
| R-043 | Model=Qwen Image 3 Pro | TC-012 |
| R-043 | Model=Qwen Image 3 | TC-012 |
| R-044 | Model=Qwen Image Edit | TC-013 |
| R-044 | Model=Qwen Image 3 Pro | TC-013 |
| R-044 | Model=Qwen Image 3 | TC-013 |
| R-047 | Edit=Whole image | TC-032 |
| R-047 | Edit=Select Area | TC-031 |
| R-068 | Model=Nano Banana 3 | TC-023 |
| R-068 | Model=the other 19 | n/a (compared with the Agent on the default model only, until PM gives the price table (Q-5); each model's number is recorded in TC-069 – TC-103) |
| R-067 | Plan=Free | TC-046 |
| R-067 | Plan=Pro | TC-016 |

### Combinations
Coverage pass 10: the model and the edit type are chosen together for every send; each pair is generated, priced and
checked in the result. The three models without Select Area cannot take an area edit (R-043).
- Setting Model: GPT Image 2.6 Sunburst, GPT Image 2.6 Flare, Nano Banana 3, Kling Image 4.0, FLUX 3.1 Image, Seedream 5.5, Qwen Image 3 Pro, GPT Image 2.5 Sunburst, GPT Image 2.5 Flare, GPT Image 2, Qwen Image 3, Qwen Image Edit, Nano Banana Pro, Nano Banana 2.1, Nano Banana 2 Lite, Nano Banana 2, Kling O3, Seedream 5 Pro, Seedream 5 Lite, Flux 2 Pro
- Setting Edit: Whole image, Select Area
- Not combined: Plan (the plan only decides who pays; it is checked on the default model, TC-016 and TC-046)

| Combination | Rows |
|---|---|
| Model=GPT Image 2.6 Sunburst · Edit=Whole image | TC-069 |
| Model=GPT Image 2.6 Sunburst · Edit=Select Area | TC-070 |
| Model=GPT Image 2.6 Flare · Edit=Whole image | TC-071 |
| Model=GPT Image 2.6 Flare · Edit=Select Area | TC-072 |
| Model=Nano Banana 3 · Edit=Whole image | TC-016 |
| Model=Nano Banana 3 · Edit=Select Area | TC-031 |
| Model=Kling Image 4.0 · Edit=Whole image | TC-073 |
| Model=Kling Image 4.0 · Edit=Select Area | TC-074 |
| Model=FLUX 3.1 Image · Edit=Whole image | TC-075 |
| Model=FLUX 3.1 Image · Edit=Select Area | TC-076 |
| Model=Seedream 5.5 · Edit=Whole image | TC-077 |
| Model=Seedream 5.5 · Edit=Select Area | TC-078 |
| Model=Qwen Image 3 Pro · Edit=Whole image | TC-079 |
| Model=Qwen Image 3 Pro · Edit=Select Area | n/a (no Select Area for this model, R-043, TC-012) |
| Model=GPT Image 2.5 Sunburst · Edit=Whole image | TC-080 |
| Model=GPT Image 2.5 Sunburst · Edit=Select Area | TC-081 |
| Model=GPT Image 2.5 Flare · Edit=Whole image | TC-082 |
| Model=GPT Image 2.5 Flare · Edit=Select Area | TC-083 |
| Model=GPT Image 2 · Edit=Whole image | TC-084 |
| Model=GPT Image 2 · Edit=Select Area | TC-085 |
| Model=Qwen Image 3 · Edit=Whole image | TC-086 |
| Model=Qwen Image 3 · Edit=Select Area | n/a (no Select Area for this model, R-043, TC-012) |
| Model=Qwen Image Edit · Edit=Whole image | TC-087 |
| Model=Qwen Image Edit · Edit=Select Area | n/a (no Select Area for this model, R-043, TC-012) |
| Model=Nano Banana Pro · Edit=Whole image | TC-088 |
| Model=Nano Banana Pro · Edit=Select Area | TC-089 |
| Model=Nano Banana 2.1 · Edit=Whole image | TC-090 |
| Model=Nano Banana 2.1 · Edit=Select Area | TC-091 |
| Model=Nano Banana 2 Lite · Edit=Whole image | TC-092 |
| Model=Nano Banana 2 Lite · Edit=Select Area | TC-093 |
| Model=Nano Banana 2 · Edit=Whole image | TC-094 |
| Model=Nano Banana 2 · Edit=Select Area | TC-095 |
| Model=Kling O3 · Edit=Whole image | TC-096 |
| Model=Kling O3 · Edit=Select Area | TC-097 |
| Model=Seedream 5 Pro · Edit=Whole image | TC-098 |
| Model=Seedream 5 Pro · Edit=Select Area | TC-099 |
| Model=Seedream 5 Lite · Edit=Whole image | TC-100 |
| Model=Seedream 5 Lite · Edit=Select Area | TC-101 |
| Model=Flux 2 Pro · Edit=Whole image | TC-102 |
| Model=Flux 2 Pro · Edit=Select Area | TC-103 |
