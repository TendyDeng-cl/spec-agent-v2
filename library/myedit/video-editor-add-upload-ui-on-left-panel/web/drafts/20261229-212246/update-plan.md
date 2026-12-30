# Update plan — myedit/video-editor-add-upload-ui-on-left-panel / web: new table → draft 20261229-212246

A new table: no approved version, so only "Not added" and the notes below apply (SKILL.md step 2).

## Spec files
- New: kc-video-editor-add-upload-ui-on-left-panel-20261229-a705083.md (Knowledge Center spec, version a705083,
  `ready_for_rd`, updated 2026-12-18; Jira ME-881; Alpha 2027-01-12; planned for v6.1, 2027-01-28).
- Not read: the Figma links in *Spec Sources* (not owed in this run); the Design is still pending (UJ, due 2027-01-05).

## Status
- **The rows wait for the build.** RD has only just started; https://demo.myedit.online has no build with the feature.
  Every Precondition begins 「The test site runs a build with this feature (confirmed by QA)」.
- 85 rows (P1 16, P2 56, P3 13), 65 requirements, 9 Open questions. No MUI section.
- check.ts: no errors. Its two warnings do not apply to a text spec: no `arrows.json` (no Design flow board was read,
  the text has no arrows) and no `figma-frames.json` (Figma not read, not owed). `annotations.ts` has no boards to
  group (text spec), so there is no annotation trace; every numbered item of the spec is cited by a requirement
  (`specs/2026-12-29/extracted/board-notes.md`).
- Knowledge Center (standing input 7): `knowledge-center.md`, `mcp-checkpoints.md`. `list_ebugs` was refused in this
  session, so known agent-registered tickets were not checked; standing input 2 (tickets) and 3 (build notes: no
  TR or build yet) give no rows.

## Found by the analysis
- Pass 9 hidden clauses: saving to the account (R-012, R-020, R-056 → TC-011, TC-025, TC-084), drop outside the panel
  not saved (R-019 → TC-029 – TC-031), pins shared (R-031 → TC-045, TC-046), sort stored in the browser
  (R-037 → TC-061).
- Pass 10 variants: one row per tab for tab switching, hover controls, info card and empty state; one row per sort
  option (TC-057 – TC-060); 1 / 20 / 21 files (TC-011, TC-017, TC-018, TC-032); first main clip as video and as image
  (TC-074, TC-078).
- Pass 10b: Pin on and off (TC-043, TC-047, Q-8); selected tab, tag and sort option (R-062).
- Domain rules (standing input 6): R-055 – R-065 → TC-011, TC-034 – TC-037, TC-041, TC-042, TC-048 – TC-051,
  TC-055, TC-064, TC-068, TC-084, TC-085.

## Not added (value check)
- Creations and Stock panels, Text, Subtitles, Stickers, Transitions: drop — other specs (S14 and others); only their
  place in the rail is checked (TC-005).
- Clicking a video to add it as a PiP: drop — the spec says it is not part of this spec (Adding 5).
- Launcher Uploads page rules not restated by this spec (its toast, the 「Leave this page?」 dialog, the All tag,
  mobile layout): drop — another feature; only the comparisons this spec makes are rows.
- Today's exact format list and file-size limits: drop — the spec gives no numbers ("same as today"); TC-019 and
  TC-033 use a plainly non-media file.
- Leaving the editor while files upload: drop — the spec is silent and changes no leave behaviour (KC: an unchanged
  part of an existing tool stays as today).
- Storage full by drag-and-drop: merge — the same storage check as TC-023.
- Light Mode, languages (KP-054 – KP-057, KP-061 – KP-063): drop — not stated for the editor / MUI not part of this draft.
- TC-023 (storage full) and TC-083 (a file the editor can't use): park, not drop — they need an account already full
  and a file that uploads but the editor rejects; Blocked (test-data) when the run has none.

## Questions for PM
- Q-1 Audio tab tags (KC #fa3df926b34f, open). Q-2 Drop on the timeline / viewer (KC #dc9d027a6031, open).
- Q-3 Toast after an upload in the editor. Q-4 What happens with 21+ files and the message. Q-5 Sort shared by tabs and
  with the Launcher page. Q-6 Which file is "first". Q-7 Position of a new file with pins or another sort.
  Q-8 How a pin is removed.

## Questions for you
- Q-9 The Design is pending and Figma was not read: read it once the Design is done (2027-01-05) and update the draft.
