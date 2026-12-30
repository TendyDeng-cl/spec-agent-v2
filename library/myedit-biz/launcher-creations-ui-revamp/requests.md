# Launcher: 'Creations' UI Revamp — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-30 | user (automated draft request) | RD has started MB-478. Turn the Knowledge Center spec `myedit-biz/features/launcher-creations-ui-revamp.md` (version d69761631f07) into a new web table draft without human review; a person reviews it afterwards. Text spec only: its Figma links are not read in this run and are not owed. No review server, no Chinese copy, no `cases.csv`; MUI is not part of this draft. Never invent an expected result, limit, text or URL: what the spec does not settle is an Open question. | table | web | open |
| REQ-002 | 2026-12-30 | user (automated draft request) | Test site https://business-demo.myedit.online has no build with this feature yet: requirements.md says near the top that the rows wait for the build, and every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」. | table | web | open |
