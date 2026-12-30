# Knowledge Center — myedit/video-editor-add-upload-ui-on-left-panel (web), draft 20261229-212246

Standing input 7 (product profile), read-only. Connection: cl-knowledge-center-myedit; every reply said 📌 專案：MyEdit
(myedit). Each source is marked by its authority: only an approved spec, an answered question or a person's decision
sets an Expected Result; code-derived (`derived-…`) documents and search summaries are context only.

| Source | Authority | Says | Used for |
|---|---|---|---|
| [myedit/features/video-editor-add-upload-ui-on-left-panel.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-add-upload-ui-on-left-panel.md) (version a705083, updated 2026-12-18) | PM spec, `ready_for_rd` (Christine Lin), Jira ME-881; not released yet (planned with v6.1, 2027-01-28); Design pending (UJ, due 2027-01-05) | The whole spec | R-001 – R-054 (the spec set's only file) |
| Spec change log (3 entries) | record of PM edits | 2026-12-01 created; 2026-12-18 drag-and-drop upload added; 2026-12-28 audio: + only, "or drag" removed (answer #6cd73123de0e) | R-017 – R-023, R-052 |
| Question #6cd73123de0e (answered, promoted) | PM decision, 2026-12-28 | Audio in the Uploads panel is added with + only, as today; no drag | R-049, R-052 |
| Question #fa3df926b34f (open, PM, asked by RD 2026-12-28) | open question | Should the Audio tab get the Launcher's 「All」 tag (All, Uploads, Recordings)? RD keeps two tags until answered | Q-1 |
| Question #dc9d027a6031 (open, PM, asked by RD 2026-12-28) | open question | Files dragged from the computer onto the timeline or viewer: the spec says they are not uploaded, but also that add-to-timeline behaviour stays as today, and today they are added as a main clip and saved to the user's uploads | Q-2 |
| [myedit/features/launcher-uploads-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-uploads-ui-revamp.md) (S05, updated 2026-12-08) | PM spec, `ready_for_rd`, another feature | Shared rules: pins, sort (four options, remembered in the browser, shared by the three tabs, pinned and unpinned sorted apart), delete confirmation, empty strings (written with ’), 20-file limit with 「You can upload up to 20 files at a time」, toast 「Your files have been uploaded.」, Audio tags All / Uploads / Recordings | Reference only: the comparisons the rows make with the Launcher page (R-031, R-034); its strings are not quoted as this feature's expected text (Q-3, Q-4, Q-5) |
| [myedit/product-rules/derived-video-editor-video-panel.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-video-editor-video-panel.md) | code-derived, not confirmed | Today's Videos panel: My Uploads shows up to 20 videos, See All lists all; formats and sizes in `derived-upload-file-constraints.md` | Context only: "today's" panel and limits; no row rests on it |
| search_knowledge (Video Editor upload limits, storage full) | search summary | No confirmed number for today's Video Editor upload formats or sizes | Rows check the error dialog appears, never a format list or size (R-023) |
| list_specs (ready_for_rd) | board | Alpha 2027-01-12, P1, RD Zakk Kuo, 2 open PM questions | Status note in update-plan.md |
| list_ebugs | — | Not called: the tool was refused in this session | Known tickets not checked (update-plan.md) |

Not settled by the Knowledge Center: Q-1, Q-2 (open PM questions), Q-3 – Q-8 (not asked; the analysis found them).
