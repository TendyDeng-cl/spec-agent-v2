# Knowledge Center — myedit/launcher-uploads-ui-revamp (web), draft 20261229-194225

Connection `cl-knowledge-center-myedit` (MyEdit), read-only, 2026-12-29. Calls: `mcp-checkpoints.md`.
Authority: **spec** = an approved spec or an answered question (may set an Expected Result); **derived** = written
from the code by the schedule (「自動整理的產品現況，不是 PM 規格」), never an Expected Result.

| What applies | Source | Authority | Used for |
|---|---|---|---|
| The whole spec, version 17642763420cc8e277621d6046f2852bc8ae4bef: `ready_for_rd`, no open questions, four answered questions merged | [myedit/features/launcher-uploads-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-uploads-ui-revamp.md) | spec | every requirement |
| Change log 2026-12-01 → 2026-12-08; nothing newer than the supplied version | same, `get_spec_change_log` | spec | confirms the version |
| #6eec00eab535 (RD Lucas Wang): at most 20 files per upload; over 20, the first 20 go and 「You can upload up to 20 files at a time」 | [question](https://rdccwebengine.clt.gocyberlink.com/questions/6eec00eab535) | spec | R-045 |
| #c08274bc29f8 (PM): Podcast Studio music-panel uploads go to Audio › Uploads tag (and All) | [question](https://rdccwebengine.clt.gocyberlink.com/questions/c08274bc29f8) | spec | R-033 |
| #146eb55d24f0 (PM): one generic toast 「Your files have been uploaded.」 per batch, none when the whole batch fails | [question](https://rdccwebengine.clt.gocyberlink.com/questions/146eb55d24f0) | spec | R-038 |
| #e69c50f8e6d3 (PM): 「Drop files here to upload」 is a new string | [question](https://rdccwebengine.clt.gocyberlink.com/questions/e69c50f8e6d3) | spec | R-039 |
| #7d471a2f70ff: search covers the whole tab, loading before results | [question](https://rdccwebengine.clt.gocyberlink.com/questions/7d471a2f70ff) | spec | R-020 |
| Creations spec 網址與連結 #2 (PM 2026-12-01): old Uploaded Images / Videos / Audio and Podcast Recordings folder links go to the matching Uploads tab | [myedit/features/launcher-creations-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-creations-ui-revamp.md) | spec | R-004 (the spec's 「見 Launcher: 'Creations' UI Revamp」) |
| Creations spec 入口與分頁 #1: the sidebar holds Projects, Creations, Uploads and the storage indicator | same | spec | R-044 (where the storage is read) |
| Video Editor Uploads panel and Photo Editor V2 Uploads specs share pins and the delete confirmation with this page | [video-editor-add-upload-ui-on-left-panel.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-add-upload-ui-on-left-panel.md), [photo-editor-v2-uploads-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-uploads-ui-revamp.md) | spec (other features) | Not added: those panels are other features' tables |
| Storage thresholds, upload constraints, today's My Library menus | derived-plan-usage-limits, derived-upload-file-constraints, derived-my-library | derived | none: rows compare with today's production site instead |

The spec is `ready_for_rd`, so nothing is named in `update-plan.md` for its status.
