# Knowledge Center — myedit/creations-uploads-multi-select-batch-download (web), draft 20261229-200514

Standing input 7 (product profile): each source is marked by its authority. Only an approved spec, an answered
question or a person's decision sets an expected result; code-derived documents and search summaries are context
(rows compare or record, and a difference goes to PM). Connection: cl-knowledge-center-myedit (📌 MyEdit on every
reply), read-only.

| Source | Authority | Used for |
|---|---|---|
| [features/creations-uploads-multi-select-batch-download.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/creations-uploads-multi-select-batch-download.md) | PM spec, ready_for_rd (Christine Lin, updated 2026-12-02, answers to 2026-12-28), version c3d2e88; not live, planned v6.1 2027-01-28, Alpha 2027-01-12, Priority P1, RD Lucas Wang | every requirement R-001 – R-057 |
| Spec change log (get_spec_change_log, 4 entries) | record of PM edits 2026-12-02 – 2026-12-28 | confirms the newest rules: upgrade-needed creations selectable (#dcb1720871de, replaces #7b861c819dc4), failed items selectable and skipped (#b785eb72ec3e), 50 files / ~1 GB per ZIP (#db66220f3442), locked files still block |
| Answered questions #db66220f3442, #dcb1720871de, #b785eb72ec3e (Christine Lin, 2026-12-28, merged into the spec) | PM decisions | R-007, R-008, R-036, R-037, R-041 – R-054, R-060 |
| [features/project-support-batch-delete.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/project-support-batch-delete.md) (S13) | PM spec, ready_for_rd (2026-12-07) | only where S12 says "follow S13": Select All / Ctrl+A select the current tab (R-009). Its other lines (Delete unpressable at 0, auto-exit after delete, 「Selecting... {count} items」) are not adopted by S12 → Q-1, Q-2, Q-5 |
| Question #3ab59356899e (S13, PM 2026-12-08) | PM decision, "on any page" | R-020 (Ctrl/⌘+A in Global Search selects its text) |
| [features/launcher-creations-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-creations-ui-revamp.md) (S04, search excerpt) | PM spec | context: premium icon, single Download from the More menu, "Upgrade to use this creation" dialog, 3 Classic free downloads (not stated in S12 → Q-11) |
| [product-rules/derived-my-library.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-my-library.md) › Selecting and deleting | code-derived, 「未經人確認」 | context only: "Deleting..." progress, general error dialog, two dialogs today → Q-4 (rows compare with My Library itself) |
| [product-rules/derived-cloud-storage-warnings-and-video-download-limit.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-cloud-storage-warnings-and-video-download-limit.md) | code-derived | context only: storage-full prompts; Free-plan 5-minute video project download limit (Video Merger / Video Editor) → Q-13 |
| list_ebugs | — | not run: the call was refused in this session (no permission); no ticket check was made |

Not settled by the Knowledge Center: Q-3, Q-6 – Q-10, Q-12, Q-14 – Q-16. The spec's own open Q3 (ZIP built on the
server or in the browser, RD) is still open.
