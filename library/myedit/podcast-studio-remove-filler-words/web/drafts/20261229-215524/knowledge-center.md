# Knowledge Center — myedit/podcast-studio-remove-filler-words (web), draft 20261229-215524

Connection: cl-knowledge-center-myedit (read-only use). Every reply said 「📌 專案：MyEdit（myedit）」. Calls and times:
`mcp-checkpoints.md`.

| Source | Authority | What it gives this draft |
|---|---|---|
| [features/podcast-studio-remove-filler-words.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/podcast-studio-remove-filler-words.md) | Approved PM spec (ready_for_rd, 2026-12-28; shown as not yet live, planned 2027-01-28 with v6.1) | The spec of this draft, read in full from the archived copy (version 5a15994); sets every Expected Result |
| Spec change log (9 entries, 2026-12-01 – 2026-12-28) | PM change record | Confirms the current rules replaced the 12/07 「Detect on open, 1 credit」 design: detection now runs inside Transcribe; earlier clips use 「Detect」. No row follows the old rules |
| list_specs (ready_for_rd) | Spec list | The spec: PM Christine Lin, updated 2026-12-28, no open questions, Alpha 2027-01-12, P1, RD Taco Chang, Design ready (UI Owner UJ) |
| Questions #ac35e98d1f50, #bb976a80d5f6, #1097026e1c44, #302beac2d7c6 | Answered by PM, merged into the spec | R-032, R-017 – R-024, R-076 – R-080 |
| [product-rules/derived-podcast-shared-project.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-podcast-shared-project.md) | Code-derived, not confirmed | Context for R-005: the read-only view disables the rail's features. Cited in TC-005 Notes only |
| [product-rules/derived-podcast-clip-card-states.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-podcast-clip-card-states.md) | Code-derived, not confirmed | Context for R-020 / R-029: cancelling Transcribe does not refund; a server error reads 「Something went wrong」 / 「The credits have been refunded.」. The spec states both itself |
| [product-rules/derived-podcast-transcript-editing.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-podcast-transcript-editing.md) | Code-derived, not confirmed | Context only: Detect Pause is disabled with no transcribed clip and in shared projects (R-003, R-005 say 「as Detect Pause」) |
| [product-rules/derived-premium-features-overview.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-premium-features-overview.md), derived-subscription-plans.md | Code-derived, not confirmed | Context for R-109: Audio Pro / Studio Pro unlock audio features; Creator Pro does not |
| Credit action ID for Filler Words detection | Not found (search returned only other tools' action tables) | Q-1 |
| list_ebugs | Not read: the call was refused by this session's permissions | Known tickets not checked (none expected: no build yet) |
