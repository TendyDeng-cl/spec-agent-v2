# Update plan — myedit/speech-to-text-ai-clean-up / web: new table → draft 20261229-204318

A new table (REQ-001): 64 rows, all `new`, from the Knowledge Center spec 「Speech to Text: AI Clean Transcript」
(version ff30652, ready_for_rd). The test site has no build with the feature yet: every row waits for QA to confirm one.
Spec status: ready_for_rd (no note needed).
check.ts: no errors; one warning left on purpose: no `figma-frames.json` (the spec's Figma links are not read in this
draft and are not owed, REQ-001). Annotation trace: 76 of 76 blocks traced.

## Not added (value check)
- R-036 (results saved to My Library later): not testable in this release; R-037 (not saved now) has TC-052.
- The AI Rewrite flow (its own spec, `features/speech-to-text-ai-rewrite.md`): only its empty tab is touched here (TC-013); AI Rewrite is a separate feature.
- Exact Transcript failure, upload limits and language list: unchanged by this spec, not part of the table.
- Agent replies in languages other than the listed phrases (「其他語言沿用 Agent 既有的多語判斷」): existing Agent behaviour, no row.
- Layout, colours and positions beyond the spec text (the exact blue, button places other than 「left of Regenerate」 and 「fixed at the bottom」): Figma not read in this draft (not owed, REQ-001).
- MUI (UI languages): not part of this draft (REQ-001).
- Known eBugs: not checked, `list_ebugs` was refused in this session; no regression rows.
- Parked, kept in the table: TC-035 (0-credit account), TC-036 (account with a result and a balance below one Regenerate), TC-038 – TC-041 (failure switch or file from RD, Q-9). All rows also wait for a build with the feature.

## Questions for PM
- Q-1 Clean Transcript price: default-page Generate (transcription plus clean-up) and fixed vs per-length (the spec's own open question).
- Q-2 Language dropdown label: 「Select Audio Language」 (spec) or 「Audio source language」 (current site, code-derived).
- Q-3 Clean Transcript download content: New Version with edits? srt timecodes from where?
- Q-4 Language mismatch with Clean Transcript: are credits charged or refunded?
- Q-5 Signed out with a sample audio: pre-made result or sign-in first?
- Q-6 Are the suggested Agent trigger phrases and reply binding?
- Q-7 Is the Clean Transcript text editable with Show timecode on, and do edits carry across?
- Q-8 Download file name format.
- Q-10 Leaving the page with an unsaved Clean Transcript result: confirmation or not?
- Q-11 Sample audios with filler words (Knowledge Center #1d5ce0feb512, waiting for Web Commerce).

## Questions for RD
- Q-9 How to make a clean-up or a Regenerate fail on the test site.
