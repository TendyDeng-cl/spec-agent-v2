# Update plan — myedit-biz/video-enhancer-v2 / web: new table → draft 20261230-020619

A new table (no approved version). Spec: the Knowledge Center spec `myedit-biz/features/video-enhancer-v2.md`,
version 3f17fcbcc04de953b76a984d1a41ff5cdb9baf8d, status **ready_for_rd** (PM confirmed 2026-12-16). Written without
human review (REQ-001); a person reviews it on the review page. **The rows wait for the build:** the test site has no
build with this feature yet, and every row's Precondition begins 「The test site runs a build with this feature
(confirmed by QA)」.

## Found by the analysis
- Requirements R-001 – R-084, 25 Open questions; 230 rows (TC-001 – TC-134 flow rows, TC-201 – TC-296 combinations).
- Annotation trace: not applicable (a text spec, no boards); every spec heading is in `requirements.md`.
- Pass 2 job states / error classes, pass 8 exit × stage: grids in `requirements.md`.
- Pass 4 numbers and ranges: frame-rate bands read at both ends and the outer ends (1, 7, 7.5, 8, 12.5, 15, 23.976, 24,
  24.5, 25, 30, 50, 60, 119.88, 120 fps → TC-022 – TC-036); length limits just under, at and over (8:00 / 8:01, 2:30 /
  2:31), with a start after 00:00 (TC-082, TC-092); prices at 30 s, 30.2 s, 90 s, 8:00 and 2:30 and each setting switch
  both ways (TC-037 – TC-045); file limits each side (127 / 128 px, 1440p / 2160p, 120 / 120.5 fps, 10 GB).
- Pass 9 hidden clauses: R-026, R-070, R-074, R-084 → credit ledger and Uploads checks.
- Pass 10 variants and combinations: Mode × Enhance Style × Output Resolution × Frame Rate = 96 rows (TC-201 – TC-296),
  each priced, generated and its file checked; plans Free / Biz Pro (TC-107/108, TC-118 – TC-120).
- Pass 11 controls: hand trace in `specs/2026-12-30/extracted/board-notes.md` › Controls (text-read).
- Pass 12 entry points: navigation bar (primary), Launcher, SEO entry page, Continue Editing, Business Agent, direct URL.
- Standing input 7 (Knowledge Center): `knowledge-center.md`, `mcp-checkpoints.md`; one conflict (Q-15).

## Not added (value check)
- Mobile and tablet rows: drop — the spec says MyEdit Biz has no mobile version, and this table runs in desktop Chrome;
  only the small-screen mask at the 1200 px edge is checked (TC-005, TC-006).
- MUI rows: not part of this draft (REQ-001).
- Figma-based look checks (Professional hint colour, dialog layouts, PM mock-up screens): not read in this run (REQ-001);
  rows check the text the spec gives, the look waits for the design (Q-5).
- The Video Enhance API `version = 2` and BytePlus' 2× limit: drop — server facts a tester cannot see; the visible part
  (options up to 2× the source) is checked.
- Pricing page for every AI Video tool (AI Video Generator, Image to Video, Video Edit by Chat, Video Auto Reframe): drop —
  named only as the pattern Video Enhancer follows; TC-118 checks Video Enhancer's own row.
- Exact 10 GB file: not added — the spec gives the limit, not whether exactly 10 GB passes; TC-096 checks just over it,
  TC-012 a 1 GB file well under.
- 「Unable to Use This Video」 needing a new string and translation: drop — an RD task; TC-103 checks the text.
- Video Editor export above 30 fps (Engine evaluation): drop — out of this spec's scope by its own words.
- Regression rows from tickets (rule 3): none — a new tool with no build; `list_ebugs` was refused in this session.
- Parked (rows kept, blocked until a fixture exists): TC-059 and TC-117 (a failing generation), TC-077 (a purchase),
  TC-084 (Trim Video made unusable, Q-20), TC-103 (a video with no readable frame rate), TC-105 / TC-106 (unsupported
  audio, Q-11), TC-128 – TC-130 (which tool offers Continue Editing, Q-13). Every row also waits for the build.

## PM-only rows
- All rows are written from the PM text spec: the Design (UI Owner Mini) is pending and no Figma was read. When the
  Design arrives, every row with on-screen text or layout is re-checked against it.

## Questions for PM
- Q-1 credit rates · Q-2 Original price band · Q-3 category order · Q-4 New label · Q-7 failure and refund · Q-8 leave and
  return · Q-9 browser Back / reload · Q-10 leave-dialog link · Q-11 audio dialogs · Q-12 Standard End Time clamp ·
  Q-13 Continue Editing tools · Q-14 three or four settings · Q-17 Agent triggers and charge · Q-18 wait · Q-19 output
  pixel sizes · Q-21 1440p side · Q-22 in-between resolutions · Q-23 X during transfer · Q-24 Trim Cancel on import ·
  Q-25 MB-478 in the same build.
- Design: Q-5. RD: Q-6, Q-15, Q-16, Q-20.

## Questions for you
- None. Nobody was available during this run; the questions above go to their owners.
