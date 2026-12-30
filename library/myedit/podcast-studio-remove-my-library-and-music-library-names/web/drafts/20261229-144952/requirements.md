# Podcast Studio: Remove 'My Library' and 'Music Library' Names — requirements (web)
Spec: kc-podcast-studio-remove-my-library-and-music-library-names-20261229-cbdda8d.md (Knowledge Center version cbdda8d7, ready_for_rd, updated 2026-12-09)

**The rows wait for the build.** RD has only just started (2026-12-29); https://demo.myedit.online has no build with
this feature yet (Knowledge Center: planned for v6.1, 2027-01-28). Every row's Precondition begins 「The test site runs
a build with this feature (confirmed by QA)」; until QA confirms such a build the rows are not run.

**「As today」 rows.** The spec keeps several parts 「維持今天」 (as today) without stating their text. Those rows compare
the build with a **baseline**: screenshots (and, for actions, a short recording) of the same panel, tab and action
taken on the test site while it still runs a build without this feature. A difference other than the removed name and
the moved tabs is a Fail. The Figma S17 is not read in this run (Design pending, due 2027-01-04).

Source tags: `[Spec › <heading> <item>]` = the section of the spec file; `[RD #…]` = an RD answer merged into the spec;
`[KB: KP-…]` = product domain knowledge.

