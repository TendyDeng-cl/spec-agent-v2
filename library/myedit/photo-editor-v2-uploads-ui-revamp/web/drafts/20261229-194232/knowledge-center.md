# Knowledge Center — myedit/photo-editor-v2-uploads-ui-revamp (web), draft 20261229-194232

Connection: `cl-knowledge-center-myedit` only (read-only use). Every reply carried 「📌 專案：MyEdit（myedit）」.
Calls and times: `mcp-checkpoints.md`.

## The spec

| Source | Authority | What it gives this draft |
|---|---|---|
| [myedit/features/photo-editor-v2-uploads-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-uploads-ui-revamp.md), version 8e58c5c, PM Christine Lin, updated 2026-12-18, `ready_for_rd`, Jira ME-1841 | Approved spec (sets Expected Results) | Every requirement tagged `[Spec …]`. Copied into `specs/2026-12-29/` by new-draft.ts. |
| list_specs (ready_for_rd): Alpha 2027-01-12, Priority P1, RD Lucas Wang, Design ready (UI owner Mini); search_knowledge: 「尚未上線，預計 2027-01-28 隨 v6.1 上線」 | Product board | The rows wait for a build (requirements.md, top). Status is `ready_for_rd`, so update-plan.md needs no status warning. |
| Question [#06404ce635d5](https://rdccwebengine.clt.gocyberlink.com/questions/06404ce635d5) (PM Christine Lin, 2026-12-28, promoted) | Answered question (sets Expected Results) | Info card: name and upload time show at once, resolution once the original image has loaded (R-029). Already merged into the spec. |
| get_spec_change_log (4 entries, newest 2026-12-28) | Change log | 2026-12-28 Design (Mini): 「You don’t have any image uploads yet」 font weight changed to regular (R-037). 2026-12-18: drag-and-drop added. Nothing newer than the spec version read. |

## Related approved specs the spec defers to

The spec's Related Specs line says: 「launcher-uploads-ui-revamp (S05): the Launcher Uploads page. Pins, sorting, delete
confirmation and empty-state text are shared with it.」 Its drag-and-drop section defers to the same page for limits.

| Source | Authority | Used for |
|---|---|---|
| [myedit/features/launcher-uploads-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-uploads-ui-revamp.md) (PM Christine Lin, updated 2026-12-08, `ready_for_rd`, ME-1839; answered #6eec00eab535, #e69c50f8e6d3) | Approved spec | Sorting: pinned and unpinned files are sorted separately, the choice is kept in the browser (R-022). 20-file limit: over 20, only the first 20 upload, the rest are skipped with an error dialog (R-016). Its dialog strings are not quoted as Expected Results here (the run compares with the Launcher page instead). |
| [myedit/features/video-editor-add-upload-ui-on-left-panel.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-add-upload-ui-on-left-panel.md) | Approved spec, other editor | Not used: the Video Editor's own panel (a separate feature). |
| [myedit/features/redirect-business-features-to-myedit-business.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/redirect-business-features-to-myedit-business.md) | Approved spec | Read for spec note 8.1 (4): the Back button rule on design projects it holds. Its Back rule is the one this spec says it does not change, while also saying the editor has no Back button: Q-1. |
| [myedit/product-rules/derived-photo-panel-stock-and-uploads.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-photo-panel-stock-and-uploads.md) (written from code by the schedule, 「未經人確認」) | Code-derived (may not set an Expected Result) | How today's panel works, as background only: today's Uploads panel shows only when signed in (behind Q-6); today's 「Upload your photo」 adds to the list only, which the spec changes (R-010); today's click on a thumbnail replaces the background when the background is selected (rows add with nothing selected, R-039). |

## eBugs

`list_ebugs` was refused by this session's permission mode (not run). No agent-registered ticket list was read; this is
not proof of none. The feature has no build yet, so no ticket can exist for it on the test site.

## Knowledge to park

This run writes only inside the feature folder, so the fact below is kept here instead of the product inbox
(`library/myedit/knowledge/inbox.md`). A person parks it with `knowledge.ts myedit/photo-editor-v2-uploads-ui-revamp
inbox add` at the wrap-up, for the domain-knowledge skill.

- From Knowledge Center `myedit/product-rules/derived-photo-panel-stock-and-uploads.md`, read 2026-12-29: before this
  feature, the Photo Editor V2 Uploads panel shows only when signed in, and its 「Upload your photo」 adds the photo to
  the list only, not to the canvas (code-derived, not PM-confirmed).

## Not used

- Bulk-delete dialog wording from `creations-uploads-multi-select-batch-download.md`: that is multi-select delete, not the
  single-file Delete the info card opens.
- Engine notes from the mounted Editing Service knowledge base (layer order, image downscale): not product behaviour
  this spec states.
