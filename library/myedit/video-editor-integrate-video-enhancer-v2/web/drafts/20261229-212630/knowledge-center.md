# Knowledge Center — myedit/video-editor-integrate-video-enhancer-v2 (web), draft 20261229-212630

Connection: cl-knowledge-center-myedit (read-only). Every reply said 「📌 專案：MyEdit（myedit）」. Calls are logged in
`mcp-checkpoints.md`. Authority: **A** = approved spec, answered question or a person's decision (may set an Expected
Result); **D** = code-derived page written by the schedule, 「未經人確認」 (may not set an Expected Result; a row needing it
carries an Open question).

| Source | Authority | What it gives this draft | Used for |
|---|---|---|---|
| [features/video-editor-integrate-video-enhancer-v2.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-integrate-video-enhancer-v2.md) (version 5f9f3b1139b8, ready_for_rd, Alpha 2027-01-12, release planned 2027-01-28 with v6.1, Priority P1, RD Zakk Kuo and Jack Chen) | A | The spec itself (the spec file of this draft) | every requirement |
| Spec change log (10 newest, 2026-12-23 → 2026-12-29) | A | The last two entries (UJ, 2026-12-29 17:53 / 17:54) are Figma updates: the ✦ star style at the clip's top-left, and the Uploads info card for 「Enhancing 時暫時不可以 delete 上傳的素材」; both agree with the spec text (R-057, R-072) | R-057, R-072 (Figma itself not read) |
| [features/video-enhancer-v2.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-enhancer-v2.md) (ready_for_rd, updated 2026-12-15; release planned 2026-12-30 with v5.12) | A | 「同 V2」 items: Output Resolution default 1080P, 4K for a 1080p / 1440p source; options at or below the source disabled, Original always selectable | R-015, R-016 (Q-1) |
| [credit-actions/videoenhancev2.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/credit-actions/videoenhancev2.md) (stage, 2026-11-10) | stage data | 36 action ids; prices match the spec's own table exactly (std 720p 1/1/1, 1080p 2/2/2, 4K 3/6/8; pro 720p 2/4/8, 1080p 4/8/16, 4K 12/24/48). Stage data never proves production charges | R-020 – R-022 (the spec's table is the basis) |
| [product-rules/derived-video-enhancer-v2-settings.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-video-enhancer-v2-settings.md) (updated 2026-12-29) | D | Original maps by the source's shorter side (≤ 720 → 720p, ≤ 1080 → 1080p, else 4K); the tool page shows 「Enhance 5.00 seconds」 (two decimals); 0.5 s tolerance on Professional | Q-2, Q-3 assumptions only |
| [product-rules/derived-editor-item-context-menu.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-editor-item-context-menu.md) (updated 2026-12-29) | D | Current main-video menu Split, Trim, Add Transition, Delete; the same menu from the timeline right-click, the clip's more button and a canvas right-click; only main-track clips have a timeline menu | background for R-004, R-005 (the spec states them itself) |
| search_knowledge 「Video Editor Enhance clip 主軌影片 處理中 鎖住 Undo」 | A (spec passages) / D (WebCES tech guides) | Spec passages only; WebCES notes that Undo history lives in page memory and does not survive a reload (code-derived) | nothing new; R-049 rests on the spec |
| search_knowledge 「Video Enhancer V2 Output Resolution default disabled options lower than original」 | A | V2 Output Format table (as in the V2 spec) | R-015, R-016 |
| list_specs (ready_for_rd) | A | This spec is ready_for_rd (no warning needed) | header |
| list_ebugs | — | Refused by this session's permissions: no agent-registered tickets read (and 0 would not prove none) | rule 3 regression rows not added (update-plan) |

## Differences the draft records

- Charge timing: spec (charge when the upload completes, leaving during the upload charges nothing) vs the RD answer
  #dfed049fda18 of 2026-11-19 attached to the spec (V2 deducts before the upload, refund in 3–6 h). → Q-6.
- Storage: the RD answer #27c2e26cbfc0 (2026-12-16) said no extra cloud storage; the spec (2026-12-17, PL Carrey with the
  backend) says the project copy counts. The newer spec is followed (R-087, TC-127).
- 「同 V2 全開」 vs V2's disabled options. → Q-1.
