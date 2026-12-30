# Update plan — myedit-biz/video-editor-stock-ui-revamp / web: new table → draft 20261230-022343

## Spec files
- New (text spec set `specs/2026-12-30`): kc-video-editor-stock-ui-revamp-20261230-0275319.md (MyEdit Biz Knowledge
  Center spec, version 0275319d, read 2026-12-30). Figma links named in the spec are not read in this run.
- Spec status: `ready_for_rd` (none to flag). Design: `pending` (UI Owner UJ).
- The test site has no build with this feature yet: every row waits for QA to confirm the build.

## Case changes
- New (68): TC-001 – TC-068, every row `new` (sections: Rail and Stock panel 4, Video tab 7, Image tab 4, Audio tab
  11, Recently used lists 17, Adding to the timeline and viewer 16, Premium stock 6, Screen size 3).

## Found by the analysis
- Annotation trace: n/a — a text spec has no boards (`annotations.ts` needs rendered boards); every numbered item of
  the spec was mapped to a requirement by hand (tags `[KC:<heading> <item>]`).
- Pass 4 numbers: 2 (Video, TC-007), 3 (Image TC-013, Music TC-020, Sound Effects TC-021), 50 per list (TC-040 –
  TC-043), 1200 px both sides (TC-066, TC-067).
- Pass 9 hidden clauses: play is not an add (TC-030), a video click adds nothing (TC-031), lists are not per project
  (TC-029), one Image store for two editors (TC-037, TC-038), per-account store (TC-035, TC-039).
- Pass 10 variants: every See all on every tab and tag; empty and non-empty Recently used per tab; each list's
  50-item cap; first main clip by video and by image; Premium per tab and Biz Pro.
- Pass 12 entry points: adds from Recently used and both See all pages (TC-055 – TC-058).

## Not added (value check)
- Removed stock item in Recently used (R-026): no row — QA cannot remove a stock item and the spec does not state
  today's handling (Q-6).
- Guest case (R-027): not testable for this feature; the spec says there is none.
- No backend / cloud sync later (R-028): server detail; R-022 observes the browser-only storage.
- Search field: only its absence is checked (TC-004); search is a later item.
- The aspect-ratio picker's choices, the audio dialogs' button results and the upgrade prompt's content: today's
  behaviour the spec does not quote; the rows check that they appear and record the rest.
- Library page layout details (title, thumbnail size in px): not drawn yet (Q-2); rows check "larger than in the
  panel" only.
- The B09 Photo Editor Stock panel's own rules: another feature's table; only the shared Image list is here.
- MUI: no section (REQ-001).

## Questions for PM
- Q-1 Audio Recently used count per tag. Q-3 the 51st item. Q-4 image click today. Q-5 which audio dialog when.
- Q-7 Premium marks for Biz Pro and on Recently used / See all. Q-9 Audio tab on an empty project.
- Q-11 what counts as added. Q-12 B09 on the same build.
- For Design: Q-2 library pages, Q-8 words and layout while the Design is pending.
- For RD: Q-6 removed stock items, Q-10 the 1200 px measure.

## Questions for you
- Q-13: how many items each stock library holds on demo (the 50-item rows need 51).
- Two test accounts (one Biz Pro, one without) for TC-035, TC-039 and the Premium rows.
