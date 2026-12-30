# Update plan — myedit/launcher-creations-ui-revamp / web: new table → draft 20261229-191618

New table (no approved version). Spec: the Knowledge Center spec `myedit/features/launcher-creations-ui-revamp.md`,
version c927f04, status ready_for_rd (no status warning needed). 179 rows, all `new`: P1 34, P2 97, P3 48. Requirements R-001 – R-148 (R-132, R-133 unused), Open questions Q-1 – Q-12.

**The rows wait for the build.** The test site https://demo.myedit.online has no build with this feature yet (RD started
2026-12-29); every row's Precondition starts 「The test site runs a build with this feature (confirmed by QA)」.

**Record on the current site now, before the build replaces My Library** (rows that compare with today): the account's
My Library folders and names (TC-013, TC-135), the More menu items on desktop and mobile (TC-096, TC-098), old
/cloud/library/… folder links and Uploads folder links (TC-141 – TC-147, TC-176), a tool-page link that opens its My
Library folder and whether it opens the same or a new browser tab (TC-155), a free-plan download's limit and watermark
(TC-172), and which long-task tools open their My Library folder today (TC-149, TC-150).

## Sections
- Entry and tabs TC-001 – TC-026 · Generating and failed cards TC-027 – TC-035 · Empty states TC-036 – TC-040 ·
  Pin and sort TC-041 – TC-056, TC-179 · Tool tags TC-057 – TC-085 · In-page search TC-086 – TC-094 · Card actions
  TC-095 – TC-098 · Loading TC-099 – TC-102 · Upgrade-needed creations TC-103 – TC-120 · Creation names TC-121 – TC-138 ·
  URLs and links TC-139 – TC-158 · Long-task emails TC-159 – TC-171 · Edge cases TC-172 – TC-173 · Entry passes TC-174 – TC-178.

## Found by the analysis
- Annotation trace: 103 blocks on 15 text boards, all traced (one `older`: #7b861c819dc4 replaced by #dcb1720871de; two `label`).
- Pass 2 job states / error classes / pass 8 exits: list load, creation task, search (grids in requirements.md).
- Pass 9 hidden clauses: account-kept tag row (TC-070, TC-081), browser-kept sort (TC-051), tag present from submit (TC-061), whole-tab search (TC-090), name fixed at submit (TC-029, TC-121), backend counting of Motion Path videos (TC-084).
- Pass 10 variants: one row per tab for counts (TC-058 – TC-060), per sort option, per split tag, per excluded export, per long-task type, per naming source kind, per old link.
- Pass 11 (text-read): controls the text names traced by hand in `board-notes.md` › Controls (text-read); no `inventory.json`.
- Pass 12 entries: sidebar primary; UI passes for the avatar menu (TC-174), long task started (TC-175), old link (TC-176), mobile Cloud (TC-177), Video Tools page (TC-178).
- Standing inputs: REQ-001 recorded; domain knowledge KP-001 – KP-075 cited or n/a (R-136 – R-147); Knowledge Center read (knowledge-center.md, mcp-checkpoints.md).

## Not added (value check)
- MUI — the nine translated UI languages (R-117) and translated emails (R-131): park — MUI is not part of this draft (REQ-001); marked NOT TESTABLE in this draft.
- Figma-only content (S04 4.1–4.13 boards, S00, the Design file; the 2026-12-22 VIP-badge redraw): not read in this run by the task's scope; rows quote only the spec text, and positions, colours, placeholder counts and the premium icon's look are not judged.
- Batch download that includes an upgrade-needed card: drop here — its window is defined by spec S12 Batch Download point 4, not in this spec set.
- Open in Editor on normal cards: drop here — spec S06; only its upgrade-needed case (R-086, TC-107) is in this spec.
- The 24-hour free retention timed over a day: merge into TC-172's 「unchanged」 check — the spec only says it stays as today.
- Expiring card's new single-card look: drop — Design will redraw it (Q-7); TC-035 checks the countdown and lock only.
- Regression rows from tickets: none — `list_ebugs` was refused in this session and no ticket was given.
- Parked rows (kept, `needs` in phases.json): storage-full account TC-035; empty account TC-036 – TC-040; failed creation TC-030 – TC-034, TC-058, TC-062, TC-088; failure fixture TC-137, TC-159 – TC-170; mailbox TC-151 – TC-153, TC-159 – TC-171; plan upgrade TC-115.

## Questions for PM
- Q-2 one tag list for all tabs or per tab · Q-3 time zone of {YYMMDD}_{HHMM} · Q-4 editor panels' sort shared with the page? · Q-5 Podcast Recordings old link's Uploads tab · Q-6 old /cloud/library redirect still 「proposed」 and its mapping · Q-7 expiring card look · Q-8 Guest on a direct Creations address · Q-9 download file name of a new creation · Q-10 how to unpin · Q-11 where Select All sits · Q-12 today's More menu items.
- Q-1 (Content team): final 4.11 texts and translations.

## Questions for you
- None blocking: the draft is complete for review. Before the first run, confirm the build on demo and record the 「before」 data listed above.
