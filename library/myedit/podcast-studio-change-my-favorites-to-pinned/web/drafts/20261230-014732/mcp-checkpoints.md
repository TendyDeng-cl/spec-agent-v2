# MCP checkpoints — myedit/podcast-studio-change-my-favorites-to-pinned (web)

Append-only audit (Contract Runner myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 01:48 TST · Test Case creation · draft 20261230-014732
- Agent: Claude Code session (spec-agent-v2, unattended new-table draft, REQ-001). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo (https://demo.myedit.online); no build with this feature yet, site not opened in this stage.
- Spec read: the archived spec file given by the run (version 8459bd6, retrieved 2026-12-30), copied into specs/2026-12-30/.
- Calls: search_knowledge 「Podcast Studio My Favorites Pinned pin 置頂 收藏 Library」 (ok, 8 results); list_specs status ready_for_rd (ok, output too large to show, saved by the client, not read further: the spec's status is given by get_spec_change_log and the search header); get_spec_change_log podcast-studio-change-my-favorites-to-pinned.md (ok, 5 entries, newest 2026-12-24 ready_for_rd); list_ebugs scope all (refused: permission denied in this session); get_document myedit/features/launcher-uploads-ui-revamp.md (ok); search_knowledge 「Podcast Studio My Library See All search Add Audio welcome screen favorite heart sort」 (ok, 8 results); get_document myedit/product-rules/derived-podcast-library.md (ok, code-derived); get_document myedit/product-rules/derived-creation-favorites.md (ok, code-derived).
- Returned project: MyEdit on every reply.
- Result: requirements R-001 – R-027 from the spec (and KB rules); code-derived documents used only for Preconditions and Q-2.
- Status: resolved for authoring. Unresolved: Q-1 – Q-4; open eBugs not checked (list_ebugs refused).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on a build with the feature, after the run, before each eBug.
