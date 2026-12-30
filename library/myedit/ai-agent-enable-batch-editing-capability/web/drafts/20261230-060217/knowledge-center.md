# Knowledge Center — myedit/ai-agent-enable-batch-editing-capability (web), draft 20261230-060217

Standing input 7 (profile › spec-agent-v2.md). Connection: cl-knowledge-center-myedit only; every reply below said
「📌 專案：MyEdit（myedit）」. Calls are logged in `mcp-checkpoints.md`.

## The spec
- `myedit/features/ai-agent-enable-batch-editing-capability.md`, version token 82e8c0282e15ade31fcad5325195e90f0ec9a15a,
  PM Christine Lin, updated 2026-12-17, spec_status `ready_for_rd` (Jira ME-1914). Search results mark it 「尚未上線，預計
  2027-01-28 隨 v6.1 上線」. Link: https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/ai-agent-enable-batch-editing-capability.md
  Authority: approved spec — sets Expected Results.
- Change log (get_spec_change_log): 2026-12-17 22:55 created (「AI Agent batch 生成 Phase 1（上限 10、全部攤開）」);
  2026-12-17 22:56 status → 「PM 已確認，RD 可開工」. No change after that, so the text read for this draft is current.
- Questions linked to the spec (list_questions specPath): 0.

## Related specs (context only, not sources of rows)
- `myedit/features/ai-agent-support-uploading-up-to-50-files.md` (ready_for_rd, v5.12): the Agent input takes up to 50
  files per message; each tool keeps its own limit and the Agent explains a stricter limit in the chat. Used only for
  the precondition of the 11-file rows (R-015): uploading 11 photos is possible in the input.
  https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/ai-agent-support-uploading-up-to-50-files.md
- `myedit/features/agent-support-audio-tools.md` (ready_for_rd, v6.1): AI Music Generator, Lyrics to Song and Text to
  Sound Effect become Complete in Agent; single audio card = title (Creations name), cloud icon, play, download; no CTA;
  it says batches are defined by this spec. Used to know which audio requests reach a Complete in Agent tool (rows
  TC-041 – TC-053) and for Q-7 (Lyrics to Song noun).
  https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/agent-support-audio-tools.md
- `myedit/product-rules/derived-agent-in-chat-tools.md` (自動整理的產品現況，不是 PM 規格 — code-derived, may not set an
  Expected Result): today the Agent charges with no confirm dialog and shows one generating card with a remaining
  time (images count down from 1 minute). Used only to note that the per-cell estimate values are not judged (R-017).
  https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-agent-in-chat-tools.md

## Not available
- `list_ebugs` was refused in this session (permission), so the agent-registered tickets were not listed; the feature
  is not built yet, so no ticket is expected (rule 3 regression rows: none).
