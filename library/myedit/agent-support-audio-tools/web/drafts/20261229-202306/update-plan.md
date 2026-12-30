# Update plan — myedit/agent-support-audio-tools / web: new table → draft 20261229-202306

A new table: no approved version, so only "Not added" and the questions apply (SKILL.md step 2).
Spec: the Knowledge Center spec `myedit/features/agent-support-audio-tools.md`, version ca1e07f, status ready_for_rd
(「PM 已確認，RD 可開工」), updated 2026-12-10; not live yet (product board: 2027-01-28, v6.1). Every row waits for a
demo build with the feature (RD has just started).

## Spec files
- New: kc-agent-support-audio-tools-20261229-ca1e07f.md (text spec from the Knowledge Center).

## Found by the analysis
- Annotation trace (reading step 9): not run. A text spec has no boards (`extracted/boards/`), so `annotations.ts` has
  nothing to group; every table row and bullet of the spec was traced by hand into R-001 – R-086 (`extracted/board-notes.md`).
- Pass 2 job states and Rule 2: R-086 → TC-145 (leave and return while a song generates).
- Pass 4 numbers and ranges: both ends of 60–180 s (TC-020, TC-028), 30–180 s (TC-056, TC-057), 5–30 s (TC-010, TC-063),
  10 images (TC-071) and one past each end (TC-040, TC-041, TC-058, TC-065, TC-066, TC-072).
- Pass 9 hidden clauses: R-009, R-016, R-023, R-025, R-027, R-036 observed through the result and DevTools (Q-5).
- Pass 10 variants: every example phrase, every instrumental phrase, the nine languages plus a fallback, the three
  media types, the 18 Open Feature tools; Combinations Voice × Duration (TC-020, TC-027, TC-028, TC-029).
- Domain rules: KP-012, KP-014, KP-016, KP-029, KP-031, KP-040, KP-060, KP-068, KP-070 gave R-067, R-068, R-084 and
  parts of R-020, R-043, R-058, R-065.
- Standing input 7 (Knowledge Center): knowledge-center.md, mcp-checkpoints.md; R-074 from the named storage spec.

## Not added (value check)
- Figma (Spec board 4923-1901, Flows A–D, Shared components): not read in this run and not owed; the card's look, its
  Hover state, the Audio menu item's look and the audio placeholder text are left to the reviewer with Figma (Q-13).
  No `figma-frames.json`, `inventory.json` or `arrows.json`: no control trace (pass 11) and no flow arrows (pass 1).
- Several results in one request: the Batch spec 「AI Agent: Enable batch editing capability」 — park; only the
  one-result rule is checked (TC-042, TC-061, TC-067).
- Naming and saving after Creations (Cloud P2): rows that open Creations wait for it (Q-9); no row for the time before it.
- Agent reply wording (R-085): NOT TESTABLE, it belongs to IRIS; rows check what replies do.
- Text to Sound Effect price per second: park until PM sets the rate (Q-1); TC-010 and TC-063 record the charge.
- Insufficient credits (TC-142), a forced failure (TC-140), a moderation block (TC-141), a storage-full account (TC-103):
  park — they need fixtures this run cannot make (a low-credit account, RD's failure switch and blocked description,
  a full-storage Free account). Their `needs` are in each row's Notes; no `phases.json` yet because no run is planned
  until the build arrives.
- Inappropriate lyrics: one moderation row (TC-141) covers it with RD's description; no row writes inappropriate text.
- Over-limit text for AI Music Generator's prompt and Lyrics to Song's Music Style (256): drop for now; one over-limit
  row on Text to Sound Effect (TC-068) records what the Agent does (Q-14).
- Retry and Stop columns of the job grid: the spec has neither (n/a).
- Phone: only a phone-width desktop window (TC-095, Q-11); a real phone browser is out of this desktop Chrome table.
- Entry points (pass 12): the spec adds none; every row starts in a new Agent conversation.
- MUI: not part of this draft.
- Derived Knowledge Center documents (tool limits written from the code): set no Expected Result; they agree with the spec.
- Open tickets (Rule 3): `list_ebugs` was refused by this session's permissions; none can exist yet. Read again before the first run.

## PM-only rows
- Every row is from the PM text spec; the Design Figma was not read (Q-13).

## Questions for PM
- Q-1 Text to Sound Effect per-second rate. · Q-2 Lyrics to Song Processing text. · Q-3 Out-of-range durations: generate
  at once or wait. · Q-4 Lyrics to Song languages. · Q-7 Pause then play. · Q-8 Download file name and format. · Q-9
  Creations on demo. · Q-10 Storage full: short or long task. · Q-12 Which not-enough-credits flow. · Q-14 Over-limit text.

## Questions for you
- Q-5 (RD) how to read the submitted settings · Q-6 (RD / PM) 11 images in one message · Q-11 (QA) phone-width window ·
  Q-13 (QA reviewer) compare the rows with the Figma boards at review.
