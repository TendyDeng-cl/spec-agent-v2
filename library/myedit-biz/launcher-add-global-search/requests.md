# Launcher: Add Global Search — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-30 | QA (automated draft request) | RD has started development: turn the Knowledge Center spec `myedit-biz/features/launcher-add-global-search.md` (version 86f5e5f, read 2026-12-30) into a new web table draft with no human review during the run; stop before the review page; Figma links are not read in this run and are not owed; MUI is not part of this draft; every row waits for a build with the feature on https://business-demo.myedit.online and its Precondition begins 「The test site runs a build with this feature (confirmed by QA)」; on-screen texts only word for word from the spec, anything the spec does not settle is an Open question. | table | web | open |
