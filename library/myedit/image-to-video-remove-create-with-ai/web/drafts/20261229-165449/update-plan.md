# Update plan — myedit/image-to-video-remove-create-with-ai / web: new table → draft 20261229-165449

New table (no approved version): 7 requirements, 8 rows (P1 ×2, P2 ×5, P3 ×1), 4 Open questions for PM. Drafted
without human review on 2026-12-29 (REQ-001); a person reviews it on the review page.

Spec status: the Knowledge Center spec is `ready_for_rd` (updated 2026-12-01, version 41f1123). The rows wait for a demo
build with the feature: every Precondition starts with 「The test site runs a build with this feature (confirmed by QA)」.
The Knowledge Center's code-derived page says the removal is already in the MyEdit 5.12.0 test builds of 2026-12-28 and may
ship with v5.12 instead of v6.1; QA confirms the build before running.

## Not added (value check)
- Generating a video with a photo imported through 「Import a Photo」: drop — the spec does not change generation; it belongs to the Image to Video table and costs credits.
- Import errors (unsupported format, size limit) in the photo slot: drop — not changed by this spec (Job states, failure n/a).
- Every model in the Model list, one row each: merge — the spec removes the button from the Custom tab with no model condition; TC-001 (default model) and TC-005 (another model) sample it. A reviewer may ask for one row per model.
- A signed-out visit to the Custom tab: drop — the spec names no account state, and whether the tool opens signed out is not stated.
- Site languages other than English: drop — MUI is not part of this draft; the rows read 「Create Image with AI」 in English only.
- Other ways into Image to Video (Continue Editing from another tool bringing a photo): drop — the spec names none (pass 12).
- Registered eBugs and Jira ME-1843: not read — `list_ebugs` was refused in this session and no Jira connection was used; read them before the first run (standing input 2).
- Figma node 827-742 (the button being removed): not read in this run and not owed for this draft; no `inventory.json`, so no control trace (pass 11).

## PM-only rows
- TC-001 – TC-008 (KC spec, User Flow): no Design frame yet; the spec says Design is not needed.

## Questions for PM
- Q-1 The slot's look after the removal (TC-001, TC-002).
- Q-2 Hover over a photo already in the slot (TC-004).
- Q-3 What 「Import a Photo」 opens, given the 「Import Source from 'Creations' & 'Uploads' to All Tools」 spec (TC-002, TC-006, TC-007, TC-008); RD can also answer.
- Q-4 The phone-width layout (TC-008).

## Questions for you
- None.
