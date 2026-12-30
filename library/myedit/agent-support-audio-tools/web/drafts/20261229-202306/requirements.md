# Agent: Support audio tools — requirements (web)
Spec: kc-agent-support-audio-tools-20261229-ca1e07f.md (the Knowledge Center spec `myedit/features/agent-support-audio-tools.md`,
version ca1e07f435ffdfa77bf1e550da9159d6b9980058, PM Christine Lin, updated 2026-12-10, status ready_for_rd, Jira ME-1886;
read 2026-12-29 straight from the Knowledge Center). Text spec only: its Figma links (Spec board 4923-1901, Flows A–D) were
not read in this run and are not owed here (Q-13).

**Waiting for the build.** RD has only just started: the test site https://demo.myedit.online has no build with this
feature yet. Every row waits for QA to confirm a demo build that has it, and every Precondition begins with that line.

Tags: [Spec: <heading>] a section of the spec (Goal, User Flow › …, Output Format › …, Error Handle, Pricing Plan
Differences); [KC: storage] the approved spec `myedit/features/ai-agent-handle-cloud-storage-limitations.md` the spec names
for full storage (knowledge-center.md); [KB: KP-…] product domain knowledge; [Rule n: …] coverage rules; [Req: REQ-…] the
request ledger. The Agent's reply wording belongs to IRIS / AI RD and the spec's examples are samples (Goal): rows assert
what a reply does, and quote only the fixed strings the spec gives word for word.
Platform: web, desktop Chrome at 1440 × 900 on demo, signed in. Request ledger: REQ-001 (this draft).

## Routing
- R-001 [Spec: User Flow › 三個工具在 Agent 內的分工; 路由判斷順序 1] A sound effect request (not music), e.g. 「Door creaking」, 「Thunder and heavy rain」, 「Crowd applause」, goes to Text to Sound Effect and is completed inside the Agent (an audio card in the chat).
- R-002 [Spec: User Flow › 路由判斷順序 3] Every other music or song request goes to AI Music Generator inside the Agent, including a song that needs lyrics (the tool writes them) and a song described only by its topic, e.g. 「Make an upbeat pop song for my vlog」, 「A sad piano song about rain」, 「Calm instrumental for studying」.
- R-003 [Spec: User Flow › 路由判斷順序 2] A music request where the user pasted their own lyrics goes to Lyrics to Song.
- R-004 [Spec: User Flow › 路由判斷順序 2] A music request where the user wants to see or discuss the lyrics first (e.g. 「write the lyrics first」, 「let me check the lyrics」, 「change the chorus」) goes to Lyrics to Song.
- R-005 [Spec: User Flow › 路由判斷順序 2] A music request that names Lyrics to Song goes to Lyrics to Song.
- R-006 [Spec: User Flow › 路由判斷順序] The order holds: a sound effect is checked first, then the three Lyrics to Song cases, and everything else musical goes to AI Music Generator (a song "with lyrics" whose lyrics the user did not paste or ask to see is AI Music Generator, not Lyrics to Song).
- R-007 [Spec: User Flow › 路由判斷順序] When it cannot tell music from a sound effect, the Agent goes by the prompt and asks back only when it really cannot tell; it never makes an image or a video for it.
- R-008 [Spec: Goal; User Flow › 路由判斷順序] The three tools are no longer Open Feature: their requests are completed in the Agent and the reply does not send the user to the tool room.

## Attachments
- R-009 [Spec: User Flow › 帶素材的情況] Images uploaded with a music request go to AI Music Generator as Reference Images: only the images of that message, at most 10 (10 is accepted).
- R-010 [Spec: User Flow › 帶素材的情況; AI Music Generator Reference Images] A message with more than 10 images and a music request generates nothing; the Agent asks in text which 10 images to use.
- R-011 [Spec: User Flow › 帶素材的情況] An uploaded audio file with a music or sound effect request (e.g. 「make a song like this」) generates nothing: the Agent says in text that audio cannot be used as a reference and asks the user to describe the style in words.
- R-012 [Spec: User Flow › 帶素材的情況] An uploaded video with a sound effect request goes to AI Sound for Video (current Video routing, unchanged), not Text to Sound Effect.
- R-013 [Spec: User Flow › 帶素材的情況] An uploaded video with a request for background music, or to add music to the video, goes to Open Feature: Video Editor; nothing is composed in the Agent.

