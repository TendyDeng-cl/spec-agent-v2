# Podcast Studio: Remove Filler Words — requirements (web)
Spec: kc-podcast-studio-remove-filler-words-20261229-5a15994.md — the Knowledge Center PM spec
`myedit/features/podcast-studio-remove-filler-words.md` (PM Christine Lin, spec_status ready_for_rd, updated 2026-12-28,
Jira ME-1855, version 5a15994e54dcfdfca4f173e48f469f97dc1a639a), read word for word on 2026-12-29 with its four
answered questions (#ac35e98d1f50, #bb976a80d5f6, #1097026e1c44, #302beac2d7c6). Request: [Req: REQ-001].

**The rows wait for the build.** RD has only just started this feature: the test site https://demo.myedit.online has
no build with it yet. Every row's Precondition starts with 「The test site runs a build with this feature (confirmed
by QA)」, and no row can run until QA confirms that build. Fixtures that need the *old* build (projects transcribed
before the feature, FW-E and FW-M) must be made on demo **before** the feature build is deployed (`../../fixtures.md`).

Text spec: no PDF, no OCR. The spec's tables are kept line for line in `specs/2026-12-29/extracted/boards/kc-*.md`
and traced in `annotation-trace.json`. Tags: [KC:<board>] = that board (one spec section); [KC#<id>] = an answered
question merged into the spec. The spec's Figma links (Design file AsfR3p4UiQhQ6XcBTogzRd, PM page「✅Remove Filler
Words」) are not read in this run and are not owed (the request's instruction): UI strings come from the spec text
only, and looks the spec leaves to the designer are not checked. MUI is not part of this draft.
Platform: web, desktop Chrome at 1440 × 900 on demo unless a row says otherwise (product profile).

## Entry and detection (01)
- R-001 [KC:kc-01-entry] The left rail has a new 「Filler Words」 item with a NEW tag, directly below Detect Pause.
- R-002 [KC:kc-01-entry] Clicking it opens the Filler Words panel, a popover against the right edge of the rail, which shows the results at once (no Detect button for clips transcribed with the feature).
- R-003 [KC:kc-01-entry] With no transcribed clip in the project the item is disabled, and hovering it shows the tooltip 「Transcribe your audio to detect filler words.」
- R-004 [KC:kc-01-entry] When the last transcribed clip is deleted while the panel is open, the panel closes by itself and the item returns to disabled (as Detect Pause does).
- R-005 [KC:kc-01-entry] In a shared read-only project the item is disabled, like the rail's other features in the read-only view.
- R-006 [KC:kc-01-entry] The feature works once any clip is transcribed, and the results cover every transcribed clip.
- R-007 [KC:kc-01-entry; KC#bb976a80d5f6] Filler words are detected during Transcribe (the credits are part of Transcribe), so opening the panel runs no new detection, charges nothing and shows no Detect button.
- R-008 [KC:kc-01-entry] When the results take time to load, the panel first shows 「Detecting filler words…」 with a progress bar and brings up the results by itself when done; it is a transition, not a new detection.
- R-009 [KC:kc-01-entry] During the transition the panel's X closes it and the next opening loads again; the transcript can still be browsed and played.
- R-010 [KC:kc-01-entry] After opening, a project with filler words shows the results view (02); one with none shows the no-filler state (05).
- R-011 [KC:kc-01-entry] The results stay in the project: closing and reopening the panel shows the current state.
- R-012 [KC:kc-01-entry; KC:kc-07-other-features] When a new clip finishes transcribing, its filler words are added to the list and highlighted with no new detection and no extra charge; with the panel open the total and the numbers update live, the order staying fixed.
- R-013 [KC:kc-01-entry] A new clip transcribed after everything was removed is added to the list too, and 「Remove all」 can be clicked again.
- R-014 [KC:kc-01-entry] The panel closes only with its X (top right) or another click on 「Filler Words」 on the rail; clicks outside the panel, on the transcript or on the player do not close it.
- R-015 [KC:kc-01-entry] Closing leaves Filler mode: highlights and strike-throughs are hidden together, and removed words stay removed.
- R-016 [KC:kc-01-entry] Reopening the panel, or reopening the project later, resets the ticks and Keeps to the default (every type ticked, no word kept).

## Earlier clips (01B)
- R-017 [KC:kc-01b-earlier; KC#bb976a80d5f6] For clips transcribed before the feature (no detection result) the entry stays enabled and the user is not asked to transcribe again by hand.
- R-018 [KC:kc-01b-earlier] When every clip is earlier, the panel opens on an empty state with the text 「This project was transcribed before Filler Words was available. Detecting will reprocess your audio and use credits.」 (tentative, Q-2) and a 「Detect」 button with a credit icon and the number of credits; opening the panel charges nothing (Q-1).
- R-019 [KC:kc-01b-earlier; KC:kc-11-errors-pricing; KC#bb976a80d5f6] 「Detect」 transcribes again and detects, charging Transcribe + Filler Words detection; it shows 「Detecting filler words…」 with a progress bar (longer than a normal load) while the transcript can still be browsed and played (Q-1).
- R-020 [KC:kc-01b-earlier] The panel's X during that detection cancels it and closes the panel with no refund (as cancelling Transcribe); the next opening shows the empty state again.
- R-021 [KC:kc-01b-earlier; KC:kc-05-none-search] When it finishes the results view (02) shows, or the no-filler state (05) when nothing was found; credits are not refunded in either case; the results are kept and later openings charge nothing.
- R-022 [KC:kc-01b-earlier; KC#bb976a80d5f6] With earlier and new clips mixed, the panel shows the detected clips' results and, under the total, one line 「1 earlier clip ·」 (several: 「N earlier clips ·」) with the text link 「Detect」, a credit icon and the number of credits.
- R-023 [KC:kc-01b-earlier] Hovering it shows the tooltip 「These clips were transcribed before Filler Words was available. Detecting will reprocess them and use credits.」 (tentative, Q-2).
- R-024 [KC:kc-01b-earlier; KC#bb976a80d5f6] That 「Detect」 reprocesses and charges only the earlier clips; detected clips, Keeps and removed words are not affected; when done the line disappears and their filler words join the list.
- R-025 [KC:kc-01b-earlier] After everything was removed (「No filler words left to remove.」) the earlier-clips line still shows below.
- R-026 [KC:kc-01b-earlier] RD to confirm: whether a transcript the user edited by hand, and words the user deleted, are kept after 「Detect」 transcribes again; PM leans to keeping the current transcript and taking only the detection result (Q-3).
- R-027 [KC:kc-01b-earlier] RD to confirm: whether a clip copied from an earlier project and pasted counts as an earlier clip (Q-4).
- R-028 [KC:kc-11-errors-pricing] With too few credits, 「Detect」 starts no detection, as Transcribe: an Audio Pro user gets the credit purchase window, other plans the purchase window to upgrade to Audio Pro; the panel keeps its state.
- R-029 [KC:kc-11-errors-pricing] When that detection fails on a server error (as Transcribe), the panel shows 「Something went wrong」 / 「The credits have been refunded.」 with 「Retry」, the credits are refunded and the transcript shows no highlight.

## Review results (02)
- R-030 [KC:kc-02-results] Detected filler words are highlighted in the transcript the same way search results are; the word being worked on has an extra active state (the look is the designer's).
- R-031 [KC:kc-02-results] Under the title the panel shows the total (e.g. 「14 filler words found」) and lists each word type with its count, every type ticked by default (Q-7).
- R-032 [KC:kc-02-results; KC#ac35e98d1f50] The default words are what the engine returns, the same rule for every language with no per-language list (in English, e.g. um, uh, like, you know, so).
- R-033 [KC:kc-02-results; KC#1097026e1c44] A custom word is highlighted wherever it appears in the transcript, whether used as a filler or not; the user excludes occurrences with Keep.
- R-034 [KC:kc-02-results] A list count is the number detected and not yet removed; unticking or Keep does not change it.
- R-035 [KC:kc-02-results] The button reads 「Remove all (N)」, N = ticked and not kept; at N = 0 it is disabled and reads 「Remove all」; with every type unticked it is disabled.
- R-036 [KC:kc-02-results] Unticking a type hides its highlights at once and updates the button's number.
- R-037 [KC:kc-02-results] Clicking a highlighted word moves the playhead to it (as clicking any word).
- R-038 [KC:kc-02-results] When detection finishes the list is sorted by count, highest first; equal counts follow the default order um, uh, like, you know, so; custom words come after the default words in the order added.
- R-039 [KC:kc-02-results] While the panel is open the order is fixed: Keep, Undo Keep, Remove, Restore and hand edits change only the numbers; a type at 0 is hidden and comes back in its old place when restored; the next opening sorts by the current counts.
- R-040 [KC:kc-02-results; KC:kc-07-other-features] Deleting or typing a filler word in the transcript by hand updates the list count, the button's number and the highlights at once.

## Mini toolbar and Keep (02)
- R-041 [KC:kc-02-results; KC:kc-09-agent-toolbar] Hovering or selecting a filler word shows a mini toolbar 「Play」 · 「Keep」 · 「Remove」 · 「Edit Transcript」 and marks the word as active.
- R-042 [KC:kc-02-results] 「Play」 starts about 1 second before the word and plays on until the user pauses.
- R-043 [KC:kc-02-results] 「Keep」 keeps only that word out of removal: the button's number drops by 1 and the type's other words are still removed.
- R-044 [KC:kc-02-results; KC:kc-09-agent-toolbar] A kept word's toolbar is 「Play」 · 「Undo Keep」 · 「Remove」 · 「Edit Transcript」; 「Undo Keep」 highlights it again and puts it back into removal, the number growing by 1.
- R-045 [KC:kc-02-results] A single 「Remove」 removes only that word; the transcript and the timeline update at once; with the panel open it stays struck through and can be restored or undone (Q-7).
- R-046 [KC:kc-02-results] The cut works as Delete Audio: only the filler word itself is cut and the pauses before and after it stay.
- R-047 [KC:kc-02-results] Each cut has a 0.02 s fade in and out, to be tuned after listening on demo (Q-10): no click is heard at a cut.
- R-048 [KC:kc-02-results] Keep and Undo Keep can each be undone with Undo at the top left.
- R-049 [KC:kc-02-results] Toolbar position (PM suggestion, the designer decides): Keep or Undo Keep lines up with the word, a struck-through word's Play / Restore bar is centred, and near a clip edge the bar moves inward, never past the clip — NOT TESTABLE: the designer decides and the Design is not read in this run (R-121 checks the bar is shown whole).

## Remove all (03)
- R-050 [KC:kc-03-remove] 「Remove all (N)」 removes every ticked filler word that is not kept.
- R-051 [KC:kc-03-remove] While it runs the panel shows 「Removing filler words…」 with a percentage and hides the list and the buttons; it cannot be cancelled and the panel cannot be closed.
- R-052 [KC:kc-03-remove; KC:kc-07-other-features] While it runs the transcript, the search bar, Undo / Redo, the rail's other features (Add Audio, Music, Enhance All, Transcribe All, Detect Pause), the record button, the play button and progress bar, a clip's … menu and Export & Share are disabled, and playing audio pauses.
- R-053 [KC:kc-03-remove] Leaving the page (top menu Image / Video / Audio, My Projects) is not locked: it asks with the browser's 「Leave site?」 and, after leaving, the removing does not complete.
- R-054 [KC:kc-03-remove; KC:kc-07-other-features] When done the removed words stay struck through (panel open); the clip length, the timeline and the total length update; playback and export skip the struck-through words.
- R-055 [KC:kc-03-remove] When a removed word began a sentence, the next word becomes capitalised (English).
- R-056 [KC:kc-03-remove] A toast 「N filler words removed」 shows and is gone after 3 seconds, with no Undo on it.
- R-057 [KC:kc-03-remove] The panel stays open with 「No filler words left to remove.」 under the title, 「Remove all」 disabled with no number and a secondary 「Restore all (N)」 below it; unticked or kept words stay in the list (Q-8).
- R-058 [KC:kc-03-remove] The whole batch can be restored with 「Restore all」 or with one Undo at the top left.

## Restore (03)
- R-059 [KC:kc-03b-restore; KC:kc-09-agent-toolbar] 「Restore all (N)」 is a secondary button under the Remove button, shown only while removed filler words exist; N counts only struck-through filler words (singly removed ones included); normal words are restored one by one.
- R-060 [KC:kc-03b-restore; KC:kc-09-agent-toolbar] Hovering or selecting a struck-through word (also one cut in normal mode with Remove or Delete / Backspace) shows a toolbar with 「Play」 · 「Restore」 only; Play starts about 1 second before it, plays the original audio with the removed word and goes on until paused.
- R-061 [KC:kc-03b-restore] A single 「Restore」 highlights the word again and updates the lengths and the timeline; the list shows the type and its count again, ticked as that type was; the Remove and Restore all numbers update; no toast shows; Undo reverts it (exception: R-079).
- R-062 [KC:kc-03b-restore] 「Restore all」 shows 「Restoring filler words…」 with a percentage and locks the same controls as removing.
- R-063 [KC:kc-03b-restore] When done every removed filler word is highlighted again (normal words stay struck through), the lengths are back, a toast 「N filler words restored」 is gone after 3 seconds, the panel shows the results again, and 「Restore all」 is hidden when nothing removed is left.
- R-064 [KC:kc-03b-restore] After closing the panel, struck-through words and highlights are hidden; removed words are left out of playback and export.
- R-065 [KC:kc-03b-restore; KC:kc-09-agent-toolbar] On reopening, every word cut before (by Filler Words, Remove or Delete / Backspace) shows struck through again and can be restored; 「Restore all」 counts only filler words.
- R-066 [KC:kc-03b-restore] Removed words can always be restored: after leaving the project and opening it later, opening Filler Words shows them struck through and restorable.
- R-067 [KC:kc-03b-restore] With the panel open, struck-through words cannot be drag-selected or included in Edit Transcript or Remove; they can only be hovered or selected for Play / Restore.

## Add a word (04)
- R-068 [KC:kc-04-add-word] 「+ Add a word」 opens an input under the list with the focus in it and the placeholder 「Enter a word」; 「Add」 is disabled while the input is empty.
- R-069 [KC:kc-04-add-word] The × at the right of the input, Esc, or a click elsewhere while the input is empty closes it back to 「+ Add a word」.
- R-070 [KC:kc-04-add-word] A word or a phrase (e.g. 「kind of」) can be typed, matching ignores case, and Enter or 「Add」 adds it (Q-9).
- R-071 [KC:kc-04-add-word] A word already in the list shows 「This word is already in the list.」 under the input.
- R-072 [KC:kc-04-add-word] While it is detected, a new line at the bottom of the list shows only the word and 「Detecting…」 with no tick box; the Remove button is disabled for that time, the other ticks still work, and the input closes.
- R-073 [KC:kc-04-add-word] When found, the line gets a tick box (ticked) and its count, its place is pointed out briefly, the transcript highlights it, and the total and the button's number update.
- R-074 [KC:kc-04-add-word] Hovering a custom word shows a delete icon in place of its count; clicking it removes the word from the list and its highlights (it is no longer detected); its words already removed stay removed and can still be restored.
- R-075 [KC:kc-04-add-word] A custom word stays in the project until the user deletes it; at count 0 its line is hidden (as a default word) but kept, and clips transcribed later are still searched for it.
- R-076 [KC:kc-04-add-word; KC#1097026e1c44] A new phrase takes over only places nobody has worked on: where none of its words is kept or removed, the place moves to the phrase's line and leaves the single-word lines; words standing alone stay in their lines (hidden at 0).
- R-077 [KC:kc-04-add-word; KC#1097026e1c44] After the merge, hovering, Keep and Remove act on the whole phrase; deleting the phrase gives those places back to the single-word lines.
- R-078 [KC:kc-04-add-word; KC#1097026e1c44] Each stretch of audio is counted once, so the total and 「Remove all (N)」 equal what is really removed.
- R-079 [KC:kc-04-add-word; KC:kc-03b-restore] Restoring a removed custom-word occurrence: if the word is still in the list it is highlighted and its line shows again; if the user deleted the word it comes back as plain text, not highlighted and not added back.
- R-080 [KC:kc-04-add-word; KC#302beac2d7c6] A place where any word of the phrase is already kept or removed is not merged: a kept word stays kept and is not removed by Remove all, and the other word stays in its own line and is removed as usual.
- R-081 [KC:kc-04-add-word] A word not in the transcript puts the input in its error state with 'No "<word>" found in the transcript.' under it, is not added, and the error goes away when the text is changed.

## No filler words (05)
- R-082 [KC:kc-05-none-search] When detection finds no filler word, 「No filler words found.」 shows under the title, with no list and no Remove button; 「+ Add a word」 still adds and detects custom words.

## Search (06)
- R-083 [KC:kc-05-none-search] With Filler Words open the search bar is disabled: typed text stays but nothing can be clicked or typed; the result count and ↑↓ are hidden; search highlights are hidden.
- R-084 [KC:kc-05-none-search] Hovering the search bar shows 「Search is unavailable while Filler Words is open.」
- R-085 [KC:kc-05-none-search] Closing Filler Words brings the search bar, its highlights and its count back; words removed meanwhile are counted from the updated transcript.
- R-086 [KC:kc-05-none-search] An empty search bar shows only its placeholder, disabled, while the panel is open.

## With other features (07)
- R-087 [KC:kc-07-other-features] Play, Pause and dragging the progress bar work; highlighted words are not skipped; struck-through words are skipped; removing or restoring pauses playback and disables Play.
- R-088 [KC:kc-07-other-features] Hand editing works; words cut with Remove or Delete / Backspace show struck through in Filler mode and can be restored one by one, but are not counted in Restore all.
- R-089 [KC:kc-07-other-features] Opening another rail feature (Add Audio, Music, Enhance All, Transcribe All, Detect Pause, My Projects) closes Filler Words and its highlights: one panel at a time.
- R-090 [KC:kc-07-other-features] Starting a recording closes the Filler Words panel; a newly recorded clip joins the detection only after it is transcribed.
- R-091 [KC:kc-07-other-features] Clip operations (Delete, Copy, Paste, drag to reorder) update the list counts and highlights at once; a deleted clip is no longer counted.
- R-092 [KC:kc-07-other-features] Undo / Redo work with the panel open; Undo after removing brings back the words and highlights; Restore and Restore all can be undone.
- R-093 [KC:kc-07-other-features] Reloading or closing the page while removing asks with the browser's 「Leave site?」; after leaving, the removing does not complete and the project is as before it.
- R-094 [KC:kc-07-other-features; KB: KP-012] Export & Share works with the panel open and exports the current state (removed, struck-through words left out).
- R-095 [KC:kc-07-other-features] The panel has a maximum height: a long list (many custom words) scrolls inside it while the title and the Remove button stay in place.

## MyEdit Agent (09)
- R-096 [KC:kc-09-agent-toolbar; KB: KP-044, KP-049] As row 2 of the Agent routing table (Audio Editor / Podcast Studio), a filler-words request is routed to Podcast Studio with the audio imported (Auto Import Media = Yes (audio)) and the CTA 「Open Podcast Studio」.
- R-097 [KC:kc-09-agent-toolbar] Suggested triggers besides 「filler words」: remove filler words, remove ums / uhs, cut "um" "uh" "like" "you know", clean up my podcast / interview, make my recording sound smoother, 去除口頭禪, 刪掉贅字 (Q-6).
- R-098 [KC:kc-09-agent-toolbar] Suggested reply: 「You can remove filler words in Podcast Studio. Open it now?」 with the CTA 「Open Podcast Studio」 (Q-6).
- R-099 [KC:kc-09-agent-toolbar] No fallback in chat: the Agent never does it in the chat and always routes to Podcast Studio.

## Selection toolbar (10)
- R-100 [KC:kc-09-agent-toolbar] Selecting one or more normal words shows 「Play」 · 「Remove」 · 「Edit Transcript」; with several words Play starts at the first.
- R-101 [KC:kc-09-agent-toolbar] In normal mode, Remove or Delete / Backspace cuts the word and its audio and hides it from the transcript with no strike-through (as today); it can be undone.
- R-102 [KC:kc-09-agent-toolbar] In Filler mode, Remove or Delete / Backspace on a normal word shows it struck through at once, restorable one by one, and not counted in the list numbers.
- R-103 [KC:kc-09-agent-toolbar] Pauses (•) are left out: a removed pause shows no strike-through, as Detect Pause does now.
- R-104 [KC:kc-09-agent-toolbar] The existing 「Delete Audio」 is renamed 「Remove」 and 「Edit Text」 is renamed 「Edit Transcript」 (tentative, Q-5), which changes the transcript only, not the audio.
- R-105 [KC:kc-09-agent-toolbar] Both renamed strings need new translations — NOT TESTABLE: MUI is not part of this draft.

## Errors
- R-106 [KC:kc-11-errors-pricing] When removing fails, the transcript and the timeline stay as before, the panel returns to its state before (list, ticks, Keeps), Remove all can be tried again, and a toast 「Couldn't remove filler words. Please try again.」 is gone after 3 seconds.
- R-107 [KC:kc-11-errors-pricing] When restoring fails, everything stays as before and a toast 「Couldn't restore filler words. Please try again.」 is gone after 3 seconds.

## Plans and credits
- R-108 [KC:kc-11-errors-pricing] Custom words (「+ Add a word」) are a premium feature; opening Filler Words, ticking, Keep, Remove and Remove all are for everyone.
- R-109 [KC:kc-11-errors-pricing] Audio Pro and Studio Pro use 「+ Add a word」 directly; Free and Creator Pro see a small yellow crown by it.
- R-110 [KC:kc-11-errors-pricing] For a new clip, Transcribe charges Transcribe + Filler Words detection together (the number in the Transcribe dialog includes the detection) and opening the panel charges nothing more (Q-1).
- R-111 [KC:kc-11-errors-pricing] Remove and Restore charge nothing; 「+ Add a word」 is premium-locked and charges nothing.
- R-112 [KC:kc-11-errors-pricing] When locked, clicking 「+ Add a word」 opens no input but the Upgrade popup, and the Filler Words panel stays open.
- R-113 [KC:kc-11-errors-pricing] The Upgrade popup is the existing one: 「You are using a premium feature」, 「Upgrade to enjoy unlimited usage of premium features.」, 「Upgrade now」; 「Upgrade now」 opens the plans page in a new tab; X or a click on the mask closes it and the panel is unchanged.
- R-114 [KC:kc-11-errors-pricing] After upgrading, back in the editor (after a reload) the crown is gone and 「+ Add a word」 opens the input directly.
- R-115 [KC:kc-11-errors-pricing] After the subscription ends, custom words already added stay in the list and are still detected and removed; adding a new one opens the Upgrade popup and the crown is back.

## Product rules (domain knowledge, standing input 6)
- R-116 [KB: KP-007, KP-008] The progress of 「Detecting filler words…」, 「Removing filler words…」 and 「Restoring filler words…」 starts at 0, never moves back, and ends in a final state.
- R-117 [KB: KP-039, KP-040, KP-043] With enough credits no shortage dialog shows; the credits charged by Transcribe or 「Detect」 equal the number shown, and the account menu's balance updates without a reload.
- R-118 [KB: KP-050, KP-056] A disabled 「Remove all」 or rail item looks disabled and does nothing when clicked.
- R-119 [KB: KP-052, KP-028] At 1280 × 720 the panel's title, list and Remove button stay reachable (by scrolling if needed), and resizing the window keeps the ticks and Keeps.
- R-120 [KB: KP-060] The clip length and total length shown after removing or restoring never read xx:60.
- R-121 [KB: KP-053] The mini toolbar is shown whole and does not hide the word it acts on or the panel's Remove button.

## Open questions
- Q-1 [R-018, R-019, R-022, R-110] Credits: the spec says detection costs 「Transcribe + Filler Words detection」 and that 「實際點數以 action ID 說明」, but gives no action ID or number, and the Knowledge Center has no credit table for it. Assumption: the rows check that the charge equals the number shown (on 「Detect」, on the earlier-clips line, in the Transcribe dialog) and record the number (TC-016, TC-017, TC-021, TC-097). Ask: PM / RD.
- Q-2 [R-018, R-023] The empty-state text and the earlier-clips tooltip are marked 「暫定」 / 「wording 待定」. Assumption: the rows expect the tentative English word for word (TC-016, TC-021). Ask: PM.
- Q-3 [R-026] RD to confirm: after 「Detect」 transcribes an earlier clip again, are the user's hand edits and deleted words kept? Assumption: kept, as PM leans (TC-025). Ask: RD.
- Q-4 [R-027] RD to confirm: does a clip copied from an earlier project and pasted count as an earlier clip? No assumption: TC-026 records what shows, any outcome as Fail (question). Ask: RD.
- Q-5 [R-104] 「Edit Transcript」 is a tentative name for the renamed 「Edit Text」. Assumption: the rows expect 「Edit Transcript」 (TC-089, TC-038). Ask: PM.
- Q-6 [R-097, R-098] The Agent's extra trigger phrases and its reply are marked 「建議」. Assumption: both are adopted (TC-102). Ask: PM.
- Q-7 [R-031, R-045, R-043] The spec defines the list counts (detected, not yet removed) and the button's number, but not whether the total under the title (「N filler words found」) drops after a single Remove or stays after Keep. Assumption: none; TC-030, TC-040 and TC-042 record the total. Ask: PM.
- Q-8 [R-057] After Remove all the panel reads 「No filler words left to remove.」 even while unticked or kept words stay in the list. Assumption: the text as written (TC-051). Ask: PM.
- Q-9 [R-070] No length or character limit is given for a custom word. Assumption: none; TC-074 records what the input accepts. Ask: PM.
- Q-10 [R-047] The 0.02 s fade at each cut may be changed after PM listens on demo, and no pass rule is given. Assumption: no audible click at a cut (TC-043). Ask: PM.
- Q-11 [R-001] When does the NEW tag on 「Filler Words」 go away (after the first use, after a date)? Assumption: it stays; TC-001 records it after use and reload. Ask: PM.
- Q-12 [R-062, R-093] The spec states the 「Leave site?」 confirmation for removing; for restoring it says only that the lock is the same. Assumption: restoring asks the same way and leaving keeps the words removed (TC-106). Ask: PM.

## Fixtures (fixtures.md)
FW-A, FW-B, FW-L, FW-N, FW-U, FW-E, FW-EN, FW-M, FW-M2, REC-F and the plan accounts are described in `../../fixtures.md`.

## Added 2026-12-29 — coverage passes and standing inputs

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-121 (this draft, the new web table) |

### Entry points
- primary: Podcast Studio editor › left rail › 「Filler Words」 (KC:kc-01-entry) — Sections Entry and detection through Plans and credits.
- MyEdit Agent › a filler-words request › 「Open Podcast Studio」 (KC:kc-09-agent-toolbar): reaches Podcast Studio, not the panel; Section MyEdit Agent (TC-101, TC-102). No other entry is named by the spec or the knowledge; `entry-points.ts` reads a toolbar sheet this product does not keep.

### Job states
| Job | Start / loading | Success | Failure | Retry | Cancel | Leave and return | Done notice |
|---|---|---|---|---|---|---|---|
| Results load (opening the panel) | TC-007 | TC-030 | n/a (spec names no failure for loading results) | n/a (no failure stated) | TC-008 | TC-009 | n/a (results show in the panel, no notice) |
| Earlier-clip Detect | TC-017 | TC-017, TC-018 | TC-029 | TC-029 | TC-019 | TC-018 | n/a (no notice stated; the earlier-clips line disappears, TC-023) |
| Remove all | TC-044 | TC-044 | TC-090 | TC-090 | n/a (cannot be cancelled, R-051, checked in TC-044) | TC-047, TC-048 | TC-044 |
| Restore all | TC-053 | TC-053 | TC-091 | n/a (spec names no retry) | n/a (spec names no cancel) | TC-106 | TC-053 |
| Add a word detection | TC-062 | TC-062 | TC-065 | n/a (spec names no retry) | n/a (spec names no cancel) | n/a (spec silent) | TC-062 |
| Transcribe of a new clip (detection included) | TC-097 | TC-010 | n/a (Transcribe's own failure flow is unchanged) | n/a (unchanged Transcribe flow) | n/a (unchanged Transcribe flow) | n/a (unchanged Transcribe flow) | n/a (unchanged Transcribe flow) |

### Error classes
| Job | Server error | Too few credits | Not found |
|---|---|---|---|
| Earlier-clip Detect | TC-029 | TC-027, TC-028 | n/a (no word lookup) |
| Remove all | TC-090 | n/a (charges nothing, R-111) | n/a (no word lookup) |
| Restore all | TC-091 | n/a (charges nothing, R-111) | n/a (no word lookup) |
| Add a word | n/a (spec silent) | n/a (charges nothing, R-111) | TC-065 |

### Exit × stage
| Stage | Panel X | Rail 「Filler Words」 | Other rail feature | Start recording | Leave the page | Reload or close the tab |
|---|---|---|---|---|---|---|
| Results open | TC-012 | TC-012 | TC-080 | TC-081 | n/a (spec asks before leaving only while removing) | n/a (spec asks before reloading only while removing) |
| Loading transition | TC-008 | n/a (spec names X for the transition) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Earlier-clip Detect running | TC-019 | n/a (spec names X as the cancel) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Removing | TC-044 | TC-045 | TC-045 | TC-045 | TC-046, TC-047 | TC-048 |
| Restoring | TC-054 | TC-054 | TC-054 | TC-054 | n/a (Q-12; the reload row stands for leaving) | TC-106 |
| Add a word input open | TC-061 | n/a (spec names ×, Esc and an outside click) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-007 | Opening the panel runs no new detection and charges nothing | The account menu's balance before and after opening twice and reloading | TC-002, TC-007 |
| R-012 | A new clip's detection is charged only inside Transcribe | The balance against the Transcribe dialog's number | TC-010 |
| R-019 | 「Detect」 charges Transcribe + detection | The balance against the number on 「Detect」 | TC-017 |
| R-020 | Cancelling does not refund | The balance read again minutes after the cancel | TC-019 |
| R-021 | No refund when nothing is found, no second charge on reopening | The balance after the detection and after reopening and reloading | TC-018, TC-020 |
| R-024 | Only the earlier clips are reprocessed and charged | The balance against the link's number, the kept and removed words read after it | TC-023 |
| R-026 | Hand edits survive the new transcription | The edited and the cut word read after 「Detect」 | TC-025 |
| R-029 | The credits come back after a failure | The balance after the failure | TC-029 |
| R-053 | After leaving, the removing does not complete | The project reopened: no struck-through word, the lengths as before | TC-047 |
| R-054 | Export leaves out the struck-through words | The exported file played back | TC-084, TC-013 |
| R-064 | Removed words are left out of playback and export after closing | Playback and the exported file with the panel closed | TC-013 |
| R-078 | Each stretch of audio is counted once | The toast's number against the places removed | TC-066 |
| R-093 | After a reload during removing nothing was removed | The project after the reload | TC-048 |
| R-110 | The Transcribe dialog's number includes the detection | The balance after Transcribe, and again after opening the panel | TC-097 |
| R-111 | Remove, Restore and Add a word charge nothing | The balance before and after, read after a reload | TC-098 |
| R-117 | The charge equals the number shown and the balance updates without a reload | The account menu read before any reload | TC-017, TC-097 |
| R-104 | Edit Transcript changes the text only, not the audio | Playback across the edited word | TC-089 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-032 | English recording: the engine's English default words | TC-030 |
| R-032 | Another language | n/a (the engine decides the words for every language and the spec gives no list to expect) |
| R-109 | Free: crown, popup on click | TC-092, TC-093 |
| R-109 | Creator Pro: crown, popup on click | TC-095 |
| R-109 | Audio Pro: no crown, input opens | TC-096 |
| R-109 | Studio Pro: no crown, input opens | TC-060 |
| R-108 | Free plan: every non-custom action works | TC-092 |
| R-108 | Studio Pro plan: every non-custom action works | TC-044 |
| R-028 | Audio Pro: credit purchase window | TC-027 |
| R-028 | Free (other plans): upgrade-to-Audio-Pro purchase window | TC-028 |
| R-022 | One earlier clip: 「1 earlier clip ·」 | TC-021 |
| R-022 | Several earlier clips: 「N earlier clips ·」 | TC-022 |
| R-016 | Reopening the panel | TC-014 |
| R-016 | Reopening the project | TC-015 |
| R-069 | The × in the input | TC-061 |
| R-069 | Esc | TC-061 |
| R-069 | Click elsewhere with the input empty | TC-061 |
| R-070 | Enter | TC-062 |
| R-070 | 「Add」 button | TC-063 |
| R-053 | Top menu 「Audio」 | TC-046 |
| R-053 | My Projects | TC-047 |
| R-101 | Remove from the toolbar | TC-086 |
| R-101 | Delete / Backspace | TC-086 |
| R-079 | Custom word still in the list | TC-071 |
| R-079 | Custom word deleted | TC-070 |
| R-080 | A word already kept | TC-068 |
| R-080 | A word already removed | TC-069 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-001 | n/a (no model choice) |
| KP-002 | n/a (the spec states no count or size limit; custom-word length is Q-9) |
| KP-003 | n/a (no prompt) |
| KP-004 | n/a (no numeric field) |
| KP-005 | n/a (no stepper) |
| KP-006 | n/a (no file import in this feature; Add Audio is unchanged) |
| KP-007 | R-116 |
| KP-008 | R-116 |
| KP-009 | n/a (no generation-failed message after a cancel: checked in TC-019 under R-020) |
| KP-010 | R-106 (the spec states the failure keeps the panel state) |
| KP-011 | R-052 (the spec locks the inputs while removing) |
| KP-012 | R-094 |
| KP-013 | n/a (audio only, no orientation) |
| KP-014 | n/a (export format unchanged by this feature) |
| KP-015 | n/a (no audio switch) |
| KP-016 | n/a (no chosen duration) |
| KP-017 | n/a (export unchanged; one export per row) |
| KP-018 | n/a (no overlapping selectable objects added) |
| KP-019 | R-037 (the spec's own rule: clicking a word moves the playhead) |
| KP-020 | R-054, R-040 (transcript, timeline and list agree after a change) |
| KP-021 | n/a (no canvas text; a long custom word is Q-9, TC-074) |
| KP-022 | n/a (no project handed to another editor) |
| KP-023 | n/a (playback and timeline unchanged by this feature) |
| KP-024 | n/a (no multi-step flow) |
| KP-025 | R-053, R-093 (the spec's 「Leave site?」 while removing) |
| KP-026 | R-053 (stay and leave both checked, TC-046, TC-047) |
| KP-027 | n/a (Podcast Studio saves to the cloud; no unsaved-changes warning is part of this feature) |
| KP-028 | R-119 |
| KP-029 | R-052 (playback pauses on Remove all) |
| KP-030 | n/a (no templates) |
| KP-031 | R-066, R-075 |
| KP-032 | n/a (no library item) |
| KP-033 | n/a (no manual save) |
| KP-034 | n/a (no library item) |
| KP-035 | R-066 |
| KP-036 | n/a (no image generated) |
| KP-037 | n/a (no model name) |
| KP-039 | R-117 |
| KP-040 | R-117 |
| KP-041 | R-112 (premium lock for 「+ Add a word」) |
| KP-042 | n/a (no trial) |
| KP-043 | R-117 |
| KP-044 | R-096 |
| KP-045 | n/a (one entry, on the rail) |
| KP-046 | n/a (no route of its own) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | R-096 |
| KP-050 | R-118 |
| KP-051 | R-089 (one panel at a time) |
| KP-052 | R-119 |
| KP-053 | R-121 |
| KP-054 | n/a (the page's theme comes from the Design, not read in this run) |
| KP-055 | n/a (as KP-054) |
| KP-056 | R-118 |
| KP-057 | n/a (as KP-054) |
| KP-058 | n/a (no dropdown) |
| KP-059 | n/a (no category chips) |
| KP-060 | R-120 |
| KP-061 | n/a (MUI not part of this draft) |
| KP-062 | n/a (MUI not part of this draft) |
| KP-063 | n/a (MUI not part of this draft) |
| KP-064 | n/a (runs in Chrome only, run-web.md) |
| KP-066 | n/a (no project produced) |
| KP-067 | n/a (no storage-full rule in the spec) |
| KP-068 | R-066 (checked after a reload and a reopen, TC-058) |
| KP-069 | n/a (no image or video import) |
| KP-070 | n/a (export naming unchanged by this feature) |
| KP-071 | n/a (not a new tool: a panel in Podcast Studio; its NEW tag is R-001) |
| KP-072 | n/a (as KP-071) |
| KP-073 | n/a (not a new tool; the spec names no Pricing change) |
| KP-074 | n/a (no route of its own) |
| KP-075 | n/a (no tool card) |

### Knowledge Center rules (standing input 7)
Source log: `knowledge-center.md` and `mcp-checkpoints.md` in this draft. The approved spec above is the only source that
sets an Expected Result; the code-derived pages it points to (shared project, clip card cancel) were read for context
and are cited only in row Notes.
