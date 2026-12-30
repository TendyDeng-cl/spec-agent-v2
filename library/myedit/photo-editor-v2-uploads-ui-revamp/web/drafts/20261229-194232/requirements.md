# Photo Editor V2: 'Uploads' UI Revamp — requirements (web)
Spec: kc-photo-editor-v2-uploads-ui-revamp-20261229-8e58c5c.md (the Knowledge Center spec
`myedit/features/photo-editor-v2-uploads-ui-revamp.md`, version 8e58c5c, PM Christine Lin, updated 2026-12-18,
`ready_for_rd`, Jira ME-1841; read 2026-12-29), with its answered question #06404ce635d5 and the Knowledge Center
sources in `knowledge-center.md` (standing input 7).

**The rows wait for the build.** RD has only just started (Alpha 2027-01-12, release planned with v6.1 on 2027-01-28
per the Knowledge Center). The test site, https://demo.myedit.online, has no build with this feature yet, so no row can
run until QA confirms one: every row's Precondition starts 「The test site runs a build with this feature (confirmed by
QA)」.

Text spec only: the spec's Figma links (Photo Editor V2 node 5236-3199, Cloud P2 S08 6507-12672, S00 index) are not read
in this draft and not owed by it, so there is no board, arrow or control inventory (reading steps 2–4, 7, 8 and 10 and
passes 1 and 11 do not apply); on-screen strings come word for word from the spec text. MUI is not part of this draft.
Platform: web, desktop Chrome at 1440 × 900 (product profile), signed in on demo unless a row says otherwise.

