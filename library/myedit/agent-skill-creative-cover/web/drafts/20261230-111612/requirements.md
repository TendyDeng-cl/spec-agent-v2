# Agent Skill: Creative Cover — requirements (web)
Spec: kc-agent-skill-creative-cover-20261230-9f6189d.md (Knowledge Center `myedit/features/agent-skill-creative-cover.md`,
version 9f6189d15f8e3e71cc1978b2023bd8a3d664e67e, PM Christine Lin, ready_for_rd, updated 2026-12-29; text spec, no
boards; notes in `specs/2026-12-30/extracted/board-notes.md`). Shared rules the spec names were read from the Knowledge
Center the same day (`knowledge-center.md`): `agent-skill-ux-improvement.md`, `agent-skill-collapsible-skill-guide.md`,
`launcher-creations-ui-revamp.md`.

**Waiting for the build.** RD has only just started (2026-12-30). The test site https://demo.myedit.online has no
build with this feature yet, so no row can run until QA confirms a build that has it; every row's Precondition starts
with "The test site runs a build with this feature (confirmed by QA)". The feature is planned for v6.1
(2027-01-28, board date).

Tags: [KC] the Creative Cover spec, with its heading (UF = User Flow, Lang = 怎樣算有給語言, Rev = 用對話修改封面,
Copy = 指引卡片與文案, In = Input Format, Out = Output Format, Err = Error Handle); [KC:ux] agent-skill-ux-improvement;
[KC:guide] agent-skill-collapsible-skill-guide (#q = its answered question); [KC:creations] launcher-creations-ui-revamp;
[KB: KP-…] product knowledge; [Rule n: …] coverage rules; [Req: REQ-001] the request ledger.
Platform: web, desktop Chrome at 1440 × 900, signed in. The spec also covers the mobile site; mobile is not part of
this table (Not added). Figma links not read (not owed in this run): every expected UI string comes from the spec text.
Chat replies are written by the AI (the spec's Figma dialogue is sample text): rows check what a reply does and
contains, never its wording.

## Skills dropdown (Agent page, primary entry)
- R-001 [KC UF1; Req: REQ-001] The Skills dropdown lists 「Creative Cover」 with a 「NEW」 tag.
- R-002 [KC UF1] 「Creative Cover」 sits directly after 「Story to Video」 and directly before 「Animated Chart」.
- R-003 [KC Copy] The Creative Cover entry's description reads 「Create a cover from your video.」
- R-004 [KC Copy; KB: KP-075] The entry shows two tags: 「1 video」 in blue and 「Up to 3 reference images」 in grey; its preview image is not identical to another skill's.
- R-005 [KC UF1 (other dropdown rules unchanged); KC:ux bubble] Adding Creative Cover does not bring back the Skills bubble for an account that already dismissed it (new skills are announced by the NEW tag in the dropdown).
- R-006 [KC UF1–2; KC:guide] Choosing Creative Cover in the dropdown makes it the selected skill in the input (with its ✕).

## Placeholder
- R-007 [KC UF2; KC Copy] With Creative Cover selected, the input's placeholder reads 「Upload your video, and tell us the cover language and style you want. You can also add reference images.」
- R-008 [KC:ux placeholder] The placeholder disappears when the user starts typing.
- R-009 [KC:ux placeholder] Removing the skill with ✕ restores the default placeholder 「Describe what you would like to create, or upload images, videos, or audio files to get started.」; choosing another skill replaces the Creative Cover placeholder with that skill's.

## Guide card
- R-010 [KC UF2; KC:guide] Choosing Creative Cover shows its guide card directly under the input (expanded when the user never collapsed a card).
- R-011 [KC Copy; KC:guide] The card's 「You’ll get」 line reads 「A cover image made for your video.」
- R-012 [KC Copy] The card's tags read 「1 video · Reference images optional → 1 image · Same ratio as your video」 (Q-5).
- R-013 [KC Copy] The card's steps read 「Upload 1 video, add reference images if you like → confirm the settings in the chat → get your cover」
- R-014 [KC Copy] The card's example media is a still cover image: no play button and no time.
- R-015 [KC:guide] 「Hide」 collapses the card to one line: 「You’ll get:」, 「A cover image made for your video.」, the same tags and 「Show example」.
- R-016 [KC:guide #4441e5df6559] Clicking anywhere on the collapsed card expands it, not only 「Show example」.
- R-017 [KC:guide #33eab047108e] After the user sends a message the card collapses to one line, even when the remembered choice is expanded; the remembered choice stays as it was for the next time a skill is chosen.
- R-018 [KC:guide] In the chat room the card floats above the input, collapsed after each send; expanded, it never covers the latest Agent message.
- R-019 [KC:guide] Removing the skill with ✕ removes the card; choosing another skill replaces it with that skill's card.
- R-020 [KC:guide] The collapse / expand choice the user makes on one skill's card applies to the Creative Cover card too (one choice for every skill).

## Using the skill without selecting it
- R-021 [KC UF1; KB: KP-049] With no skill selected, a message with one video that asks for a cover, or for a thumbnail, makes the Agent use Creative Cover (a cover image is made).

## Required inputs and the language check
- R-022 [KC UF3; KC In] With Creative Cover selected, a message holding one video and no text can be sent.
- R-023 [KC UF4] With the video and the title language both given, the Agent starts generating at once: no settings list, no confirmation question.
- R-024 [KC Lang; KC In (Prompt)] A title the user writes counts as giving the language (generation starts at once), and the cover shows that title as written.
- R-025 [KC Lang] Naming the language directly (e.g. "the title in Español") counts as giving it.
- R-026 [KC UF4; KC Lang] With the language missing, the Agent lists this run's settings (title language with a default filled in, title, style) and asks in text to confirm the language and whether anything else should change; the reply has no buttons.
- R-027 [KC Lang] The default title language listed is the user's conversation language.
- R-028 [KC Lang] When the message holds only the video and no text, the default listed is the MyEdit UI language.
- R-029 [KC Lang] When the conversation language is not one of the 10 supported languages, the default listed is the MyEdit UI language.
- R-030 [KC UF5] After the user's reply to the settings list, generation starts as the reply says, with no second confirmation.
- R-031 [KC UF5] A reply of only 「OK」 or "you decide" that names no language makes the Agent use the listed default language.
- R-032 [KC UF4; KC In] With the video missing, the Agent asks for the video and generates nothing until one arrives; when the language is missing too, the same message also asks for it.
- R-033 [KC Lang] Another video sent later in the same conversation without a language gets a cover in the earlier language, with no language question.
- R-034 [KC UF5; KB: KP-039, KP-040] Each message the user sends costs 1 credit; the balance on the page drops by 1 without a reload.

## Input format
- R-035 [KC In] The title language is one of 10: English, 繁體中文, 简体中文, 日本語, 한국어, Français, Deutsch, Español, Italiano, Português; the cover's title is written in the chosen one.
- R-036 [KC In] The video is one MP4 or MOV file in H.264, of any length and any ratio.
- R-037 [KC In] A video of 256 MB is accepted (the limit is 256 MB per file).
- R-038 [KC In] Reference images are optional, up to 3; with 3 the Agent goes on without asking to drop any (formats and sizes: Q-3).
- R-039 [KC In] Reference images guide only layout, fonts and colours: nothing shown in a reference image appears on the cover.
- R-040 [KC In] Without a prompt and without reference images, the AI decides the title and design: the Agent asks no follow-up about them.
- R-041 [KC In; KC Err] The 256 MB and H.264 checks happen only after Send: such a video attaches to the input without a block, and the Agent explains the problem in the chat once the message is sent.

## Generation and output
- R-042 [KC UF5; KB: KP-007, KP-008] While the cover is made the chat shows the existing image processing card, which ends with the cover (or the failure of R-070).
- R-043 [KC Out] The result is one JPEG image with title text on it; one image per request.
- R-044 [KC Out; KB: KP-013, KP-069] The cover has the video's ratio and it cannot be set otherwise: a 16:9 video gives 1280×720, a 9:16 video 720×1280; other ratios keep the video's ratio (size: Q-6); a video with rotation metadata gives a cover in its displayed orientation.
- R-045 [KC Out] The cover's picture comes only from the video, and the title is written from the video's pictures; the sound is not used.
- R-046 [KC Out] Title and picture are one merged image: the title cannot be edited on its own.
- R-047 [KC Out] RD's local test took about 35–40 s per cover; this is not a limit: rows record the time (the wait rule is R-076).
- R-048 [KC Out] No EDM email is sent for a finished cover.
- R-049 [KC Out; KC UF6; KB: KP-031, KP-032, KP-068] The cover is saved to Creations › Image with the tool tag 「Creative Cover」, still there after a reload; only the cover is saved (no other creation for the run).
- R-050 [KC Out; KC:creations Output Format; KB: KP-034] The creation's name is the video's file name without its extension, then _YYMMDD_HHMM of the send time (e.g. beach_261230_1430) (Q-7 for revisions).
- R-051 [KC UF6; KB: KP-012, KP-014, KP-048] Clicking the cover opens the existing image preview popup with 「Open in Editor」 and 「Download」; Download gives a .jpg file that matches the preview (file name: Q-7); Open in Editor opens the editor with the cover.
- R-052 [KC UF6; KC:creations URLs] The Creations link in the reply opens Creations › Image with 「All」 selected (…/cloud/creations/image).
- R-053 [KC UF6] The next-step suggestions after the cover are decided by IRIS. — NOT TESTABLE: the spec states no content for them.

## Revising by chat
- R-054 [KC Rev] A change request after a cover makes a new cover from the previous cover and the request, without the user adding the video again.
- R-055 [KC Rev] A revised cover keeps the previous cover's title language and asks nothing about it; the language changes only when the user asks.
- R-056 [KC Rev] A change request that names no cover changes the newest one; naming an older cover changes that one.
- R-057 [KC Rev] The user can ask for another frame of the video, without adding the video again.
- R-058 [KC Rev] The revised cover appears in a new reply and the earlier cover stays in the chat; both are in Creations › Image.

## Errors
- R-060 [KC Err] With 2 or more videos in the message, the Agent asks which one to use and generates nothing yet.
- R-061 [KC Err; KB: KP-002] With more than 3 reference images, the Agent asks the user to choose 3.
- R-062 [KC Err] With images and no video, the Agent explains that this skill needs a video and asks for one.
- R-063 [KC Err; KB: KP-002] With a video over 256 MB, the Agent explains the limit and asks for another video or a compressed one.
- R-064 [KC Err; KC In; KB: KP-006] With an H.265 video, the Agent explains why and asks the user to convert it to H.264 (MP4 or MOV) (Q-1).
- R-065 [KC Err; KB: KP-006] With a video in another unsupported format (e.g. an MP4 or MOV in AV1), the Agent explains why and asks for H.264 (MP4 or MOV).
- R-066 [KC Err] With a title language outside the 10, the Agent says which languages are supported and asks for another.
- R-067 [KC Err] Asked for a ratio unlike the video's, the Agent explains that the cover keeps the video's ratio.
- R-068 [KC Err] Asked to add a person or object that is not in the video, the Agent explains that the picture can only come from the video.
- R-069 [KC Err] Asked for several covers at once, the Agent explains that it makes one at a time.
- R-070 [KC Err; KB: KP-008, KP-010, KP-040] When generation fails, the processing card is removed, the Agent explains in the chat and the user can retry by typing; nothing is saved to Creations and the credits are refunded (Q-8).
- R-071 [KC Err] Inappropriate content follows the existing moderation rules. — NOT TESTABLE: the rules are not part of this spec.

## Other entries (pass 12)
- R-072 [KC:ux; KC:guide; KB: KP-044] The Home page's Skills dropdown offers Creative Cover the same way (NEW tag, placeholder, guide card), and sending from Home opens the Agent chat with the skill applied.
- R-073 [KC:guide] Choosing Creative Cover inside an existing chat room shows its card as the remembered choice says (expanded when never set) and the Creative Cover placeholder.

## Coverage rules
- R-074 [Rule 2: leave and return] Leaving the chat while a cover is being made and coming back keeps a recognisable task: the cover arrives in the chat or in Creations, nothing silently lost (Q-9).
- R-075 [KC Out (Creations rules, storage full); KB: KP-036, KP-067] With the account's cloud storage full, a new cover is handled as Creations' storage-full rules say: it is not added to Creations › Image.
- R-076 [Rule 2: wait thresholds] No wait during the run passes 5 s without an animation or 10 s with one and no other useful action.

## Open questions
- Q-1 H.265: the spec says an H.265 video gets an explanation and a request to convert to H.264, but its own open questions ask RD whether H.265 can be converted automatically (KC #325cace18140, pending) and then PM whether to change the rule. Assumption: the current rule (explain, ask to convert). Affects R-064, TC-071. Ask: RD, then PM.
- Q-2 Credits for a cover: the spec states only that each message costs 1 credit; it does not say how many credits a generated cover (or a revised cover) costs, or whether only the message credit is charged. Assumption: none; TC-018 and TC-055 record the balance before and after, and any charge beyond the message credit is recorded as Fail (question) for PM. Affects R-034, R-030, R-054, TC-017, TC-018, TC-055. Ask: PM.
- Q-3 Reference images: their accepted formats and size limit are not stated (the spec's own question, for RD at development). Assumption: none; TC-079 records what the Agent does with a large image and with each common format. Affects R-038, TC-079. Ask: RD.
- Q-4 The name of a link that opens the Agent with Creative Cover already selected is undecided (the spec's own question, for Marketing). No row: no link exists to test until it is named. Ask: Marketing.
- Q-5 Guide card tags: the shared guide-card spec says the first tag is the dropdown requirement written as an action (e.g. 「Upload 3–6 photos」, 「Upload 1 video」 for the other video skills), while this spec gives 「1 video · Reference images optional → 1 image · Same ratio as your video」. Assumption: this spec's wording (newer, feature-specific). Affects R-012, TC-008. Ask: PM.
- Q-6 Cover size for other ratios: the spec gives sizes only for 16:9 (1280×720) and 9:16 (720×1280) as examples. Assumption: the cover keeps the video's ratio; TC-021 records the pixel size for a 1:1 video. Affects R-044, TC-021. Ask: PM / RD.
- Q-7 File names: the spec does not state the downloaded cover's file name, and for a revised cover (whose message holds no file) the Creations rule could give either the video's name or the tool name 「Creative Cover」. Assumption: none for the download (TC-044 records it); a revised cover named like the first one. Affects R-050, R-051, TC-044, TC-050. Ask: PM.
- Q-8 Creations during and after a failed job: the Creations spec lists in-progress cards first and keeps 「Failed」 cards for Agent skills, while this spec says a failed cover is not saved to Creations. Assumption: no 「Failed」 card for Creative Cover (this spec is newer and specific); TC-048 records whether a generating card shows. Affects R-049, R-070, TC-048, TC-077. Ask: PM.
- Q-9 Leaving during generation: the spec does not say what happens when the user leaves the chat while the cover is being made. Assumption (coverage rule 2): the job finishes and the cover is in the chat and in Creations on return. Affects R-074, TC-040. Ask: PM.
- Q-10 Translations: the spec gives the Creative Cover strings (dropdown, guide card, placeholder) only in English. Assumption: the other 9 UI languages show a translation, never a raw key or blank; TC-056 – TC-064 record them. Affects R-035, R-028, TC-056 – TC-064. Ask: PM / Content team.
- Q-11 Agent input limits: the spec says a video's length and ratio are unlimited and nothing is blocked at upload, but the Agent's existing input (rules kept by the spec) has its own video resolution, ratio and duration ranges (code-derived document, values not stated). Assumption: a valid MP4 H.264 of any ratio reaches Send; TC-080 records what a 32:9 video does. Affects R-036, R-041, TC-080. Ask: RD.
- Q-12 The RD document "Creative Cover Kickoff 1222" (Google Slides, engine input, output and examples) is a spec source that could not be opened in this run. No row: its content is unknown until someone reads it; it may add engine limits. Ask: QA (read it) / RD.

## Spec trace
Text spec: every clause of each heading, traced (reading step 9 for a text spec; no annotation-trace.json, no boards).

| Spec heading › clause | Trace |
|---|---|
| Goal › one video → one cover, no picking | R-023, R-043 |
| Goal › PC and mobile; mobile keeps the chat flow | R-022; mobile: Not added (desktop table) |
| Spec Sources › Figma Creative Cover / Agent Skill Copy | label: not read in this run (brief); copy taken from the spec text |
| Spec Sources › RD Kickoff 1222 | Q-12 |
| Spec Sources › shared rules (UX improvement, collapsible guide) | R-005, R-007 – R-020, R-073 |
| UF1 › NEW tag, position, other dropdown rules | R-001, R-002, R-005, R-006 |
| UF1 › no skill + video + cover / thumbnail request | R-021 |
| UF2 › placeholder and guide card | R-007, R-010 |
| UF3 › 1 video, prompt and reference optional, send with no text | R-022, R-038, R-040 |
| UF4 › both given: generate, no list, no confirmation | R-023 |
| UF4 › language missing: list settings with default, ask in text, no buttons | R-026 |
| UF4 › video missing: ask; with language missing ask both in one message | R-032 |
| UF5 › generate per reply, no second confirmation, 1 credit per message | R-030, R-034, Q-2 |
| UF5 › 「OK」 / "you decide" → default | R-031 |
| UF5 › existing image processing UI | R-042 |
| UF6 › 1 cover in Creations › Image | R-043, R-049 |
| UF6 › click → preview popup (Open in Editor, Download) | R-051 |
| UF6 › Creations link → Creations › Image (All) | R-052 |
| UF6 › next steps by IRIS | R-053 |
| Lang › judged by AI RD | label: who implements, no behaviour |
| Lang › title written or language named → given | R-024, R-025 |
| Lang › neither → list default | R-026 |
| Lang › default = conversation language | R-027 |
| Lang › video only / unsupported conversation language → UI language | R-028, R-029 |
| Lang › second video same conversation → reuse language | R-033 |
| Rev › previous cover + request, no new video | R-054 |
| Rev › language kept unless asked | R-055 |
| Rev › newest unless an older is named | R-056 |
| Rev › another frame | R-057 |
| Rev › whole image regenerated, small changes elsewhere possible | R-058 (no row asserts unchanged areas) |
| Rev › new reply, old kept, both in Creations | R-058 |
| Copy › dropdown description, tags | R-003, R-004 |
| Copy › You’ll get, card tags, steps, placeholder, example media | R-011, R-012, R-013, R-007, R-014 |
| In › video: 1, MP4/MOV H.264, any length and ratio, 256 MB | R-036, R-037, R-063 |
| In › video missing → ask | R-032 |
| In › title language: 1 of 10 | R-035, R-066 |
| In › language missing → default for confirmation | R-026 |
| In › prompt optional, user title used | R-024, R-040 |
| In › reference: up to 3, only layout / fonts / colours | R-038, R-039, R-061 |
| In › H.265 not supported; checks after send; Agent upload rules | R-041, R-064, Q-1, Q-11 |
| Out › 1 JPEG with title, one at a time | R-043, R-069 |
| Out › same ratio, examples 1280×720 / 720×1280, not settable | R-044, R-067, Q-6 |
| Out › picture only from video, title from pictures, no sound | R-045, R-068 |
| Out › merged, title not editable alone | R-046 |
| Out › about 35–40 s, no EDM | R-047, R-048 |
| Out › Creations › Image, tag Creative Cover, only the cover | R-049 |
| Out › Creations naming / sort / card actions / storage full | R-050, R-075; sort and card actions: Not added (Creations' own table) |
| Err › not blocked at upload, explained after send | R-041 |
| Err › each case of the table | R-060 – R-070 |
| Err › inappropriate content | R-071 |
| Open Questions › H.265 (RD, PM) | Q-1 |
| Open Questions › reference format and size | Q-3 |
| Open Questions › deep link name | Q-4 |

## Added 2026-12-30 — coverage passes and standing inputs

### Job states
Pass 2: rows = jobs the feature runs.

| Job | Start/loading | Success | Failure (copy and refund) | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Cover generation | TC-016 | TC-016, TC-019 | TC-077 | TC-077 | n/a (spec silent) | n/a (one image, nothing partial) | n/a (spec draws no Stop) | TC-040 | TC-041 | n/a (no EDM, TC-042; spec names no other notice) |
| Chat revision | TC-049 | TC-049, TC-050 | n/a (failure fixture parked; the rule is checked on the first cover, TC-077) | n/a (spec silent) | n/a (spec silent) | n/a (one image) | n/a (spec draws no Stop) | n/a (checked on the first cover, TC-040) | TC-041 | n/a (spec names none) |

### Error classes
Pass 2: the error classes the spec names per job.

| Job | Classes |
|---|---|
| Cover generation | n/a (spec names no error classes; one failure rule, TC-077) |

### Exit × stage
Pass 8: the spec names no exits of its own; the two ways out a tester has are listed.

| Stage | Remove skill ✕ | Leave the chat and return |
|---|---|---|
| Skill chosen, nothing sent | TC-006 | n/a (nothing sent; spec silent) |
| Waiting for the language reply | n/a (spec silent) | n/a (spec silent) |
| Generating | n/a (spec silent) | TC-040 |
| Cover shown | n/a (spec silent) | TC-047 |

### Hidden clauses
Pass 9: each clause the screen does not show, how a row observes it.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-007 | none: a quoted UI string that holds the word upload | the placeholder on screen | TC-004 |
| R-013 | none: a quoted UI string that holds the word upload | the guide card on screen | TC-008 |
| R-009 | none: a quoted UI string that holds the word upload | the placeholder on screen | TC-006 |
| R-034 | each message costs 1 credit | the credit balance on the page before and after one message that starts no generation | TC-017 |
| R-039 | reference image content is not used | a reference image with a distinctive object, then the cover | TC-035 |
| R-041 | 256 MB and H.264 are checked only after Send | the file attaches with no dialog; the Agent's reply after Send | TC-070, TC-071 |
| R-045 | the title is written from the pictures, not the sound | a video whose narration names another subject than its pictures | TC-034 |
| R-048 | no EDM email | the test account's mailbox after the cover | TC-042 |
| R-070 | credits refunded on failure; nothing saved | the balance and Creations › Image after a failed generation | TC-077 |

### Variants
Pass 10: one row per language, file type, ratio and wording the spec names.

| Requirement | Variant | Rows |
|---|---|---|
| R-035 | English | TC-016 |
| R-035 | 繁體中文 | TC-056 |
| R-035 | 简体中文 | TC-057 |
| R-035 | 日本語 | TC-058 |
| R-035 | 한국어 | TC-059 |
| R-035 | Français | TC-060 |
| R-035 | Deutsch | TC-061 |
| R-035 | Español | TC-062 |
| R-035 | Italiano | TC-063 |
| R-035 | Português | TC-064 |
| R-028 | UI language English | TC-015 |
| R-028 | UI language in each other supported language | TC-056, TC-057, TC-058, TC-059, TC-060, TC-061, TC-062, TC-063, TC-064 |
| R-036 | MP4 (H.264) | TC-015 |
| R-036 | MOV (H.264) | TC-023 |
| R-036 | very short video (1 s) | TC-037 |
| R-036 | long video (20 min, under 256 MB) | TC-038 |
| R-044 | 16:9 | TC-019 |
| R-044 | 9:16 | TC-020 |
| R-044 | 1:1 (another ratio) | TC-021 |
| R-044 | portrait video with rotation metadata | TC-022 |
| R-031 | 「OK」 | TC-016 |
| R-031 | "you decide" | TC-028 |
| R-021 | asks for a cover | TC-065 |
| R-021 | asks for a thumbnail | TC-066 |
| R-024 | title written by the user | TC-025 |
| R-025 | language named | TC-024 |

### Entry points
| Entry | Rows |
|---|---|
| Agent page › Skills dropdown (primary; the full table) | TC-001 – TC-064, TC-067 – TC-080 |
| No skill selected (Agent decides) | TC-065, TC-066 |
| Home page › Skills dropdown | TC-081, TC-082, TC-083 |
| Chosen inside an existing chat room | TC-084 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-001 | n/a (no model choice) |
| KP-002 | R-061, R-063 (the spec moves the check to the Agent's reply after Send; the reply names the limit) |
| KP-003 | n/a (spec states no prompt length limit) |
| KP-004 | n/a (no numeric field) |
| KP-005 | n/a (no stepper) |
| KP-006 | R-064, R-065 |
| KP-007 | R-042 |
| KP-008 | R-042, R-070 |
| KP-009 | n/a (spec draws no cancel) |
| KP-010 | R-070 |
| KP-011 | n/a (the video is already sent when the job runs; nothing to replace) |
| KP-012 | R-051 |
| KP-013 | R-044 |
| KP-014 | R-051 |
| KP-015 | n/a (image output, no audio) |
| KP-016 | n/a (image output, no duration) |
| KP-017 | n/a (image output, nothing to play) |
| KP-018 | n/a (no editor timeline in this feature) |
| KP-019 | n/a (no editor timeline in this feature) |
| KP-020 | n/a (no multi-view editor) |
| KP-021 | n/a (title is baked into the image, R-046) |
| KP-022 | n/a (no project output) |
| KP-023 | n/a (no timeline) |
| KP-024 | n/a (no multi-step flow with back) |
| KP-025 | n/a (spec defines no unsaved state for the chat) |
| KP-026 | n/a (no leave dialog in the spec) |
| KP-027 | n/a (no leave dialog in the spec) |
| KP-028 | n/a (no settings panel) |
| KP-029 | n/a (the example media is a still image, R-014) |
| KP-030 | n/a (no template) |
| KP-031 | R-049 |
| KP-032 | R-049 |
| KP-033 | n/a (no save action) |
| KP-034 | R-050 |
| KP-035 | n/a (no project) |
| KP-036 | R-075 |
| KP-037 | n/a (no model name) |
| KP-039 | R-034 |
| KP-040 | R-034, R-070 |
| KP-041 | n/a (spec states no plan or sign-in limit of its own) |
| KP-042 | n/a (no trial) |
| KP-043 | n/a (spec states no price for a cover: Q-2) |
| KP-044 | R-072 |
| KP-045 | n/a (offered only in the Skills dropdown) |
| KP-046 | n/a (no route of its own; deep link undecided, Q-4) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | R-051 |
| KP-049 | R-021 |
| KP-050 | R-022 |
| KP-051 | n/a (one dropdown) |
| KP-052 | n/a (desktop 1440 × 900 table; mobile Not added) |
| KP-053 | R-018 |
| KP-054 | n/a (spec defines no theme; Design not needed) |
| KP-055 | n/a (spec defines no theme) |
| KP-056 | n/a (no new control states drawn; Design not needed) |
| KP-057 | n/a (spec defines no theme) |
| KP-058 | n/a (existing dropdown, unchanged) |
| KP-059 | n/a (no category chips) |
| KP-060 | n/a (no timecode) |
| KP-061 | R-035 (Q-10: translations not in the spec) |
| KP-062 | R-035 |
| KP-063 | n/a (translations not in the spec, Q-10) |
| KP-064 | n/a (desktop Chrome table) |
| KP-066 | n/a (image output, not a project) |
| KP-067 | R-075 |
| KP-068 | R-049 |
| KP-069 | R-044 |
| KP-070 | R-051 (Q-7: the spec defines no file name) |
| KP-071 | n/a (an Agent skill, not a tool page: the spec places it only in the Skills dropdown) |
| KP-072 | n/a (an Agent skill, not a tool page) |
| KP-073 | n/a (an Agent skill; the spec gives no Pricing entry or price, Q-2) |
| KP-074 | n/a (no page of its own) |
| KP-075 | R-004 |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-076 (the whole draft) |
