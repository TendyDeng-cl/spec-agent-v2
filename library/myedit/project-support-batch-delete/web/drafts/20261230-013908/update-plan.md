# Update plan — myedit/project-support-batch-delete / web: new table → draft 20261230-013908

New table (no approved version). 51 rows (TC-001 – TC-051), all `new`, from the Knowledge Center spec
`myedit/features/project-support-batch-delete.md` version 915db2c (spec_status ready_for_rd). Drafted without human
review for REQ-001; a person reviews it on the review page. Every row waits for a demo build with the feature.

## Not added (value check)
- Figma looks (checkbox style, bar layout and position, dialog styling): park — Figma S13 and the Design node 10866-184906 are not read in this run and not owed; rows check behaviour and the spec's strings only.
- R-030 (RD confirms the list knows 「open elsewhere」): drop — an RD task, not screen behaviour (NOT TESTABLE).
- 「Other similar cases that cannot be deleted right now」 (User Flow 8): merge — into R-028 / R-029; the one case the spec and RD notes disagree on is Q-10 (TC-038).
- RD implementation notes (Enter key on the dialog, light dialog style, 5-second local-delete timeout, account switch during delete, Storage not deducted after an account switch, Web Lock checks): drop — RD design notes, not PM rules; nothing here may set an Expected Result (profile, standing input 7).
- Regression rows from tickets (rule 3): none — list_ebugs was refused in this session; read the registry at the next checkpoint.
- Build checks (standing input 3): none — no Testing Request or build exists yet.
- MUI rows: not part of this draft (REQ-001).
- Retry after a failed delete and leave-and-return of a loading Select All: spec silent; the state after a failure is recorded by TC-044 / TC-045 (Q-8).
- Production site: not in scope; demo only.

## Spec status
- The spec is `ready_for_rd` (since 2026-11-30, last change 2026-12-08). Not live: planned with v6.1 on 2027-01-28 (Knowledge Center board), Alpha 2027-01-12.

## Questions for PM
- Q-1 – Q-10 in requirements.md (Q-3 and Q-10 may also need RD).
