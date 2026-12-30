# Update plan — myedit-biz/import-source-from-creations-uploads-to-all-tools / web: new table → draft 20261230-071608

## Spec files
- New: kc-import-source-from-creations-uploads-to-all-tools-20261230-d349fe8.md (KC PM spec, version d349fe8). Text spec, no PDF; Figma links not read in this run.
- Spec status: `ready_for_rd` (no warning needed). Design: pending (Mini, due 2027-01-05): every row is PM-only.
- Build: none yet on demo; every Precondition starts with 「The test site runs a build with this feature (confirmed by QA)」.

## Case changes
- New (100): TC-001 – TC-100, all `new`. Sections: Import area 11, Popup layout 18, Popup storage 5, Search and empty states 8, Selecting and using files 18, Tools with little space 13, Tool list 27.

## Found by the analysis
- Annotation trace: 40 blocks traced (36 to requirements or questions, 4 labels: the MyEdit S10 link and three related-spec lines).
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame yet」.
- Pass 9 hidden clauses: last-used time through B11 Recent (R-045 → TC-050); files still uploading / processing filtered (R-046 → TC-049, R-047 → TC-051); usage re-read after upload (R-028 → TC-033); Use = upload, compared with an upload in a second tab (R-043 → TC-046); tool limits not checked in the popup (R-044 → TC-048).
- Pass 10 variants: media set per tool (32 tool entries of 10.4, each its own row or an existing row), sort options per side, labels (photo/photos, video/videos, files), the three multi-box tools, the three dropdown examples, window widths 1199 / 1200 / 1201 px.
- Pass 4 numbers: 1200 px on both sides and at the edge (TC-008 – TC-010); remaining slots (TC-056).
- Pass 8 exits: popup Cancel / X / Esc / outside (TC-044), upgrade window close (TC-054); multi-select exits spec silent (Q-6).
- Pass 12 entry points: the Launcher file-select popup (TC-005 – TC-007, TC-098), the SEO page signed out (TC-011), the dropdown menus and the Replace icon (TC-064 – TC-073).
- Rule 2 wait thresholds: popup file grid (R-066 → TC-012).
- Ordering: TC-033 leaves a file in account B's Uploads, so it runs after TC-038 – TC-042; TC-054 after TC-053; TC-028 / TC-029 after TC-026 / TC-027.

## Not added (value check)
- MUI (translations, truncation): not part of this draft (REQ-001); no mui.json written.
- Each tool's import UI per screen (import area vs dropdown vs per-box buttons, on the SEO page, inside the tool and for Replace): only in Figma 10.4, not read; PM settles it with RD — park until the Design / Figma is read (Q-1). Tool rows check the popup's media only.
- The 「Upgrade to use this creation」 window's body text and 「Upgrade now」 → subscription window: B04's own rows (only the title, which this spec names, is asserted).
- B11 Recent row rules (order, samples, See all): B11's own table; R-006 / R-045 only check presence and the last-used update.
- Today's small-screen mask text and today's storage-full dialog texts: this spec quotes neither; code-derived documents are not a basis (Q-2, Q-10).
- Drag and drop onto the popup, keyboard navigation in the grid, the popup at other viewport heights: spec silent — drop.
- Agent-registered eBugs (standing input 2): list_ebugs was refused in this session; no regression rows (the feature is not built yet).

## Parked (kept, Blocked until the fixture exists)
- All rows: wait for a demo build with the feature (QA confirms).
- TC-032, TC-034: account C (storage over capacity; TC-034 also without image Uploads).
- TC-052 – TC-054: account D with a watermarked creation that needs an upgrade.
- TC-038 – TC-042, TC-033: account B with no Uploads and no Creations.
- TC-048: a file in Uploads that breaks one of Background Removal's limits.
- TC-050: B11 Recent in the same build (Q-12).
- TC-051: one generation's credits.
- TC-028: a second browser (Microsoft Edge) signed in to account A.

## PM-only rows
- TC-001 – TC-100 (KC spec): no Design frame yet (Mini, due 2027-01-05). Re-check every row when the Design arrives (pass 7).

## Questions for PM
- Q-2 1200 px edge; Q-3 signed-out SEO page; Q-4 first-open side; Q-5 memory scope; Q-6 ways to close; Q-8 Agent labels; Q-9 empty Creations video text; Q-10 after the empty-state upload / storage full; Q-11 upgrade window close and multi-select; Q-13 tab order; Q-14 over capacity; Q-15 AI Image Generator Reference image popup.

## Questions for RD
- Q-1 each tool's import UI (Figma 10.4, settled PM ↔ RD); Q-7 which tools are multi-select, slots, deselect numbering; Q-12 whether B11 Recent ships in the same build.

## Questions for you
- Map accounts A – D to demo test accounts before the first run.
