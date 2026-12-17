# Update plan — myedit-biz/product-beautifier / web: new table, draft 20261125-121321

## Spec files
- New: spec set `specs/2026-11-25` (94 files: 30 Figma slides as text + image, 26 PM / RD / user answer documents, 6 contract and question catalogs), converted from the MyEdit web spec contract runner agent (REQ-001).

## Case changes
- New (196): every row converted from the source's 37 cases (35 functional, 1 Safari regression, 1 manual). Each row's Notes name its source case and journey step.

- New (5), REQ-002 Knowledge Center: TC-197 (R-234, top menu NEW), TC-198 (R-233, SEO page NEW), TC-200 (R-237, background image: no product tools), TC-201 (R-238, Cutout greys out AI Tools).
- Extended (REQ-002): TC-183 (R-240 Discard no confirmation), TC-185 (R-236 AI Tools list), TC-186 (R-241 Compare disabled on Edit), TC-187 (R-239, R-241, R-242 Done / Discard / Compare during generation, spinner thumbnail), TC-188 (R-239, R-241), TC-192 (R-239); notes on TC-017–019 (Q-29), TC-105 / TC-106 (KC open Error Handling table), TC-187 (Q-30) and the 17 rows showing credit amounts (not in the KC).

## Found by the analysis
- Knowledge Center comparison (REQ-002): `kc-comparison.md`; R-233 – R-244 added.
- Not run: this is a one-time conversion. The casebook reading steps (Figma arrows, dated frames, annotation trace, control inventory) and coverage passes 1–11 have not been run on this spec set; check.ts warns about it.

## Not added (value check)
- R-215 (BIZ-PB-1030-S006-B006): park — limitation: A stated request-data rule; UI-only evidence cannot prove the API payload, it needs authorized observation of the network requests.
- R-216 (BIZ-PB-1030-S027-B005): park — limitation: The note on table item 1 is a transfer-format rule; the UI alone cannot prove the AP conversion or the API input format.
- R-217 (BIZ-PB-1030-S027-B006): park — limitation: Needs a controllable network failure and recovery; no safe, reproducible way to control this for evidence has been set up yet.
- R-218 (BIZ-PB-1030-EH-R006): park — limitation: Needs a controllable API error response or a reproducible backend precondition; the current UI evidence has no reliable way to trigger it.
- R-219 (BIZ-PB-1030-EH-R007): park — limitation: Needs a controllable API error response or a reproducible backend precondition; the current UI evidence has no reliable way to trigger it.
- R-220 (BIZ-PB-1030-EH-R008): park — limitation: Needs a controllable API error response or a reproducible backend precondition; the current UI evidence has no reliable way to trigger it.
- R-221 (BIZ-PB-1030-EH-R009): park — limitation: Needs a controllable blank generation response; there is no reliable way to trigger it without altering product behaviour.
- R-222 (BIZ-PB-1103-SUP-REGENERATE-B001): park — limitation: The spec is clear, but image similarity in the UI alone cannot prove the actual generation input. It needs authorized request or server-side evidence that ties the original image to the source of each submission; the current web evidence collector does not track this input.
- R-223 (BIZ-PB-1030-S006-B007): park — not testable: An update date is not product behaviour.
- R-224 (BIZ-PB-1030-S027-B009): park — not testable: The refund and the refund sentence of 6*, 7* and 8* are explicitly TBD; they map to three open questions: OQ-BIZ-PB-EH-REFUND-006 / 007 / 008.
- R-225 (BIZ-PB-1030-S027-B010): park — not testable: See OQ-BIZ-PB-EH-RETRY-LIMIT and OQ-BIZ-PB-EH-RETRY-TITLE.
- R-226 (BIZ-PB-1030-S027-B011): park — not testable: A legend for source marks, not product behaviour; corrects an earlier over-reading that excluded every starred row entirely.
- R-227 (BIZ-PB-1030-S029-B001): park — not testable: Feature introduction title; the specific UI and quality requirements are classified separately.
- R-228 (BIZ-PB-1103-VIEW-HISTORY-B001): park — not testable: On 2026-11-11 PM confirmed that the spec explicitly shows no Undo/Redo at all in the standalone tool room; this old history behaviour is superseded and no longer a current product requirement. Original text kept for traceability.
- R-229 (BIZ-PB-1103-VIEW-HISTORY-B002): park — not testable: On 2026-11-11 PM confirmed that the spec explicitly shows no Undo/Redo at all in the standalone tool room; this old history behaviour is superseded and no longer a current product requirement. Original text kept for traceability.
- R-230 (BIZ-PB-1103-VIEW-HISTORY-B003): park — not testable: On 2026-11-11 PM confirmed that the spec explicitly shows no Undo/Redo at all in the standalone tool room; this old history behaviour is superseded and no longer a current product requirement. Original text kept for traceability.
- R-231 (BIZ-PB-1103-VIEW-HISTORY-L001): park — not testable: On 2026-11-11 PM confirmed that the spec explicitly removes Undo/Redo from the standalone tool room. This old history branch is no longer a current expectation; original text kept for traceability.
- R-232 (BIZ-PB-1103-VIEW-HISTORY-L002): park — not testable: On 2026-11-11 PM confirmed that the spec explicitly removes Undo/Redo from the standalone tool room. This old history branch is no longer a current expectation; original text kept for traceability.

- R-243 (KC: no cloud icon when storage is full): park — left for now by the user (REQ-003); needs an account whose cloud storage is full.
- R-235 (KC: phone SEO page says desktop only): retire from this table — web tables run in a PC browser only (REQ-004); TC-199 was drafted and removed before review.
- R-244 (KC: MyEdit Business Agent runs Product Beautifier): retire from this table — Agent feature, out of scope.

## Questions for PM
- Q-29 Minimum-size error wording: spec 「…a different photo.」 vs code 「…another photo.」 (REQ-002).
- Q-30 Photo Editor progress text: spec 「Generating your image...」 vs code 「Generating your images...」 (REQ-002).
- The 28 Open questions in requirements.md (converted from the source spec-open-questions.yaml).
