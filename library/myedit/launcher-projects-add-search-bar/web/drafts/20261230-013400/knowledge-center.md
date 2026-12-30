# Knowledge Center — myedit/launcher-projects-add-search-bar (web), draft 20261230-013400

Standing input 7 (product profile): each source is marked by its authority. Only an approved spec, an answered question
or a person's decision sets an expected result; code-derived documents (「未經人確認」) and search summaries are context:
they may place a control or a fixture, never an expected result. Connection: cl-knowledge-center-myedit; every reply
said 「📌 專案：MyEdit（myedit）」.

| Source | Authority | Used for |
|---|---|---|
| [features/launcher-projects-add-search-bar.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-projects-add-search-bar.md) (version 190b3ec, the spec file of this set) | PM spec, ready_for_rd (list_specs: Alpha 2027-01-12, P1, RD daniel lin), updated 2026-12-17; 7 answered questions merged, 1 closed | every requirement R-001 – R-042 |
| Spec change log (get_spec_change_log, 9 entries, newest 2026-12-17) | record of PM / Design edits | confirms the 2026-12-17 removal of 「loading, load more」 (R-016, R-017); Design update of 2026-12-11 with responsive collapse rules → Q-7 (look not checked) |
| search_knowledge result: the spec is 「尚未上線，預計 2027-01-28 隨 v6.1 上線」 | search summary | the rows wait for a build (REQ-001) |
| [tech-guides/feature-launcher-projects-add-search-bar.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/feature-launcher-projects-add-search-bar.md) | RD implementation notes, not PM | context only: unmatched cards are hidden but kept; each of the five tabs draws its own no-results state (TC-052 checks every tab); an empty tab shows the action area only once loaded and the field has text or is open (Q-4, no expected result) |
| [product-rules/derived-my-projects.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-my-projects.md) | code-derived, 「未經人確認」 | fixtures and places only: the five tabs, inline rename on cards and in the editor top bar, the Podcast demo card's one-way flag, the editor panel's link over nine projects, the mobile block of a direct `cloud/project` link (TC-081 address) |
| [tech-guides/derived-seo-entry-top-section.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/derived-seo-entry-top-section.md) | code-derived | where Podcast's 「More projects」 link sits and that it opens a new browser tab (TC-006, TC-071 Notes) |
| [features/project-support-batch-delete.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/project-support-batch-delete.md) | another PM spec | not used: its rules with the search (Select All picks only the filtered cards) belong to that feature's table (update-plan › Not added) |
| [features/launcher-add-global-search.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-add-global-search.md) (listed by list_specs, not read) | another PM spec | not used: TC-061 and TC-066 check only what this spec states about the global search |
| list_ebugs | — | not available: the call was refused in this session (permission); open tickets for this feature not checked. The feature has no build yet, so none are expected |

Not settled by the Knowledge Center: Q-1 – Q-7 (requirements.md › Open questions).
