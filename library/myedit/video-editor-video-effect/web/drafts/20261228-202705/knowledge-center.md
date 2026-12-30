# Knowledge Center — myedit/video-editor-video-effect (web), draft 20261228-202705

Standing input 7 (MyEdit profile). Connection: cl-knowledge-center-myedit only, read-only. Every reply below said
「📌 專案：MyEdit（myedit）」.

| Source | Authority | What it gives this draft |
|---|---|---|
| Spec `myedit/features/video-editor-video-effect.md`, version db4469948bda (PM Phoebe Chang, updated 2026-12-24, spec_status ready_for_rd; Design status pending, owner UJ, due 2027-01-08; Jira ME-1901) [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-video-effect.md] | Approved PM spec: may set Expected Results | Every requirement R-001 – R-093. Not live yet: search shows 「預計 2027-01-28 隨 v6.1 上線」. |
| Change log of the spec (7 entries, 2026-12-15 → 2026-12-24) [KC: same link, get_spec_change_log] | Approved history | The 2026-12-24 15:31 entry replaces the earlier same-day 「Remove Effect」 button with the list's 「None」 (R-069, R-070); the answer of #dcaae94883e6 still names 「Reset、Remove Effect」 and is superseded on that point (R-070, update-plan.md › Not added). |
| Question #dcaae94883e6 「特效的參數超過 4 個時，要全部顯示嗎？」, answered by PM Phoebe Chang 2026-12-24, promoted into the spec [KC: https://rdccwebengine.clt.gocyberlink.com/questions/dcaae94883e6] | Answered question: may set Expected Results | All parameters shown, Old Movie = Color + Degree, Grain, Jitter, Flicker, Hair (R-048, R-067). |
| `myedit/product-rules/derived-video-editor-transition-effects.md` (Kevin Yang, 2026-12-17) [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-video-editor-transition-effects.md] | Written from the code by the schedule (「未經人確認」): context only, never an Expected Result | Transitions' Recently Used is recorded on apply, holds up to 48, shared across categories, kept in the browser; drag pauses playback. The spec says Effects' Recently Used is 「同 Transitions」, so the rows compare with Transitions on the same build instead of asserting 48 (Q-1, TC-009). |
| `myedit/features/video-editor-integrate-video-enhancer-v2.md` (search hit) [KC: https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-integrate-video-enhancer-v2.md] | Approved PM spec of another feature | Confirms the same video-clip toolbar order (R-061) and that the clip right-click menu also opens from the clip's ⋯ button and from the canvas; context only for this draft (Enhance is that feature's). |
| WebCES FAQ 「Toolbar by Clip Type」 (mounted, read-only) | Technical background, not a spec | Context only. |
| Open question #037395355662 (track count limit, 2026-12-28, unanswered) | Unanswered: no answer to cite | Not this feature's rule; noted only. |

Searches made: 「Video Editor Transitions panel Recently Used 記錄 筆數上限 排序 Premium 升級對話框」 (8 passages),
「Video Editor main track clip right-click menu Split Trim Add Transition Delete toolbar Fade In Fade Out icon」 (8 passages).

Not checked: `list_ebugs` was refused by this session's permissions (no ticket list read; 0 is not proof of none, and
here nothing was read at all); the build's RD Note (no build with the feature yet). The MyEdit Video Effects List
(SharePoint) and the Figma pages are links this run did not open (Q-2, Q-19).
