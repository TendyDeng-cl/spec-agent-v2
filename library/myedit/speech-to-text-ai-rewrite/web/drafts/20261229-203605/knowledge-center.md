# Knowledge Center — myedit/speech-to-text-ai-rewrite (web), draft 20261229-203605

Standing input 7 (product profile), done the myedit-qa-knowledge way: each source is marked by its authority. Only an
approved spec or a person's decision sets an expected result; code-derived documents and search summaries are context
(a difference goes to PM as an Open question). Connection: cl-knowledge-center-myedit, read-only; every reply said
「📌 專案：MyEdit（myedit）」.

| Source | Authority | Used for |
|---|---|---|
| [myedit/features/speech-to-text-ai-rewrite.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/speech-to-text-ai-rewrite.md) (version 3b77be5, the spec file of this set) | PM spec, `ready_for_rd` since 2026-12-02, updated 2026-12-18 (Christine); answered questions #9b080456842a, #006bc0279af7, #c5194f5043c1 merged into it | every requirement R-001 – R-087 |
| `get_spec_change_log` (8 entries, newest 2026-12-28) | record of PM / Design edits | confirms the newest rules (2026-12-18: sample-audio Regenerate, the hint; 2026-12-15: Original Version updates, Clean Up renamed Clean Transcript). The 2026-12-23 and 2026-12-28 entries are Design (Figma) style edits only (「New Version (Click to edit)」 box, mobile margin): Figma not read in this run |
| `list_specs` (ready_for_rd) | spec register | status `ready_for_rd`, Alpha 2027-01-12, Priority P1, RD assigned, 2 questions not dispatched (the spec's two PM questions) |
| `search_knowledge` hits on [myedit/features/speech-to-text-ai-clean-up.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/speech-to-text-ai-clean-up.md) | PM spec of the sibling feature (ready_for_rd, same v6.1 release) | context only: the Clean Transcript tab and its empty state belong to that spec; this table only checks that the tab shows an empty state (R-020) and uses Clean Transcript as a comparison (R-046) |
| [myedit/product-rules/derived-speech-to-text-tool.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-speech-to-text-tool.md) (updated 2026-12-29) | code-derived by schedule, 「未經人確認」 | context only. It names the language field 「Audio source language」 where the spec says 「Select Audio Language」 (Q-4); the current processing window 「Transcribing....」 (the spec's newer 「Generating transcript...」 wins, R-005); the 12 languages of the dropdown (test data for the R-071 language rows, never an expected value); after a result the language and Generate disappear today |
| `search_knowledge` hits on `tech-guides/derived-credit-system.md`, `tech-guides/derived-purchase-dialog.md` | code-derived | context only for R-086 (the site-wide purchase credits dialog); no wording taken |
| `search_knowledge` hits on [myedit/features/agent-support-audio-tools.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/agent-support-audio-tools.md) | PM spec (Agent) | context: other audio features stay Open Feature in the Agent, consistent with R-033 / R-037 |
| `list_ebugs` | — | not read: the call was refused by this session's permission mode; known eBugs for the feature are unknown (none can exist yet: no build has the feature) |

Not settled by the Knowledge Center: the price of the default-page AI Rewrite Generate (Q-2), line breaks and lists in
the text box and txt (Q-3), the no-speech message (Q-5), credits on a language mismatch (Q-6), recordings over 90
minutes (Q-7), the txt file name (Q-8), the Agent's suggested phrases and reply (Q-9), plan differences (Q-10), leaving
during processing (Q-11), a signed-out sample-audio Generate (Q-12).
