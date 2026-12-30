# Knowledge Center — myedit/podcast-studio-change-my-favorites-to-pinned (web), draft 20261230-014732

Standing input 7 (product profile). Connection: `cl-knowledge-center-myedit`, read-only. Every reply below said
「📌 專案：MyEdit（myedit）」. Calls and times: `mcp-checkpoints.md`.

## Authority of each source

| Source | Authority | Used for |
|---|---|---|
| Spec `myedit/features/podcast-studio-change-my-favorites-to-pinned.md` (version 8459bd6, ready_for_rd since 2026-12-24) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/podcast-studio-change-my-favorites-to-pinned.md | Approved spec: may set Expected Results | Every requirement R-001 – R-026 |
| Answered question #39e276ac2a14 (RD kevin_yang, 2026-12-02, merged into the spec) — https://rdccwebengine.clt.gocyberlink.com/questions/39e276ac2a14 | Answered question: may set Expected Results | R-001, R-007 (Intro / Outro / Sound Effect have favorites today; the pin replaces the heart) |
| Spec `myedit/features/launcher-uploads-ui-revamp.md` (ready_for_rd, updated 2026-12-08) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-uploads-ui-revamp.md | Approved spec of another feature | Context only: where the Launcher side of the shared pin lives (Uploads page, Audio tab, Uploads / Recordings tags, pin shown on hover). Its own rules (divider line, sort options) belong to its table, not this one |
| Spec `myedit/features/podcast-studio-remove-my-library-and-music-library-names.md` (ready_for_rd, same release) | Approved spec of another feature | Context only: the panel names 「My Library」 and 「Music Library」 stop showing in the same release, so rows name the panels by how they open (Add Audio, Music), never by title |
| `myedit/product-rules/derived-podcast-library.md` (code-derived, 未經人確認) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-podcast-library.md | Code-derived: never sets an Expected Result | How a tester reaches the panels (sidebar, Add Audio on the welcome screen, See All), what the item actions are today (rename and delete only in See All, own items only; drag only while the project has no clip). Used in Preconditions and Notes only |
| `myedit/product-rules/derived-creation-favorites.md` (code-derived, 未經人確認) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-creation-favorites.md | Code-derived: never sets an Expected Result | Today the built-in tabs (Intro, Outro, Sound Effect) keep favorites in a different store from the user's own files (Recordings, Uploads), and update the heart at once with no visible roll-back when the request fails. Hence the failure rows vary both kinds of tab (TC-048 – TC-050) and Q-2 |

## What applies to this draft

- Release: the KC search marks the spec 「尚未上線，預計 2027-01-28 隨 v6.1 上線」; the demo site has no build with it
  yet (run brief). Every row waits for that build.
- Spec change log (5 entries, newest 2026-12-24 → ready_for_rd): no change after the version read here.
- Search for the shared rules (My Library panel, search, See All, welcome screen): no rule beyond the spec; the
  code-derived documents above only describe today's site.
- `list_ebugs`: not run — the call was refused in this session (permission). Open eBugs for the feature are therefore
  not checked (standing input 2); recorded in `mcp-checkpoints.md`.
- Spec status: `ready_for_rd`, so nothing to name in `update-plan.md` for status.
