# Podcast Studio: Change 'My Favorites' to 'Pinned' — requirements (web)
Spec: kc-podcast-studio-change-my-favorites-to-pinned-20261230-8459bd6.md (the Knowledge Center spec
`myedit/features/podcast-studio-change-my-favorites-to-pinned.md`, version 8459bd6, PM Christine Lin, ready_for_rd since
2026-12-24, Jira ME-1858; a text spec, notes in `specs/2026-12-30/extracted/board-notes.md`).

**Every row waits for the build.** RD has only just started: the test site https://demo.myedit.online has no build with
this feature yet (2026-12-30; the Knowledge Center lists it for v6.1, planned 2027-01-28). Every row's Precondition
starts with 「The test site runs a build with this feature (confirmed by QA)」, and no row can run before QA confirms it.
The sync rows (Shared pins) also need the Launcher › Uploads revamp (`launcher-uploads-ui-revamp.md`, same release) on
that build.

Tags: [KC-spec: <heading>] a heading of the spec (改動 #n = row n of the User Flow › 改動 table; 範圍與同步, 不變 and
Error Handle are its other tables); [KC#<id>] an answered Knowledge Center question; [KB: KP-…] product domain
knowledge; [Req: REQ-…] the request ledger. Knowledge Center sources and their authority: `knowledge-center.md`.
Figma: the spec's two Figma links (Spec Sources) are not read in this run and not owed (run brief); the pin's look and
place are therefore asserted only as far as the spec states them (Q-1).
Names: the same release removes the panel titles 「My Library」 and 「Music Library」
(`podcast-studio-remove-my-library-and-music-library-names.md`), so rows name the panels by how they open: the **Add
Audio panel** (the spec's My Cloud Library / My Library: tabs 「Recordings」 and 「Uploads」) and the **Music panel** (the
spec's Music Library: tabs 「Intro」, 「Outro」, 「Sound Effect」 and 「Uploads」). **Compact** is the panel as it first opens;
**See All** is its full, three-column view.
Platform: web, desktop Chrome at 1440 × 900, signed in with the test account. MUI is not part of this draft.

## Pin in every tab
- R-001 [KC-spec: 改動 #1; 範圍與同步] Every item of the Add Audio panel's 「Recordings」 and 「Uploads」 tabs and of the Music panel's 「Intro」, 「Outro」, 「Sound Effect」 and 「Uploads」 tabs shows a pin where it showed a heart, in the compact panel and in See All; no item shows a heart.
- R-002 [KC-spec: 改動 #1] The pin is the same pin icon as the one on Launcher › Uploads.
- R-003 [KC-spec: 改動 #2] An item that is not pinned shows its pin only while the mouse is over the item.
- R-004 [KC-spec: 改動 #2; KB: KP-050, KP-056] A pinned item always shows the pinned pin, also with the mouse away from it, and the pinned pin looks different from the pin of an unpinned item.
- R-005 [KC-spec: 改動 #2] Clicking the pin of an unpinned item pins it.
- R-006 [KC-spec: 改動 #2] Clicking the pin of a pinned item unpins it.
- R-007 [KC-spec: 改動 #1; KC#39e276ac2a14] Every tab has the same pin rules and the same pin UI, the built-in 「Intro」, 「Outro」 and 「Sound Effect」 tabs included (their heart is replaced; no favorite function is added).

## Pin look and layout
- R-008 [KC-spec: 改動 #3] The pin's actual position and style are set by the UI designer; the spec suggests the item's far right, to the right of ＋ (Q-1).
- R-009 [KC-spec: 改動 #3] In See All the trash stays outside the card, on its right.
- R-010 [KC-spec: 不變] The pin has no text tooltip, as the heart today.
- R-011 [KC-spec: Goal] The panels no longer use 「My Favorites」 (MyEdit uses Pinned site-wide).
- R-017 [KC-spec: 改動 #5] No divider line separates pinned items from the others, and no 「Pinned」 text is shown.
- R-018 [KC-spec: 改動 #5] In See All, pinned items share the grid rows with the other items, as today (no row of their own).

## Order
- R-012 [KC-spec: 改動 #4] Pinned items are listed first in their tab, as favorites today.
- R-013 [KC-spec: 改動 #4] Pinned items are listed first in search results too.
- R-014 [KC-spec: 改動 #4] Among pinned items the most recently pinned comes first.
- R-015 [KC-spec: 改動 #4] An item that is unpinned goes back to its original place in the order.
- R-016 [KC-spec: 不變] There is no limit on the number of pinned items, as favorites today.

## Shared pins and sync
- R-019 [KC-spec: 範圍與同步] The Add Audio panel's 「Uploads」 tab also lists the music files the user imported in the Music panel; the Music panel's 「Uploads」 tab lists the same files, and a file has one pin state in both tabs.
- R-020 [KC-spec: 範圍與同步] Built-in 「Intro」, 「Outro」 and 「Sound Effect」 items are not the user's files and never show in Launcher › Uploads.
- R-022 [KC-spec: 範圍與同步] Pinning or unpinning a recording or an uploaded file in Podcast Studio changes the same file on Launcher › Uploads › Audio (its 「Uploads」 / 「Recordings」 tag) the same way.
- R-023 [KC-spec: 範圍與同步] Pinning or unpinning a file on Launcher › Uploads › Audio changes the same item in Podcast Studio the same way.
- R-024 [KB: KP-020, KP-031, KP-068; KC-spec: 改動 #1, 範圍與同步] A pin state is the same in the compact panel and in See All, and stays after the panel is closed and reopened, after a page reload and in another project of the same account (checked after a reload, never from the panel's look alone).

## Entry: welcome screen
- R-021 [KC-spec: 範圍與同步] The panel opened by 「Add Audio」 on a blank project's welcome screen is the same panel, with the same pins.

## Unchanged
- R-025 [KC-spec: 不變] Items favorited (heart) before the release show as pinned after it, without the user setting anything again.
- R-026 [KC-spec: 不變] Preview, ＋ add, rename, delete and drag work on a pinned item as before this change.

## Errors
- R-027 [KC-spec: Error Handle] When pinning or unpinning fails (for example the network is disconnected), the action does not take effect and no failure state or error message is shown, as My Favorites today.

## Open questions
- Q-1 Where exactly does the pin sit on an item, and what do the pinned and unpinned pins look like? The spec only suggests the far right, to the right of ＋, and leaves position and style to the UI designer; the Design Figma was not read for this draft. Assumption: the pin sits at the far right, right of ＋, and the pinned pin looks different from the unpinned one; TC-014 records the position and look against the Design frame. Affects R-008, R-004; TC-014.
- Q-2 When a pin or unpin fails (offline), does the pin go back to its earlier look at once, or does it show the new state until the page is reloaded? The spec says only that the action does not take effect and no failure state or error is shown, 「as My Favorites today」; a code-derived Knowledge Center page (not confirmed by anyone) says today's built-in tabs change the heart at once and never put it back when the request fails. Assumption: after a reload the item has its earlier state; TC-047 – TC-049 record what the pin shows right after the click. Affects R-027; TC-047, TC-048, TC-049.
- Q-3 When a file is pinned on Launcher › Uploads while the Podcast Studio panel is open in another browser tab, does the open panel update by itself, or only after it is reopened or the page reloaded? The spec says the two sides follow each other but not when. Assumption: the change shows at the latest after the panel is closed and reopened; TC-036 records what the open panel shows. Affects R-022, R-023; TC-034, TC-036.
- Q-4 In what order do several items favorited before the release appear once they become pinned (the spec says the most recently pinned comes first, but migrated items were never pinned)? Assumption: they keep the order today's favorites have; TC-038 records the order of two migrated recordings. Affects R-025, R-014; TC-038.

## Added 2026-12-30 — coverage passes and standing inputs

### Job states

| Job | Start | Success | Failure | Retry | Leave and return |
|---|---|---|---|---|---|
| Pin | n/a (spec states no loading state for a pin) | TC-001 – TC-012 | TC-047, TC-049 | n/a (spec states no retry; the user clicks again) | TC-029, TC-030 |
| Unpin | n/a (spec states no loading state for a pin) | TC-001 – TC-012 | TC-048 | n/a (spec states no retry; the user clicks again) | TC-029 |

### Error classes

| Job | Network disconnected | Other error classes |
|---|---|---|
| Pin | TC-047, TC-049 | n/a (the spec names no other error class) |
| Unpin | TC-048 | n/a (the spec names no other error class) |

### Exit × stage

| Stage | Close See All | Close and reopen the panel | Reload the page | Go to Launcher › Uploads |
|---|---|---|---|---|
| An item just pinned | TC-028 | TC-029 | TC-029 | TC-031, TC-032 |
| An item just unpinned | TC-028 | n/a (TC-029 covers the panel reopen for the pinned state; unpinned is the default) | TC-048 | TC-033 |
| A pin that failed offline | n/a (spec states nothing for it) | n/a (spec states nothing for it) | TC-047, TC-048 | n/a (spec states nothing for it) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | The Uploads tabs list files kept in the account's cloud library, and their pin is kept with the account | Pin in the panel, observed again after a reload (TC-029) and on Launcher › Uploads | TC-002, TC-004, TC-008, TC-012 |
| R-002 | The pin is the same icon as Launcher's | The two pins seen side by side in two browser tabs | TC-013 |
| R-019 | Both Uploads tabs read the same files and one pin state | Pin in one tab, open the other tab | TC-025, TC-026, TC-027 |
| R-020 | Built-in items are not stored as the user's files | Launcher › Uploads › Audio tags after pinning built-in items | TC-037 |
| R-022 | The pin is one record shared with Launcher | Pin or unpin in Podcast Studio, open Launcher › Uploads › Audio | TC-031, TC-032, TC-033, TC-039 |
| R-023 | The pin is one record shared with Launcher | Pin or unpin on Launcher, reopen the Podcast Studio panel | TC-034, TC-035, TC-036 |
| R-024 | The pin is saved with the account, not only on the page | Reload, reopen, another project | TC-028, TC-029, TC-030 |
| R-027 | The failed request leaves the saved pin unchanged | Reload after going back online | TC-047, TC-048, TC-049 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Tab=Add Audio Recordings | TC-001, TC-003 |
| R-001 | Tab=Add Audio Uploads | TC-002, TC-004 |
| R-001 | Tab=Music Intro | TC-005, TC-009 |
| R-001 | Tab=Music Outro | TC-006, TC-010 |
| R-001 | Tab=Music Sound Effect | TC-007, TC-011 |
| R-001 | Tab=Music Uploads | TC-008, TC-012 |
| R-001 | View=compact | TC-001, TC-002, TC-005, TC-006, TC-007, TC-008 |
| R-001 | View=See All | TC-003, TC-004, TC-009, TC-010, TC-011, TC-012 |
| R-021 | Entry=welcome screen | TC-045, TC-046 |
| R-027 | Tab kind=own files (Recordings) | TC-047, TC-048 |
| R-027 | Tab kind=built-in (Intro) | TC-049 |
| R-013 | View=compact | TC-022 |
| R-013 | View=See All | TC-023 |

### Combinations
- Setting Tab: Add Audio Recordings, Add Audio Uploads, Music Intro, Music Outro, Music Sound Effect, Music Uploads
- Setting View: compact, See All
- Not combined: entry, tab kind (the welcome-screen entry gets its own UI pass, and the failure rows vary only the two kinds of store)

| Combination | Rows |
|---|---|
| Tab=Add Audio Recordings · View=compact | TC-001 |
| Tab=Add Audio Uploads · View=compact | TC-002 |
| Tab=Music Intro · View=compact | TC-005 |
| Tab=Music Outro · View=compact | TC-006 |
| Tab=Music Sound Effect · View=compact | TC-007 |
| Tab=Music Uploads · View=compact | TC-008 |
| Tab=Add Audio Recordings · View=See All | TC-003 |
| Tab=Add Audio Uploads · View=See All | TC-004 |
| Tab=Music Intro · View=See All | TC-009 |
| Tab=Music Outro · View=See All | TC-010 |
| Tab=Music Sound Effect · View=See All | TC-011 |
| Tab=Music Uploads · View=See All | TC-012 |

### Entry points
- Editor left sidebar › Add Audio panel and Music panel (primary entry): the full table.
- Blank project's welcome screen › 「Add Audio」 (R-021): its own UI pass, TC-045, TC-046 (landing values, hover, pin, unpin, See All, close).
- Launcher › Uploads › Audio: only as the other side of the shared pin (TC-031 – TC-037, TC-039); its own UI belongs to the Launcher Uploads table.
- Projects opened from Audio Editor or Online Voice Recorder: not named by this spec (update-plan › Not added).

### Flow arrows walked by existing rows
- None: a text spec with no drawn flow arrows; the Figma links were not read (no `arrows.json`).

### Build checks
- None: no Testing Request or RD Note exists yet for a build with this feature.

### Domain rules

| Entry | Requirements |
|---|---|
| KP-020 | R-024 (compact, See All and Launcher show the same pin state) |
| KP-031, KP-068 | R-024 (pin checked after reload and reopen) |
| KP-050, KP-056 | R-004 (pinned look matches the pinned value; hover and pinned states visibly different) |
| KP-001, KP-002, KP-003, KP-004, KP-005, KP-006 | n/a (no model, input limit, prompt, number field, stepper or import rule in this change) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (a pin is not an async job with progress, and its failure is specified as silent: R-027) |
| KP-012, KP-013, KP-014, KP-015, KP-016, KP-017 | n/a (no download, export or generated media) |
| KP-018, KP-019, KP-021, KP-022, KP-023 | n/a (no canvas, timeline selection, text box or project hand-over in this change) |
| KP-024, KP-025, KP-026, KP-027, KP-028 | n/a (no multi-step flow, unsaved changes or leave dialog in this change) |
| KP-029 | n/a (preview playback is unchanged, R-026; the spec adds no playback rule) |
| KP-030 | n/a (no template or example) |
| KP-032, KP-033, KP-034, KP-035, KP-036, KP-037 | n/a (no generated result, project save or storage-full path in this change) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (pins cost no credits; the spec names no account-state limit) |
| KP-044, KP-045, KP-046, KP-047, KP-048, KP-049 | n/a (no new entry, menu, route or Agent skill) |
| KP-051, KP-053, KP-058, KP-059 | n/a (no menu, overlay, dropdown or category chip in this change) |
| KP-052 | n/a (layout rules of the panels are unchanged by this spec; narrow windows not named) |
| KP-054, KP-055, KP-057 | n/a (Podcast Studio is not a Light Mode tool page in this spec) |
| KP-060 | n/a (no time display changed) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft; the pin adds no string, R-010) |
| KP-064 | n/a (the table is desktop Chrome; Edge is listed under Not added) |
| KP-066, KP-067 | n/a (no storage-full path) |
| KP-069, KP-070 | n/a (no import orientation or download name) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-027 (the whole draft) |
