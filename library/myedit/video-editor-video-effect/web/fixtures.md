# Fixtures — myedit/video-editor-video-effect (web)

Every row waits for a demo build that has this feature (RD started 2026-12-28; none on https://demo.myedit.online yet).
QA confirms the build before a run and records it from `version.json` (`run-web.md`). No credentials in this file.

## Accounts
- **Main test account**: signed in on demo in the run's Chrome profile; can apply Premium templates (which plan gives
  that is Q-13).
- **Free test account**: signed in on demo in its own Chrome profile (`web-account.ts`); no plan that unlocks Premium
  templates (Q-13).

## Projects (built by the run in Video Editor, saved under My Projects)
- **fx-effects**: main track `V1` video 0:00–0:10, `V2` video 0:10–0:20, `P1` photo 0:20–0:25 (main track ends at
  0:25); Photo PiP `PiP1` 0:02–0:06; text `T1` 0:03–0:08; animated sticker `S1` 0:04–0:07; audio `A1` 0:01–0:09.
  No effect, no clip effect, no transition. Any recognisable videos and photo (a face or text in frame helps to see an
  effect).
- **fx-main-only**: main track `V1` and `V2` only (no PiP, text, sticker, subtitle or audio), no effect.

Rows that need fx-effects with an effect already placed say so in their Precondition; a row starts from a fresh copy
of the project (or Undo back to it) so earlier rows' effects do not overlap its own.

## Templates
- **Old Movie**: the template the spec names with Color + Degree, Grain, Jitter, Flicker, Hair.
- A template with no parameters, a template from each category and a template with the Premium mark: picked from the
  panel at run time (the template list was not read for this draft, Q-2); record the names used.
