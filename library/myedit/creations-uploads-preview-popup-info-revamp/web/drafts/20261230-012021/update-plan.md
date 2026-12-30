# Update plan — myedit/creations-uploads-preview-popup-info-revamp / web: new table → draft 20261230-012021

New table (no approved version). Spec: the Knowledge Center spec, version 61dc199, status `ready_for_rd` (no warning
needed). The test site has no build with this feature yet: every row waits for QA to confirm one.

## Not added (value check)
- Mobile (17.7) R-065 – R-069: park — this table is desktop Chrome; the mobile full-screen preview (Delete top left, swipe, full file name, Show more / Show less, Download only and fixed) needs a phone browser or a mobile table of its own.
- R-070 (S06 stays as written until S17 ships): drop — a release-order rule; S06's own table checks the preview before S17.
- Other UI languages for the label column (R-018, Q-7): park — MUI is not part of this draft and the spec gives only the English labels.
- Open in Editor and Download behaviour beyond the press (S06's error handling, project naming, storage, premium gate, download counts): drop — S06's own rules, unchanged by S17; TC-087, TC-088, TC-089 press each once.
- Confirming the deletion in today's Delete dialog: drop — today's behaviour, not changed by S17; TC-090 only checks the dialog against the baseline.
- Esc or a click outside the popup: drop — the spec says the popup is the same as today and names only the close control.
- Regression rows from open eBugs: not added — `list_ebugs` was refused in this session; owed at the first run's checkpoint.
- Figma S17 boards (6890-626, 6876-875; Design 10980-12521): not read in this run and not owed by it; the coverage page has no control inventory (pass 11 traced from the spec text only). check.ts warns 「No figma-frames.json」 for that reason.
- Character Motion Swap's own rows beyond the confirmed old-result example: drop — its own Spec governs (Scope #4); TC-077 checks only the example the spec gives.
- `phases.json`: not written — the run plan is made when a build with the feature reaches demo; parked rows say so in Notes (TC-096 needs an RD fixture; TC-037, TC-045, TC-077, TC-097 may be Blocked as test-data).

## Questions for PM
- Q-2 Recent Creations preview in scope; Q-3 Duration rounding at a half second and at 60 minutes or more; Q-4 which tools make several-style results; Q-6 model filled by Use Prompt for older results; Q-7 labels in other languages; Q-8 batch suffix hidden by 「…」; Q-9 arrows at cards that do not open the preview (also RD).

## Questions for you
- Q-1 (RD) Agent results' prompt today; Q-5 (RD) how to make an image size unreadable.
