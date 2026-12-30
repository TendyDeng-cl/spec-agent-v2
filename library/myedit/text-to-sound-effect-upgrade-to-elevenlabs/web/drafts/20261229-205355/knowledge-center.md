# Knowledge Center — myedit/text-to-sound-effect-upgrade-to-elevenlabs (web), draft 20261229-205355

Connection: cl-knowledge-center-myedit (read-only). Every reply named 「📌 專案：MyEdit（myedit）」.
Standing input 7 (product profile `spec-agent-v2.md`). Calls: `mcp-checkpoints.md`.

## Sources and their authority

| Source | Link | Authority | Used for |
|---|---|---|---|
| PM spec `myedit/features/text-to-sound-effect-upgrade-to-elevenlabs.md`, version 12d0448fe5b40a5ab27d39d9c616d1c98f33994b, spec_status ready_for_rd, updated 2026-12-16, PM Christine Lin, Jira ME-1844 | https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/text-to-sound-effect-upgrade-to-elevenlabs.md | Approved spec: sets Expected Results | Every requirement R-001 – R-079 |
| Answered questions merged into the spec: #16a4980ba290 (names), #a821d6097c93 (reload / close tab), #2b2d6e545d92 (failure card text), #332e0afc00ae (no Download All on phone width), #d2a3c6969564 (feature id and action ID) | https://rdccwebengine.clt.gocyberlink.com/questions/16a4980ba290 · …/a821d6097c93 · …/2b2d6e545d92 · …/332e0afc00ae · …/d2a3c6969564 | Person's decision (PM / PM-side), already in the spec text | R-046, R-042, R-035, R-067, R-070 |
| Spec change log (6 entries, 2026-11-30 – 2026-12-16) | same spec link, `get_spec_change_log` | Record of the decisions above | Confirms nothing changed after 2026-12-16 |
| `myedit/product-rules/derived-ai-sound-effect-generator-settings.md` (updated 2026-12-29) | https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-ai-sound-effect-generator-settings.md | Code-derived, 「未經 PM 確認」: may NOT set an Expected Result | Context only: today's tool (800-character prompt, fixed 10 s and 3 results, Try Prompt replace dialog, Download All in the 「More」 menu, results lost on reload). Rows that say 「as now」 record what the site does. |
| `myedit/product-rules/derived-cloud-storage-warnings-and-video-download-limit.md` (updated 2026-12-25) | https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-cloud-storage-warnings-and-video-download-limit.md | Code-derived, unconfirmed: may NOT set an Expected Result | Context only for R-054 – R-056 (the spec cites it as the site-wide short-task rule); the rows quote only the spec's words (「Don't show again」, 「Generate Anyway」, 「Upgrade」, 「Manage」). |
| `search_knowledge` summary for the feature | (search) | Search summary: may NOT set an Expected Result | Found the sources above. |

## What applies

- The spec is `ready_for_rd` (「PM 已確認，RD 可開工」); the search result marks it 「尚未上線，預計 2027-01-28 隨 v6.1 上線」. The test site has no build with it yet, so every row waits for the build.
- Rates are not decided (the spec's own Open question): the action ID exists on stage only. Stage credit data never establishes production charges; the price rows check the stated formula and record the values (Q-1).
- Design status `pending` (owner UJ, due 2026-12-31); the spec's screens are PM mock-ups and 「實際 UI 由 designer 定義」. Figma was not read in this run (Q-2).
- `list_ebugs` was refused in this session (permission), so open agent-registered tickets were not listed; no regression rows come from it (0 would not have been proof of none anyway).
- Questions this analysis leaves open were not sent to PM (`ask_question` only on the user's request).
