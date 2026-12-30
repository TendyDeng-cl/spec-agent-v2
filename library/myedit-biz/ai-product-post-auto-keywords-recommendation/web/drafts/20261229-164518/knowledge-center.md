# Knowledge Center — myedit-biz/ai-product-post-auto-keywords-recommendation (web)

Standing input 7 (product profile). Connection: cl-knowledge-center-myedit-biz only; every reply said 「📌 專案：MyEdit Biz（myedit-biz）」.
Read 2026-12-29, read-only (no question asked, nothing written).

## Spec and status
- Spec: [myedit-biz/features/ai-product-post-auto-keywords-recommendation.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/ai-product-post-auto-keywords-recommendation.md),
  PM Erin Chiu, `ready_for_rd`, updated 2026-12-14, Jira MB-467, Priority P2, Alpha 2027-01-12; the KC marks it 「尚未上線，預計
  2027-01-28 隨 v2.1 上線」. list_specs shows one undispatched question (the spec's own open AI-integration question). Design
  status: ready (UI Owner Mini), Figma not read in this run. **Authority: approved spec — sets Expected Results.**
- Change log (get_spec_change_log, 8 entries, 2026-11-30 → 2026-12-14): created 2026-11-30; ready_for_rd 2026-11-30; RD answers
  folded in by kevin_yang 2026-12-14 10:10–10:13 (language, topic cleared = hide, Try prompt); **PM Erin Chiu 2026-12-14 13:55
  changed "topic cleared" to keep the row** (step 1 reworded: no row only when the topic is empty *and* nothing was recommended
  yet), and the language rule for an empty topic. The newest entry wins: the rows follow "keep the row" (R-009, R-010).
- Questions linked to the spec (list_questions specPath): #a4b2edad6c77, #5a724e318f55, #cce387bb55ac, all answered by RD
  (Rock Chen, 2026-12-13) and promoted into the spec. **Authority: answered questions — set Expected Results as folded into
  the spec**; #5a724e318f55's "hide" answer is superseded by the PM change above.

## Related product rules (context only)
- [myedit-biz/product-rules/derived-ai-marketing-post.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-ai-marketing-post.md)
  — 「自動整理的產品現況，不是 PM 規格」. **Authority: code-derived, may not set an Expected Result.** Used only to see what the
  spec leaves unsaid:
  - Upload Image Standard and Custom share the two fields; Generate Image is a separate set (→ Q-6).
  - `Explore Popular Ideas` / `Try prompt` exist on the Custom tab and Generate Image only, not on Standard (→ Q-10; Try
    prompt rows are placed in those sections).
  - The current replace confirmation and its buttons, and a 「Don't show again」 tick on it (one-way state: rows never tick it;
    rows name the buttons by role, not by the current wording).
  - Product description and keywords: 150 characters each (agrees with the spec).
  - Custom's language menu lists 10 languages including Traditional Chinese and Japanese (used to pick the Custom and
    Generate Image language variants; the spec names only the Standard menu's three).
  - Generate Image keeps its fields after Back and Create with AI again (→ Q-7: the spec says nothing of the row).
- [myedit-biz/features/support-clear-all-action-in-prompt-field.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/support-clear-all-action-in-prompt-field.md)
  (approved spec, MB-446, 1.12): clear buttons on the topic and keywords fields in Standard, Custom and Generate Image, and
  the path Marketing › AI Product Post › Upload Image › Standard. **Authority: approved spec** — used for the clear button the
  feature spec names and for the navigation path in Preconditions.

## Known eBugs
- list_ebugs (scope all): **not run** — the call was refused in this session (permission). No ticket is known; this is not
  proof of none (the tool lists only agent-registered tickets anyway). Rule 3 regression rows: none.