## Add Audio panel
- R-001 [Spec › User Flow 改動 1; Spec › 字串 `launcher.sidebar.title.library`; RD #ccb8c4e17a58] The Add Audio panel (compact) shows no panel name: 「My Library」 is not shown on it.
- R-002 [Spec › User Flow 改動 1] In the Add Audio panel the 「Recordings」｜「Uploads」 tabs sit directly under the divider below 「Import From Local」, with no name between the divider and the tabs.
- R-003 [Spec › 字串 (`podcast.import_library.dialog.title` not referenced); RD #ccb8c4e17a58] Neither the Add Audio panel nor its See All shows 「My Cloud Library」.

## Add Audio See All
- R-004 [Spec › User Flow 改動 2; RD #ccb8c4e17a58] The Add Audio See All panel shows no panel name: 「My Library」 is not shown.
- R-005 [Spec › User Flow 改動 2] In the Add Audio See All panel the tabs move up into the place the name had.
- R-006 [Spec › User Flow 改動 2] In the Add Audio See All panel Storage, the close button, search and the three-column list keep their positions (as in the baseline).

## Music panel
- R-007 [Spec › User Flow 改動 3; Spec › 字串 `podcast.import_library.dialog.music.title`] The Music panel (compact) shows no panel name: 「Music Library」 is not shown.
- R-008 [Spec › User Flow 改動 3] In the Music panel the 「Intro」｜「Outro」｜「Sound Effect」｜「Uploads」 tabs sit directly under the divider below 「Import Music」, with no name between the divider and the tabs.

## Music See All
- R-009 [Spec › User Flow 改動 4; Spec › 字串 `podcast.import_library.dialog.music.title`] The Music See All panel shows no panel name: 「Music Library」 is not shown.
- R-010 [Spec › User Flow 改動 4; Spec › Goal 「面板其他部分都不變」] In the Music See All panel the tabs move up into the place the name had; its other parts (search, close, list) stay as in the baseline.
- R-011 [Spec › User Flow 改動 4] In the Music See All panel Storage shows only on the 「Uploads」 tab, not on 「Intro」, 「Outro」 or 「Sound Effect」 (as today).

## Other entries to the same panels
- R-012 [Spec › User Flow 改動 5] The Add Audio opened from the blank-project welcome screen is the same panel and shows no name.
- R-013 [Spec › User Flow 改動 6 (PM 2026-12-02)] In a project opened in Podcast Studio from Audio Editor, the Add Audio and Music panels and their See All show no 「My Library」 or 「Music Library」 name.
- R-014 [Spec › User Flow 改動 6 (PM 2026-12-02)] In a project opened in Podcast Studio from Online Voice Recorder, the Add Audio and Music panels and their See All show no 「My Library」 or 「Music Library」 name.

## Unchanged parts
- R-015 [Spec › 不變 「分頁與搜尋」] Every tab's contents and the search (matching and no-match) work and look as in the baseline, in the compact panels and in See All.
- R-016 [Spec › 不變 「項目操作」] Item actions (preview, ＋ add, rename, delete) work and look as in the baseline.
- R-017 [Spec › 不變 「空狀態」] Empty states look as in the baseline.
- R-018 [Spec › 不變 「匯入」] 「Import From Local」 and 「Import Music」 work and look as in the baseline.
- R-019 [Spec › 不變 「雲端空間」] The Storage display looks as in the baseline wherever it shows.

## Strings
- R-020 [Spec › 字串 `launcher.sidebar.title.library`; RD #ccb8c4e17a58] The string's text is not changed: the Launcher sidebar still shows 「My Library」.
- R-021 [Spec › 字串 `launcher.sidebar.title.library`; RD #ccb8c4e17a58] The My Library page still shows 「My Library」 where it did in the baseline.
- R-022 [Spec › 字串 `podcast.remove.dialog.desc`; KB: KP-062] Removing a clip from the project shows the text 「The audio deleted here only affects this project. You can still add it again, and other projects won't be affected.」, not the old 「The audio deleted here will only affect in this project. You can still find it in My Cloud Library and won't be affected in other projects.」, and no resource key.
- R-023 [Spec › 字串 `podcast.clip.source.delete.desc`; KB: KP-062] A clip whose audio was deleted shows 「This audio has been deleted.」, not the old 「This audio has been deleted from the library」, and no resource key.
- R-024 [Spec › 字串 `podcast.clip.source.delete.desc` (S17 note)] A clip whose creation was deleted or has expired shows the same 「This audio has been deleted.」.
- R-025 [Spec › 字串 `podcast.manage_library.dialog.tooltip`; RD #e9050f7882b4] No screen of the panels shows this tooltip in this build: neither 「Manage your creations and project uploads in My Library.」 nor 「Manage your creations in Creations and your uploads in Uploads.」 appears in the Add Audio or Music panels or their See All.
- R-026 [Spec › 字串 「換文字的字串要送所有語系翻譯」] The two strings with new text are translated into the product's UI languages — NOT TESTABLE: MUI is not part of this draft (REQ-001).
- R-027 [Spec › 字串 「不再顯示的字串不用翻譯」] Strings no longer shown need no translation — NOT TESTABLE: translation work, nothing on screen.
- R-028 [Spec › 字串 (`podcast.import_library.dialog.title` not referenced in the code)] — NOT TESTABLE: code fact; its on-screen side is R-003.

## Open questions
- Q-1 (PM) The Goal says My Library is being split into Creations and Uploads (the Launcher 'Creations' UI Revamp), while the strings table says `launcher.sidebar.title.library` keeps its text because the Launcher sidebar and the My Library page still use it. Will the test build that carries this feature also carry the Launcher change? Assumption: in this build the Launcher sidebar and the My Library page still show 「My Library」. Affects R-020, R-021; TC-027, TC-028.
- Q-2 (RD) Which action opens the dialog with `podcast.remove.dialog.desc` (「從專案移除片段」 in the spec), and does it show every time? Assumption: deleting a clip from the project's timeline opens it each time. Affects R-022; TC-029.
- Q-3 (RD) Where is 「This audio has been deleted.」 shown, and how does QA get a clip whose creation was deleted or has expired in this build (importing from Creations comes in a later version)? Assumption: the text shows on the clip in the editor once its audio is deleted from 「Uploads」; the creation case is recorded Blocked when no route exists. Affects R-023, R-024; TC-030, TC-031.
- Q-4 (RD) Which control in Audio Editor and in Online Voice Recorder opens the project in the Podcast Studio editor? Assumption: each tool has its own control that opens its project in Podcast Studio; the row records the path used. Affects R-013, R-014; TC-023, TC-024, TC-025, TC-026.
- Q-5 (PM / Design) The S17 Design is still pending (due 2027-01-04) and the text gives no spacing: how far do the tabs move up, and what gap is left between the divider and the tabs? Assumption: the tabs take the name's former row, no blank row is left where the name was, and no other element moves. Affects R-002, R-005, R-008, R-010; TC-001, TC-008, TC-013, TC-018.

## Added 2026-12-29 — coverage passes and standing inputs

Pass notes: a text spec, so no boards, arrows, Figma inventory or annotation trace (pass 1, pass 11: n/a). Pass 2: the
feature runs no job (it only removes a name and changes strings), so no Job states or Error classes grid. Pass 3: the
only input is the panels' search, kept as today (R-015). Pass 4: the spec states no number. Pass 5: nothing is saved
by this feature. Pass 6: no MX file. Pass 7: one source (PM text), no Design to disagree. Pass 8: the See All panels
are the only screens with their own exit (close). Pass 10: each panel, tab and entry is its own row (below); languages
are MUI, out of this draft. Pass 12: four entries (editor sidebar = primary; welcome screen; Audio Editor project;
Online Voice Recorder project), each its own Section.

### Job states

| Job | Start / loading | Success | Failure | Leave and return |
|---|---|---|---|---|
| none (this feature only removes two names and changes strings) | n/a (no job) | n/a (no job) | n/a (no job) | n/a (no job) |

### Error classes

| Job | Error classes |
|---|---|
| none (this feature only removes two names and changes strings) | n/a (the spec names no error) |

### Exit × stage

| Stage | Close button |
|---|---|
| Add Audio See All open | TC-012 |
| Music See All open | TC-020 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-002 | none beyond the on-screen tab label 「Uploads」 | the panel on screen | TC-001 |
| R-003 | the unused key 「My Cloud Library」 must not reach the screen either | looking for the text in the compact panel and See All | TC-001, TC-008 |
| R-008 | none beyond the on-screen tab label 「Uploads」 | the panel on screen | TC-013 |
| R-011 | none beyond the on-screen tab label 「Uploads」 | each tab of Music See All | TC-018, TC-019 |
| R-020 | the name is removed from the panels only; the shared string keeps its text elsewhere | the Launcher sidebar | TC-027 |
| R-025 | a string no screen shows stays off screen, old and new text alike | hovering every control of both panels and See All | TC-011 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-011 | Intro tab | TC-018 |
| R-011 | Outro tab | TC-019 |
| R-011 | Sound Effect tab | TC-019 |
| R-011 | Uploads tab | TC-019 |
| R-013 | Add Audio panel and See All | TC-023 |
| R-013 | Music panel and See All | TC-024 |
| R-014 | Add Audio panel and See All | TC-025 |
| R-014 | Music panel and See All | TC-026 |

### Entry points

| Entry | Section | Rows |
|---|---|---|
| Podcast Studio editor, Add Audio and Music panels (primary) | Add Audio panel · Add Audio See All · Music panel · Music See All | TC-001 – TC-020 |
| Blank-project welcome screen › 「Add Audio」 | Entry: blank-project welcome screen | TC-021, TC-022 |
| Project opened from Audio Editor | Entry: Audio Editor project | TC-023, TC-024 |
| Project opened from Online Voice Recorder | Entry: Online Voice Recorder project | TC-025, TC-026 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-062 | R-022, R-023 |
| KP-045 | n/a (the panels lose their name; no feature is renamed in a menu) |
| KP-050, KP-056 | n/a (no control gains or changes a state) |
| KP-052, KP-053 | n/a (the spec names no window size; runs use 1440 × 900 per the product profile) |
| KP-061, KP-063 | n/a (UI languages are MUI, not part of this draft) |
| KP-031, KP-032, KP-033, KP-034, KP-035, KP-068 | n/a (nothing is saved by this feature; library items are unchanged, R-015 – R-016 compare with the baseline) |
| KP-001, KP-002, KP-003, KP-004, KP-005 | n/a (no model, limit, prompt or numeric field in this feature) |
| KP-006, KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (no job runs; import is unchanged, R-018) |
| KP-012, KP-013, KP-014, KP-015, KP-016, KP-017, KP-069, KP-070 | n/a (no generated result, download or orientation) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 | n/a (timeline and canvas behaviour is not touched) |
| KP-024, KP-025, KP-026, KP-027, KP-028, KP-029, KP-030 | n/a (no multi-step flow, leave dialog, template or layout setting in this feature) |
| KP-036, KP-066, KP-067 | n/a (no storage-full rule in this spec; Storage display is unchanged, R-019) |
| KP-037 | n/a (no model name) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (no credits, trial or restriction) |
| KP-044, KP-046, KP-047, KP-048, KP-049, KP-051 | n/a (no new entry, route, submenu, Open in Editor or Agent skill) |
| KP-054, KP-055, KP-057, KP-058, KP-059 | n/a (no theme, dropdown or chip change) |
| KP-060 | n/a (no timecode) |
| KP-064 | n/a (desktop Chrome only for this table) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-025 (every row: Precondition starts with the build line; R-026 MUI left out) |
