# Update plan — myedit-biz/image-to-video-remove-create-with-ai / web: new table → draft 20261230-115934

## Spec files
- New: kc-image-to-video-remove-create-with-ai-20261230-e89817c.md (KC PM spec, version e89817c). Text spec, no PDF.
- Spec status: `ready_for_rd` (no warning needed). Design: `not_needed`. Jira MB-469, planned for v2.1 (2027-01-28, product board).
- The test site has no build with this feature yet: every row waits for QA to confirm the build (REQ-001).

## Case changes
- New (13): TC-001 – TC-013, all `new`. Sections: Image to Video › Custom tab 5, Specify last frame 1, Product Video 2, Templates tab 2, Other entries to the Custom tab 2, Look 1.

## Found by the analysis
- Annotation trace: every block of board `kc-spec` traced (headings as labels).
- Pass 9 hidden clauses: no replacement entry (R-004 → TC-003, TC-006), no way to the dialog from a filled slot (R-005 → TC-004), removal on every entry (R-013 → TC-010, TC-011).
- Pass 12 entry points: Image to Video Custom (primary), Image to Video Templates, Product Video Custom and Templates, Image to Video Template entry, AI Model Lab (the last two from the code-derived rules, Q-4).
- Unchanged parts the spec names (Templates tab, Specify last frame) each get a row (TC-005, TC-008, TC-009).

## Not added (value check)
- Generating a video from an imported photo, models, modes, credits: not touched by this spec (existing Image to Video behaviour) — drop.
- Phone and tablet widths (the code-derived rule names a mobile 「Replace」 and crop): this table is desktop Chrome — drop.
- Plans (Free / Pro): the spec puts no plan condition on the removal — one signed-in account, no plan variants.
- Known eBugs (rule 3): `list_ebugs` was refused by the session's permissions and no eCL query ran — read them at review.
- The spec's Figma link (MyEdit board 827-742, behaviour reference only): not read in this run and not owed; Design is `not_needed`.
- Filled-slot control labels (「Replace Image」, code-derived): not asserted — Q-3, recorded in TC-004.
- MUI: not part of this draft (REQ-001).

## Questions for PM
- Q-1 Removed button's label: 「Create Image with AI」 vs 'Create with AI'.
- Q-2 Which Product Video tabs lose the button; Templates tab unchanged.
- Q-3 What a filled photo slot offers.
- Q-4 Whether the removal covers the other entries (Image to Video Template, AI Model Lab).
- Q-5 What happens to images made with the removed button before the change.

## Questions for you
- None: the draft runs once QA confirms the build on demo.
