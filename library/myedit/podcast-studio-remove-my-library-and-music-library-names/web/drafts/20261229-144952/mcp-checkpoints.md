# MCP checkpoints — myedit/podcast-studio-remove-my-library-and-music-library-names (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 14:51 +0800 · Test Case creation · draft 20261229-144952
- Agent: Claude Code session (spec-agent-v2, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit. Env: demo (https://demo.myedit.online); no build with this feature yet, site not opened in this stage.
- Spec: read from the Knowledge Center beforehand (get_document, version cbdda8d7457c105c5b0390c063497c8afdfe6da3, ready_for_rd).
- Calls: get_spec_change_log for the spec (ok, 4 entries, newest 2026-12-09); search_knowledge 「Podcast Studio Add Audio panel My Library Recordings Uploads See All Storage」 (ok, 8 results); search_knowledge 「Podcast Studio Music panel Music Library Intro Outro Sound Effect Uploads Import Music」 (ok, 8 results); list_ebugs scope all (refused: no permission in this session).
- Returned project: MyEdit on every reply.
- Result: no rule beyond the spec; derived-podcast-library.md (code-derived) names the Add Audio panel 「My Cloud Library」 against RD #ccb8c4e17a58 (「My Library」) — the RD answer is used, rows check both names are absent. Later-version specs (Creations import v6.2, Pinned v6.1) noted as not this table.
- Status: resolved for authoring. Unresolved: Q-1 – Q-5; known tickets not read (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run, after the run, before each eBug.
