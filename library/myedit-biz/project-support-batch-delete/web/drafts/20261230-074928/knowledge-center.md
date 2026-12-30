# Knowledge Center — myedit-biz/project-support-batch-delete (web), draft 20261230-074928

Standing input 7 (product profile). Connection: cl-knowledge-center-myedit-biz only (read-only); every reply said
「📌 專案：MyEdit Biz（myedit-biz）」. Calls are logged in `mcp-checkpoints.md`.

| Source | Authority | What it gives this draft |
|---|---|---|
| [myedit-biz/features/project-support-batch-delete.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/project-support-batch-delete.md) | Approved spec (`ready_for_rd`, PM Christine Lin, 2026-12-07); KC marks it 「尚未上線，預計 2027-01-28 隨 v2.1 上線」; list_specs: Alpha 2027-01-12, P1, RD daniel lin, Design 設計中 (UI Owner Mini) 待與 RD Tune | The spec itself (all requirements) |
| get_spec_change_log, same path | Change log | 3 entries: 2026-12-02 created from Figma B13 (one dialog, Select All rules, 50 per request); 2026-12-07 (Delete disabled at 0, 「Selecting...」, leave select mode after delete, sidebar Search); 2026-12-08 (Ctrl/⌘+A in sidebar Search). All already in the version read. |
| [myedit-biz/features/creations-uploads-multi-select-batch-download.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/creations-uploads-multi-select-batch-download.md) (search excerpt) | Approved spec of B12 (related, another feature) | Context only: the same one-dialog rule on Creations / Uploads; 「Deleting progress and error handling stay the same as today's multi-select delete in My Library」. Not used to set any expected result here. |
| [myedit-biz/product-rules/derived-my-projects-page.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-my-projects-page.md) | Code-derived, 「未經人確認」: may not set an Expected Result | Context: four tabs (Image, Video, Advisor, Marketing Video); Marketing Video tags; generating Promotion Video cards show 「Processing...」 and have no menu; Advisor and generating-task single delete confirm twice today; Duplicate in the More menu (used only as a fixture route); page renamed 「Projects」 2026-12-22. |
| [myedit-biz/product-rules/derived-my-library.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-my-library.md) (search excerpt) | Code-derived, 「未經人確認」 | Context for questions only: My Library today leaves select mode when everything is unchecked (the spec says the opposite for Projects, spec wins), clears the selection on a sort change (Q-4), lets Delete work during 「Selecting...」 (Q-9), the Select All button only selects (Q-12), Ctrl/⌘+A does nothing with focus in an input. |
| [myedit-biz/product-rules/derived-small-screen-mask.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-small-screen-mask.md) (search excerpt) | Code-derived, 「未經人確認」 | 「1200 px（含）以下顯示遮罩」 vs the spec's 「Below 1200 px」: Q-2. |
| list_ebugs | — | Denied in this session (tool permission); not read. 0 tickets cannot be assumed. |

Not read: the MyEdit S13 spec (it lives on the MyEdit connection, which this feature must not use), the Figma boards
(not owed in this run).
