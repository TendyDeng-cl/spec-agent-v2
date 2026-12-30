# Knowledge Center — myedit-biz/batch-editing-resize (web), draft 20261228-210720

Standing input 7 (profile › spec-agent-v2.md). Each source is marked by its authority. Only an approved spec, an answered
question or a person's decision sets an expected result; code-derived documents (「未經人確認」) and search summaries are
context: they point at what the spec leaves unsaid (Open questions), never a row's only basis.
Connection: cl-knowledge-center-myedit-biz only; every reply said 「📌 專案：MyEdit Biz（myedit-biz）」.

| Source | Authority | Used for |
|---|---|---|
| [features/batch-editing-resize.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/batch-editing-resize.md) | PM spec, ready_for_rd, updated 2026-12-18 (Erin Chiu), Jira MB-516, P1, RD Roger Jung, Alpha 2027-01-12, release v2.1 (2027-01-28, 「尚未上線」); Design: in progress (Mini, due 12/31) | the spec file (version 2ff9d59); R-001 – R-087 |
| Spec change log (get_spec_change_log, 5 entries) | record of PM / RD edits | 2026-12-16 created; By Scale → By Percentage; Processing dialog (#b0dd411bfc6b); 2026-12-18 16–8192 px and skip (#644817c683bd); 200% prompt suggestion (#cc771faa01de). No change after the version read. |
| list_questions (specPath) | question inbox | 3 questions, all answered by RD (Roger Jung) and merged into the spec: #644817c683bd (R-048, R-064), #b0dd411bfc6b (R-060), #cc771faa01de (R-055, Q-3) |
| [features/batch-editor-crop-rotate.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/batch-editor-crop-rotate.md) (search) | PM spec, ready_for_rd | the spec cites it for the Marketplace order and icons and the Free rules: its Marketplace list (Shopify Square … Depop, Etsy, Vinted) is the Resize list without Facebook Marketplace (consistent with R-009); its Free rule (first image previewed and downloaded with a watermark, others locked and blurred, no Open in Editor) matches R-085 – R-087; its leave rule counts any operation since entering, even back at Original (#c734af9133b4: context for Q-12, not applied to Resize) |
| [product-rules/derived-batch-editor.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-batch-editor.md) (search) | code-derived, unconfirmed | existing Batch Editor limits (150 images, 25 MB, formats, 300 / 16384 px) agree with the spec (R-072 – R-075); 「Upload Limit Reached」 adds the first images up to 150 and skips the rest; GIF and WebP are converted to JPG on upload (context for Q-10, not used as an expected result) |
| [features/batch-editor-add-text.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/batch-editor-add-text.md) (search) | PM spec, ready_for_rd | the format reference: Add Text shows 「Resolution too high」 on a card over its limit; Resize states only 「keep the original size and skip」 (Q-4: not applied to Resize) |
| list_ebugs | — | not called: the tool was refused in this session (permission); no ticket rows (rule 3) could be read |

Nothing here contradicts the spec; nothing from a code-derived document sets an expected result.
