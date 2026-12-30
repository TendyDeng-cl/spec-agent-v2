# Knowledge Center — myedit/support-recent-files-in-import-area-to-all-tools (web)

Connection: cl-knowledge-center-myedit (every reply said 📌 專案：MyEdit). Read 2026-12-29 (calls in `mcp-checkpoints.md`).

| Source | Authority | What applies |
|---|---|---|
| [Spec S11](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/support-recent-files-in-import-area-to-all-tools.md) version 85ff9cd | Approved spec (`ready_for_rd`, PM Christine Lin, 2026-12-02); sets Expected Results | The spec of this table, identical to the archived file in `specs/2026-12-29/`. Not live yet (KC board: planned 2027-01-28, v6.1). No linked questions. |
| [Change log of S11](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/support-recent-files-in-import-area-to-all-tools.md) | Record | One entry (2026-12-02, created from Figma Cloud P2 S11); nothing changed since. |
| [Spec S10 Import Source from Creations & Uploads](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/import-source-from-creations-uploads-to-all-tools.md) | Approved spec (`ready_for_rd`, updated 2026-12-28) | The Choose from MyEdit popup that See all opens: single-type tools have no media tabs, Agent has Image / Video / Audio tabs; Use passes the file as an upload would; using a file updates its last-used time; files still uploading or processing are not shown in the popup. Tool list 10.4 (which tools accept which media) → tool sweep rows TC-050 – TC-053, cited `[KC: S10 10.4]`. The popup's own rules (search, sort, tags, storage) belong to S10's table, not this one. |
| [Spec S07 Photo Editor V2 Creations panel](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-add-creations-ui-on-left-panel.md) (via search) | Approved spec | The upgrade window: title 「Upgrade to use this creation」, body 「This creation has a watermark on your current plan. Upgrade to use it without a watermark and unlock all premium features.」, button 「Upgrade now」 opens the subscription window. Rows here assert only the title this spec quotes; the body and button are in TC-037's Notes for the tester. |
| [derived-seo-entry-top-section.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/derived-seo-entry-top-section.md) | Code-derived, 「未經人確認」; never an Expected Result | Today's SEO entry area renders the file picker, drag-and-drop area and sample files; the same components are reused as the import screen inside tool pages (`showImportPageUI`). Context for "the empty tool page" only. |
| list_ebugs | — | Refused in this session (permission); open tickets not checked. |

No KC source disagrees with the spec. What the spec leaves open is under Open questions in `requirements.md`.