Tags: [Spec: <heading> <item>] the spec; [KC#<id>] an answered Knowledge Center question; [KC: launcher-uploads] the
approved Launcher Uploads spec, which this spec says shares 「Pins, sorting, delete confirmation and empty-state text」
and the upload limits; [KC: change log] the spec's change log; [KB: KP-…] product knowledge (standing input 6);
[Req: REQ-…] the request ledger. 「Today's」 in the spec means the site's behaviour before this feature; the rows compare
with that build where the spec gives no value (Q-9).

## Left rail (8.1)
- R-001 [Spec: Left Rail 1; Req: REQ-001] The left rail lists, top to bottom, 「Uploads」, 「Creations」, 「AI Generate」, 「Text」, 「Elements」, 「Stock」, 「Background」, and 「Projects」 sits at the very bottom.
- R-002 [Spec: Left Rail 3] The editor opens on the 「Uploads」 panel.
- R-003 [Spec: Left Rail 2] The old 「Photos」 rail item is renamed 「Stock」 (no 「Photos」 item).
- R-004 [Spec: Left Rail 2] 「My Projects」 is renamed 「Projects」 (no 「My Projects」 item).

## Editor navigation (8.1)
- R-005 [Spec: Editor Navigation 1, 4] The editor has no Back button, in every project type (Q-8), design projects included (Q-1).
- R-006 [Spec: Editor Navigation 2] A project opened from the Launcher always opens in a new browser tab, and the Launcher tab stays open.
- R-007 [Spec: Editor Navigation 3] Clicking the MyEdit logo returns to the Launcher (which tab: Q-2).

## Panel top controls (8.2)
- R-008 [Spec: Top Controls 1] The top of the panel has, in order, 「Upload your photo」, a search field with the placeholder 「Search uploads」, and a sort button.
- R-009 [Spec: Top Controls 2] The panel lists images only: video and audio files of the account's Launcher page are not listed.
- R-010 [Spec: Top Controls 3] A photo chosen with 「Upload your photo」 is saved to the account (listed in the panel and on the Launcher page) and added to the canvas at the same time, with no further click.
- R-011 [Spec: Drag-and-Drop 3 「the same as Upload your photo」] 「Upload your photo」 takes several images at once, each listed and added to the canvas.

## Drag-and-drop (PM confirmed 2026-12-18; the design does not draw it)
- R-012 [Spec: Drag-and-Drop 1] While one or more files are dragged over the left panel area, the panel shows an overlay with 「Drop files here to upload」.
- R-013 [Spec: Drag-and-Drop 1] With another panel open (for example 「Text」), dragging files over the left panel switches it to 「Uploads」.
- R-014 [Spec: Drag-and-Drop 1] Files dropped on the canvas or anywhere outside the left panel are not saved to the account.
- R-015 [Spec: Drag-and-Drop 2] After a drop on the left panel each image is saved to the account (listed) and added to the canvas.
- R-016 [Spec: Drag-and-Drop 3; KC: launcher-uploads 加檔 5] At most 20 files go in at a time, by drop or by 「Upload your photo」: 20 all go in; with more, only the first 20 go in, the rest are skipped and an error dialog shows, the same as the Launcher page's.
- R-017 [Spec: Drag-and-Drop 3] Today's format, size and storage checks apply to a drop and to 「Upload your photo」: a file over today's size limit gets today's size error and is not listed or added; with storage full, today's storage-full dialog shows.
- R-018 [Spec: Drag-and-Drop 3] In a drop, files that are not images are skipped with today's error dialog, and the other files continue.

## Sorting
- R-019 [Spec: Sorting 1] The sort menu offers, in order, 「Uploaded (New-Old)」 (the default), 「Uploaded (Old-New)」, 「Alphabetical (A-Z)」 and 「Alphabetical (Z-A)」.
- R-020 [Spec: Sorting 1] Each option orders the list by its label: New-Old newest first, Old-New oldest first, A-Z by file name ascending, Z-A by file name descending.
- R-021 [Spec: Sorting 2] The browser remembers the chosen option: it is still chosen after a reload and in another new project.
- R-022 [KC: launcher-uploads 排序; Spec: Related Specs 「sorting … shared」] Pinned and other files are each sorted on their own by the chosen option.
- R-023 [Spec: Sorting 2 「the same way as the Launcher Uploads page」] The remembered option is the one the Launcher Uploads page uses too (Q-3; assumption).

## Pinned row and More info card
- R-024 [Spec: Pinned Row 1] Pinned files come first in their own row or rows, followed by a thin divider, and the other files start on a new row.
- R-025 [Spec: Pinned Row 2] Hovering a thumbnail shows 「More」 and 「Pin」 at its top-right, 「More」 to the left of 「Pin」.
- R-026 [Spec: Pinned Row 3] 「Pin」 pins an unpinned file and unpins a pinned one.
- R-027 [Spec: Pinned Row 3] Pins are the same as the Launcher Uploads page's: a change in one place shows in the other, both ways.
- R-028 [Spec: Pinned Row 4] 「More」 opens an info card with the file name, the date and time it was uploaded, the resolution, and 「Download」 and 「Delete」 buttons.
- R-029 [Spec: Pinned Row 4; KC#06404ce635d5] The file name and time show at once; the resolution shows once the original image has loaded.
- R-030 [Spec: Pinned Row 4] 「Download」 downloads the file (its name and format: Q-4).
- R-031 [Spec: Pinned Row 5] 「Delete」 shows the same delete confirmation dialog as the Launcher Uploads page; cancelling keeps the file, confirming removes it.
- R-032 [Spec: Pinned Row 6] No file names show under the thumbnails.

## Search and empty state
- R-033 [Spec: Search 1] Search filters the list by file name.
- R-034 [Spec: Search 2] With no match the panel shows 「No results found.」 with the hint 「Please try a different search.」 and does not repeat the search text.
- R-035 [Spec: Search 3] With no image in the account the panel shows only 「You don't have any image uploads yet」, with no call-to-action button and not the Figma 「No uploads yet」.
- R-036 [KC: change log, Design 2026-12-28] The empty-state text is in regular font weight.
- R-037 [KC: launcher-uploads 頁內搜尋 (#7d471a2f70ff)] Search also finds files the panel has not loaded by scrolling yet (Q-5; assumption).

## Adding to the canvas
- R-038 [Spec: Adding 1] Clicking a thumbnail adds it to the canvas, as today's Photos panel does.
- R-039 [Spec: Adding 1] Dragging a thumbnail onto the canvas adds it, as today's Photos panel does.
- R-040 [Spec: Adding 2] A file still on its way in shows today's processing UI.

## Product rules (standing input 6) and open points
- R-041 [KB: KP-031, KP-068] After a reload, a newly added file is still listed, a deleted file stays gone and a pin stays.
- R-042 [KB: KP-013, KP-069] A photo with an EXIF Orientation tag shows upright in its thumbnail and on the canvas.
- R-043 [KB: KP-012, KP-014, KP-070] The downloaded file shows the same image as the thumbnail, and its extension matches its real format.
- R-044 [KB: KP-034] The info card's name, time and resolution belong to the hovered file.
- R-045 [KB: KP-050, KP-056] The Pin control's look matches the file's pinned state, and hover visibly reveals the controls.
- R-046 [KB: KP-051, KP-053, KP-058] The sort menu opens beside its button without covering it and shows all four options; the sort menu and an info card are never open together.
- R-047 [KB: KP-002, KP-006] A file refused by a check gets a message and never stays in a processing state.
- R-048 [KB: KP-007, KP-008] Progress shown for a file on its way in starts at 0, never goes back and ends.
- R-049 [KB: KP-036, KP-067] With storage full, a dropped or chosen photo is not added to the account (checked after a reload); the precondition is recorded and never created by filling the account.
- R-050 [Q-6] What a signed-out user sees in the rail and the panel is not stated; the row records it.
- R-051 [Q-7] What happens to a file still on its way in when the user clicks the MyEdit logo is not stated; the row records it.

## Open questions
- Q-1 [R-005; PM] Spec note 8.1 (4) says this spec does not change the Redirect spec's Back rule for design projects (Back returns to the Launcher's AI Image page), and in the same note that with Cloud P2 the editor no longer has a Back button. Does a design project (an earlier AI Magic Designer project) opened in Photo Editor V2 still show that Back button? Assumption: no Back button (TC-006).
- Q-2 [R-007; PM] The MyEdit logo 「returns to the Launcher」, while projects open in a new tab so the Launcher tab stays open. Does the logo load the Launcher in the project's tab, or bring the existing Launcher tab to the front? The row records the outcome (TC-007).
- Q-3 [R-023; PM] The browser remembers the sort option 「the same way as the Launcher Uploads page」. Is it one remembered option shared by the Launcher page and the editor panel, or one per place? Assumption: shared (TC-034).
- Q-4 [R-030; PM] 「Download」 in the info card: is the downloaded file the original as uploaded (same name and format)? The spec does not say. The row checks the image and the extension and records name and format (TC-043).
- Q-5 [R-037; PM] Does search reach files the panel has not loaded by scrolling yet, as on the Launcher page (#7d471a2f70ff)? The spec lists search as neither shared nor different. Assumption: yes (TC-051).
- Q-6 [R-050; PM] Today the Uploads panel shows only when signed in (a code-derived Knowledge Center page). The spec puts Uploads first and opens the editor on it without saying what a signed-out user gets. What should a signed-out user see? The row records it (TC-058).
- Q-7 [R-051; PM] The Launcher page asks 「Leave this page?」 when leaving during an upload; this spec says nothing for the editor. What should happen to a file still on its way in when the user clicks the MyEdit logo? The row records it (TC-059).
- Q-8 [R-005; PM or RD] 「This applies to all project types」: which project types does Photo Editor V2 open? The rows cover a new project, an existing one and an earlier design project (TC-003, TC-004, TC-006); a type left out gets its own row once named.
- Q-9 [R-017, R-018, R-040; RD or QA] The spec keeps 「today's」 format and size checks, error dialogs, storage-full dialog and processing UI without giving the values or wording. Which formats and size limit does Photo Editor V2 upload accept today, and what do the dialogs say? Until answered the rows compare with the build before this feature (TC-015, TC-024, TC-025, TC-026, TC-056).

## Added 2026-12-29 — coverage passes and standing inputs

### Job states

| Job | On its way in | Done | Refused | Partly refused | Leave while running |
|---|---|---|---|---|---|
| Upload your photo | TC-056 | TC-010, TC-012 | TC-015 | TC-014 | TC-059 |
| Drop on the left panel | TC-056 | TC-017, TC-022 | TC-025 | TC-023, TC-024 | n/a (the leave is asked once, by button, TC-059: Q-7) |

### Error classes

| Job | Over 20 files | Not an image | Over the size limit | Storage full |
|---|---|---|---|---|
| Upload your photo | TC-014 | n/a (the spec states the non-image rule for a drop only) | TC-015 | TC-026 |
| Drop on the left panel | TC-023 | TC-024 | TC-025 | TC-026 |

### Exit × stage

| Exit | Nothing on its way in | A file on its way in |
|---|---|---|
| MyEdit logo | TC-007 | TC-059 |
| Back button | n/a (the editor has none, R-005: TC-003) | n/a (the editor has none, R-005) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | None: 「Uploads」 is a rail label here | The rail read on screen | TC-001 |
| R-002 | None: 「Uploads」 is the panel's label | The open panel on arrival | TC-002, TC-060, TC-061 |
| R-008 | None: 「Upload your photo」 and 「Search uploads」 are labels | The top controls read on screen | TC-008 |
| R-011 | Each of several chosen photos is saved, not only the first | All three listed and placed | TC-012 |
| R-012 | None: the overlay is on screen | The overlay while files are held | TC-016 |
| R-013 | None: the panel switch is on screen | The open panel while files are held | TC-018, TC-019 |
| R-017 | A refused file is not stored; the storage check runs before saving | The panel list after the error, and after a reload when storage is full | TC-015, TC-025, TC-026 |
| R-019 | None: the options are on screen | The sort menu read on screen | TC-027 |
| R-022 | Pinned and other files are sorted as two groups | Both groups' order under each option | TC-033 |
| R-023 | One option kept for both places | The Launcher page's option after a change in the editor | TC-034 |
| R-028 | The upload time shown is the file's real one | The time noted at upload against the card | TC-041 |
| R-031 | Confirming removes the file from the account, not only from the panel | The panel after a reload and the Launcher page | TC-046 |
| R-035 | The account holds no image at all | An account with no files, and one with only video or audio | TC-052, TC-053 |
| R-009 | Video and audio files exist in the account but are left out | Files noted on the Launcher page, missing from the panel | TC-009, TC-053 |
| R-010 | The photo is saved to the account, not only placed on the canvas | The panel after a reload and the Launcher page | TC-011 |
| R-014 | A drop outside the panel saves nothing | The panel list after a reload | TC-020, TC-021 |
| R-015 | Each dropped image is saved to the account | The panel list after the drop | TC-017 |
| R-016 | Files after the 20th are skipped, not queued | The count listed after 21 | TC-014, TC-023 |
| R-021 | The option is kept in the browser | The option after a reload and in a new project | TC-032 |
| R-027 | Pins are one shared record with the Launcher page | The other page after a change on each side | TC-039, TC-040 |
| R-029 | The resolution waits for the original image | Recording from the click to the resolution, slow network | TC-042 |
| R-037 | Search reaches files not yet loaded | Searching for the oldest file before scrolling | TC-051 |
| R-041 | Changes are really saved | The panel and the Launcher page after a reload | TC-011, TC-036, TC-046 |
| R-049 | A refused photo is not stored anyway | The panel after a reload | TC-026 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | New project | TC-003 |
| R-005 | Existing project from Launcher › Projects | TC-004 |
| R-005 | Earlier design project (Q-1) | TC-006 |
| R-013 | 「Text」 open | TC-018 |
| R-013 | 「Creations」, 「AI Generate」, 「Elements」, 「Stock」, 「Background」, 「Projects」 open | TC-019 |
| R-014 | Dropped on the canvas | TC-020 |
| R-014 | Dropped on the top bar | TC-021 |
| R-016 | Upload your photo: 20 and 21 files | TC-013, TC-014 |
| R-016 | Drop: 20 and 21 files | TC-022, TC-023 |
| R-017 | Upload your photo | TC-015 |
| R-017 | Drop | TC-025 |
| R-020 | Uploaded (New-Old) | TC-028 |
| R-020 | Uploaded (Old-New) | TC-029 |
| R-020 | Alphabetical (A-Z) | TC-030 |
| R-020 | Alphabetical (Z-A) | TC-031 |
| R-022 | Each of the four options with pinned files | TC-033 |
| R-024 | One pinned row | TC-036 |
| R-024 | More than one pinned row | TC-037 |
| R-027 | Editor → Launcher | TC-039 |
| R-027 | Launcher → editor | TC-040 |
| R-035 | No uploads at all | TC-052 |
| R-035 | Only video or audio uploads | TC-053 |

### Entry points
- primary: Launcher › start a new Photo Editor V2 project (opens in a new tab) [Spec: Editor Navigation 2] → every Section above.
- Launcher › 「Projects」 › an existing Photo Editor V2 project [Spec: Editor Navigation 2] → Section 「Entry › Launcher › Projects」 (TC-061; landing and new tab also TC-004).
- The Photo Editor landing page's call-to-action (site top menu) [knowledge-center.md, code-derived page's live pages] → Section 「Entry › Photo Editor landing page」 (TC-060).
- `entry-points.ts` not run: `library/myedit/product.json` has no toolbar sheet (`entry_points`).

### Domain rules
| Entry | Requirements |
|---|---|
| KP-002, KP-006 | R-047 |
| KP-007, KP-008 | R-048 |
| KP-012, KP-014, KP-070 | R-043 |
| KP-013, KP-069 | R-042 |
| KP-031, KP-068 | R-041 |
| KP-034 | R-044 |
| KP-036, KP-067 | R-049 |
| KP-050, KP-056 | R-045 |
| KP-051, KP-053, KP-058 | R-046 |
| KP-044 | R-002 (each entry lands on Uploads: TC-002, TC-060, TC-061) |
| KP-001, KP-003 | n/a (no model or prompt) |
| KP-004, KP-005 | n/a (no numeric field or stepper) |
| KP-009, KP-010 | n/a (no cancel control or job failure the spec states; leaving during an upload is Q-7) |
| KP-011 | n/a (no job runs on a file in use) |
| KP-015, KP-016 | n/a (no audio or duration) |
| KP-017 | n/a (one download of an unchanged file; R-043) |
| KP-018, KP-019, KP-020, KP-021 | n/a (canvas object editing is not part of this spec) |
| KP-022, KP-035 | n/a (projects open as today; this spec changes no project contents) |
| KP-023 | n/a (no timeline) |
| KP-024 | n/a (one panel, no steps) |
| KP-025, KP-026, KP-027 | n/a (the spec states no leave dialog for the editor; Q-7) |
| KP-028 | n/a (desktop only, no layout switch in the spec) |
| KP-029 | n/a (no playback) |
| KP-030 | n/a (no template pick) |
| KP-032 | n/a (no status list; a file on its way in is R-040) |
| KP-033 | n/a (no manual save) |
| KP-037 | n/a (no model name) |
| KP-039, KP-040, KP-043 | n/a (no credits) |
| KP-041 | n/a (the spec limits nothing by sign-in; the signed-out view is Q-6, TC-058) |
| KP-042 | n/a (no trial) |
| KP-045 | n/a (the renames are rail names; the Launcher's names belong to their own specs) |
| KP-046 | n/a (no restricted route) |
| KP-047 | n/a (no nested submenu) |
| KP-048 | n/a (no Open in Editor) |
| KP-049 | n/a (not a MyEdit Agent skill) |
| KP-052 | n/a (desktop 1440 × 900 only in this draft) |
| KP-054, KP-055, KP-057 | n/a (the spec does not make the editor a Light Mode page) |
| KP-059 | n/a (no category chips) |
| KP-060 | n/a (no time codes) |
| KP-061, KP-062, KP-063 | n/a (MUI not part of this draft) |
| KP-064 | n/a (Chrome only, run-web.md) |
| KP-066 | n/a (no project is produced) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: an existing editor's panel) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-051 (this draft) |
