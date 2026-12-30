# Update plan — myedit/podcast-studio-change-my-favorites-to-pinned / web: new table → draft 20261230-014732

A new table (no approved version): 49 rows, TC-001 – TC-049, all `new`, from R-001 – R-027. Every row waits for a demo
build with this feature (none exists on 2026-12-30). Spec status `ready_for_rd`.

## Not added (value check)
- Figma reads (both Spec Sources links): park — not read in this run and not owed (run brief); the pin's place and look are held as Q-1 (TC-014) until someone compares with the Design.
- MUI rows: drop for this draft — MUI is not part of it (run brief); the spec adds no string (R-010).
- Projects opened from Audio Editor or Online Voice Recorder: drop — this spec does not name them (the panel-names spec of the same release does); a reviewer may add an entry UI pass.
- Microsoft Edge: drop — Podcast Studio also supports desktop Edge (launcher-uploads-ui-revamp.md), but this table is desktop Chrome; KP-064.
- Signed-out use of the panels: drop — the spec is silent and the panels hold the account's own files.
- Launcher › Uploads' own pinned layout (divider line, sort options, its hover order of More and pin): retire to the Launcher Uploads table — another spec; here only the shared pin state is checked (TC-031 – TC-037, TC-039).
- Pinning while a search is active, and the place of a deleted pinned item in Launcher: drop — the spec states nothing for them.
- Open eBugs for the feature (standing input 2): not checked — `list_ebugs` was refused in this session; no regression rows (`mcp-checkpoints.md`).
- Build checks (standing input 3): none — no Testing Request or RD Note exists yet.
- Code-derived Knowledge Center pages (derived-podcast-library.md, derived-creation-favorites.md): not a source of Expected Results; used only for how to reach the panels (Preconditions, Notes) and for Q-2.
- Fixtures to prepare now: TC-038 / TC-039 need hearts set on the current demo build **before** the feature build is deployed (one-way state: the old build disappears with the deploy).
