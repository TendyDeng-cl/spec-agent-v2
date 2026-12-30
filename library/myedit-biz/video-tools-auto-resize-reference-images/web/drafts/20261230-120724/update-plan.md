# Update plan — myedit-biz/video-tools-auto-resize-reference-images / web: new table → draft 20261230-120724

## Not added (value check)
- Multiple files chosen at once with a mix of sizes (one shrunk, one over 16384 px): the spec says nothing of several files; today's 「only the first error」 is code-derived — drop (characterization).
- Short-edge rule in VEbC (R-015): no fixture can reach it inside the aspect range (Q-6); AIVG TC-033 records the one reachable case — merge.
- Shrink in models that take no reference images (Kling 4.5 Preview, Kling 3.0, Kling 2.6, Kling 2.5 Turbo, Vidu Q2, Veo 3.1, Veo 3.1 Lite, FLUX 3): nothing to add — n/a in Variants.
- Image to Video over 6000 px (KC #f2a1a04d5a18) and AI Agent (KC #61b51920cabb): outside the spec's scope — Q-11, Q-12, no row.
- Per-model exact error titles (「File Size Too Large」, 「Resolution Not Supported」, 「Unsupported Aspect Ratio」): code-derived only, and the spec quotes no English text — rows check that the existing error appears with no new text and record the title, not judged.
- Credit price of the Generate rows (TC-009, TC-038, TC-039, TC-048): the spec states none — recorded, not judged.
- MUI: not part of this draft (REQ-001); the feature adds no text.
- Figma: the spec has no Design (「不用設計」) and no Figma links were read in this run (none owed).

## Notes for the reviewer
- Spec status `ready_for_rd` (no warning needed). Not released: v2.1, planned 2027-01-28. The test site has no build with the feature yet: every row's Precondition starts 「The test site runs a build with this feature (confirmed by QA)」.
- 70 rows, all `new`: AIVG ways in 11, AIVG per-model 17, AIVG cap / short edge / aspect 5, AIVG file size 3, AIVG model switch 6, AIVG not included 2, VEbC ways in 6, VEbC per-model 10, VEbC cap / aspect / size 6, VEbC model switch 2, VEbC not included 2.
- Every per-model number comes from the code-derived documents the spec cites (Q-1); the shrink and the size are read in DevTools › Network (Q-13); fixtures F1 – F19 in `web/fixtures.md` are not made yet.
- `list_ebugs` was refused in this session: no regression rows from known tickets (rule 3) — read them before the first run.

## Questions for PM
- Q-1 per-model limits from code-derived documents; Q-2 Replace and the enlarged editor's @ menu; Q-3 Gemini Omni 1.2 and PixVerse V7 side limit; Q-4 message over 16384 px; Q-6 short edge vs aspect; Q-7 VEbC FLUX 3.1 Video 10 vs 20 MB; Q-8 size limits may rise (KC #92ef1fd115d8); Q-9 VEbC model switch; Q-10 format conversion (KC #2506af4dfd5a); Q-11 Image to Video; Q-12 AI Agent.

## Questions for RD
- Q-5 rounding of the short edge; Q-13 where QA can read the shrunk file's format and size.
