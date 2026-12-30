# Support Recent Files in Import Area to All Tools — requirements (web)
Spec: kc-support-recent-files-in-import-area-to-all-tools-20261229-85ff9cd.md (the Knowledge Center text spec
`myedit/features/support-recent-files-in-import-area-to-all-tools.md`, version 85ff9cd2b8fc4cb2bb32dc1c0a8fdfb26f0b333b,
PM Christine Lin, updated 2026-12-02, `ready_for_rd`, Jira ME-1842, MyEdit Cloud P2 S11). Read 2026-12-29.

**The rows wait for the build.** RD has only just started: the test site https://demo.myedit.online has no build with
this feature yet (KC board: planned 2027-01-28 with v6.1). Every row's Precondition starts "The test site runs a build
with this feature (confirmed by QA)"; no row has been run, and no expectation here has been seen on a site.

Tags: [KC:<board>] a section of the spec, copied clause by clause into `specs/2026-12-29/extracted/boards/<board>.md`
(text spec, no OCR); [KC: S10 …] / [KC: S07] the related approved specs read on the Knowledge Center
(`knowledge-center.md`); [KB: KP-…] product domain knowledge; [Req: REQ-…] the request ledger.
Figma (S11 node 6507-20535, Design node 11762-83234) is not read in this run and is not owed: no Design strings,
looks or thumbnail counts are asserted beyond the spec text. MUI is not part of this draft.
Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise; the Mobile rows use a 375 px wide window
(`device-web.ts window 375 812`, Q-11).

## Where Recent shows (11.1)
- R-001 [KC:kc-2-when; KC:kc-1-intro] On a tool's SEO page, a signed-in user who has Uploads or Creations of a media type the tool accepts sees a 「Recent」 row below the import area.
- R-002 [KC:kc-2-when] The same 「Recent」 row appears below the import area of the empty tool page (the tool page before a file is added, [KC: S10 10.1]).
- R-003 [KC:kc-2-when] The same 「Recent」 row appears below the import area of the empty editor state (which editors: Q-1).
- R-004 [KC:kc-2-when] A signed-in user with no files of an accepted media type sees no 「Recent」 row; the page shows 「Try with an example」 with 3 samples, as it does today.
- R-005 [KC:kc-2-when; KB: KP-041] A guest (signed out) sees 「Try with an example」 and no 「Recent」 row.
- R-006 [KC:kc-2-when] In a tool with more than one import area (Character Motion Swap, AI Replace, Image to Video start and end frames), 「Recent」 appears only under the main import area, the one on the SEO page or the empty tool page.
- R-007 [KC:kc-2-when] The other import areas inside such a tool offer only 「Choose from MyEdit」 and show no 「Recent」 row.
- R-046 [KC:kc-1-intro; KC: S10 10.4] "All tools": every tool with an import area gets the Recent row, holding only the media types that tool accepts (S10 tool list; scope Q-7).

## What Recent contains
- R-008 [KC:kc-3-contains] Recent shows at most 5 of the user's files.
- R-009 [KC:kc-3-contains] Uploads and Creations are mixed together in the one row.
- R-010 [KC:kc-3-contains] Files are sorted by last used, newest first (left to right).
- R-011 [KC:kc-3-contains] A file counts as used when it is created: a new creation moves to the first place.
- R-012 [KC:kc-3-contains] A file counts as used when it is uploaded: a newly uploaded file moves to the first place.
- R-013 [KC:kc-3-contains] A file counts as used when it is used in any tool or editor: it moves to the first place.
- R-014 [KC:kc-3-contains; KB: KP-031, KP-068] Last used is saved per account: the same account shows the same order after a reload and in another browser session; another account shows only its own files.
- R-015 [KC:kc-3-contains] Only media types the tool accepts are included (an image-only tool shows no video or audio files).
- R-016 [KC:kc-3-contains] A tool that accepts several types (Agent; also the Image | Video tools of [KC: S10 10.4]) shows all of them mixed in one row.
- R-017 [KC:kc-3-contains] Audio from Uploads includes recordings (the same as the All tag in S10): an audio tool's Recent can show a recording.
- R-018 [KC:kc-3-contains] Creations that are still generating are not shown.
- R-019 [KC:kc-3-contains] Creations that failed are not shown.
- R-020 [KC:kc-3-contains] A creation enters Recent once it finishes generating.
- R-021 [KC:kc-3-contains] When a file is deleted, it leaves Recent right away (on a page already open: Q-2).
- R-022 [KC:kc-3-contains] Recent thumbnails show no tool tag.
- R-023 [KC:kc-3-contains; KC:kc-1-intro] Only samples carry a label.
- R-045 [KB: KP-013, KP-069] An image whose stored orientation differs from its display orientation (EXIF) shows upright in Recent and loads upright into the tool.

