# Knowledge Center — myedit/photo-editor-v2-title-template (web), draft 20261230-062210

Standing input 7 (product profile). Connection: `cl-knowledge-center-myedit`, read-only. Every reply below said
「📌 專案：MyEdit（myedit）」. Calls are logged in `mcp-checkpoints.md`.

## The spec
- `myedit/features/photo-editor-v2-title-template.md` — PM Erin Chiu, `ready_for_rd` (「PM 已確認，RD 可開工」), updated
  2026-12-28, version token 2418b0c2b4b1be4328ddfeccbed0780f5ad6b79a, Jira ME-585, Priority P1, Alpha 2027-01-12, RD Joseph
  Chen, Design ready (UI owner Mini). Search results mark it 「尚未上線，預計 2027-01-28 隨 v6.1 上線」.
  https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-title-template.md
  **Authority: approved spec.** It sets the Expected Results. The archived copy given for this run (the spec set's only
  file) is the same version.
- Linked questions, all answered and merged into the spec (authority: answered question):
  - #a8a966dd7044 (RD Carrey Huang, 2026-12-08): one shared Text panel and CMS list; combo templates in a separate
    category shown only in Photo Editor. RD note: in one browser visit the two editors share the loaded template list and
    the Recently Used record, and the front end must keep combo templates out of Video Editor → R-007 (hidden clause).
    https://rdccwebengine.clt.gocyberlink.com/questions/a8a966dd7044
  - #7497cc24f2af (RD, 2026-12-15): no Content Version raise; current live versions show only Basic, Daily, Simple and
    Recently Used; combo templates never in those three; subtitle tools use designated templates → R-005, R-008, R-009.
    https://rdccwebengine.clt.gocyberlink.com/questions/7497cc24f2af
  - #a53be8cc2313 (PM Erin Chiu, 2026-12-28): element moves are not limited; the group box grows; reason given: the user
    can Undo → R-035, R-036. https://rdccwebengine.clt.gocyberlink.com/questions/a53be8cc2313

## Change log (get_spec_change_log, 12 entries, 2026-12-08 → 2026-12-28)
Created 2026-12-08; ready_for_rd since 2026-12-11 (toggled 12-09); CMS section 12-11; RD answers merged 12-08 and 12-15;
CMS type `mgt` 12-24; element move range 12-28. No spec set existed before this one, so every entry is new to this table.

## Related sources read (context only)
- `myedit/product-rules/derived-title-template-panel.md` (updated 2026-12-29) — **code-derived, 「未經 PM 確認」: may not
  set an Expected Result.** The spec cites it for the Recently Used rule (「沿用現行規則」). Used for: Recently Used is
  written when a template is added (consistent with R-018); the panel today shows only Basic, Daily, Simple and Recently
  Used (consistent with R-008); the new Photo Editor page is `/photo-editor/online-image-editor` (Notes only). Its
  「click a plain template → typing state with the text highlighted」 is for single-text templates and does not apply to
  combo templates (R-015 wins).
  https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-title-template-panel.md
- `myedit/product-rules/derived-premium-features-overview.md` (search excerpt) — code-derived: paid text templates are
  visible to non-Premium accounts and clicking one opens the upgrade dialog; the spec adopts it with a PM confirmation
  (2026-12-08) → R-017.
- `myedit/features/photo-editor-v2-try-with-watermark-before-buy.md` (search excerpt) — **PM 還在確認中 (draft), also v6.1**:
  signed-in free users would add paid assets straight to the canvas with no upgrade dialog. It contradicts R-017 if it
  ships; draft specs do not set Expected Results → Open question Q-1.
- `myedit/features/photo-editor-v2-support-multi-element-selection.md` (search excerpt, ready_for_rd): title templates
  join a multi-selection as a whole group; Text Opacity version A / B depends on whether
  `photo-editor-add-opacity-setting-for-text` has shipped → R-051, Q-9.
- Editing Service tech guides (mounted read-only, search excerpts): engine background only, no rows.

## Not checked
- `list_ebugs` was refused in this session (permission), so the agent-registered tickets were not read. No ticket can
  exist for a feature with no build yet; re-run it before the first run.
- Figma (PM spec 4525-4890, User Flow 4512-503, Design 5424-6447): not read in this run, by instruction.
