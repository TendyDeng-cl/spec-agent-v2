# Knowledge Center — myedit/podcast-studio-refine-header-layout (web), draft 20261229-191614

Standing input 7 (product profile), done the myedit-qa-knowledge way: each source is marked by its authority. Only an
approved spec, an answered question or a person's decision sets an Expected Result; code-derived pages
(「自動整理的產品現況，不是 PM 規格」) and search summaries are context only (Open questions, test setup).
Connection: cl-knowledge-center-myedit; every reply said 📌 專案：MyEdit（myedit）.

| Source | Authority | Says | Used for |
|---|---|---|---|
| [myedit/features/podcast-studio-refine-header-layout.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/podcast-studio-refine-header-layout.md) | PM spec, ready_for_rd (PM Christine Lin, updated 2026-11-26, version 5385d25, Jira ME-1811); not live, planned with v6.1 on 2027-01-28; Priority P1 | The three header changes, what stays, no back button, Audio Merger unchanged | R-001 – R-014 |
| Spec change log (get_spec_change_log, 2 entries) | record of PM edits | 2026-11-26 00:16 created with the Figma's three changes; 00:18 PM decisions on the back button and scope added, set ready_for_rd | confirms the spec set is current |
| [myedit/features/Launcher Direct Top Menu Feature Links to Editing Pages Instead of SEO Pages.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/Launcher%20Direct%20Top%20Menu%20Feature%20Links%20to%20Editing%20Pages%20Instead%20of%20SEO%20Pages.md) › rule 9 | PM spec, ready_for_rd, planned with v5.12 (2026-12-30), answered question #12891ebcd694 | Launcher top menu › Podcast Studio goes straight to /en/audio-editor/podcast-studio/edit when signed in | entry R-019, TC-027 |
| [myedit/features/podcast-studio-remove-my-library-and-music-library-names.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/podcast-studio-remove-my-library-and-music-library-names.md) › change 6 | PM spec, ready_for_rd (PM 2026-12-02) | Projects opened from Audio Editor and Online Voice Recorder open the same Podcast Studio editor | entries R-019, TC-029, TC-030 |
| [myedit/product-rules/derived-audio-merger-timeline-rules.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-audio-merger-timeline-rules.md) › 編輯畫面上方列 | code-derived, not confirmed | Podcast Studio and Audio Merger share the outer header (logo, top menus, credits, avatar); Podcast's bar below the header holds the renameable file name (at most 20 characters shown) and cloud save status on the left, the transcript search box in the middle and Undo / Redo on the right | Q-2, Q-3, Q-4; R-020 context |
| [myedit/tech-guides/derived-cloud-project-management.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/derived-cloud-project-management.md) | code-derived, not confirmed | Cloud save states (no edit, edited, saving, saved, full, offline, generating) drawn as an icon with a tooltip | Q-7; TC-012 – TC-014 states |
| [myedit/product-rules/derived-tool-landing-page-entry-area.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-tool-landing-page-entry-area.md) | code-derived, not confirmed | The in-app Podcast Studio intro page: New Project, 「Recently Used」 (up to 3), 「More projects」 to My Projects › Audio | primary entry path (Preconditions only) |
| [myedit/product-rules/derived-podcast-shared-project.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-podcast-shared-project.md) | code-derived, not confirmed | Share link from 「Export & Share」 or My Projects; 「Export & Share」 cannot be pressed with no clips | Q-6, TC-031 setup |
| list_ebugs (scope all, open) | — | Not read: the call was refused in this session | rule 3 regression rows not checked (update-plan.md) |

Not settled by the Knowledge Center: the bar below the header (Q-2), Audio Merger's top menus (Q-3), long names (Q-4),
which item list the menus keep (Q-5), the shared view (Q-6), which save states (Q-7). The exact look waits for the
Figma, which this run does not read (Q-1).
