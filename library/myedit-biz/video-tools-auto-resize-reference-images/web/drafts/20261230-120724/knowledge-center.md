# Knowledge Center — myedit-biz/video-tools-auto-resize-reference-images (web), draft 20261230-120724

Standing input 7 (analysis.md). Each source is marked by its authority. Only an approved spec or a person's answer sets
an expected result; code-derived documents (「未經人確認」) are context, except for the per-model limits the spec itself
delegates to them (「各模型的上限以現有規則為準」), which the rows use under Q-1.
Connection: cl-knowledge-center-myedit-biz only; every reply said 「📌 專案：MyEdit Biz（myedit-biz）」.

| Source | Authority | Used for |
|---|---|---|
| [features/video-tools-auto-resize-reference-images.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/video-tools-auto-resize-reference-images.md) | PM spec, ready_for_rd, updated 2026-12-22 (Erin Chiu), Jira MB-514, Design not needed; not released (v2.1, planned 2027-01-28) | the spec file; R-001 – R-034 |
| Answers printed under the spec: #5cbce1a4525d (Jenny Chu, 2026-12-15), #b86bd0ff5212 (Auron Chen, RD, 2026-12-21), #fe4f9a31d651 (Jenny Chu, 2026-12-15) | answered and merged into the spec (已統整) | R-013, R-014, R-017 – R-022, R-031 |
| Spec change log (get_spec_change_log) | record of edits | 2026-12-11 written from the AI Image Generator spec, per-model table removed (limits = existing rules), 「no side limit → no shrink」 added, status → ready_for_rd; 2026-12-15 16384 px cap, re-shrink on model switch; 2026-12-22 file size judged after shrink / JPG |
| [features/ai-image-generator-auto-resize-reference-images.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/ai-image-generator-auto-resize-reference-images.md) | PM spec, ready_for_rd, 2026-11-20 (cited by the spec) | 16384 px desktop cap, short edge judged after shrinking (R-013 – R-015) |
| [product-rules/derived-ai-video-generator-settings.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-ai-video-generator-settings.md) › Reference Media | code-derived (Kevin Yang, 2026-12-29), cited by the spec for limits | AIVG per-model side, size and aspect limits (Q-1, Q-3); ways in (Q-2); model switch and error dialogs today (context, not asserted) |
| [product-rules/derived-video-edit-by-chat.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-video-edit-by-chat.md) › Stated Limits | code-derived (Kevin Yang, 2026-12-29), cited by the spec for limits | VEbC per-model limits (Q-1); FLUX 3.1 Video 20 MB vs the spec's 10 MB (Q-7); model switch today (Q-9) |
| list_questions specPath | question inbox | 3 answered (above); the spec lists 4 more, open for PM: #2506af4dfd5a (Q-10), #61b51920cabb (Q-12), #f2a1a04d5a18 (Q-11), #92ef1fd115d8 (Q-8), each read in full |
| search_knowledge 「Video tools auto-resize …」 | search summary | the spec's own sections; history question #dd9b830b412c (VEbC thumbnail click, not this feature) |
| list_ebugs (all, open) | — | not available: the call was refused in this session (no permission), so known tickets were not read |
