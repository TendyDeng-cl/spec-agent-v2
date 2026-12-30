# Update plan — myedit-biz/ai-product-post-auto-keywords-recommendation / web: new table → draft 20261229-164518

New table (no approved version): 48 rows, all `new`, from requirements R-001 – R-047 (R-004 and R-035 not testable).
Spec: the KC spec `myedit-biz/features/ai-product-post-auto-keywords-recommendation.md`, status `ready_for_rd` (updated
2026-12-14). The rows wait for a build with the feature on https://business-demo.myedit.online (REQ-001).

## Not added (value check)
- MUI rows: not part of this draft (REQ-001); no `mui.json` written.
- Figma reading (spec board 2170-2, Design 951-12864): not read in this run and not owed (REQ-001); layout and look are Q-3.
- R-004 Event Invitation / Web Banner: drop — an out-of-scope statement, nothing to observe.
- R-035 AI integration (「Get Hint Suggestion from ChatGPT」): drop — server-side, RD decides (Q-1).
- Goal sentence 「之後新開發、需要使用者輸入產品資訊的工具…一併加入 Auto Keyword Recommendation」: drop — a rule for future tools, not this feature's behavior.
- Spec Sources (the MyEdit pptx, board 1.12 note, Jira MB-467): drop — source list; the pptx is a PM local file the KC spec was rewritten from, not part of the spec set.
- RD answer #5a724e318f55 「hide the row when the topic is cleared」: older spec — superseded by PM's 2026-12-14 change (keep the row); TC-013 / TC-014 follow the spec and name the answer in Notes.
- Language rows on Custom / Generate Image for languages other than English, Traditional Chinese and Japanese (the site's Custom menu lists 10, code-derived): merge — the spec names only the Standard menu's three; one row per named language per entry.
- Recommendation failure on each regeneration trigger (topic changed, language, Try prompt): merge — the spec states the failure rule once; TC-030 checks it on the first recommendation.
- Regression rows from known eBugs (rule 3): none — list_ebugs was refused in this session; no ticket known (knowledge-center.md).
- Park: TC-030 (needs the recommendation request named by RD, Q-8). Every row needs a build with the feature (REQ-001).

## PM-only rows
- TC-001 – TC-048 (KC spec): Design Figma not read in this run (the spec's Design is ready, UI Owner Mini); re-check every row when the Design is read (Q-3).

## Questions for PM
- Q-2 loading position and style; Q-3 Design not read; Q-4 what 「Got it」 does; Q-5 tags after the field drops under 150;
  Q-6 Generate Image's own row; Q-7 the row after leaving and returning; Q-9 whether 「, 」 counts toward 150; Q-10 which tabs
  have Try prompt; Q-11 whether a new set may repeat keywords.

## Questions for RD
- Q-1 AI integration (the spec's own open question); Q-8 how to make the recommendation fail (which request to block).
