# Update plan — myedit-biz/video-editor-add-upload-ui-on-left-panel / web: new table → draft 20261230-072951

New table: 86 rows (TC-001 – TC-087; TC-007 not used), all `new`, from 53 requirements and 18 Open questions.
The rows wait for the build: RD started on 2026-12-30 and the demo site has no build with this feature yet.
Spec status: `ready_for_rd` (KC, 2026-12-28); the Design is still pending (UI Owner UJ), so every row is PM-only.

## Not added (value check)
- MUI rows: not part of this draft (REQ-001).
- The Figma boards B15 and the index B00: not read in this run and not owed; layout, icons and exact placement are left to the Design check once the Design exists (Q-1).
- The Creations and Stock panels' own content: their own specs (B14, B16); only their place in the rail is checked (TC-003).
- Download of video and audio from the info card: drop — the same Download control as the image row TC-059; one row is enough until a run shows a difference.
- Download, Delete and Pin of a file still uploading: drop — the spec states nothing about actions on an uploading item.
- Open tickets (rule 3 regression rows): not read — list_ebugs was refused in this run; no regression rows. Read them before the first run.
- Build checks (standing input 3): none — no Testing Request or build for this feature exists yet.
- Parked rows (keep, record Blocked until the fixture exists): TC-025 (file over today's size limit; Q-4), TC-082 (video with a codec the Video Editor can't use), TC-024 / TC-037 (storage-full account, role S), TC-069 – TC-071 (account with no uploads, role E).

## PM-only rows
- Every row (KC spec only): no Design frame yet (Design pending, UI Owner UJ). When the Design arrives, re-check each row against it (coverage pass 7).

## Questions for PM
- Q-2, Q-3, Q-5, Q-6, Q-7, Q-8, Q-9, Q-10, Q-11, Q-12, Q-13, Q-14, Q-15, Q-16, Q-17 (requirements.md › Open questions).
- RD: Q-4 (today's size limit), Q-3 (file limit above 20, with PM). Design: Q-1, Q-18.

## Questions for you
- None needed to start; the draft waits for a build with the feature.