## Samples fill open slots
- R-024 [KC:kc-4-samples] When the user has fewer than 5 files, samples fill the open slots after the user's files (2 files + 3 samples and 4 files + 1 sample follow from this rule and R-025).
- R-025 [KC:kc-4-samples; KC:kc-1-intro] There are at most 3 samples, and each is labelled 「Sample」.
- R-026 [KC:kc-4-samples] 1 file: 1 file + 3 samples.
- R-027 [KC:kc-4-samples] 3 files: 3 files + 2 samples.
- R-028 [KC:kc-4-samples] 5 files (or more): 5 files + 0 samples.

## Clicking and See all
- R-029 [KC:kc-5-click; KB: KP-034, KP-044] Clicking a Recent file loads that file into the tool exactly as an upload would, with the same next step.
- R-030 [KC:kc-5-click; KB: KP-002, KP-006] Clicking a Recent file runs the same validation as an upload: a file that breaks the tool's limits shows the same existing error as uploading that file from the device, and is not left processing.
- R-031 [KC:kc-5-click] Clicking a Recent file updates its last-used time (it moves to the first place).
- R-032 [KC:kc-5-click] Clicking a sample works the same way it does today.
- R-033 [KC:kc-5-click; KC:kc-7-related] Creations that need an upgrade (watermark on the user's current plan, S07 definition) still appear in Recent.
- R-034 [KC:kc-5-click; KC: S07] Clicking such a creation opens the S07 upgrade window 「Upgrade to use this creation」, and the file is not loaded into the tool (the same as Use in the S10 popup).
- R-035 [KC:kc-5-click] The 「Recent」 title lines up with the first thumbnail, and 「See all」 lines up with the last one.
- R-036 [KC:kc-5-click; KC:kc-1-intro] 「See all」 opens the 「Choose from MyEdit」 popup, which has Uploads and Creations.
- R-037 [KC:kc-5-click; KC: S10 10.2] The popup opened by 「See all」 shows only the media types the tool accepts.
- R-038 [KC:kc-5-click; KB: KP-052] On narrow screens, samples are dropped first and then files, so the row stays on one line.
- R-044 [KC:kc-7-related] Using a file in the 「Choose from MyEdit」 popup also updates its last-used time.

## Mobile
- R-039 [KC:kc-6-mobile] On mobile, 「Recent」 sits on the tool's SEO page, under the 「Choose a file」 and 「Choose from MyEdit」 buttons, on one line.
- R-040 [KC:kc-6-mobile] On mobile, files come first, and samples are dropped first when space runs out.
- R-041 [KC:kc-6-mobile] On mobile, the number of thumbnails can differ from desktop; the UI designer decides it (for example, 4 on a 375 px wide screen). The Design is not read here: the row records the count (Q-6).
- R-042 [KC:kc-6-mobile] On mobile, 「See all」 opens 「Choose from MyEdit」 full screen.
- R-043 [KC:kc-6-mobile] On mobile, users with no files see today's mobile page.

## Open questions
- Q-1 「The empty editor state」 is not named: S10 says Photo Editor, Create from Scratch and Video Editor use their own Uploads / Creations panels inside the editor. Which editors show an import area with Recent before a file is added? Ask PM. Assumption: the Photo Editor opened with no file shows Recent below its import area. Affects R-003, TC-003.
- Q-2 「It leaves Recent right away」: does a tool page that is already open remove the deleted file without a reload, or only the next time the page loads? Ask PM / RD. Assumption: gone on the next load; the row records what an open page does without a reload. Affects R-021, TC-023.
- Q-3 Which samples fill the open slots and in what order (with 1 or 2 open slots, which ones are shown)? Ask PM. Assumption: the tool's existing 「Try with an example」 samples, in today's order, the first ones first. Affects R-024, R-025, TC-028, TC-025.
- Q-4 Closing the 「Upgrade to use this creation」 window from Recent: where does the user land? Ask PM. Assumption: the same page, nothing loaded, Recent unchanged. Affects R-034, TC-038.
- Q-5 Does clicking a creation that needs an upgrade update its last-used time, though it is not loaded? Ask PM. Assumption: no, its place in Recent stays. Affects R-031, R-034, TC-038.
- Q-6 Thumbnail counts: how many thumbnails show on mobile at 375 px and other widths, and at which desktop window widths samples and then files are dropped? Ask Design (UI owner Mini); the Figma was not read in this run. Assumption: only the drop order is asserted; counts are recorded for Design. Affects R-038, R-041, TC-045, TC-055.
- Q-7 "All tools": is the S10 tool list (10.4) the list of tools that get Recent, and does it include Use Case pages and tools whose SEO page has no import area? Ask PM. Assumption: every tool in S10 10.4 with an import area on its SEO page. Affects R-046, TC-050, TC-051, TC-052, TC-053.
- Q-8 When the Recent row shows, is the 「Try with an example」 row gone (replaced by Recent with samples in open slots)? The spec says new users "still" see it and users with no files see it "instead". Ask PM. Assumption: yes, it is replaced. Affects R-001, R-004, TC-007.
- Q-9 In a tool with several import areas whose main area takes one media type (Character Motion Swap: character photo), does Recent hold only that area's type or every type the tool accepts? Ask PM. Assumption: only the main import area's type. Affects R-006, R-015, TC-047.
- Q-10 Are Uploads that are still uploading or processing left out of Recent, as S10 says for the popup? This spec names only generating and failed creations. Ask PM. Assumption: they are left out. Affects R-018, TC-058.
- Q-11 The Mobile rows run in desktop Chrome with a 375 px wide window. Is that enough, or must they also run on a phone browser? Ask QA. Assumption: the narrow Chrome window. Affects R-039 – R-043, TC-054.

## Added 2026-12-29 — coverage passes and standing inputs

### Job states

| Job | Start | Success | Failure | Blocked by plan | Leave and return |
|---|---|---|---|---|---|
| Load a Recent file into the tool | TC-030 | TC-030, TC-031 | TC-032 | TC-037 | n/a (spec silent: the tool's own upload rules apply) |
| Creation generating, then entering Recent | TC-021 | TC-021 | TC-022 | n/a (no plan rule for entering Recent) | n/a (spec silent) |

### Error classes

| Job | Error classes |
|---|---|
| Load a Recent file into the tool | n/a (the spec names no error classes: the tool's own upload errors apply, checked in TC-032) |
| Creation generating, then entering Recent | n/a (the spec names no error classes: failed creations are only left out, TC-022) |

### Exit × stage

| Stage | Close (X) | Upgrade now | Use |
|---|---|---|---|
| Upgrade window opened from Recent | TC-038 | n/a (S07 rule, the subscription window is not part of this spec) | n/a (the window has no Use) |
| Choose from MyEdit popup opened by See all | n/a (S10 popup exits, its own table) | n/a (S10 popup) | TC-044 |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | Which files count as "Uploads or Creations of an accepted type" | The account's Uploads and Creations pages compared with the row | TC-001 |
| R-002 | The same file set on the empty tool page | Same comparison | TC-002 |
| R-003 | The same file set in the empty editor state | Same comparison | TC-003 |
| R-009 | Uploads and Creations merged into one list | Files from both pages seen in the one row | TC-009 |
| R-010 | Last-used time is not shown | The order after known uses | TC-010 |
| R-012 | Uploading sets last used | Upload, then reopen the SEO page | TC-012 |
| R-014 | Last used is stored per account, not per browser | Reload, a second browser session, a second account | TC-015, TC-016 |
| R-017 | Recordings are part of Uploads audio | A recording seen in an audio tool's row | TC-020 |
| R-029 | The file is the cloud file, not a new copy | The loaded file matches the clicked thumbnail | TC-030 |
| R-030 | Same validation as an upload | Same error as uploading the same file | TC-032 |
| R-034 | The file is not loaded | The import area stays empty after the window | TC-037, TC-038 |
| R-036 | The popup holds Uploads and Creations | Both sides seen in the popup | TC-041 |
| R-044 | Use in the popup sets last used | Reopen the page after Use | TC-044 |
| R-046 | Each tool's accepted media types | The tool sweep rows | TC-050, TC-051, TC-052, TC-053 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Image-only tool (Image Enhancer) | TC-001 |
| R-001 | Every tool group of S10 10.4 | TC-050, TC-051, TC-052, TC-053 |
| R-004 | No files at all | TC-004 |
| R-004 | Files only of types the tool does not accept | TC-005 |
| R-006 | Character Motion Swap | TC-047 |
| R-006 | AI Replace | TC-048 |
| R-006 | Image to Video start and end frames | TC-049 |
| R-015 | Image-only tool | TC-017 |
| R-015 | Video-only tools | TC-051 |
| R-015 | Audio-only tools | TC-052 |
| R-016 | Agent (Image, Video, Audio) | TC-018 |
| R-016 | Image and Video tool (AI Video Generator) | TC-019 |
| R-024 | 1 file | TC-025 |
| R-024 | 2 files | TC-026 |
| R-024 | 3 files | TC-027 |
| R-024 | 4 files | TC-028 |
| R-024 | 5 files | TC-029 |
| R-024 | 6 or more files | TC-008 |
| R-029 | From the SEO page | TC-030 |
| R-029 | From the empty tool page | TC-031 |
| R-035 | 5 files | TC-039 |
| R-035 | Files and samples | TC-040 |
| R-037 | Single-type tool | TC-042 |
| R-037 | Agent | TC-043 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-002, KP-006 | R-030 |
| KP-013, KP-069 | R-045 |
| KP-031, KP-068 | R-014 |
| KP-034 | R-029 |
| KP-041 | R-005 |
| KP-044 | R-029 (a Recent file leads into the tool's own next step) |
| KP-052 | R-038 |
| KP-001, KP-003, KP-004, KP-005 | n/a (no model, prompt, numeric field or stepper in this feature) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (no job of this feature; loading a file follows the tool's own upload, R-029 / R-030) |
| KP-012, KP-014, KP-015, KP-016, KP-017, KP-070 | n/a (no result or download in this feature) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 | n/a (no canvas, timeline or editor object in this feature) |
| KP-024, KP-025, KP-026, KP-027, KP-028, KP-030 | n/a (the Recent row holds no input to keep or discard; the sample click follows today's rule, R-032) |
| KP-029 | n/a (no playback in the row) |
| KP-032, KP-033, KP-035, KP-036, KP-037 | n/a (library status, saving and projects are other features; R-018 – R-020 hold this feature's status rule) |
| KP-039, KP-040, KP-043, KP-042 | n/a (no credits or trial in this feature) |
| KP-045, KP-046, KP-047, KP-049, KP-051 | n/a (no menu, route or Agent request in this feature) |
| KP-048 | n/a (no Open in Editor in this feature) |
| KP-050, KP-053, KP-056 | n/a (the spec draws no control states or overlays; Figma not read) |
| KP-054, KP-055, KP-057 | n/a (colours and Light Mode come from the Design, not read in this run) |
| KP-058, KP-059 | n/a (no dropdown or category chips in the row) |
| KP-060 | n/a (no timecode in the row) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft) |
| KP-064 | n/a (desktop Chrome only) |
| KP-066, KP-067 | n/a (no storage-full rule in this feature) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | This draft: every requirement above (R-001 – R-046); rows wait for the build; Figma and MUI left out |
