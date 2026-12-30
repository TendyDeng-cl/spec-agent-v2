# Update plan — myedit-biz/photo-editor-v2-uploads-ui-revamp / web: new table → draft 20261230-070417

New table: no approved version. Spec: the KC spec `myedit-biz/features/photo-editor-v2-uploads-ui-revamp.md`, version
6782ed4, status `ready_for_rd` (PM confirmed, RD may start), updated 2026-12-28. Not released yet (KC board: v2.1,
2027-01-28). RD started on 2026-12-30, so the demo site has no build with the feature: every row waits for QA to
confirm one (REQ-001).

## Not added (value check)
- MUI section: not part of this draft (REQ-001).
- Figma B08 / B00 reads, the control inventory and Design arrows: the Figma links were not read in this run and are not owed (task scope); every row is PM-only and Q-3 keeps the Design check open.
- MyEdit S08 rules the Biz spec does not restate: S08 is in the MyEdit knowledge base, not readable on the MyEdit Biz connection (Q-4).
- Regression rows from past tickets (rule 3): `list_ebugs` was refused in this session, and no eCL query was run; none added. Re-check before the first run.
- The Launcher Uploads page's own rules (its tabs, rename, preview, toast "Your files have been uploaded.", the "Leave this page?" dialog while uploading): another feature (B05, `launcher-uploads-ui-revamp`); this table only reads that page to see that files, pins and deletions are shared.
- The Launcher's search loading state and search over files not yet loaded: stated for the Launcher page only; for the panel it is part of Q-7, not asserted.
- Phones and tablets: the spec states only "Desktop only (small-screen mask below 1200 px)"; the mobile mask is a code-derived rule, not this spec (drop).
- Today's upload error and storage strings (code-derived `derived-upload-limits.md`, 「未經人確認」): not quoted; rows compare a drop with 「Upload your photo」 on the same build instead (Q-11).
- The logo dialog's body text and Cancel from `derived-navigation-menu.md` (code-derived): not quoted; TC-007 asserts only the Q-2 assumption.
- A leave-while-uploading rule for the editor: the spec states none (Job states › Leave and return, n/a).

## PM-only rows
- Every row, TC-001 – TC-102 (KC spec): no Design frame yet (Design pending, UI Owner Mini; Figma not read in this run). Re-check each against the Design when it is read (coverage pass 7).

## Questions for PM
- Q-1, Q-2, Q-3, Q-4, Q-5, Q-6, Q-7, Q-8, Q-9, Q-12, Q-13, Q-14, Q-15 (requirements.md › Open questions).

## Questions for RD
- Q-10 (more than 20 files), Q-11 (today's processing UI, error dialog, format, size and storage checks; whether the picker allows a non-image).