## AI Music Generator
- R-014 [Spec: User Flow › AI Music Generator] With a description the Agent generates at once, without asking back.
- R-015 [Spec: User Flow › AI Music Generator] Instrumental Only is off by default: the song has vocals with lyrics written by the tool.
- R-016 [Spec: User Flow › AI Music Generator] Instrumental Only is turned on only when the user clearly says instrumental, no vocals, no lyrics, 純音樂 or 不要人聲; the song then has no vocals (Voice Gender and Language are not used).
- R-017 [Spec: User Flow › AI Music Generator] One song per request: asked for several, the Agent makes one and says so in its reply (Batch is another spec).
- R-018 [Spec: User Flow › AI Music Generator; Error Handle] A duration outside 60–180 seconds (e.g. 30 seconds) makes the Agent explain the range and recommend the nearest setting (60 or 180 seconds) (Q-3).
- R-019 [Spec: User Flow › AI Music Generator] The vocal language follows the conversation language, not the UI language; a language the user names wins.
- R-020 [Spec: User Flow › AI Music Generator; KB: KP-016] Duration is 60 seconds when the user names none, else the seconds asked for within 60–180; the result's length matches.
- R-021 [Spec: User Flow › AI Music Generator] Voice Gender is Female when the user names none, else Male or Female as asked.
- R-022 [Spec: User Flow › AI Music Generator] Language is the conversation language when it is one of English, Korean, Italian, French, German, Spanish, Japanese, Chinese, Portuguese, and English for any other conversation language.
- R-023 [Spec: User Flow › AI Music Generator] Genre, Mood and Theme tags are not picked: what the user says about them is folded into the description that is submitted.
- R-024 [Spec: User Flow › AI Music Generator] Tracks is fixed at 1: one audio card per request.
- R-025 [Spec: User Flow › AI Music Generator] Describe the song is the user's description, reworded by IRIS into a music description before it is submitted.

