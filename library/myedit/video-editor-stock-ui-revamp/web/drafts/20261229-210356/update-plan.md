# Update plan — myedit/video-editor-stock-ui-revamp / web: new table → draft 20261229-210356

A new table: no approved version, so only the value check's 「Not added」 list and the notes the reviewer needs.

## Spec files
- New: kc-video-editor-stock-ui-revamp-20261229-afc6577.md (Knowledge Center spec, version afc6577, status
  `ready_for_rd`, PM Christine Lin, updated 2026-12-22). Figma links not read in this run (not owed).

## Before the review
- **The rows wait for a build.** demo has no build with this feature yet (RD started 2026-12-29; release planned with
  v6.1, 2027-01-28). Every Precondition starts with 「The test site runs a build with this feature (confirmed by QA)」.
- Counts: 45 requirements (R-001 – R-045), 60 rows (P1 15, P2 34, P3 11), 10 Open questions (Q-1 – Q-10).
- Run order: the empty-list rows (TC-004 – TC-007) run before any row that adds stock, because the browser-kept lists
  cannot be emptied from the UI (one-way state; `phases.json`).
- MUI is not part of this draft.

## Found by the analysis
- Annotation trace: 52 blocks traced: 46 to requirements (several with a Q-n beside them), 2 to Q-1 alone (the Design not read), 4 labels.
- Remaining check.ts warning: no `figma-frames.json` — step 8 (Figma frames newer than the spec) is not done
  because this run reads no Figma (not owed); Q-1 records it.
- Pass 9 hidden clauses: R-020, R-021 (lists kept in the browser per account, no backend) → TC-053, TC-054;
  R-023, R-025 (lists shared with Photo Editor and Podcast Studio) → TC-046 – TC-051.
- Pass 10 variants: one row per tab / tag for Recently used, both See all pages and the empty state; both first-clip
  types (video, image) for the aspect-ratio prompt.
- Pass 11 controls: no `inventory.json` (Figma not read); the controls the text names are traced by hand in
  requirements.md › Controls.
- Pass 12 entry points: the rail is the only entry the spec names.
- Standing input 6: KP-024, KP-028, KP-029, KP-031, KP-033, KP-034, KP-041, KP-050, KP-052, KP-056, KP-060, KP-068
  → R-018, R-028, R-038 – R-045; the rest n/a with reasons.
- Standing input 7: `knowledge-center.md`, `mcp-checkpoints.md`. The Video as PiP spec (v6.2, `need_rd_check`) will
  later change a video click from the hint to a Video PiP; this table follows this spec (TC-017, TC-025 Notes).

## Not added (value check)
- Today's first-time bubble by Stock Videos (「Drag a video to the timeline to add it.」 with 「Got it」) and the
  drop-off hint (「Drag the video onto the timeline to add it.」): drop — only in a code-derived document of the
  current Videos panel, not in this spec; whether the bubble moves to the Stock panel is a Design question once the
  Design is read (Q-1).
- Today's audio add details (adds at the playhead, overlap prompts 「Add or replace」, preview stops when the timeline
  plays or on a click elsewhere): drop — code-derived and unconfirmed; this spec only says 「today's rules」, so TC-022
  checks that + adds the item and TC-011 the stops KP-029 names.
- Photo click blocked cases (empty project, playhead at the end of the main track, 6 overlaps) and their hints:
  drop — code-derived current behaviour, not restated by this spec.
- Stock library load failure (empty list, no message): drop — code-derived; the spec states no failure state, and a
  failure cannot be made on demo.
- R-018 for the Sound Effects list: merge — the same rule as the Music list on the same row type (TC-041); Sound
  Effects ordering is still checked by TC-034, TC-038.
- TC-053, TC-054, TC-055, TC-056, TC-058, TC-030: park, not drop — they need a second account in the default profile,
  a second profile for the same account, 51 library items, an item removed by RD, a signed-out profile, or an account
  without a subscription plus the released build to compare (`phases.json` › needs / unavailable). TC-053 and
  TC-054 need the user's go-ahead because the run rules switch accounts by Chrome profile, never by signing out.
- Cloud sync of the lists across devices: not added — a later Kanban item, not this version (#6e246e9106fe).
- Search in the Stock panel: not added — the spec says there is none for now (TC-008 checks its absence).
- Podcast Studio pins in the Video Editor: not added beyond their absence (R-026) — 「whether to show them will be
  decided later」.

## Questions for PM
- Q-2 Audio library title text; Q-3 latest 3 per tag; Q-5 Premium marks and prompts; Q-6 whether existing
  recently-used items carry over; Q-7 the 51st item; Q-8 what 「pins not shown」 covers; Q-9 what counts as an add;
  Q-10 the default tab and tag.

## Questions for RD
- Q-4 how today's Recently used treats a removed stock item, and removing one on demo for TC-056.

## Questions for Design
- Q-1 wording, capitals and look of Recently used, See all, the back arrow, tabs and tags, and the panel's theme (the
  Design was updated 2026-12-28 and is not read in this run).

## Questions for you
- Whether a second test account may be signed into the default Chrome profile for TC-053 (the run rules otherwise
  switch accounts by profile), and a second profile signed in as the default account for TC-054.
