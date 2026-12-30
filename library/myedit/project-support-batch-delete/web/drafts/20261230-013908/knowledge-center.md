# Knowledge Center — myedit/project-support-batch-delete (web), draft 20261230-013908

Standing input 7 (product profile): each source marked by its authority. Only an approved spec or a person's decision
sets an Expected Result; RD design notes, code-derived documents and search summaries are context (a difference with
the spec is an Open question). Connection: cl-knowledge-center-myedit; every reply said 📌 專案：MyEdit（myedit）.

| Source | Authority | Says | Used for |
|---|---|---|---|
| [myedit/features/project-support-batch-delete.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/project-support-batch-delete.md) | PM spec, ready_for_rd (Christine Lin, updated 2026-12-07; 7 answered questions merged), version 915db2c | All rules | R-001 – R-037 |
| Spec change log (5 entries, 2026-11-30 – 2026-12-08) | record of PM edits | ready_for_rd since 2026-11-30 17:49; last change 2026-12-08 (Global Search Ctrl+A, Mini Drama open elsewhere) | confirms the spec read is the newest |
| list_specs (ready_for_rd) | board | P1, Alpha 2027-01-12, RD daniel lin, Design done (Mini); search_knowledge says not live yet, planned with v6.1 on 2027-01-28 | header of requirements.md |
| [myedit/features/launcher-projects-add-search-bar.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-projects-add-search-bar.md) | PM spec, ready_for_rd (ME-1851, 2026-12-17) | The in-page search bar (「Search projects」), its filter, its × and Esc rules; #b40417ce31d0: each tab loads all its projects at once (no scroll loading); five tabs; search text kept on tab switch | Preconditions of the search rows (TC-015, TC-018 – TC-021); Q-3 |
| [myedit/tech-guides/feature-project-support-batch-delete.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/feature-project-support-batch-delete.md) | RD implementation notes (daniel_lin, 2026-12-22), not a PM decision | Tabs Image, Video, Storytelling, Mini Drama, Audio; Select All disabled and 「0 Selected」 while the list loads; Image / Video / Storytelling / Podcast projects open in another tab stay selectable; partial failure keeps only the failed ones ticked; whole request failure removes nothing; leaving Projects clears multi-select | tab names in Preconditions; Q-2, Q-3, Q-8, Q-9, Q-10 (never an Expected Result) |
| [myedit/product-rules/derived-my-library.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-my-library.md) › Selecting and deleting | code-derived, not confirmed | My Library multi-select: 「Selecting... {count} items」, 「Deleting...」, general error dialog on delete failure, two dialogs on multi-delete | context only (the spec quotes the strings it reuses) |
| Question #b785eb72ec3e (Creations failed items) | answered for Creations | failed Creations items cannot be ticked (S12) | context for Q-5 (another page; not applied) |
| list_ebugs | — | Refused in this session (tool permission), so the agent-registered eBug list was not read | Rule 3 regression rows: none; to read at the next checkpoint |
