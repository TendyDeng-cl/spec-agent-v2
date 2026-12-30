# Knowledge Center — myedit-biz/import-source-from-creations-uploads-to-all-tools (web), draft 20261230-071608

Standing input 7 (product profile). Connection: cl-knowledge-center-myedit-biz only; every reply said 「📌 專案：MyEdit
Biz（myedit-biz）」. Read 2026-12-30. Calls are logged in `mcp-checkpoints.md`.

## The spec
- [myedit-biz/features/import-source-from-creations-uploads-to-all-tools.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/import-source-from-creations-uploads-to-all-tools.md)
  — **approved spec** (ready_for_rd, PM Christine Lin, updated 2026-12-28, Jira MB-482, Priority P1, RD Lucas Wang,
  Alpha 2027-01-12, release v2.1 planned 2027-01-28; Design in progress, UI owner Mini, due 01/05). Sets expected
  results. The text was supplied for this run as version d349fe8 (`specs/2026-12-30`).
- Change log (get_spec_change_log, 4 entries): 2026-12-02 created from Figma B10 and marked ready for RD; 2026-12-22
  tool-list changes (Marketplace Design dropdown, AI Image Generator Reference image popup, Video Edit by Chat Replace
  video) and the tag row wrapping onto several rows; 2026-12-28 Storage block in the popup's left side. All are in the
  version read; nothing changed after it.
- Questions linked to the spec (list_questions specPath): 0.

## Related approved specs (may set an expected result where this spec names them)
- [launcher-creations-ui-revamp.md (B04)](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-creations-ui-revamp.md)
  — approved. 「Creations that need an upgrade」 = results that keep a watermark unless the user upgrades; the upgrade
  dialog is titled 「Upgrade to use this creation」 and its 「Upgrade now」 opens today's subscription window. Used for
  R-048 / R-049 (only the title is asserted; the body and buttons stay in Notes as B04's).
- [support-recent-files-in-import-area-to-all-tools.md (B11)](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/support-recent-files-in-import-area-to-all-tools.md)
  — approved, same release. Recent shows in the Launcher file-select popup below its two buttons; using a file in the
  B10 popup updates its last-used time. Used for R-006 and R-045 (Q-12); B11's own rules are not rows here.
- [creations-uploads-multi-select-batch-download.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/creations-uploads-multi-select-batch-download.md)
  — approved; batch-download dialogs, not this popup. Not used.

## Code-derived documents (「未經人確認」: may not set an expected result)
- [product-rules/derived-small-screen-mask.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-small-screen-mask.md)
  — mask at 1200 px wide **or less** (the spec says 「below 1200 px」): Q-2, TC-010 records 1200 px.
- [product-rules/derived-cloud-storage.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-cloud-storage.md)
  and [tech-guides/derived-cloud-file-manager.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/tech-guides/derived-cloud-file-manager.md)
  — today's storage-full messages differ by plan; the spec says only 「today's storage-full dialog」, so TC-034 expects
  the dialog without quoting it (Q-10).

## Not checked
- `list_ebugs` was refused in this session (permission), so no agent-registered ticket list was read; the feature is
  not built yet, so no ticket is expected. ECL tickets outside the agent registry are not visible through this server.
- The MyEdit S10 spec (another product's knowledge base) and the Figma boards: not read in this run.
