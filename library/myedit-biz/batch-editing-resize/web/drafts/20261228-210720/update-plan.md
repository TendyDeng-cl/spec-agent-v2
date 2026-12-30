# Update plan — myedit-biz/batch-editing-resize / web: new table → draft 20261228-210720

## Spec files
- New: kc-batch-editing-resize-20261228-2ff9d59.md (the Knowledge Center PM spec myedit-biz/features/batch-editing-resize.md, version 2ff9d59, read 2026-12-28). Text spec only; its Figma links are not read in this run and are not owed.
- Spec status: `ready_for_rd` (no warning needed). Design: in progress (Mini, due 2026-12-31), so every row is PM-only.
- Build: none yet. RD has just started; the test site https://business-demo.myedit.online has no build with this feature, so every row waits for one (Precondition line 1, REQ-001).

## Case changes
- New (108): TC-001 – TC-108, all `new`. Sections: Entry and panel 7, Size options — apply each option 34, fit / margin / format 2, Recently Used 7, Custom W/H 17, By Percentage 7, Tabs 2, Out of range after scaling 4, Preview popup 5, Add More and import limits 5, Apply 5, Leave without Apply 10, Plans 3.

## Found by the analysis
- Annotation trace: 98 blocks traced (one per spec table row; headings and source lists as labels).
- Pass 2 job states and error classes: Apply, Import Images, Preview, Download (grids in requirements.md).
- Pass 4 numbers: every option size; W / H bounds 16 and 8192 on both sides of each (TC-066, TC-067); % bounds 1 and 200 (TC-070, TC-071); the spec's 50% example and half-pixel rounding (TC-069, TC-073); import ranges at both ends (TC-087 – TC-090).
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame yet」.
- Pass 8 exits × stages: Cancel, panel close button, another tool and leaving the Batch Editor, each with no change and after a change; every exit during Processing (TC-092).
- Pass 9 hidden clauses: transparency and PNG (TC-042, TC-057), kept format (TC-043, TC-073, TC-074), skipped images keep their pixels (TC-077 – TC-080), no credits (TC-095), import limits skip files (TC-088 – TC-090).
- Pass 10 variants: one apply row per size option (34: TC-008 – TC-041), lock on / off (TC-052, TC-056), Free / Pro for Open in Editor (TC-107, TC-083).
- Pass 10b control states: lock on → off / off → on (TC-055, TC-058), selection check marks (TC-007, TC-049, TC-062), Recently Used shown / hidden (TC-044 – TC-046).
- Pass 11: controls traced by hand from the spec (requirements.md › Controls (spec-read) trace); no `inventory.json` exists, so `controls.ts` was not run.
- Pass 12: one entry (Batch Editor › left menu › Resize); no toolbar sheet for web.
- Rule 2 wait thresholds: Apply (TC-091, TC-093).
- Order: TC-008 – TC-041 chain on the same images (fixed sizes do not depend on the input); Recently Used rows run after them and start with Clear (TC-044); TC-085 (Remove All) and TC-090 (150 images) change the batch, so rows after them re-import the set their Precondition names.

## Not added (value check)
- Option names in other languages (spec: existing strings reused): MUI is not part of this draft (REQ-001); R-012 NOT TESTABLE here.
- Where each option's size comes from (AI Design Studio, Design from Scratch, Photo Editor 「Resize design」): provenance only, R-011 NOT TESTABLE; the sizes themselves are rows.
- The Figma board 「Draft - Resize 預設尺寸選項」 (agent-ignore): out of scope per the spec.
- The spec's Figma boards (PM 「(施工中) Spec - Resize」, Crop/Rotate and Add Text references): not read in this run, not owed (Q-1).
- Rule 3 regression rows from eBugs: none; the feature has no build yet, and list_ebugs was refused in this session.
- A notice or 「Resolution too high」 on a skipped card (as Add Text has): not in the Resize spec — recorded only (Q-4).
- Download All for Free users (a Crop/Rotate rule): not in the Resize spec — drop.
- The Processing dialog's text and progress: not stated — recorded only (Q-8).
- MUI section and Chinese reading copy: not part of this draft run (REQ-001).

## Parked (kept; Blocked until the fixture exists)
- Every row: waits for a build with this feature on business-demo (QA confirms it; Precondition line 1).
- TC-064, TC-074, TC-078 – TC-080, TC-087 – TC-090: need the image fixtures listed at the top of requirements.md (QA prepares them).
- TC-106 – TC-108: need a Free test account on MyEdit Biz demo.

## PM-only rows
- TC-001 – TC-108 (KC PM spec): no Design frame yet (Mini, due 2026-12-31). Re-check every row when the Design arrives (pass 7).

## Questions for PM
- Q-2 Does an option show its output size beside its name?
- Q-3 Is there a dialog at 200% or not (RD suggestion only)?
- Q-4 What a skipped image's card shows, any notice after Apply, Apply when every image would be skipped.
- Q-6 Which ways count as leaving the Batch Editor; browser Back during Processing.
- Q-7 What 「Cancel」 in 「Discard Resize Edits?」 does.
- Q-8 The Processing dialog's text and progress.
- Q-9 Can a Free user Apply; what happens to the locked images.
- Q-11 Is Recently Used kept per browser or per account.
- Q-12 Does a change undone before leaving still ask to discard.
- Q-14 What a card shows at 100% in By Percentage.
- Q-15 「Remove All」 with the panel open.
- Q-16 Output format of unlocked Custom with no margin.

## Questions for RD
- Q-5 When an out-of-range W, H or % value is corrected.
- Q-10 Output format of GIF, WebP and BMP when no margin is added.

## Questions for Design
- Q-1 Layout, icons, panel close button, lock control, card text form (when the Design arrives).
- Q-13 Icons for options Crop/Rotate does not have (Facebook Marketplace, Instagram Story and Post (4:5), Facebook Post, LinkedIn Post).

## Questions for you
- Which build on business-demo first carries the feature (QA confirms before any row runs)?
- Which MyEdit Biz Free account the Plans rows use.
