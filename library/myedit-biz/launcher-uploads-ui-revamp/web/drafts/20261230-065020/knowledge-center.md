# Knowledge Center — myedit-biz/launcher-uploads-ui-revamp (web), draft 20261230-065020

Standing input 7 (product profile). Connection: cl-knowledge-center-myedit-biz only, read-only. Every reply checked:
「📌 專案：MyEdit Biz（myedit-biz）」. Calls and times: `mcp-checkpoints.md`.

## The spec
- `myedit-biz/features/launcher-uploads-ui-revamp.md` — PM Christine Lin, spec_status **ready_for_rd** (「PM 已確認，RD 可開工」),
  updated 2026-12-08, Jira MB-479, Priority P1, RD Lucas Wang, Alpha 2027-01-12, Design 設計中 (UI Owner UJ, icon pending).
  KC marks it 「尚未上線，預計 2027-01-28 隨 v2.1 上線」. Authority: **approved spec** (sets Expected Results).
  [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-uploads-ui-revamp.md]
- Change log (get_spec_change_log, newest first): 2026-12-08 page search covers unloaded files with a loading state;
  2026-12-08 one general toast per batch replaces the other-tab toast, and the drop overlay string; 2026-12-07 audio More
  = Rename and Delete, Download on the audio card (answer #06d5fa2bac90); 2026-12-02 AI Marketing media unchanged, Q1 follows
  MyEdit RD, status ready for RD; 2026-12-02 created from Figma B05. All of these are in the version read (b91f0d0).
- Questions linked to the spec (list_questions specPath): 0.

## Related sources and their authority
| Source | Authority | Used for |
|---|---|---|
| `myedit-biz/tech-guides/derived-my-uploads-page.md` (Kevin Yang, 2026-12-17, 「自動整理的產品現況，不是 PM 規格」, from code @c79c72e808, 未經人確認) [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/tech-guides/derived-my-uploads-page.md] | code-derived, may **not** set an Expected Result | Points at gaps only: today's Uploads page confirms a single video delete **once** with no 「deleted from all projects」 warning (that warning was only in the old manage dialog), while the spec says today's confirmations stay with two for video → Q-12. Today's page has no upload entry and no paging (so 「same limits as today's My Uploads」 has no page-level reference) → Q-9. Favourites today: only the Audio cell shows the toggle; Image / Video lists are still ordered favourites first → R-018 hidden clause. Sort today uses created_time → no row. |
| `myedit-biz/product-rules/derived-my-uploads-and-project-preview.md` (code-derived) [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-my-uploads-and-project-preview.md] | code-derived | The old My Uploads dialog: Image delete once, Video twice with the warning string the spec quotes; today's empty-state strings (replaced by the spec's new ones). |
| `myedit-biz/product-rules/derived-upload-limits.md` (code-derived) [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-upload-limits.md] | code-derived | Error message templates of today's upload checks; not quoted in rows (the spec does not quote them) → Q-9. |
| `myedit-biz/product-rules/derived-small-screen-mask.md` (code-derived) [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-small-screen-mask.md] | code-derived | Says the mask shows at 1200 px **or less** while the spec says **below** 1200 px → Q-13; the mask texts are not quoted in rows (the spec says only 「today's small-screen mask」). |
| Other v2.1 specs that touch Uploads: Creations, Uploads: Enable Multi-select and Batch Download; Creations & Uploads: Preview Popup Info Revamp; Add 'Open in Editor' to Creations & Uploads; Import Source from 'Creations' & 'Uploads' to All Tools; Video Editor / Photo Editor V2 Uploads panels | approved specs of **other features** | Not this table's rules. Only used to name where the hover checkbox (Q-5), the preview contents (Q-7) and Open in Editor (Q-6) are specified. |

## Not available in this session
- `list_ebugs` (scope all) was refused by the session's permission mode: the feature's agent-registered tickets were not
  read (0 would not prove none anyway). No regression rows (coverage rule 3) until they are read.
- No search was made for credits or refunds: the feature charges nothing.
