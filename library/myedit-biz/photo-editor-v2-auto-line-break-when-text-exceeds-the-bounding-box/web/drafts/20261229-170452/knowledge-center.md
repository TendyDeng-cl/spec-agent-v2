# Knowledge Center — myedit-biz/photo-editor-v2-auto-line-break-when-text-exceeds-the-bounding-box (web), draft 20261229-170452

Standing input 7 (analysis.md; product profile), each source marked by its authority. Only an approved spec or a
person's decision sets an expected result; code-derived documents and search summaries are context. Connection:
cl-knowledge-center-myedit-biz (📌 MyEdit Biz on every reply); the MyEdit connection was not used.

| Source | Authority | Used for |
|---|---|---|
| [features/photo-editor-v2-auto-line-break-when-text-exceeds-the-bounding-box.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/photo-editor-v2-auto-line-break-when-text-exceeds-the-bounding-box.md) (version 78bc219) | PM spec, ready_for_rd, 2026-12-01 (Erin Chiu), MB-465; Alpha 2027-01-12, Priority P2; search marks it 「尚未上線，預計 2027-01-28 隨 v2.1 上線」 | every requirement |
| get_spec_change_log (same spec, 5 entries) | record of PM edits | 2026-11-30 moved from MyEdit and marked ready_for_rd; 2026-12-01 15:55 edge wrap stays Auto width, fixed max width formula, direction switch, Undo / Redo, feature-off rules, vertical text this time; 2026-12-01 16:00 Title template lines removed (Photo Editor does not apply). No change after 2026-12-01 |
| list_questions (specPath = this spec) | question queue | 0 questions linked |
| [product-rules/derived-photo-editor-text-auto-line-break.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-photo-editor-text-auto-line-break.md) (updated 2026-12-25) | code-derived by schedule, 「未經人確認」 | context only: no side handles on Biz text (Q-1), no user setting to turn the feature off (Q-2), 2 px touching tolerance (Q-3), direction switch rewraps long Auto width lines (Q-4), wrapped text keeps its width on style change (Q-5) |
| [editing-service/tech-guides/editor-feature-to-engine-photo-elements.md](https://rdccwebengine.clt.gocyberlink.com/doc/editing-service/tech-guides/editor-feature-to-engine-photo-elements.md), [editor-feature-to-engine-photo-canvas-project.md](https://rdccwebengine.clt.gocyberlink.com/doc/editing-service/tech-guides/editor-feature-to-engine-photo-canvas-project.md), [editor-engine-faq-photo-elements.md](https://rdccwebengine.clt.gocyberlink.com/doc/editing-service/tech-guides/editor-engine-faq-photo-elements.md) (search results, read-only Editing Service KB) | code-derived tech guides | context: Biz text has four corner handles and rotate only (Q-1); the engine's wrap width never goes below the widest single character (R-024 consistent) |
| [features/batch-editor-add-text.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/batch-editor-add-text.md) › Text Style (search result) | another feature's PM spec | context: Photo Editor V2 text has Direction Horizontal / Vertical, Letter Spacing, Line Spacing (Q-6) |
| list_ebugs (scope all, open) | agent-registered eBugs only | not read: the call was refused in this session (permission); no ticket rows |

Not settled by the Knowledge Center: Q-1 – Q-6 (requirements.md). No question was sent to PM (ask_question only when
the user asks; the Knowledge Center was used read-only).
