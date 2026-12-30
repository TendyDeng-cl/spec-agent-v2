# Knowledge Center — import-source-from-creations-uploads-to-all-tools (web), draft 20261229-200717

Connection: `cl-knowledge-center-myedit` only (read-only). Every reply below said 「📌 專案：MyEdit（myedit）」.
Call log: `mcp-checkpoints.md`.

## Spec and status
- The spec: `myedit/features/import-source-from-creations-uploads-to-all-tools.md`, version token 7fb766398a5f4c756b16c05c4decc8660b90d97c,
  PM Christine Lin, updated 2026-12-28, `spec_status: ready_for_rd`, Jira ME-782, Design ready (UI owner Mini), not live yet
  (planned 2027-01-28 with v6.1). Link: https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/import-source-from-creations-uploads-to-all-tools.md
  Authority: approved spec — sets Expected Results.
- Change log (`get_spec_change_log`, 7 entries, newest 2026-12-28 16:48): Storage on the popup's left side added 2026-12-28
  (PM text + Design); Create from Scratch Upload Photo tile 2026-12-28 (#27f5d15f4e64); 2026-12-22 tool-list rulings and the tag
  row that wraps; 2026-12-02 creation, ready for RD, upgrade-needed creations and no More / pin in the popup. Everything in the
  change log is already in the spec text read for this draft; nothing newer than the read version.

## Questions linked to the spec
- #27f5d15f4e64 (answered and merged, Christine Lin, 2026-12-28): Create from Scratch's choose-size Upload Photo tile opens the
  dropdown; popup Image only. Authority: answered question — in the spec as R-084.
- #3c8a29e382cb (open, waiting for PM since 2026-12-28): how many audio files Audio Merger can pick at once from Choose from
  MyEdit. Not answered → Q-2 (no limit asserted).
  https://rdccwebengine.clt.gocyberlink.com/questions/3c8a29e382cb
- One more open question exists on the spec that this account cannot list (not assigned to it); its content is unknown.

## Shared rules read (search_knowledge)
- `myedit/features/launcher-uploads-ui-revamp.md` (S05, approved, not live): Uploads sort options and that pinned and unpinned
  files are sorted apart; the sort choice is kept in the browser; empty-tab strings; the Audio tags All / Uploads / Recordings;
  only files uploaded inside projects (Photo Editor, Video Editor, Podcast Studio, AI Video Storytelling) are kept in Uploads.
  Authority: approved spec — used for R-017 and the fixture note. https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-uploads-ui-revamp.md
- `myedit/features/photo-editor-v2-add-creations-ui-on-left-panel.md` (S07) and `launcher-creations-ui-revamp.md` (S04),
  approved: the upgrade window has title 「Upgrade to use this creation」, body 「This creation has a watermark on your current
  plan. Upgrade to use it without a watermark and unlock all premium features.」 and 「Upgrade now」, which opens the
  subscription window. Authority: approved spec named by this spec — used for R-068.
  https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-add-creations-ui-on-left-panel.md
- `myedit/features/support-recent-files-in-import-area-to-all-tools.md` (S11, approved, not live): the Recent row and its See all
  that opens this popup. Separate feature: not part of this table, except the last-used ordering this spec states (R-058, Q-10).
- `myedit/product-rules/derived-cloud-storage-warnings-and-video-download-limit.md`: code-derived, not confirmed by a person.
  It describes today's storage-full dialogs (Upgrade or Manage by plan). Authority: may not set an Expected Result; the spec only
  says 「today's storage-full dialog」, so R-032's row records which dialog shows (Q-12).
- `myedit/features/podcast-studio-support-import-source-from-creations.md` (v6.2): Podcast Studio's own Add Audio window
  modelled on this popup. Different feature, not in this table.

## Known eBugs
- `list_ebugs` was refused in this session (permission), so the feature's registered tickets were not listed. The feature is
  not built yet, so no regression rows are expected; re-check at the first run (standing input 2).
