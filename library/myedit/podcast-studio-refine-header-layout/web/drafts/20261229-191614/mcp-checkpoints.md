# MCP checkpoints — myedit/podcast-studio-refine-header-layout (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-29 19:17 +0800 · Test Case creation · draft 20261229-191614
- Agent: Claude Code session (spec-agent-v2, REQ-001, no human review during drafting). Product: MyEdit. Connection: cl-knowledge-center-myedit (read-only). Env: demo https://demo.myedit.online; no build with this feature yet, the site was not opened in this stage.
- Calls: get_document myedit/features/podcast-studio-refine-header-layout.md (ok, ready_for_rd, version 5385d25, same as the spec file); get_spec_change_log for it (ok, 2 entries, both 2026-11-26); search_knowledge 「Podcast Studio header layout: Image / Video / Audio menu, file name and save status, Undo / Redo position」 (ok, 8 results); search_knowledge 「Photo Editor Video Editor header 檔名 儲存狀態 Undo Redo 位置 Get Credits Export & Share」 (ok, 8 results); search_knowledge 「Photo Editor header file name save status Saved Saving cloud icon」 (ok, 8 results, code-derived); search_knowledge 「Podcast Studio entry points: Launcher top menu, Audio Editor, Online Voice Recorder, My Projects open project」 (ok, 8 results); list_ebugs scope all open (refused by the session's permissions, not read).
- Returned project: MyEdit on every reply.
- Result: R-001 – R-014 from the spec; entries R-019 from two other ready_for_rd specs; Q-2 – Q-7 from code-derived pages that the spec does not settle.
- Status: resolved for authoring. Unresolved: Q-1 – Q-7; open eBugs not checked (list_ebugs refused). Not checked: Figma (not read in this run).

## Next checkpoints (to record when they happen)
- Test Case review (after the review page is saved), before the first run on the feature build, after the run, before each eBug.