## Lyrics to Song
- R-026 [Spec: User Flow › Lyrics to Song ①] With pasted lyrics the Agent generates at once; every optional setting the user did not mention takes its default, with no question asked.
- R-027 [Spec: User Flow › Lyrics to Song ②] When the user wants to see or discuss the lyrics first, the Agent writes lyrics from the topic (like the tool's Generate Lyrics, no credits) and replies with the lyrics text, without generating a song.
- R-028 [Spec: User Flow › Lyrics to Song ②] The user can keep discussing; every reply carries a new version of the lyrics.
- R-029 [Spec: User Flow › Lyrics to Song ②] The song is generated only when the user approves (e.g. 「looks good」, 「make the song」), with the approved lyrics.
- R-030 [Spec: User Flow › Lyrics to Song ②] The lyrics reply says in words how to approve and how to ask for changes.
- R-031 [Spec: User Flow › Lyrics to Song ③] A request naming Lyrics to Song without lyrics gets a text question (no option buttons) asking which lyrics to use: paste them, or describe a topic for the Agent to write; this is the only case of the three tools that asks back.
- R-032 [Spec: User Flow › Lyrics to Song ③] Answering that question with pasted lyrics continues as R-026.
- R-033 [Spec: User Flow › Lyrics to Song ③] Answering it by asking the Agent to write continues as R-027.
- R-034 [Spec: User Flow › Lyrics to Song; Output Format › 音訊卡 標題] Name Your Song is left blank unless the user gives a title (IRIS does not name it): the result then takes the default Creations name (example in the spec: 「Lyrics to Song_261204_1027」); a title the user gives is used.
- R-035 [Spec: User Flow › Lyrics to Song] Lyrics Language follows the conversation language (English when the tool does not support it); a language the user names wins (Q-4).
- R-036 [Spec: User Flow › Lyrics to Song] Music Style is Auto unless the user describes a style; Genre, Mood and Instruments are not picked but folded into Music Style.
- R-037 [Spec: User Flow › Lyrics to Song] Singer Gender is Female unless the user asks for Male.
- R-038 [Spec: User Flow › Lyrics to Song] Song Length is Auto unless the user names seconds, which sets Custom (30–180 seconds); outside that range the Agent explains it and recommends the nearest setting (Q-3).
- R-039 [Spec: User Flow › Lyrics to Song] One song per request (the tool has no count option).
- R-040 [Spec: User Flow › Lyrics to Song] The language never follows the UI language.

## Text to Sound Effect
- R-041 [Spec: User Flow › Text to Sound Effect] With a description the Agent generates at once, without asking back.
- R-042 [Spec: User Flow › Text to Sound Effect] The Agent always makes 1 result (the tool room's default is 2).
- R-043 [Spec: User Flow › Text to Sound Effect; KB: KP-016] Duration is 5 seconds unless the user names seconds within 5–30; outside that range the Agent explains it and recommends the nearest setting.
- R-044 [Spec: User Flow › Text to Sound Effect; Error Handle] The prompt is the user's description, limited to 800 characters as in the tool; over the limit the tool's current limit applies and the Agent explains it (Q-14).

## After a result
- R-045 [Spec: User Flow › 做好之後的要求] A change asked for a finished song or sound effect (e.g. male voice, longer, faster) makes the Agent say in text that the finished result cannot be changed and ask whether to make a new one; it generates only when the user says yes.
- R-046 [Spec: User Flow › 做好之後的要求; Output Format › 音訊卡] A finished audio result cannot be used as the input of a next step: the audio card has no 「Continue with this」.

## Audio tools that stay Open Feature
- R-047 [Spec: User Flow › 維持 Open Feature; KB: KP-049] These audio features stay Open Feature with unchanged behaviour (the Agent offers the tool's entry and does not generate in the chat): Text to Speech (with Voice Clone and Voice Designer), Speech to Text, Podcast Studio, Audio Editor, Restore (Audio Denoise, Speech Enhancement, Voice Cleaner, Wind Remover, Noise Gate), Voice & Vocal (Voice Changer, Vocal Remover, Vocal Isolator, Pitch Changer), Essentials (Audio Trimmer, Audio Merger, BPM Finder).

## Media type: Audio
- R-048 [Spec: User Flow › Media type：Audio] The media type menu has a new 「Audio」 item right after 「Video」.
- R-049 [Spec: User Flow › Media type：Audio] With Audio chosen no model or tool menu follows it and Skills are not shown; the placeholder changes to an audio example (wording in Figma, Q-13).
- R-050 [Spec: User Flow › Media type：Audio] Audio is a hint like Image and Video: a prompt that says what to make wins (Audio chosen, 「make an image of rain」 → an image).
- R-051 [Spec: User Flow › Media type：Audio] With Audio chosen and a prompt that names no media (e.g. 「rain」) the Agent makes audio; music or sound effect follows the routing, and it asks back only when it still cannot tell.
- R-052 [Spec: User Flow › Media type：Audio] With Auto, Image or Video chosen, a music request still takes the audio routing.
- R-053 [Spec: User Flow › Media type：Audio harness] Audio has no model, so no selected model shows; after a song or sound effect the Agent never suggests that another Mode would work better.

## Audio card
- R-054 [Spec: Output Format › 音訊卡] The card sits at the top of the system reply, with the text after it, like other results.
- R-055 [Spec: Output Format › 音訊卡] The card holds a title, a cloud icon, play (a progress bar and a time) and download.
- R-056 [Spec: Output Format › 音訊卡] The card title is the result's name in Creations.
- R-057 [Spec: Output Format › 音訊卡] The card states are Processing (「Generating your music…」 or 「Generating your sound effect…」 with an estimated time), Normal, Hover and Playing (Q-2 for Lyrics to Song).
- R-058 [Spec: Output Format › 音訊卡; KB: KP-031, KP-068] Every result is saved to Creations › Audio, and is still there after a reload (Text to Sound Effect saving goes live with Cloud P2, Q-9).
- R-059 [Spec: Output Format › 音訊卡 手機] On a phone-width layout the card is as wide as the chat column and plays by the same rules (Q-11).

## Playback
- R-060 [Spec: Output Format › 播放規則] Pressing play plays the audio inside the card without opening a page; the card shows Playing and the play button becomes pause.
- R-061 [Spec: Output Format › 播放規則; KB: KP-050] Pressing pause stops the playback (where it resumes, Q-7).
- R-062 [Spec: Output Format › 播放規則] Clicking or dragging the progress bar seeks.
- R-063 [Spec: Output Format › 播放規則] Only one audio plays at a time: starting another (another message's card, or the preview of an audio file the user uploaded) stops the first and returns it to its start.
- R-064 [Spec: Output Format › 播放規則] At the end the audio stops and returns to its start; nothing plays next by itself.
- R-065 [Spec: Output Format › 播放規則; KB: KP-029] Scrolled out of view the audio keeps playing; switching to another conversation or leaving the page stops it.
- R-066 [Spec: Output Format › 播放規則] Audio has no preview popup: clicking elsewhere on the card opens nothing; download is the card's download button.
- R-067 [Spec: Output Format › 音訊卡; KB: KP-012, KP-014, KP-070] Download saves the result: it plays the same audio with the same length as the card, and its extension matches its encoding (its file name, Q-8).
- R-068 [KB: KP-060] The card's time never shows 60 in the seconds place (a 60-second song reads as one minute).

## Completion
- R-069 [Spec: Output Format › 完成後] AI Music Generator ends with 「Your music is ready. Saved to Creations.」
- R-070 [Spec: Output Format › 完成後] Lyrics to Song ends with 「Your song is ready. Saved to Creations.」
- R-071 [Spec: Output Format › 完成後] Text to Sound Effect ends with 「Your sound effect is ready. Saved to Creations.」
- R-072 [Spec: Output Format › 完成後] 「Creations」 in the completion sentence links to Creations › Audio.
- R-073 [Spec: Output Format › 完成後] The audio flows show no CTA buttons (no next-step suggestions, no option buttons); what the user must decide or can do next is said in the reply text.
- R-074 [Spec: Output Format › 完成後; KC: storage; KB: KP-067] System flows keep their own CTAs: with the cloud storage full on a Free plan (any plan that can upgrade: Free, Creator Pro, Audio Pro), a finished song or sound effect shows the 「Upgrade your plan」 suggestion option (Q-10).

## Errors
- R-075 [Spec: Error Handle; KB: KP-008, KP-010] A failed generation shows no failure card: the Processing card is removed and the Agent says in text that it was not made.
- R-076 [Spec: Error Handle] Not enough credits follows the current MX (Q-12).
- R-077 [Spec: Error Handle; KB: KP-003] Inappropriate lyrics or descriptions and texts over a tool's character limit keep the tool's current limits, and the Agent explains in its reply (Q-14).
- R-078 [Spec: Error Handle] An option out of range (seconds and so on) makes the Agent explain the range and recommend the nearest setting.

## Credits
- R-079 [Spec: Pricing Plan Differences; KB: KP-039, KP-043] AI Music Generator costs 5 credits per song.
- R-080 [Spec: Pricing Plan Differences] Lyrics to Song costs 5 credits per song; the Agent writing lyrics costs nothing.
- R-081 [Spec: Pricing Plan Differences; Open Questions] Text to Sound Effect is charged by its seconds; the rate is not set yet (Q-1).
- R-082 [Spec: Pricing Plan Differences] A failed generation refunds every credit; one blocked by moderation charges nothing.
- R-083 [Spec: Pricing Plan Differences] The three tools have no download-count limit, and the Agent adds none.
- R-084 [KB: KP-040] After a charge or refund the credit balance on the page updates without a reload.
- R-085 [Spec: Goal] Agent reply wording comes from IRIS / AI RD and the spec's replies are examples — NOT TESTABLE: no wording is set; rows check what replies do.
- R-086 [Rule 2: leave and return] Leaving a conversation while a song is generating and coming back shows a recognisable task: the Processing card or the finished card, nothing silently lost.

## Open questions
- Q-1 The Text to Sound Effect per-second rate is not set (the spec's own open question, waiting for the ElevenLabs cost). Assumption: the row records the credits charged for a 5-second and a 30-second effect and the shown price, and is a Fail (question) until PM sets the rate. R-081; TC-010, TC-063. Ask: PM.
- Q-2 The spec gives the Processing text only for music (「Generating your music…」) and sound effects (「Generating your sound effect…」). What does a Lyrics to Song card show while it generates? Assumption: none; TC-030 records the text, any wording is a Fail (question). R-057; TC-030. Ask: PM / Design.
- Q-3 For a duration out of range (AI Music Generator 30 or 200 seconds, Lyrics to Song 20 seconds, Text to Sound Effect 2 or 40 seconds), does the Agent generate at once with the nearest setting, or wait for the user to accept it? Assumption: the rows check the explanation and the recommended value, and record whether a result is generated and what it charged. R-018, R-038, R-043, R-078; TC-040, TC-041, TC-058, TC-065, TC-066. Ask: PM.
- Q-4 Which lyrics languages does Lyrics to Song support (the English fallback depends on it)? Assumption: Japanese and French are supported; TC-059 and TC-060 record the lyrics language. R-035; TC-059, TC-060. Ask: PM / RD.
- Q-5 How can QA see the settings the Agent submits (Instrumental Only, Duration, Voice Gender, Language, Music Style Auto, no Genre/Mood/Theme tags, the reworded description, the Reference Images)? Assumption: the rows judge the result (length, vocals, voice, language) and read the generate request in Chrome DevTools once RD names its fields. R-009, R-016, R-023, R-025, R-036; TC-043, TC-070. Ask: RD.
- Q-6 Can one Agent message carry 11 images at all (the Agent's own upload limit)? Assumption: yes; TC-072 attaches 11 and records what happens. R-010; TC-072. Ask: RD / PM.
- Q-7 After pause, does play resume where it stopped or from the start? The spec says only that play turns into pause. Assumption: it resumes where it stopped; TC-084 records it. R-061; TC-084. Ask: PM / Design.
- Q-8 What file name and format does the card's download save? The spec gives the card title (the Creations name) but no file name or format. Assumption: none; TC-094 records the name and extension. R-067; TC-094. Ask: PM.
- Q-9 Saving to Creations › Audio and 「Saved to Creations.」 depend on Creations (Cloud P2); Text to Sound Effect saving goes live with Cloud P2. Is Creations live on demo with this feature, and what does the completion sentence say before it is? Assumption: Creations is live when the build arrives; TC-081, TC-100 and TC-101 wait for it. R-058, R-072; TC-081, TC-100, TC-101. Ask: PM / QA.
- Q-10 With the cloud storage full, is a song or sound effect a short task (not saved) or a long task (kept 24 hours) under the storage spec, and where does 「Upgrade your plan」 sit in this flow? Assumption: 「Upgrade your plan」 shows as a suggestion option; TC-103 records whether the result reached Creations. R-074; TC-103. Ask: PM.
- Q-11 The spec's phone rule (card as wide as the chat column) is checked here in a phone-width desktop window, not on a phone. Assumption: the 375 × 812 window shows the phone layout. R-059; TC-095. Ask: QA.
- Q-12 Which 「current MX」 applies to an Agent audio request without enough credits (the Agent's own shortage reply or dialog, or the tool's)? Assumption: the Agent's current shortage flow; TC-142 records it and checks only that nothing is generated or charged. R-076; TC-142. Ask: PM.
- Q-13 The spec names its Figma Spec board as the source that wins (分工、路由、預設值、音訊卡、播放、完成句、錯誤、Media type) and Flows A–D; none was read in this run. The card's look and Hover state, the 「Audio」 menu item's look and the audio placeholder text are left to the review with Figma. Assumption: the text spec agrees with Figma. R-049, R-055, R-057; TC-002, TC-082. Ask: QA (reviewer, with Figma).
- Q-14 What does the Agent do with a description over a tool's character limit (Text to Sound Effect 800, Lyrics to Song Music Style 256): shorten it, or stop and explain? Assumption: it generates nothing and explains in text; TC-068 records it. R-044, R-077; TC-068. Ask: PM.

## Added 2026-12-29 — coverage passes and standing inputs

### Job states

| Job | Start / loading | Success | Failure (text, refund) | Moderation block | Retry | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|
| AI Music Generator song | TC-020 | TC-020, TC-081 | TC-140 | TC-141 | n/a (spec has no retry; a remake is offered in text, TC-111) | n/a (spec draws no Stop) | TC-145 | n/a (spec gives an estimated time on the Processing card, TC-020) | TC-020 |
| Lyrics to Song song | TC-030 | TC-030, TC-033 | TC-140 (one rule for every tool) | TC-141 (one rule for every tool) | n/a (spec has no retry) | n/a (spec draws no Stop) | n/a (one leave-and-return row, on AI Music Generator, TC-145) | n/a (spec gives no wait for it, Q-2) | TC-030 |
| Lyrics to Song lyrics writing | TC-031 | TC-031, TC-032 | n/a (spec silent on a lyrics-writing failure) | n/a (spec silent) | n/a (spec has no retry) | n/a (spec draws no Stop) | n/a (spec silent) | n/a (spec silent) | n/a (a text reply, no card) |
| Text to Sound Effect | TC-010 | TC-010 | TC-140 (one rule for every tool) | TC-141 (one rule for every tool) | n/a (spec has no retry) | n/a (spec draws no Stop) | n/a (one leave-and-return row, TC-145) | n/a (spec gives an estimated time on the Processing card, TC-010) | TC-010 |

### Error classes

| Job | Error codes |
|---|---|
| AI Music Generator song | n/a (the spec names no error classes or codes; failure is one text reply, TC-140) |
| Lyrics to Song song | n/a (the spec names no error classes or codes) |
| Text to Sound Effect | n/a (the spec names no error classes or codes) |

### Exit × stage

| Stage | Switch to another conversation | Leave the page |
|---|---|---|
| Audio playing | TC-091 | TC-092 |
| Song generating | TC-145 | n/a (spec silent; Rule 2 checked through switching, TC-145) |
| Lyrics shown, waiting for approval | n/a (spec silent) | n/a (spec silent) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | Only that message's images are uploaded and submitted as Reference Images, at most 10 | Music result made; the generate request in DevTools once RD names the field (Q-5) | TC-070, TC-071 |
| R-010 | Nothing is submitted with 11 images | No Processing card, credits unchanged | TC-072 |
| R-011 | The uploaded audio is not submitted as a reference | No Processing card, credits unchanged | TC-073, TC-074 |
| R-012 | A video upload with a sound effect request goes to AI Sound for Video | Which tool answers (no Text to Sound Effect card) | TC-075 |
| R-013 | A video upload with a music request is not composed in the Agent | Open Feature entry to Video Editor, no audio card | TC-076 |
| R-016 | Voice Gender and Language are not submitted when Instrumental Only is on | The result has no vocals; DevTools request (Q-5) | TC-021, TC-022, TC-023, TC-024, TC-025 |
| R-023 | Genre / Mood / Theme are folded into the submitted description | DevTools request (Q-5); the result follows the style | TC-043 |
| R-025 | IRIS rewords the description before it is submitted | DevTools request (Q-5) | TC-043 |
| R-027 | Writing lyrics is not charged | Credit balance before and after | TC-031, TC-032 |
| R-036 | Music Style is submitted as Auto unless a style is described | DevTools request (Q-5); the result follows a described style | TC-030, TC-056 |
| R-063 | Playing an uploaded audio file's preview stops the card | The card returns to its start | TC-089 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | 「Door creaking」 | TC-010 |
| R-001 | 「Thunder and heavy rain」 | TC-011 |
| R-001 | 「Crowd applause」 | TC-012 |
| R-002 | Song that needs lyrics | TC-013 |
| R-002 | Song described only by its topic | TC-014 |
| R-016 | instrumental | TC-021 |
| R-016 | no vocals | TC-022 |
| R-016 | no lyrics | TC-023 |
| R-016 | 純音樂 | TC-024 |
| R-016 | 不要人聲 | TC-025 |
| R-022 | English | TC-020 |
| R-022 | Korean | TC-045 |
| R-022 | Italian | TC-046 |
| R-022 | French | TC-047 |
| R-022 | German | TC-048 |
| R-022 | Spanish | TC-049 |
| R-022 | Japanese | TC-050 |
| R-022 | Chinese | TC-051 |
| R-022 | Portuguese | TC-052 |
| R-022 | Another language (Thai) → English | TC-053 |
| R-019 | UI language differs from the conversation | TC-054 |
| R-019 | Language named by the user | TC-055 |
| R-029 | 「looks good」 | TC-033 |
| R-029 | 「make the song」 | TC-034 |
| R-045 | AI Music Generator result | TC-110, TC-111 |
| R-045 | Text to Sound Effect result | TC-112 |
| R-045 | Lyrics to Song result | TC-113 |
| R-047 | Text to Speech | TC-120 |
| R-047 | Voice Clone | TC-121 |
| R-047 | Voice Designer | TC-122 |
| R-047 | Speech to Text | TC-123 |
| R-047 | Podcast Studio | TC-124 |
| R-047 | Audio Editor | TC-125 |
| R-047 | Audio Denoise | TC-126 |
| R-047 | Speech Enhancement | TC-127 |
| R-047 | Voice Cleaner | TC-128 |
| R-047 | Wind Remover | TC-129 |
| R-047 | Noise Gate | TC-130 |
| R-047 | Voice Changer | TC-131 |
| R-047 | Vocal Remover | TC-132 |
| R-047 | Vocal Isolator | TC-133 |
| R-047 | Pitch Changer | TC-134 |
| R-047 | Audio Trimmer | TC-135 |
| R-047 | Audio Merger | TC-136 |
| R-047 | BPM Finder | TC-137 |
| R-052 | Media type Auto | TC-006 |
| R-052 | Media type Image | TC-007 |
| R-052 | Media type Video | TC-008 |
| R-074 | Free plan | TC-103 |
| R-074 | Creator Pro, Audio Pro | n/a (one plan that can upgrade is checked; the same rule, KC: storage) |

### Combinations
- Setting Voice: Female, Male
- Setting Duration: 60 s, 180 s
- Not combined: Language, Instrumental Only (Language is the conversation language, varied row by row in Variants; Instrumental Only drops Voice Gender and Language by the spec)

| Combination | Rows |
|---|---|
| Voice=Female · Duration=60 s | TC-020 |
| Voice=Male · Duration=60 s | TC-027 |
| Voice=Female · Duration=180 s | TC-028 |
| Voice=Male · Duration=180 s | TC-029 |

Lyrics to Song: Singer Female with Auto length (TC-030), Male with Custom 30 s and a described style (TC-056), Female with Custom 180 s (TC-057).

### Entry points
- The spec adds no entry: every row starts in a new MyEdit Agent conversation (pass 12 has no other entry to walk).

### Domain rules

| Entry | Requirements |
|---|---|
| KP-001 Model change updates its limits | n/a (Audio has no model to switch, R-053) |
| KP-002 Inputs over a limit are blocked and named | R-010 |
| KP-003 Prompt length limit is visible and enforced | R-077, R-044 |
| KP-004 Out-of-range numbers go to the nearest bound | R-018, R-038, R-043, R-078 |
| KP-005 Steppers disable at their bounds | n/a (no stepper in the Agent chat) |
| KP-006 Rejected imports report and never hang | R-011 |
| KP-007 Progress starts at 0 and never goes back | n/a (the Processing card shows an estimated time, no progress, R-057) |
| KP-008 Jobs end in a terminal state | R-075 |
| KP-009 A cancelled job is not reported as failed | n/a (spec draws no cancel) |
| KP-010 Failure keeps the page and the inputs | R-075 |
| KP-011 Inputs in use are protected while a job runs | n/a (spec silent on inputs during generation) |
| KP-012 Download matches the preview | R-067 |
| KP-013 Orientation metadata is followed throughout | n/a (audio results) |
| KP-014 File extension matches the encoding | R-067 |
| KP-015 Audio off means no audio track | n/a (no audio-off setting) |
| KP-016 Result duration matches the chosen one | R-020, R-043 |
| KP-017 Repeated export keeps the result playable | R-083 |
| KP-018 Click selects the object hit | n/a (no timeline objects) |
| KP-019 Selecting moves the playhead to its start | n/a (no timeline) |
| KP-020 Every view shows the latest value | n/a (no edits to a result) |
| KP-021 Long text wraps in its box | n/a (no canvas text) |
| KP-022 Generated project stays editable in another editor | n/a (no project) |
| KP-023 Timeline click jumps; trim range stops playback | n/a (no timeline; the card's seek is R-062) |
| KP-024 Going back keeps imports and settings | n/a (no multi-step flow) |
| KP-025 Leaving with unsaved changes asks first | n/a (results are saved to Creations) |
| KP-026 Leave dialog does what was chosen | n/a (spec draws no leave dialog) |
| KP-027 No unsaved warning without changes | n/a (spec draws no leave dialog) |
| KP-028 Layout changes keep settings | R-059 |
| KP-029 Playback stops when the user moves on | R-065 |
| KP-030 Template replaces only after confirming edits | n/a (no templates) |
| KP-031 Saved items survive a reload | R-058 |
| KP-032 Library status is current | R-058 |
| KP-033 Saving the same result twice adds no duplicate | n/a (saving is automatic, no save action) |
| KP-034 Thumbnail and metadata name the same result | R-056 |
| KP-035 Reopened project loads its media | n/a (no project) |
| KP-036 Full storage: new images are not saved | n/a (images only; audio under full storage is R-074, Q-10) |
| KP-037 Model name in both library popups | n/a (audio has no model) |
| KP-039 No shortage dialog with enough credits | R-079 |
| KP-040 Balance updates without reload | R-084 |
| KP-041 Restricted actions blocked by account state | n/a (spec names no sign-in or plan limit; not enough credits is R-076) |
| KP-042 One-time trial per account | n/a (no trial in the spec) |
| KP-043 Shown credits equal the real charge | R-079, R-080, R-081 |
| KP-044 Entries lead to the right flow and server | R-008, R-013 |
| KP-045 Same feature, same name in every menu | n/a (no new menu entry for a tool) |
| KP-046 Routes enforce access limits | n/a (no access limit in the spec) |
| KP-047 Open submenus do not block other items | n/a (no submenu) |
| KP-048 Open in Editor shows progress in both tabs | n/a (no Open in Editor) |
| KP-049 MyEdit Agent opens the tool asked for | R-047 |
| KP-050 Control state matches its value | R-061 |
| KP-051 One menu of a group open at a time | n/a (one media type menu) |
| KP-052 Narrow windows and high scaling stay usable | R-059 |
| KP-053 Overlays do not hide needed controls | n/a (no overlay in the spec) |
| KP-054 Light Mode everywhere on a Light Mode page | n/a (the Agent's theme is not in the text spec; Figma not read, Q-13) |
| KP-055 Light Mode text stays legible | n/a (as KP-054) |
| KP-056 Every control state has visible feedback | R-057 |
| KP-057 Light Mode keeps structural elements | n/a (as KP-054) |
| KP-058 Dropdowns open beside their selector | n/a (the media type menu exists already; its look is Figma, Q-13) |
| KP-059 Category chips scroll to their items | n/a (no chips) |
| KP-060 Timecodes carry at 60 seconds | R-068 |
| KP-061 Whole UI in the chosen language | n/a (no new UI text besides fixed strings; MUI not part of this draft) |
| KP-062 No raw keys or untranslated defaults | n/a (MUI not part of this draft) |
| KP-063 Longer translations stay readable | n/a (MUI not part of this draft) |
| KP-064 Same behaviour in every supported browser | n/a (this table is desktop Chrome) |
| KP-066 Storage full: Project tools stop at send | n/a (audio results are not Projects) |
| KP-067 Storage-full preconditions | R-074 |
| KP-068 Persistence is checked after a reload | R-058 |
| KP-069 Import orientation: EXIF and video rotation | n/a (reference images are not shown back) |
| KP-070 Download file name and extension | R-067 |
| KP-071 New tool: three entry places with NEW | n/a (no new tool; three existing tools move into the Agent) |
| KP-072 New tool entries are judged one by one | n/a (no new tool) |
| KP-073 New tool listed on Pricing | n/a (no new tool) |
| KP-074 Tool browser tab title | n/a (no new tool page) |
| KP-075 Tool card thumbnail is unique | n/a (no tool card) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-086 (this whole draft) |
