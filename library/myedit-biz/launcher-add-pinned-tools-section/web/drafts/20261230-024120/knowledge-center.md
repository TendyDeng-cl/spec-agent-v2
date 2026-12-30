# Knowledge Center — myedit-biz/launcher-add-pinned-tools-section (web), draft 20261230-024120

Standing input 7 (analysis.md; product profile). Each source is marked by its authority: only an approved spec or a
person's decision sets an expected result; code-derived documents (「未經人確認」) and search summaries are context that
point at what the spec leaves unsaid (Open questions), never a row's only basis.
Connection: cl-knowledge-center-myedit-biz only; every reply said 「📌 專案：MyEdit Biz（myedit-biz）」.

| Source | Authority | Used for |
|---|---|---|
| [features/launcher-add-pinned-tools-section.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-add-pinned-tools-section.md) | PM spec, ready_for_rd (PM confirmed, RD may start), updated 2026-12-23 (Christine Lin), Jira MB-486, version 8791b17; Priority P1, Alpha 2027-01-12, RD Niki Wei, planned for v2.1 (2027-01-28); Design in progress (UI owner Mini) | the spec file (read straight from the KC, archived with its version); R-001 – R-044 |
| Spec change log (get_spec_change_log, 6 entries, 2026-12-02 – 2026-12-23) | record of PM edits | confirms every rule in the spec text was added on the dates the spec gives (Unpin tooltip 12-15, leave-before-save 12-11, guests 12-11, save failure toast 12-07, unpin toast and no Undo 12-03, loading / load failure / no leave prompt / account switch 12-23); nothing beyond the spec text |
| list_questions (specPath) | question inbox | 0 questions linked to the spec |
| [product-rules/derived-small-screen-mask.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-small-screen-mask.md) (search) | code-derived, 「未經 PM 確認」 (kc-scan 2026-12-29) | mask at 1200 px **or less**, while the spec says below 1200 px (Q-2); mask texts not used (spec says "today's mask") |
| [product-rules/derived-launcher-home.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-launcher-home.md) › Tool Categories (search) | code-derived | the four categories and today's tools in each; no tool is listed in two categories (Q-3); not used for row order (recorded on the build as a baseline) |
| [features/launcher-guest-access.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-guest-access.md) (search) | PM spec, ready_for_rd, MB-470, v2.1 | guests can browse the Launcher once MB-470 is live; TC-053 waits for a build with it (Q-11) |
| [features/launcher-add-global-search.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-add-global-search.md) (search) | PM spec, ready_for_rd | Recommended for you picks from pinned tools: another table (R-042 not testable here) |
| [meetings/2026-12-18.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/meetings/2026-12-18.md) (search) | meeting notes, not a spec | QA to check whether Launcher Guest Access is already being tested (context for Q-11) |
| list_ebugs (all, open) | — | not called: the permission was refused in this session; no ticket list was read (rule 3 regression rows: none, the feature has no build yet) |

The spec cites MyEdit questions (#72fd9d3e240f, #26afc689de81, #c25bd1be7363, #17f725d705df, #62baf047d1a9,
#3593d2a8164f, #bf224eda461a) and the MyEdit S02 spec; they live in the MyEdit knowledge base (another connection) and
were not read. The spec states each ruling itself.
