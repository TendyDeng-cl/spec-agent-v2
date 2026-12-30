# Update plan — myedit-biz/photo-editor-v2-elements-support-graphic-svg / web: new table → draft 20261230-060225

New table: no approved version, so this plan has only the sections a new table needs.

## Spec files
- New: kc-photo-editor-v2-elements-support-graphic-svg-20261230-610189d.md (KC spec, version 610189d, spec status
  ready_for_rd, updated 2026-12-09). The spec is ready_for_rd, so no status warning applies.
- The rows wait for a build: RD has only just started (REQ-001); nothing has been run.

## Case changes
- New (64): TC-001 – TC-064 (R-001 – R-057; R-002 and R-038 not testable).

## Found by the analysis
- Annotation trace: 42 blocks traced (6 labels or headings, the rest to R- or Q- ids).
- Pass 9 hidden clauses: CMS data and order (TC-008), CMS keyword (TC-019), Free / Paid flag (TC-052), separate Recently Used lists (TC-017, TC-043), CMS failure (TC-022), colours kept in the saved project (TC-050).
- Pass 10 variants: plans Signed out / Free / Pro (TC-052 – TC-060); 5-colour and 1-colour graphics (TC-031, TC-032).
- Pass 12 entry points: AI Product Post (TC-061, TC-062), Design from Scratch (TC-063, TC-064).
- Standing input 7: RD's implementation note shows two conflicts with the spec (Q-2 data source, Q-3 panel title) and one gap (Q-6 colour picker steps).

## Not added (value check)
- MUI (per-language category names from CMS, every new string): not part of this draft (REQ-002).
- Graphics of more than 5 colours (R-038): park — CMS keeps graphics to 5 colours, so no such graphic reaches the site; not testable.
- Mobile (R-002): drop — Biz has no mobile version; this is the desktop Chrome table.
- Fixes RD lists for the same PR (Recently Used cleared, See All back jumps to the top, extra Undo steps in the colour panels): drop — RD's implementation note, not the spec; a run that meets them records them as observations.
- Dropping a photo or a colour board onto a graphic, GA download events, Firefox scrollbar width: drop — RD's note and code only, no spec rule.
- Exact wording of the search no-result text, the upgrade prompt and the sign-in prompt: not written in any row — the spec only says they are the same as Stickers, so the rows compare with Stickers on the same build.
- Open eBugs (regression rows, rule 3): not checked — the Knowledge Center's list_ebugs call was refused in this session; check at the review.

## PM-only rows
- TC-001 – TC-064 (KC spec): no Biz Design frame yet (the spec says the Biz Design is not attached; Q-1).

## Questions for PM
- Q-1 Which Biz Design is the reference (spec says none attached, the spec list says Design done)?
- Q-2 Which CMS the Graphics come from (spec: same as MyEdit; RD: MyEditBiz, empty on 2026-12-28).
- Q-3 Panel title 「Graphic Colors」 (spec) or "Color Options" (RD's note).
- Q-4 Tab order and the Shapes sub-tab that opens first.
- Q-5 Free graphic clicked or dragged by a signed-out user.
- Q-6 Undo steps and Recently Used for colours chosen in the colour picker.
- Q-7 Selecting another graphic while 「Graphic Colors」 is open.
- Q-8 Whether the Graphic Colors Recently Used is shared by all graphics, kept after a reload, shared by the three tools.
- Q-9 The reference list for the Graphics Recently Used order, keeping and count (assumed Stickers).

## Questions for you
- None that stop the draft. The review should confirm the "as Stickers" comparisons (TC-006, TC-013 – TC-015, TC-021, TC-025, TC-027 – TC-030, TC-053, TC-054, TC-056, TC-057) are how the team wants those rules checked.
