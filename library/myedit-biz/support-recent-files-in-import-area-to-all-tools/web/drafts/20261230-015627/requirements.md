# Support Recent Files in Import Area to All Tools — requirements (web)
Spec: kc-support-recent-files-in-import-area-to-all-tools-20261230-69f87c1.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/support-recent-files-in-import-area-to-all-tools.md`, PM Christine Lin, ready_for_rd, updated
2026-12-02, Jira MB-483, version 69f87c1e38dbba900024c266d9bf77776c5376c2; read 2026-12-30 with get_document on
cl-knowledge-center-myedit-biz). Text spec set `specs/2026-12-30`, no PDF; board `kc-spec`.

**The rows wait for the build.** RD has only just started (2026-12-30) and the test site
(https://business-demo.myedit.online) has no build with this feature yet (KC: not live, planned for v2.1 on 2027-01-28).
Every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」: no row runs until
QA confirms such a build is deployed.

Tags: [KC §<section>-<item>] a line of the KC spec (board `kc-spec`; sections: Intro, Diff = Different from MyEdit,
11.1 = When Recent Shows, Contains = What Recent Contains, Samples, Click = Clicking and See all, Related = Related
Specs); [Req: REQ-…] the request ledger.
Source order: the Design (B11, Mini) is pending, due 2027-01-05, and the spec's Figma links were not read in this run
(not owed by it), so every row is PM-only (Notes 「PM-only: no Design frame yet」, coverage pass 7) and quotes only the
words the KC spec uses (Q-1). Related specs B10 (Choose from Cloud) and B04 (upgrade window) are named for context; their
own rules belong to their own tables.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. MUI: not part of this draft
(REQ-002).
Fixture roles (no addresses written here; mapped to the test accounts in `web/fixtures.md` before the first run):
account **R** has 6 or more image files and at least 2 videos in Uploads and Creations, with a known last-used order;
account **E** starts with no Uploads or Creations and gains image files row by row; account **W** has a creation that
needs an upgrade on its current plan. Image tool with samples: Background Removal; tool without samples: Image Resizer
(both chosen from the KC code-derived rule `derived-file-select-dialog`, confirm on the build).

## When Recent shows
- R-001 [KC §Intro; §11.1-1] On a tool's page, a signed-in user who has Uploads or Creations of a media type the tool accepts sees a row titled 「Recent」 below the import area (primary entry).
- R-002 [KC §Diff-1; §11.1-1] In the Launcher file-select popup, the Recent row appears below the popup's two buttons.
- R-003 [KC §11.1-1] In the empty editor state, the Recent row appears below the import area (Q-2).
- R-004 [KC §Intro; §11.1-2a] When the user has no files of an accepted type, no Recent row appears; the page shows 「Try with an example」 with today's samples instead.
- R-005 [KC §11.1-2b] In a tool without samples, a user with no files of an accepted type sees nothing extra: neither a Recent row nor 「Try with an example」.
- R-006 [KC §11.1-2c] A user who is not signed in sees only 「Try with an example」, no Recent row.
- R-007 [KC §11.1-3] In a tool with more than one import area (AI Replace, Image to Video), Recent appears only under the main import area: the one on the tool page, the empty tool page or the Launcher file-select popup.
- R-008 [KC §11.1-3] The other import areas inside such a tool (AI Replace's other area, Image to Video start and end frames) offer only Choose from Cloud and show no Recent row.
- R-009 [KC §Diff-3; §11.1-4] AI Try On, AI Virtual Model and Product Video (several upload boxes side by side on the first screen) show no Recent row; each box offers Choose from Cloud only (Q-10).
- R-010 [KC §Diff-4] Below 1200 px window width the page shows today's small-screen mask instead of the import area and Recent; at 1200 px it does not (Q-4).
- R-011 [KC §Diff-4] On phones and tablets the small-screen mask is shown: there is no mobile version of Recent.

## What Recent contains
- R-012 [KC §Contains-1a] Recent shows at most 5 of the user's files, Uploads and Creations mixed together in one row.
- R-013 [KC §Contains-1b] Recent files are sorted by last used, newest first.
- R-014 [KC §Contains-1c] A file the user has just added from the device counts as used: it is first in Recent.
- R-015 [KC §Contains-1c] A file just created by a tool counts as used: it is first in Recent once it exists.
- R-016 [KC §Contains-1c] A file used in any tool counts as used: it becomes first in Recent.
- R-017 [KC §Contains-1c] A file used in an editor counts as used: it becomes first in Recent.
- R-018 [KC §Contains-1d] Last used is saved per account: the same account shows the same order in another browser session, and another account's Recent is not affected.
- R-019 [KC §Contains-2] Only media types the tool accepts are included: a tool that accepts only images lists no videos, and a tool that accepts only videos lists no images.
- R-020 [KC §Contains-2] A tool that accepts several types (Agent) shows all of them mixed in one row (Q-9).
- R-021 [KC §Contains-3] A creation that is still generating is not shown in Recent.
- R-022 [KC §Contains-3] A creation whose generation failed is not shown in Recent.
- R-023 [KC §Contains-3] A creation enters Recent once it finishes generating.
- R-024 [KC §Contains-4] When a file is deleted, it leaves Recent right away (Q-3).
- R-025 [KC §Contains-5] Recent thumbnails of the user's files show no tool tag; only samples carry a label.

## Samples fill open slots
- R-026 [KC §Intro; §Samples-1] When the user has fewer than 5 files, samples fill the open slots after the user's files; there are at most 3 samples, and each is labelled 「Sample」 (Q-7).
- R-027 [KC §Samples-1; §Samples-2] The row holds: 1 file + 3 samples, 2 files + 3 samples (also in the Launcher file-select popup, 11.1-b), 3 files + 2 samples, 4 files + 1 sample, 5 files + 0 samples.
- R-028 [KC §Samples-3] A tool without samples shows only the user's files, with no sample slots.

## Clicking and See all
- R-029 [KC §Click-1a] Clicking a Recent file loads it into the tool exactly as an upload of the same file would: same validation, same next step.
- R-030 [KC §Click-1a] A file the tool's upload validation rejects is rejected the same way when clicked in Recent (Q-11).
- R-031 [KC §Click-1b] Clicking a Recent file updates its last-used time: it is first in Recent afterwards.
- R-032 [KC §Click-2] Clicking a sample works the same way it does today (as clicking the same sample under 「Try with an example」).
- R-033 [KC §Click-3] A creation that needs an upgrade (watermarked on the user's current plan, B04 definition) still appears in Recent (Q-8).
- R-034 [KC §Click-3] Clicking a creation that needs an upgrade opens the upgrade window 「Upgrade to use this creation」, and the file is not loaded into the tool (Q-6).
- R-035 [KC §Click-4a] The 「Recent」 title lines up with the first thumbnail, and 「See all」 lines up with the last one.
- R-036 [KC §Intro; §Diff-2; §Click-4b] 「See all」 opens the 「Choose from Cloud」 popup.
- R-037 [KC §Click-4b] The Choose from Cloud popup opened by See all shows only the media types the tool accepts.
- R-038 [KC §Click-5] On narrow windows, samples are dropped first and then files, so the row stays on one line (Q-5).
- R-039 [KC §Related] Using a file in the Choose from Cloud popup also updates its last-used time: it is first in Recent afterwards.

## Open questions
- Q-1 The Design (B11, Mini) is pending, due 2027-01-05, and its Figma (B11 node 7416-107039, index B00 node 7416-104349) was not read in this run; the MyEdit S11 spec the direction follows is in the MyEdit knowledge base, which this product's connection cannot read, so only the differences listed here are known: the look of the row (thumbnail size, the 「Sample」 label, where See all sits) and the exact on-screen words are not settled. Assumption: rows quote only the KC spec's words (「Recent」, 「See all」, 「Sample」, 「Try with an example」, 「Choose from Cloud」, 「Upgrade to use this creation」) and are checked again when the Design arrives, the Design winning where newer. R-001, R-026, R-035; TC-001, TC-019, TC-039.
- Q-2 Which editors have the 「empty editor state」 that shows Recent (Video Editor, Photo Editor, others), which media types each lists, and whether 「the empty tool page」 (11.1-3) is a screen apart from the tool page. Assumption: the Video Editor and the Photo Editor empty states both show Recent with the media types each editor accepts; an editor without it is recorded for PM. R-003; TC-053, TC-054.
- Q-3 「Leaves Recent right away」: whether a row already on screen updates by itself when the file is deleted in another tab, or only the next time the row is shown. Assumption: after a reload the file is gone; what the open row did before the reload is recorded, not judged. R-024; TC-013.
- Q-4 The width boundary: this spec masks 「below 1200 px」 (so 1200 px is not masked), while the product's other specs use 「1200 px or less」. Assumption: 1199 px is masked and 1200 px shows the import area with Recent; a mask at 1200 px is recorded for PM. R-010; TC-043, TC-044.
- Q-5 On narrow windows (from 1200 px up), at which widths samples and then files are dropped, and how many thumbnails remain at 1200 px, are not stated. Assumption: the row never wraps and no file goes before every sample is gone; the widths are recorded. R-038; TC-042.
- Q-6 What closing the 「Upgrade to use this creation」 window does on a tool page, in the Launcher popup and in an editor (B04 states it for the Creations page only), and whether the creation loads after upgrading. Assumption: closing leaves the page as it was, nothing loaded; upgrading is not tested here. R-034; TC-038, TC-051.
- Q-7 Which samples fill the open slots, in what order, and whether they are the same as the tool's 「Try with an example」 samples. Assumption: they are the tool's own Try with an example samples, the first ones in that order; the ones shown are recorded. R-026; TC-019.
- Q-8 Whether a creation that needs an upgrade carries B04's premium icon in Recent, given 「Recent thumbnails show no tool tag. Only samples carry a label」, and whether it counts toward the 5 files. Assumption: it counts like any file; an icon on it is recorded, not judged. R-033, R-025; TC-036.
- Q-9 Where Agent shows Recent: B10 gives Agent a + menu rather than an import area. Assumption: wherever Agent shows an import area with Recent, images and videos are mixed in one row; no Recent in Agent at all is recorded for PM. R-020; TC-012.
- Q-10 「Each box offers Choose from Cloud only」 for AI Try On, AI Virtual Model and Product Video: whether 「only」 means 「Choose from Cloud and no Recent」 (each box keeping Upload from device, as B10 10.3 says) or that the box loses Upload from device. Assumption: each box keeps both B10 buttons and has no Recent row. R-009; TC-029, TC-030, TC-031.
- Q-11 Recent filters by media type only, so a file of an accepted type that the tool's own checks reject (size, resolution, length) can be listed. Assumption: such a file is listed and clicking it gives the same message as uploading it; whether it should be listed at all is a PM question. R-030; TC-034.

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (R-001 – R-039) |
| REQ-002 | MUI not part: no MUI section, no mui.json (update-plan › Not added) |
| REQ-003 | every row's Precondition; the build note at the top of this file |

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries exist) |

### Entry points
Coverage pass 12. `entry-points.ts myedit-biz` has no toolbar sheet (product.json has no entry_points); the entries are the three the spec names.

| Entry | Source | Platforms | Section |
|---|---|---|---|
| Tool page › import area (primary) | KC §11.1-1 | web | Recent on the tool page, and the sections after it |
| Launcher › open a tool › file-select popup | KC §Diff-1, §11.1-1 | web | Entry › Launcher file-select popup |
| Editor › empty project › empty editor state | KC §11.1-1 | web | Entry › Empty editor state |

### Job states
Coverage pass 2: rows = jobs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Load a Recent file into the tool | n/a (spec silent: same as an upload) | TC-032, TC-033, TC-048, TC-055 | TC-034 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| A creation entering Recent | TC-004 | TC-005 | TC-006 | n/a (spec silent) | TC-005 | n/a (spec silent) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes; the only failure it names is the tool's own upload validation.

| Job | Upload validation rejects the file | Other errors |
|---|---|---|
| Load a Recent file into the tool | TC-034 | n/a (spec silent) |
| A creation entering Recent | n/a (no validation) | TC-006 |

### Exit × stage
Coverage pass 8: every dialog or popup this feature opens × every way out.

| Stage | Close (X) | Esc or click outside |
|---|---|---|
| Upgrade to use this creation (tool page) | TC-038 | n/a (spec silent, Q-6) |
| Launcher file-select popup | TC-052 | n/a (spec silent) |
| Choose from Cloud popup (See all) | n/a (B10's own table) | n/a (B10's own table) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | only the user's own Uploads and Creations of accepted types are listed | compare the thumbnails with the account's Uploads and Creations pages | TC-001 |
| R-009 | no Recent row is built for any of the side-by-side upload boxes | each box on the first screen looked at, with account R holding matching files | TC-029, TC-030, TC-031 |
| R-012 | Uploads and Creations are one list, capped at 5 | an account with 6 or more files of both kinds | TC-001 |
| R-014 | adding a file from the device updates its last-used time | the order of Recent after the upload | TC-003 |
| R-018 | last used is kept per account on the server, not in the browser | a second Chrome profile signed in to the same account, and another account | TC-009 |
| R-029 | a Recent file goes through the same validation as an upload | the same file added from the device and clicked in Recent, compared | TC-032, TC-033 |
| R-030 | the upload validation also runs on a Recent click | a file the tool rejects on upload, clicked in Recent | TC-034 |
| R-031 | the click updates the last-used time | the order of Recent in another tool afterwards | TC-007 |
| R-034 | the file is not passed to the tool | the tool stays at its import area after the window | TC-037 |
| R-039 | using a file in Choose from Cloud updates its last-used time | the order of Recent afterwards | TC-041 |

### Variants
Coverage pass 10: one line per variant the spec names.

| Requirement | Variant | Rows |
|---|---|---|
| R-007 | AI Replace | TC-025 |
| R-007 | Image to Video | TC-027 |
| R-008 | AI Replace other import area | TC-026 |
| R-008 | Image to Video start and end frames | TC-028 |
| R-009 | AI Try On | TC-029 |
| R-009 | AI Virtual Model | TC-030 |
| R-009 | Product Video | TC-031 |
| R-010 | 1199 px | TC-043 |
| R-010 | 1200 px | TC-044 |
| R-019 | image-only tool | TC-010 |
| R-019 | video-only tool | TC-011 |
| R-024 | an Upload deleted | TC-013 |
| R-024 | a Creation deleted | TC-014 |
| R-027 | 1 file + 3 samples | TC-019 |
| R-027 | 2 files + 3 samples | TC-020, TC-047 |
| R-027 | 3 files + 2 samples | TC-022 |
| R-027 | 4 files + 1 sample | TC-023 |
| R-027 | 5 files + 0 samples | TC-024 |
| R-027 | 6 or more files (5 shown) | TC-001 |
| R-029 | an Upload | TC-032 |
| R-029 | a Creation | TC-033 |
| R-029 | from the Launcher file-select popup | TC-048 |
| R-029 | from the empty editor state | TC-055 |
