# Knowledge Center — myedit/ai-mini-drama-support-seedance-2-5-draft-mode (web)

Connection: `cl-knowledge-center-myedit` only (read-only). Every reply below said 「📌 專案：MyEdit（myedit）」.
Read 2026-12-30 for draft 20261230-112643 (standing input 7). Calls are logged in `mcp-checkpoints.md`.

| Source | What it gives this draft | Authority |
|---|---|---|
| [myedit/features/ai-mini-drama-support-seedance-2-5-draft-mode.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/ai-mini-drama-support-seedance-2-5-draft-mode.md), version `c771b3df61b21be765a01ea98a994d10548b077c` | The spec of this table (the spec set's only file). Status `ready_for_rd` (PM confirmed 2026-12-17 23:03); Jira ME-1915; Design pending (UI owner UJ); not live, planned for v6.1 on 2027-01-28; Alpha 2027-01-12 (list_specs). | Approved spec: sets Expected Results |
| `get_spec_change_log` of the same path | Two entries, both 2026-12-17 (Christine Lin): first version, then the 12/17 PM confirmations (regeneration follows the Storyboard model; 1080p export when any 1080p is checked; Retry credits inside the button; one Draft description for Landing and Storyboard; deadline moved to an RD question). No change since. | Context |
| Spec › Open Questions | Finalize deadline: spec 14 days (API limit), some provider documents say 7 days; RD to confirm while developing → Q-1. | Open question |
| KC question #8c318f999ae0 (linked to the spec, 待回答, PM Christine Lin) | Finalize in progress: does the thumbnail show 「Finalizing in 1080p...」 or 「Finalizing {N}%」? → Q-2. | Open question (no answer) |
| list_specs | The spec has 2 open PM questions; only #8c318f999ae0 is visible to this account (list_questions by spec path returned 0 it may see). The other one is unknown → Q-2 notes it. | Context |
| [myedit/features/ai-mini-drama.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/ai-mini-drama.md) (search_knowledge excerpts only) | The parent feature, which the Draft spec says it only changes: while a selected version generates, the player and 「Export Video」 stay disabled (hover tooltip), Regenerate All Videos is disabled until the round ends and no clip can be edited; Regenerate All popup checks parts and shows credits on 「Regenerate N parts」; failed parts are refunded; credit shortage follows MyEdit's other credit features. Used for R-055 and R-066 as 「as before」. | Approved spec (excerpts): may set Expected Results |
| `myedit/tech-guides/derived-ai-mini-drama-storyboard-and-tti.md`, `myedit/product-rules/derived-open-in-video-editor.md` (excerpts) | How the current site exports (file name `MyEdit_<project name>.mp4`, Encoding dialog) and Open in Editor (new Video Editor project, one clip per scene). | Code-derived, 未經人確認: context only, never an Expected Result |
| Historical question #2a7a416a6248 (promoted) | Leave warnings during generation follow the site-wide behaviour (MyEdit confirm on Logo / top bar, browser prompt on reload). | A clue, not cited as a rule; R-055 relies on the spec's 「same as generation」 |

Not checked: `list_ebugs` was refused in this session (permission), so the agent-registered eBugs of this feature are
unknown; it lists only agent-registered tickets in any case, and the feature has no build yet. No credit-action
document for Draft or Finalize was found, so no price is known (Q-3).
