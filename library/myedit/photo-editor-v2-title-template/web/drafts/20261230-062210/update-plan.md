# Update plan — myedit/photo-editor-v2-title-template / web: new table → draft 20261230-062210

New table (no approved version). Spec: the Knowledge Center spec `myedit/features/photo-editor-v2-title-template.md`,
version 2418b0c, status **ready_for_rd** (PM Erin Chiu, 2026-12-28; Jira ME-585; Alpha 2027-01-12; planned for v6.1 on
2027-01-28). RD has just started: demo has no build with the feature, so every row waits for one (Precondition line 1).
Draft written unattended (REQ-001); a person reviews it on the review page. 80 rows: P1 34, P2 32, P3 14.

## Not added (value check)
- R-010 (category and template order follows the CMS): drop — the CMS settings are not visible from the site; TC-001 records the order seen.
- R-011 (CMS type `mgt`, content version 5.0): drop — CMS data setup, not visible in the app.
- R-012 (MyEdit Biz clones the feature later): drop — not part of the MyEdit web table; a MyEdit Biz table follows its own spec.
- TC-029 (move and scale the Graphic shape on its own): merge into TC-028, which now does both; the ID is left unused.
- Keyboard and right-click on the whole group (not an element): drop — the spec only changes element behaviour; the whole object keeps today's editor behaviour (unchanged existing behaviour is not asked).
- Leave or reload the editor with unsaved changes (KP-025 – KP-027): drop — the editor's leave flow is unchanged by this spec.
- MUI (languages): left out, by instruction.
- Figma (PM spec 4525-4890, User Flow Steps 1–15, Design 5424-6447): not read in this run, by instruction; layout, icons and the look of the hover and selection frames come from it at review or before the run.
- Park: TC-038 needs a Mac with Chrome; TC-074 needs a build without the feature that reads the published combo templates (test-data until QA has one).

## Questions for PM
- Q-1 Paid combo templates for non-Premium accounts: upgrade dialog (this spec) or add with no dialog (draft spec 「Try with watermark before buy」, v6.1)? Rows TC-007, TC-008.
- Q-2 With one element selected, what does a click on the other element of the same template do? TC-017.
- Q-3 Which items does the Floating menu's More hold for a combo template? TC-022.
- Q-4 What does the group's Opacity show when the elements have different values? TC-060.
- Q-5 Allowed delay for the live angle during rotation (assumed: none visible). TC-044, TC-046, TC-047.
- Q-6 Does an element's Rotate button show the 「Rotate」 tooltip too? TC-079.
- Q-7 What does double-clicking the Graphic shape do? TC-080.
- Q-8 What does a click on an empty part of the canvas do while the text is being edited? TC-081.
- Q-9 Does the in-template text toolbar show Opacity if text Opacity has not shipped in the same build? TC-051, TC-058.

## Questions for you
- How Photo Editor V2, AI Magic Designer and Create from Scratch are reached on demo, and how a V2 project is saved (TC-068), are not in the spec set: fill them in at review or in `fixtures.md` before the run.
- `list_ebugs` was refused in this session; read it before the first run.
