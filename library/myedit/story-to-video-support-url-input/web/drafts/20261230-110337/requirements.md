# Story to Video: Support URL input — requirements (web)
Spec: kc-story-to-video-support-url-input-20261230-af3415d.md (Knowledge Center myedit/features/story-to-video-support-url-input.md, version af3415d, ready_for_rd, updated 2026-12-16, Jira ME-1906)

**The rows wait for the build.** RD has only just started: the test site (https://demo.myedit.online) has no build with
this feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」;
until QA confirms such a build, the rows are not run.

Platform: web, desktop Chrome (Story to Video is Desktop only, [KC: agent-skill-story-to-video Input Format]). Figma
(Design 12139-144884, Agent Skill Spec page 15362-34932, copy table 15877-43195) is not read in this run; the tag's
look comes from it (R-021). MUI is not part of this draft.

Source tags: `KC spec: <section>` = this spec; `KC: <document> <section>` = another approved Knowledge Center spec
(`knowledge-center.md`); `KB: KP-…` = product domain knowledge. Web addresses in rows are chosen by QA at run time and
recorded in the run; the spec names none.

## Skill entry and copy
- R-001 [KC spec: 文案 › Skills 下拉 tag] In the Agent's Skills dropdown, Story to Video's tag reads 「Text prompt or URL」 (no longer 「Text prompt」).
- R-002 [KC spec: 文案 › Skills 下拉 tag; KC: agent-skill-story-to-video User Flow 1] Story to Video's description in the dropdown is unchanged: 「Tell a story, explain an idea, or show how it’s done in a narrated video.」
- R-003 [KC spec: 文案 › Placeholder] With Story to Video selected, the input's placeholder reads 「Describe your story or idea, e.g. how to start a morning journaling habit. Or paste a URL to turn a web page into a video.」
- R-004 [KC spec: 文案 › 指引卡片 Tags] The Story to Video guide card's tags read 「Your story or a URL → 1 video · Voice-over」.
- R-005 [KC spec: 文案 › 指引卡片 Steps] The Story to Video guide card's steps read 「Describe your story or paste a URL → the Agent writes the script and scenes → get your video」.
- R-006 [KC spec: 文案 › 指引卡片 You’ll get; KC: agent-skill-collapsible-skill-guide 各 skill 卡片內容] The guide card's You’ll get is unchanged, 「A narrated video with scenes and voice-over from your idea.」, and fits on one line when the card is collapsed.

## URL tag in the input
- R-007 [KC spec: User Flow 2; URL tag › 轉成 tag; Input Format] Pasting text that starts with https:// into the input turns it into a URL tag at the cursor position.
- R-008 [KC spec: URL tag › 轉成 tag; Input Format] Pasting text that starts with http:// also turns it into a URL tag.
- R-009 [KC spec: User Flow 2; URL tag › 轉成 tag] Text typed before and after the paste point stays in place around the tag (it is not moved above the input), and the user can go on typing before and after the tag.
- R-010 [KC spec: URL tag › 轉成 tag] Pasted text that does not start with http:// or https:// stays plain text (only a paste starting with http:// or https:// converts).
- R-011 [KC spec: URL tag › 手動打的網址] A URL typed by hand stays plain text and does not become a tag.
- R-012 [KC spec: URL tag › 手動打的網址] With Story to Video, a hand-typed URL is still read by the Agent once the message is out.
- R-013 [KC spec: URL tag › 顯示] The tag shows the URL; a URL longer than the tag's maximum width ends with 「…」.
- R-014 [KC spec: URL tag › 顯示; 跟 CapCut 的差異] Hovering the tag shows the full URL in a tooltip.
- R-032 [KB: KP-053; KC spec: URL tag › 顯示] The tag's tooltip does not cover the input text or the send button, or it closes when the pointer leaves the tag.
- R-015 [KC spec: URL tag › 刪除; 跟 CapCut 的差異] Clicking the tag's ✕ removes the whole tag.
- R-016 [KC spec: URL tag › 刪除] One Backspace with the cursor right after the tag removes the whole tag.
- R-024 [KC spec: User Flow 4; Input Format › 網址數量] A second pasted URL also becomes a tag; nothing in the input blocks it.
- R-021 [KC spec: URL tag › 樣式] The tag's style is the UI designer's. — NOT TESTABLE: the Design Figma is not read in this run, so no row can state the look (Q-3).

## Sending
- R-017 [KC spec: URL tag › 送出條件; Input Format; KB: KP-050] A URL tag alone, with no typed text, is enough to send: the send control is enabled and works.
- R-018 [KC spec: URL tag › 送出後] In the user's message in the chat, the URL shows as a tag.
- R-019 [KC spec: URL tag › 送出後] The tag in the user's message cannot be deleted (no ✕).
- R-020 [KC spec: URL tag › 送出後] Clicking the tag in the user's message opens the URL in a new browser tab.

## Story to Video from a URL
- R-022 [KC spec: User Flow 3] With Story to Video, the Agent reads the web page's content and uses it as the story material, then follows the original Story to Video flow: confirm settings → script → storyboard → video.
- R-023 [KC spec: Output Format; KC: agent-skill-story-to-video User Flow 9, Output Format; KB: KP-008, KP-031, KP-039, KP-068] Output, generation time, saving and EDM follow the original Story to Video spec: the finished video is shown with the message that it is saved to the Story to Video folder, and it is in My Library › Video › Story to Video after a reload.

## More than one URL and errors
- R-025 [KC spec: Error Handle; User Flow 4; KB: KP-002] A message with more than one URL is not blocked while typing; after it goes out the Agent replies in the conversation, with no popup.
- R-026 [KC spec: Error Handle] A page the Agent cannot read (sign-in required, paywall) is not blocked while typing; the Agent replies in the conversation, with no popup.
- R-027 [KC spec: Error Handle] A page type the Agent does not support is not blocked while typing; the Agent replies in the conversation, with no popup.
- R-028 [KC spec: Error Handle] When the model refuses to write from the page, the Agent replies in the conversation, with no popup.
- R-029 [KC spec: Error Handle › 回覆內容與網頁類型判斷] The reply wording and which page types are supported are defined by AI RD. — NOT TESTABLE: this spec does not state them (Q-6, Q-7).

## Other skills and Auto
- R-030 [KC spec: User Flow 2; 其他 skill 與 Auto] With any other skill selected, or with Auto, a pasted URL still becomes a URL tag.
- R-031 [KC spec: 其他 skill 與 Auto › 支援網址的 skill, 其他 skill／Auto] Only Story to Video uses URLs: with any other skill or Auto the Agent does not read the web page and the URL has no effect; the Agent's reply is AI RD's.

## Open questions
- Q-1 Placeholder (PM): the original Story to Video input hint was removed at 11/E in favour of the guide card, and this spec now gives a placeholder. When is it shown, and does it appear alongside the guide card? Assumption: it shows in the empty input whenever Story to Video is selected, with the guide card. R-003, TC-002.
- Q-2 Paste with a URL inside other text (PM): the spec converts only a paste that "starts with" http:// or https://. What happens to a paste such as words followed by a URL, or a URL followed by words? Assumption: a paste that does not start with the scheme stays plain text; a paste that starts with a URL and goes on with words is recorded as it behaves (any outcome is a Fail (question) for PM). R-010, TC-009.
- Q-3 Tag width and look (Design): the maximum width before 「…」 and the tag's style are on the Design Figma, not read in this run. Assumption: a URL wider than the tag's room ends with 「…」 and hover shows it in full. R-013, R-021, TC-005, TC-011.
- Q-4 Story text plus a URL (AI RD / PM): how does the Agent combine typed story text with the page it reads? Assumption: the page is the story material and the typed text is kept as part of the request; the row records how the script uses both. R-022, TC-020.
- Q-5 Credits (PM): the spec says output, time, saving and EDM follow the original spec but does not name pricing. Does reading a URL cost anything extra, and is the original Story to Video charge unchanged? Assumption: no extra charge; the row records the balance before and after each stage. R-023, TC-021.
- Q-6 Two URLs (AI RD / PM): after sending two URL tags, is either page used, and must the reply say that only one URL is supported (product rule KP-002 asks a limit message to name the limit; the spec leaves the wording to AI RD)? Assumption: no popup, a reply in the chat; the reply is recorded. R-025, R-029, TC-023.
- Q-7 Unsupported pages and refusals (AI RD): which page types are unsupported, and what page makes the model refuse? QA needs one example of each to run the rows. Assumption: the Agent replies in the chat, no popup. R-027, R-028, R-029, TC-026, TC-027.
- Q-8 Other skills and Auto (AI RD / PM): what does the Agent reply when a URL tag is sent with another skill or Auto, does it say the URL was not used, and does the sent message also show the URL as a tag that opens a new tab there? Assumption: the tag appears in the input, the page is not used, the reply is recorded. R-030, R-031, TC-028, TC-029, TC-030, TC-031, TC-032, TC-033.

## Added 2026-12-30 — coverage passes and standing inputs

Pass 1 (flow arrows): a text spec, no arrows drawn; the flow of User Flow 1–4 is walked by TC-016, TC-019 and TC-021.
Pass 4 (numbers): the one number is one URL per request (R-024, R-025). Pass 5 (persistence): the saved video (R-023).
Pass 6 (MX): no tier or price in this spec (Q-5). Pass 7: text spec only, no Design read. Passes 11–12: no Figma
inventory; the only entry is the Agent's Skills dropdown (TC-001), plus the same input with other skills and Auto
(TC-028 – TC-033).

### Job states
| Job | Start / loading | Success | Failure | Retry | Stop | Leave and return | Done notice |
|---|---|---|---|---|---|---|---|
| Story to Video from a URL (read the page → settings → script → storyboard → video) | n/a (spec silent on a reading status; the original flow's status lines belong to the Story to Video table) | TC-019, TC-021 | TC-023, TC-024, TC-025, TC-026, TC-027 | n/a (spec silent for an unreadable URL; video segment retry belongs to the original spec) | n/a (spec silent) | n/a (original spec: closing or reloading keeps nothing; its own table) | TC-021 |

### Error classes
| Job | Error codes (4xxx / 5xxx / 6xxx) | Agent reply cases of Error Handle |
|---|---|---|
| Story to Video from a URL | n/a (the spec names no error codes or classes: every case is an Agent reply in the chat, no popup) | TC-023, TC-024, TC-025, TC-026, TC-027 |

### Exit × stage
| Stage | Reload or close the tab |
|---|---|
| URL tag in the input, not sent | n/a (spec silent) |
| Page read and Story to Video flow running | n/a (original spec: nothing kept, flow does not continue in the background; its own table) |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-012 | A hand-typed URL is read even though it is not a tag | The script tells the typed URL's page content | TC-022 |
| R-022 | The page content is the story material | The script and storyboard tell the page's topic and points, compared with the page open in another tab | TC-019, TC-020 |
| R-031 | Other skills and Auto do not read the page | The Agent's reply and any result do not use the page's content | TC-028, TC-029, TC-030, TC-031, TC-032, TC-033 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-007 | https:// | TC-005 |
| R-008 | http:// | TC-006 |
| R-026 | sign-in required | TC-024 |
| R-026 | paywall | TC-025 |
| R-030 | Auto | TC-028 |
| R-030 | Creative Reel | TC-029 |
| R-030 | Animated Chart | TC-030 |
| R-030 | AI Transition | TC-031 |
| R-030 | AI Multi-Angle | TC-032 |
| R-030 | AI Effect | TC-033 |
| R-031 | Auto | TC-028 |
| R-031 | Creative Reel | TC-029 |
| R-031 | Animated Chart | TC-030 |
| R-031 | AI Transition | TC-031 |
| R-031 | AI Multi-Angle | TC-032 |
| R-031 | AI Effect | TC-033 |

Skill list and order from [KC: agent-skill-collapsible-skill-guide 各 skill 卡片內容]; a skill the dropdown lists at run
time that is not here gets its own row in the next draft.

### Domain rules
| Entry | Requirements |
|---|---|
| KP-002 | R-025 (the spec does not block a second URL; whether the reply names the limit is Q-6) |
| KP-008 | R-023 |
| KP-031, KP-068 | R-023 |
| KP-039 | R-023 |
| KP-050 | R-017 |
| KP-053 | R-032 |
| KP-001, KP-003, KP-004, KP-005 | n/a (this spec adds no model switch, prompt length limit, numeric field or stepper) |
| KP-006, KP-013, KP-069 | n/a (no file import in this spec; uploads keep the original Story to Video rule) |
| KP-007, KP-009, KP-010, KP-011 | n/a (the generation job and its progress, cancel and failure belong to the original Story to Video spec and table) |
| KP-012, KP-014, KP-015, KP-016, KP-017, KP-070 | n/a (output and download are unchanged from the original spec) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 | n/a (no canvas, timeline or editor in this spec) |
| KP-024, KP-025, KP-026, KP-027, KP-028 | n/a (no multi-step form or leave dialog in this spec) |
| KP-029, KP-030 | n/a (no playback or template replacement in this spec) |
| KP-032, KP-033, KP-034, KP-035, KP-037 | n/a (library items are unchanged from the original spec) |
| KP-036, KP-066, KP-067 | n/a (storage-full handling is not in this spec) |
| KP-040, KP-041, KP-042, KP-043 | n/a (this spec states no price, tier or trial; Q-5) |
| KP-044, KP-045, KP-046, KP-047, KP-049, KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (no new tool, menu entry, route or Pricing row: an input change of an existing skill) |
| KP-048 | n/a (Open in Editor is unchanged from the original spec) |
| KP-051, KP-058, KP-059 | n/a (no new menu, dropdown placement or chips) |
| KP-052, KP-054, KP-055, KP-056, KP-057 | n/a (the tag's look is the Design's, not read in this run; Q-3) |
| KP-060 | n/a (no timecode in this spec) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (the table runs in desktop Chrome only) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-032 (the whole draft; every row's Precondition starts with the build line) |
