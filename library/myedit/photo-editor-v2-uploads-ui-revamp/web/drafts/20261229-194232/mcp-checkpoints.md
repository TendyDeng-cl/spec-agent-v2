# MCP checkpoints — myedit/photo-editor-v2-uploads-ui-revamp (web)

Append-only. One block per stage.

## 2026-12-29 19:42 +0800 — Test Case authoring (draft 20261229-194232)

- Product and connection: MyEdit, `cl-knowledge-center-myedit` (read-only use).
- Environment and build: demo (https://demo.myedit.online); no build with this feature yet (Alpha 2027-01-12 per list_specs), so no build read.
- Calls made:
  - get_spec_change_log `myedit/features/photo-editor-v2-uploads-ui-revamp.md` → 4 entries, newest 2026-12-28 (Design font weight; PM resolution answer).
  - list_questions specPath = the spec → 1 question, #06404ce635d5, promoted.
  - search_knowledge 「Photo Editor V2 Uploads panel pin sort search More info card」 → the spec, the Video Editor upload spec, engine notes.
  - get_document `myedit/features/launcher-uploads-ui-revamp.md` → full Launcher Uploads spec (ready_for_rd).
  - search_knowledge 「Uploads delete confirmation dialog text」 → no single-file delete wording; bulk-delete spec only.
  - search_knowledge 「Photo Editor upload photo format size limit error dialog storage full」 → no Photo Editor V2 limit values in an approved spec.
  - search_knowledge 「Redirect Business features to MyEdit Business Back button design project」 → redirect spec and question #4bec5978d1f2 (promoted).
  - list_specs status ready_for_rd → the spec: Alpha 2027-01-12, P1, RD Lucas Wang, Design ready.
  - get_document `myedit/product-rules/derived-photo-panel-stock-and-uploads.md` → code-derived current behaviour (background only).
  - list_ebugs scope all → refused by the session's permission mode; not retried.
- Unresolved: Q-1 – Q-9 in requirements.md; today's upload format and size limit values for Photo Editor V2 are not in an approved source (rows compare with the build before this feature).
