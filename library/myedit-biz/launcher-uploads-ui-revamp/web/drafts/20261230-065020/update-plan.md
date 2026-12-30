# Update plan — myedit-biz/launcher-uploads-ui-revamp / web: new table → draft 20261230-065020

New table (no approved version). Spec: the KC PM spec `myedit-biz/features/launcher-uploads-ui-revamp.md`, version b91f0d0,
status **ready_for_rd** (PM confirmed, RD may start). Drafted without human review (REQ-001); a person reviews it on the
review page. Every row waits for a build with this feature on https://business-demo.myedit.online (REQ-002).

## Not added (value check)
- R-007 「No old URLs need redirecting」: drop — states there is no redirect to build; TC-003 checks the kept URLs.
- R-075 AI Marketing Advisor product photos and AI Marketing Video media 「keep today's behaviour」: drop — the spec states no change and does not say where they are saved today, so no row has an expected result.
- Maximum number of files per upload (spec Q1, our Q-2): park — no row until RD gives the number.
- Wording of today's dialogs (delete confirmations other than the video warning, error dialog, storage-full dialog, small-screen mask): not asserted — the spec does not quote them; rows check that the dialog appears and record its text.
- Size-limit numbers per tab: not asserted — TC-089 is parked until Q-9 gives them.
- Regression rows from tickets (coverage rule 3): none — `list_ebugs` was refused in this session's permission mode and no eCL query was run; read the feature's tickets before the first run.
- MUI section: not added (REQ-003).
- Figma boards B05 / B00: not read and not owed (REQ-004); every row is PM-only (Q-1).
- Behaviour of other v2.1 specs that touch Uploads (multi-select and batch download, the preview info revamp, Open in Editor B06, the editors' Uploads panels, Choose from Cloud, global search): not added — other features' tables; rows here only record what the checkbox and Open in Editor do (Q-5, Q-6).
- Merged while writing: a separate drag-over row for another part of the page (folded into TC-081 steps 1–2) and a separate 「two invalid files, one dialog」 row (folded into TC-085).

## PM-only rows
- TC-001 – TC-107 (PM spec, KC): no Design frame yet (Design pending, UJ; Figma not read in this run).

## Questions for PM
- Q-3 card names on image and video cards · Q-4 unpin and pin persistence · Q-5 the hover checkbox · Q-6 which editor 「Open in Editor」 opens · Q-7 preview contents, closing, audio pause · Q-8 sort per tab or shared · Q-10 search matching and clearing · Q-11 tab switch, Back and reload during an upload · Q-12 video delete confirmations vs today's page · Q-13 the 1200 px boundary · Q-14 rename rules · Q-15 uploading cards for other tabs and after sorting · Q-17 toast when some files fail.

## Questions for RD
- Q-2 maximum files per upload · Q-9 formats, size limits, 「first error」 and the storage meter for page uploads.

## Questions for you
- Q-1 read the Figma B05 / B00 boards once the Design is ready.
