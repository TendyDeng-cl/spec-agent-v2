# Video Enhancer V2 — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-30 | user | RD has started development: turn the Knowledge Center spec `myedit-biz/features/video-enhancer-v2.md` (version 3f17fcbcc04de953b76a984d1a41ff5cdb9baf8d, MB-519) into a new web test-case table draft without human review; a person reviews it afterwards. Figma links not read and not owed; no MUI; nothing the spec does not settle is invented (Open questions instead); every on-screen text quoted word for word from the spec; test site https://business-demo.myedit.online has no build with the feature yet, so every row's Precondition begins 「The test site runs a build with this feature (confirmed by QA)」. Stop before the review (no cases.csv). | table | web | open |
