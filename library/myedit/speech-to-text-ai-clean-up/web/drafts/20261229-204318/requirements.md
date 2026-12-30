# Speech to Text: AI Clean Transcript — requirements (web)
Spec: kc-speech-to-text-ai-clean-up-20261229-ff30652.md (the Knowledge Center PM spec
`myedit/features/speech-to-text-ai-clean-up.md`, version ff3065298bde6b2bd914e1dc2f96a52854f90baf, PM Christine,
ready_for_rd, updated 2026-12-18, Jira ME-1861; read as exact text on 2026-12-29).

**The rows wait for a build.** RD has only just started; the test site https://demo.myedit.online has no build with
this feature yet (planned for v6.1, 2027-01-28, Alpha 2027-01-12). Every row's Precondition starts 「The test site runs
a build with this feature (confirmed by QA)」; until QA confirms such a build, no row can run.

Tags: [KC:<board>] a line of the spec, kept in `specs/2026-12-29/extracted/boards/<board>.md`; [KC#<id>] a Knowledge
Center question whose answer the spec merged; [KB: KP-…] a product rule (standing input 6); [Req: REQ-…] the ledger.
Figma: the spec's Design and PM Figma links are not read in this draft and are not owed (REQ-001); every string is
quoted from the spec text, and nothing is assumed about colours, layout or placement beyond what the text says.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise. 「Phone-width window」 rows hold the page at
375 × 812 with a CDP device-metrics override (a narrow desktop window, not a phone user agent), as the product's
other web tables do. MUI is not part of this draft. All rows trace to REQ-001 [Req: REQ-001].
Fixtures used by the rows (described, none exists yet): an English speech audio about 1 minute long with filler words
(um, uh) and one repeated phrase; the same kind of audio with one line made only of filler words; an English audio
longer than 1 minute; a signed-in account with enough credits; one with 0 credits.

## Default page
- R-001 [KC:kc-02-default-page] The Transcript options are three radio buttons, only one selectable at a time: 「Exact Transcript」 (selected by default), 「Clean Transcript」 and 「AI Rewrite」.
- R-002 [KC:kc-02-default-page] Each option shows its description: Exact Transcript 「Transcribe every word exactly as spoken.」, Clean Transcript 「Remove filler words and repeated words or phrases」, AI Rewrite 「Reorganize and rewrite the entire transcript into clear, polished text.」
- R-003 [KC:kc-02-default-page] The language is chosen in the existing 「Select Audio Language」 dropdown (Q-2).
- R-004 [KC:kc-02-default-page] Clicking Generate on the default page shows the 「Generating transcript...」 progress dialog.
- R-005 [KC:kc-02-default-page; KC#fe528c36e9ad] The default page shows no 「1 credits = 1 minute」 line by Generate; the credits show only on the Generate button.
- R-006 [KC:kc-01-intro] The option, the tab and the description read 「Clean Transcript」; the former name 「Clean Up」 appears nowhere on screen (PM 12/15).

## Clean Transcript result
- R-007 [KC:kc-03-clean-result] With Clean Transcript selected, Generate shows the Generating transcript progress dialog and, when done, the page stays on the Clean Transcript tab.
- R-008 [KC:kc-03-clean-result] The result's default view shows no timecode; the left 「Original Version」 shows the Exact Transcript result with each removed filler word marked in blue with a strikethrough.
- R-009 [KC:kc-03-clean-result] The right 「New Version (Click to edit)」 shows the text with the filler words removed, and the user can edit it directly.
- R-010 [KC:kc-03-clean-result; KC#8cbb0fd9bda0] When a whole line is filler words and is removed, New Version keeps that line as an empty cell, and the user can type words into it.
- R-011 [KC:kc-03-clean-result] With Show timecode on, the Clean Transcript tab shows the Clean Transcript text with timecodes (Q-7).
- R-012 [KC:kc-03-clean-result; KC#6f33cc932473] 「Regenerate」 can be pressed with Show timecode on or off; it shows 「Regenerating transcript...」 and then a new Clean Transcript version.
- R-013 [KC:kc-03-clean-result; KC#6f33cc932473] Regenerate overwrites the user's edits in New Version directly, with no warning.
- R-014 [KC:kc-03-clean-result] Switching to the Exact Transcript tab shows the Exact Transcript result.
- R-015 [KC:kc-03-clean-result] Switching to an AI Rewrite tab not yet generated shows its empty state.
- R-016 [KC:kc-03-clean-result; KB: KP-020] After a Clean result exists and the user edits the Exact Transcript, the Clean Transcript tab's Original Version shows the edited text at once, with no blue strikethrough anywhere, and New Version keeps its old result (not updated).
- R-017 [KC:kc-03-clean-result; KC#006bc0279af7] While the Exact Transcript is edited and not regenerated, the line 「Exact Transcript was edited. Click Regenerate to update.」 shows to the left of Regenerate; it disappears when Regenerate completes.
- R-018 [KC:kc-03-clean-result] Regenerate after an Exact Transcript edit cleans the edited text, and Original Version marks the removed words again.
- R-019 [KC:kc-03-clean-result; KC#c5194f5043c1] With a sample audio, the Clean Transcript result first shows the pre-made result; Regenerate is shown and really regenerates, like any audio, including from an edited Exact Transcript (Q-11).

## Empty state
- R-020 [KC:kc-04-empty-state] After generating with Exact Transcript, the Clean Transcript tab shows the empty state 「Create a cleaner transcript by removing filler words and repetitions.」 with 「Generate」.
- R-021 [KC:kc-04-empty-state] Generate in the empty state shows the Generating transcript progress dialog and then the Clean Transcript result.
- R-022 [KC:kc-04-empty-state] When the user edited the Exact Transcript first, empty-state Generate cleans the edited version (PM 12/02).
- R-023 [KC:kc-04-empty-state] Processing cannot be cancelled: the progress dialog has no cancel button.

## Exact Transcript tab
- R-024 [KC:kc-05-exact-tab] The Exact Transcript result shows timecodes by default, as the room did before.
- R-025 [KC:kc-05-exact-tab] The Show timecode toggle at the top right switches to a version without timecodes, still split into the same sentences as the timecodes.
- R-026 [KC:kc-05-exact-tab] The panel title reads 「Transcription (Click on text to edit)」.

## Phone-width window
- R-027 [KC:kc-06-mobile] The default page shows the three Transcript radio options (Exact Transcript selected), the language dropdown, and Generate fixed at the bottom.
- R-028 [KC:kc-06-mobile] The Clean Transcript result uses an Original Version / New Version switch instead of two columns, with New Version (editable) shown by default.
- R-029 [KC:kc-06-mobile] Original Version marks removed filler words in blue with a strikethrough and cannot be edited; after an Exact Transcript edit not yet regenerated it shows no strikethrough.
- R-030 [KC:kc-06-mobile; KC#006bc0279af7] After an Exact Transcript edit, 「Exact Transcript was edited. Click Regenerate to update.」 shows above the text box in place of the 「Click text to edit」 line, and disappears when Regenerate completes.
- R-031 [KC:kc-06-mobile] With Show timecode on, the Clean Transcript tab shows the cleaned text sentence by sentence with timecodes and no Original / New switch.
- R-032 [KC:kc-06-mobile] The Clean Transcript result's bottom buttons are Regenerate and Download with Show timecode on or off; Regenerate shows the Regenerating transcript dialog.
- R-033 [KC:kc-06-mobile] A Clean Transcript tab not yet generated shows the empty state with Generate, and the bottom Download cannot be pressed.
- R-034 [KC:kc-06-mobile] The Exact Transcript result shows timecodes by default, highlights the sentence playing, and Show timecode can be turned off.
- R-035 [KC:kc-06-mobile] Download at the bottom opens a bottom sheet to choose txt or srt.

## Saving
- R-036 [KC:kc-07-saving] Credit-paid results (each Regenerate too) will be saved to My Library (later My Creations) when the My Library item ships. — NOT TESTABLE: not in this release (R-037 holds now).
- R-037 [KC:kc-07-saving] For now Clean Transcript results are not saved to My Library, as with MyEdit's other credit-paid audio tools.

## Other tools
- R-038 [KC:kc-08-cross-tools] Bringing audio into Speech to Text from another tool with Continue Editing works as before this feature.
- R-039 [KC:kc-08-cross-tools; KB: KP-044, KP-049] A Clean Transcript request to MyEdit Agent routes to Speech to Text: the audio is imported (Auto Import Media = Yes (audio)) and the CTA reads 「Open Speech to Text」.
- R-040 [KC:kc-08-cross-tools] Suggested trigger phrases: 「clean up transcript」, 「clean transcript」, 「remove filler words from transcript」, 「remove ums / uhs from the text」, 「tidy up my transcript」, 「逐字稿去贅字」, 「整理逐字稿」 (Q-6).
- R-041 [KC:kc-08-cross-tools] A request to clean the sound (cut um / uh from the audio) routes to Podcast Studio, a request for the text routes to Speech to Text, and an unclear one makes the Agent ask whether to process the sound or the text.
- R-042 [KC:kc-08-cross-tools] Suggested Agent reply: 「You can clean up the transcript in Speech to Text. Open it now?」 with the CTA 「Open Speech to Text」 (Q-6).
- R-043 [KC:kc-08-cross-tools] Fallback in Chat is No: the Agent never cleans a transcript in the chat; it always routes to Speech to Text.

## Output format
- R-044 [KC:kc-09-output] The Exact Transcript tab downloads txt and srt as before.
- R-045 [KC:kc-09-output] On the Clean Transcript tab, Download opens a dropdown to choose txt or srt (Q-3).

## Errors
- R-046 [KC:kc-10-errors; KB: KP-010] When Clean Transcript fails before any result exists (default-page Generate or empty-state Generate), the Exact Transcript result is kept and the Clean Transcript tab shows 「We couldn’t generate your transcript」, 「Your credits have been refunded. Click Generate to try again.」 and 「Generate」.
- R-047 [KC:kc-10-errors; KC:kc-11-pricing] That failed attempt costs nothing: credits already taken are refunded.
- R-048 [KC:kc-10-errors] Generate on the failure screen charges as usual.
- R-049 [KC:kc-10-errors] A language that does not match the audio shows the existing 「Audio Language Not Matched」 dialog (Q-4).
- R-050 [KC:kc-10-errors; KC#6f33cc932473] When Regenerate fails, the previous result is kept and a dialog shows 「We couldn’t generate your transcript」, 「Your credits have been refunded. Click Generate to try again.」 and 「Got it」.
- R-051 [KC:kc-10-errors; KC#6f33cc932473] A failed Regenerate costs nothing: credits already taken are refunded.

## Credits
- R-052 [KC:kc-11-pricing; KC#6f33cc932473] Credits are charged on Generate with Clean Transcript selected, on Generate in the Clean Transcript empty state, and on every Regenerate.
- R-053 [KC:kc-11-pricing] A charging Generate or Regenerate shows a credit icon and the credit number after its text.
- R-054 [KC:kc-11-pricing] The UI shows 1 credit for now and RD develops with 1 credit; the real charge comes later with an action id (Q-1).
- R-055 [KC:kc-11-pricing] Switching back to a tab already generated charges nothing.
- R-056 [KC:kc-11-pricing] With only Exact Transcript selected, Generate also shows a credit icon and the credit number, priced by the audio length as today.
- R-057 [KC:kc-11-pricing] With a sample audio, Clean Transcript Generate shows the pre-made result and charges nothing (PM 12/02).
- R-058 [KC:kc-11-pricing; KC#c5194f5043c1] Regenerate on a sample audio needs sign-in and charges only the Clean Transcript credits; transcribing the sample again behind it charges nothing (Q-5).
- R-059 [KC:kc-11-pricing] With too few credits, the site-wide buy-credits dialog opens and nothing is submitted.
- R-060 [KC:kc-11-pricing] Signed out, Generate asks the user to sign in first, and the button shows no credit number.

## Product rules (domain knowledge, standing input 6)
- R-061 [KB: KP-007, KP-008] A generation never stays in progress for ever: it ends with a result or a failure.
- R-062 [KB: KP-039, KP-040, KP-043] With enough credits no shortage dialog shows, the charge equals the number shown on the button, and the balance shown updates without a reload.
- R-063 [KB: KP-025, KP-026, KP-027] Leaving the page while it holds a transcript result asks first (staying keeps the result, leaving goes where the user asked); leaving before any audio is added shows no warning (Q-10).
- R-064 [KB: KP-029] Audio playing in the page pauses when Generate or Regenerate is pressed.
- R-065 [KB: KP-060] Timecodes never show xx:60; 60 seconds carry to the next minute.
- R-066 [KB: KP-012, KP-014, KP-070] A downloaded transcript file has a non-empty name, an extension that matches the chosen format (.txt, .srt), and the text shown on screen (Q-3, Q-8).
- R-067 [KB: KP-051, KP-058] A dropdown (language, Download) opens beside its control without covering it and shows every option; only one is open at a time.
- R-068 [KB: KP-050, KP-056] A control that cannot be pressed (the phone layout's Download before a result) looks disabled and does nothing when clicked.

## Open questions
- Q-1 [R-052, R-053, R-054, R-056; spec Open question, PM] The spec leaves open how many credits the default-page Generate shows and charges when Clean Transcript is selected (transcription plus clean-up), and whether the Clean Transcript price is fixed per use or depends on the audio length; the action id comes later. Assumption: empty-state Generate and Regenerate show and charge 1 credit (RD builds with 1); for the default-page Generate the rows record the number and check the charge equals it (TC-007, TC-008, TC-015, TC-022, TC-028).
- Q-2 [R-003] The spec names the dropdown 「Select Audio Language」 and says it is the existing one, but the Knowledge Center's code-derived page says the current field is labelled 「Audio source language」. Which label should show? Assumption: 「Select Audio Language」 as the spec says (TC-004).
- Q-3 [R-045, R-066] The spec does not say what the Clean Transcript download holds: New Version with the user's edits, and for srt, which timecodes (the Show timecode version?). Assumption: txt holds the New Version text as shown, edits included; srt holds the Clean Transcript text with the timecodes Show timecode shows (TC-032, TC-033).
- Q-4 [R-049] When the language does not match and Clean Transcript was selected, are any credits charged or refunded, and does the same dialog show for empty-state Generate and Regenerate? Assumption: the dialog shows and no credits are lost (TC-042).
- Q-5 [R-057, R-058, R-060] Signed out, with a sample audio and Clean Transcript selected, does Generate show the pre-made result (sample rule) or ask to sign in first (signed-out rule)? Assumption: the pre-made result shows, and only Regenerate asks to sign in (TC-030).
- Q-6 [R-040, R-042] The trigger phrases and the Agent reply are marked 「建議」 (suggested). Are they binding? Assumption: every listed phrase routes to Speech to Text; the reply wording is recorded and compared, a different wording is raised to PM, not filed as a bug (TC-056 – TC-062).
- Q-7 [R-011] With Show timecode on, can the Clean Transcript text still be edited, and do edits made in one view show in the other? The spec does not say. No assumption: TC-014 records what the page does, and the answer decides its rows.
- Q-8 [R-066] The download file name is not defined (product rule KP-070: an undefined name is a question). Assumption: the name is not empty and the extension matches (TC-032 – TC-034).
- Q-9 [R-046 – R-051; RD] How can QA make a Clean Transcript generation or a Regenerate fail on the test site (a fault switch or a test file)? Until RD gives a way, TC-038 – TC-041 are parked (test-data).
- Q-10 [R-063] The spec is silent on leaving the page with a Clean Transcript result, which is not saved (R-037). The team rule KP-025 says leaving with unsaved results asks first. Assumption: it asks first (TC-053).
- Q-11 [R-019; KC#1d5ce0feb512, waiting] Most current sample audios are read from a script with few filler words, and replacing them is still an open question to Web Commerce; a sample may show few or no removed words. Assumption: the sample rows use a sample that has filler words (KC#1d5ce0feb512 names Chinese, German and Portuguese) (TC-027 – TC-029).

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-068 (this draft) |

### Job states

| Job | Start / loading | Success | Failure (copy, refund) | Retry | Cancel | Leave and return |
|---|---|---|---|---|---|---|
| Exact transcription (default page) | TC-006 | TC-006 | n/a (spec states no Exact failure for this feature) | n/a (spec silent) | TC-008 | TC-053 |
| Clean Transcript from the default page | TC-008 | TC-009, TC-010 | TC-038 | TC-039 | TC-008 | TC-053 |
| Clean Transcript from the empty state | TC-022 | TC-022 | TC-040 | TC-039 | TC-022 | TC-053 |
| Regenerate | TC-015 | TC-015, TC-016 | TC-041 | TC-041 | TC-015 | TC-053 |

### Error classes

| Job | Generation failure | Language mismatch | Too few credits | Signed out |
|---|---|---|---|---|
| Clean Transcript from the default page | TC-038 | TC-042 | TC-035 | TC-037 |
| Clean Transcript from the empty state | TC-040 | n/a (Q-4: spec names the dialog for the default-page flow only) | n/a (shared rule, checked on the default page and Regenerate) | n/a (a result exists only when signed in) |
| Regenerate | TC-041 | n/a (Q-4) | TC-036 | TC-030 |

### Exit × stage

| Stage | Switch tab | Leave the page |
|---|---|---|
| Default page, audio added | n/a (no tabs before a result) | TC-053 |
| Generating / Regenerating | n/a (the dialog has no way out, R-023: TC-008) | n/a (the dialog has no way out, R-023) |
| Clean Transcript result | TC-012, TC-013 | TC-053 |
| Clean Transcript empty state | TC-021 | TC-053 |
| No audio yet | n/a (no tabs) | TC-054 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-019 | Regenerate on a sample really generates again, not the pre-made text | The New Version text after Regenerate differs from the pre-made one or follows an edited Exact Transcript | TC-028, TC-029 |
| R-022 | Empty-state Generate cleans the edited Exact text, not the original | The edited word appears in New Version | TC-023 |
| R-018 | Regenerate cleans the edited text | The edited word appears in New Version after Regenerate | TC-020 |
| R-047 | A failed generation's credits are refunded | The balance before and after the failure | TC-038, TC-040 |
| R-051 | A failed Regenerate's credits are refunded | The balance before and after the failure | TC-041 |
| R-055 | Switching back to a generated tab charges nothing | The balance before and after switching tabs | TC-012, TC-013 |
| R-057 | A sample's pre-made result charges nothing | The balance before and after | TC-027 |
| R-058 | The sample's background transcription is not charged | The balance drop equals only the Clean Transcript number on Regenerate | TC-028 |
| R-059 | Nothing is submitted with too few credits | No progress dialog, no result and no balance change | TC-035, TC-036 |
| R-060 | Nothing runs before sign-in | No progress dialog and no result before sign-in | TC-037 |
| R-063 | No warning before any audio is added | No dialog on leaving the empty page | TC-054 |
| R-037 | The result is not saved anywhere | My Library after a reload holds no new item | TC-052 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-012 | Show timecode off | TC-015 |
| R-012 | Show timecode on | TC-016 |
| R-045 | txt | TC-032 |
| R-045 | srt | TC-033 |
| R-046 | Failure after default-page Generate | TC-038 |
| R-046 | Failure after empty-state Generate | TC-040 |
| R-040 | 「clean up transcript」 | TC-056 |
| R-040 | 「clean transcript」 | TC-057 |
| R-040 | 「remove filler words from transcript」 | TC-058 |
| R-040 | 「remove ums / uhs from the text」 | TC-059 |
| R-040 | 「tidy up my transcript」 | TC-060 |
| R-040 | 「逐字稿去贅字」 | TC-061 |
| R-040 | 「整理逐字稿」 | TC-062 |
| R-041 | Sound clean-up → Podcast Studio | TC-063 |
| R-041 | Unclear request → the Agent asks | TC-064 |

### Entry points
- Primary: Speech to Text room with an audio added (`/audio-editor/speech-to-text`, the spec's flow): every section above.
- Continue Editing from another audio tool (KC:kc-08-cross-tools): Section 「Entry › Continue Editing」, TC-055.
- MyEdit Agent routing (KC:kc-08-cross-tools): Section 「Entry › MyEdit Agent」, TC-056 – TC-064.

### Controls pressed
No Figma inventory (not read in this draft). Controls the spec names, each pressed by a row: Transcript radios TC-002;
「Select Audio Language」 TC-004; Generate (default page) TC-006, TC-008; tabs TC-012, TC-013, TC-021; New Version
text box TC-010, TC-011, TC-017; Show timecode TC-014, TC-025; Regenerate TC-015, TC-016; Download and txt / srt
TC-031 – TC-034; failure-screen Generate TC-039; 「Got it」 TC-041; phone layout switch TC-044, TC-045, bottom sheet
TC-051; 「Open Speech to Text」 TC-056.

### Domain rules
| Entry | Requirements |
|---|---|
| KP-007, KP-008 | R-061 |
| KP-010 | R-046 |
| KP-012, KP-014, KP-070 | R-066 (Q-3, Q-8) |
| KP-020 | R-016 |
| KP-025, KP-026, KP-027 | R-063 (Q-10) |
| KP-029 | R-064 |
| KP-039, KP-040, KP-043 | R-062 |
| KP-041 | R-060 (spec rule; signed-out Generate asks to sign in) |
| KP-044, KP-049 | R-039 |
| KP-045 | R-006 (one name, Clean Transcript, wherever the option shows) |
| KP-050, KP-056 | R-068 |
| KP-051, KP-058 | R-067 |
| KP-052 | R-027 – R-035 (the phone-width window rows) |
| KP-060 | R-065 |
| KP-001 | n/a (no model choice) |
| KP-002, KP-006 | n/a (upload limits are unchanged and not part of this spec) |
| KP-003 | n/a (no prompt) |
| KP-004, KP-005 | n/a (no numeric field or stepper) |
| KP-009 | n/a (a job cannot be cancelled, R-023) |
| KP-011 | n/a (the progress dialog covers the page while a job runs, R-023) |
| KP-013, KP-069 | n/a (audio only, no orientation) |
| KP-015, KP-016 | n/a (no audio switch or duration option; the output is text) |
| KP-017 | n/a (downloads are text files made in the browser) |
| KP-018, KP-019 | n/a (no selectable objects or timeline) |
| KP-021 | n/a (no canvas text) |
| KP-022, KP-035 | n/a (the tool makes no project) |
| KP-023 | n/a (no trim range) |
| KP-024 | n/a (one-page room) |
| KP-028 | n/a (layout switching is covered by the phone-width rows; no setting survives a resize in the spec) |
| KP-030 | n/a (no templates) |
| KP-031, KP-032, KP-033, KP-034, KP-068 | n/a (results are not saved, R-037) |
| KP-036, KP-066, KP-067 | n/a (nothing is saved to cloud storage) |
| KP-037 | n/a (no model name) |
| KP-042 | n/a (no free trial in the spec) |
| KP-046 | n/a (no route limit beyond sign-in) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-053 | n/a (the spec draws no overlay or tooltip near the work area) |
| KP-054, KP-055, KP-057 | n/a (the spec does not say the room is a Light Mode page; Figma not read) |
| KP-059 | n/a (no category chips) |
| KP-061, KP-062, KP-063 | n/a (MUI not part of this draft) |
| KP-064 | n/a (this table runs in Chrome only) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool; no new route or card) |
