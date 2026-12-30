# Update plan — myedit/story-to-video-support-url-input / web: new table → draft 20261230-110337

New table: 33 rows (TC-001 – TC-033), 32 requirements (2 not testable), 8 Open questions. Spec status `ready_for_rd`.
Every row waits for a test-site build with the feature (RD just started; REQ-001).

`check.ts`: no errors. Two warnings left on purpose: no `arrows.json` (a text spec draws no flow arrows) and no
`figma-frames.json` (the Figma links are not read in this run, by the brief).

## Not added (value check)
- Tag style and maximum width (R-021): park — the Design Figma is not read in this run; rows check only what the spec says (「…」, tooltip, ✕). Q-3.
- 「Differences from CapCut」 (longer URL, tooltip, ✕): merge — a comparison with another product is not a check; its three points are TC-011, TC-012, TC-013.
- Reply wording and page-type detection (R-029): drop — AI RD defines them, not this spec; the error rows check only 「reply in the conversation, no popup」.
- Original Story to Video behaviour (settings questions, script edits, storyboard and video edits, segment failure and retry, partial refunds, closing mid-flow, My Library folder actions, Open in Editor): not added — unchanged by this spec and owned by the original Story to Video feature; TC-021 walks it once from a URL.
- Leaving or reloading with an unsent URL tag in the input: not added — the spec is silent and the product rules on unsaved changes (KP-025) are for projects and forms, not the chat input.
- Regression rows from tickets: none — `list_ebugs` was refused in this session; the feature's agent-registered eBugs were not read.
- MUI: not part of this draft (brief).
- TC-026, TC-027: park, don't drop — they need an unsupported-page and a refusal example from AI RD (Q-7); recorded Blocked (test-data) until then.
- TC-021: spends credits on a full generation; kept (money rows matter).

## Questions for PM
- Q-1 placeholder shown with the guide card · Q-2 paste with a URL among other words · Q-4 typed text plus URL (with AI RD) · Q-5 extra credits for reading a URL · Q-6 two URLs (with AI RD) · Q-8 other skills and Auto (with AI RD).

## Questions for Design
- Q-3 tag maximum width and look.

## Questions for AI RD
- Q-4, Q-6, Q-7 (unsupported page and refusal examples), Q-8.
