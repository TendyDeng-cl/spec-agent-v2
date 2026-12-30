# Knowledge Center — myedit/speech-to-text-ai-clean-up (web), draft 20261229-204318

Standing input 7 (product profile), done the myedit-qa-knowledge way: each source is marked by its authority. Only an
approved spec or a person's decision sets an expected result; code-derived documents are context (their rows record
behaviour, and a difference goes to PM). Connection: cl-knowledge-center-myedit; every reply said 📌 專案：MyEdit（myedit）.

| Source | Authority | Used for |
|---|---|---|
| [myedit/features/speech-to-text-ai-clean-up.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/speech-to-text-ai-clean-up.md) (version ff30652, the spec file of this set) | PM spec, ready_for_rd, updated 2026-12-18 (Christine), with 5 answered questions merged | every requirement R-001 – R-060 |
| Spec change log (get_spec_change_log, 9 entries, newest 2026-12-28) | record of PM / Design edits | confirms the newest rules: no 「1 credits = 1 minute」 (12-28), sample Regenerate and the edited-Exact hint (12-18), Regenerate (12-15), name Clean Transcript (12-15); Design 12-28 wording 「New Version (Click to edit)」 |
| list_specs (ready_for_rd) | Kanban record | status ready_for_rd, Alpha 2027-01-12, P1, RD Agwurn Lu; 1 question waiting (#1d5ce0feb512) |
| [myedit/product-rules/derived-speech-to-text-tool.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-speech-to-text-tool.md) (updated 2026-12-29) | code-derived, 未經人確認 | context only: the current field is 「Audio source language」 (Q-2), current dialog 「Transcribing....」 (replaced by the spec's 「Generating transcript...」), current 「{credit} credits = {value} minute」 line (removed by the spec), current downloads TXT / SRT with edits included (Q-3 assumption), current 「Audio Language Not Matched」 copy (not quoted: the spec names only the title) |
| [myedit/tech-guides/derived-credit-system.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/tech-guides/derived-credit-system.md) (linked by the spec for 「點數不足」) | code-derived | context only: the shared credit gate; it gives no dialog text, so R-059 names the dialog without quoting it |
| search 「Speech to Text 現行規則 …」 | search summary | found the two documents above and question #1d5ce0feb512 (Q-11) |
| search 「credit system insufficient credits purchase dialog …」 | search summary | nothing for this feature (purchase dialog internals only) |
| list_ebugs (scope all, open) | — | not run: the tool was refused in this session (permission); known eBugs not checked |

Not read: `features/speech-to-text-ai-rewrite.md` (AI Rewrite is another feature; the behaviours this spec takes 「同
AI Rewrite」 are written out in this spec itself). The two Figma links (not read in this run, not owed).

Not settled by the Knowledge Center: the Clean Transcript price (spec Open question, Q-1); the questions Q-2 – Q-11 in
requirements.md.
