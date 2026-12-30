# Update plan — myedit/photo-editor-v2-stock-ui-revamp / web: new table → draft 20261229-211546

## Spec files
- New: kc-photo-editor-v2-stock-ui-revamp-20261229-89a0bb8.md (the Knowledge Center PM spec, exact text, version 89a0bb8, with its two answered questions). Text spec set, no PDF; the Figma links it names are not read in this run and not owed.
- Spec status: `ready_for_rd` (no warning needed). RD started 2026-12-29; demo has no build with the feature yet, so every row waits for QA to confirm the build (Precondition first line).

## Case changes
- New (41): TC-001 – TC-041, all `new`. Sections: Left rail 2, Stock panel 3, Recently used — adding 8, See all — Recently used 3, See all — Stock photos 3, Recently used — 50 limit 3, Storage and sharing 7, Signed out (Guest) 3, Entry › Magic Designer 5, Entry › Create from Scratch 3, Browser data cleared 1.

## Found by the analysis
- Annotation trace: 32 blocks traced (every Goal sentence, User Flow row, Scope row and both answers); 2 question headings and the future cloud-storage line as labels.
- Pass 4 numbers: 3 in the panel (1 photo TC-005, 4 photos TC-008), 50 limit (50 TC-020, 51st TC-021, re-add at 50 TC-022).
- Pass 5 persistence: reload TC-023, close and reopen TC-024, per account TC-025 / TC-026 / TC-037, another browser TC-027, cleared data TC-041, the list held before the build TC-036.
- Pass 9 hidden clauses: listed once (TC-009, TC-022), kept in the browser, per account, no backend, signed-out hiding (Hidden clauses grid).
- Pass 10 variants: add by click / drag / background replace (TC-005 – TC-007); Video Editor ↔ Photo Editor both directions (TC-028, TC-029); the three editors (TC-033 – TC-039).
- Pass 11 controls (text-read, no inventory): rail 「Stock」, both 「See all」, both back arrows, thumbnails in the panel and on both pages (TC-002, TC-010, TC-014 – TC-019, TC-035, TC-040).
- Pass 12 entry points: Magic Designer and Create from Scratch UI passes (rail, panel, main action, both See all and back).
- Ordering (one-way state): TC-036 first in a Chrome profile prepared on the current build before the new one is deployed; TC-003 and TC-020 reset the list by clearing site data; TC-041 last.

## Not added (value check)
- Another computer with the same account (R-016): same rule as another browser (TC-027) — merge.
- Search field coming with third-party stock, cloud (cross-device) storage: future Kanban items, not this version — drop.
- Music / Sound Effects shared with Podcast Studio (#6e246e9106fe answer): the Video Editor's audio lists, not this feature — drop.
- Mobile (R-029): the Photo Editor's existing desktop-only rule, not changed by this spec — not testable here.
- MUI (translations, truncation): not part of this draft (REQ-001); no mui.json written.
- Regression rows from tickets (rule 3): list_ebugs was refused in this session; none added — recheck at review.
- Layout, colours, sizes beyond 「larger thumbnails」: no Design read (Q-11) — wait for the Design.

## Parked (kept; Blocked until the fixture exists)
- TC-020 – TC-022: need at least 51 different stock photos (Q-10).
- TC-028, TC-029: need the Video Editor 'Stock' UI Revamp on the same build.
- TC-036: needs a Chrome profile prepared on the current build before the new build is deployed.
- TC-027: needs a second browser on the same computer; the user signs in.
- TC-013: spends one AI Generate generation's credits.

## PM-only rows
- TC-001 – TC-041: written from the PM text; no Design read in this draft. TC-017 – TC-019 and the See all steps of TC-035 / TC-040: the Design does not draw the Stock photos See all entry and page yet (#8f3a3128a4c6). Re-check every row when the Design is read (pass 7).

## Questions for PM
- Q-1 Recently used with 1–2 photos and its See all.
- Q-2 Whether uploads and AI Generate images enter the list.
- Q-3 Which ways of adding count (drag, background replace).
- Q-4 What a click on a thumbnail in Recently used and on both See all pages does.
- Q-5 The list a browser already holds when the build arrives.
- Q-6 Photos added while signed out, after signing in.
- Q-7 The rail when signed out.
- Q-8 The rail order in Magic Designer and Create from Scratch.
- Q-9 See all lists up to 50 (spec) vs the first 20 (today's code).
- Q-11 Strings and layout from the spec only; the Stock photos See all page is not drawn.

## Questions for you
- Q-10 How many stock photos the library holds (RD), to reach the 50 limit.
