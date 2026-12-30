# Update plan — myedit/eu-ai-act-add-ai-labels-to-cl-provided-content / web: new table → draft 20261230-115329

A new table: every row is `new` (30 rows, TC-001 – TC-030). The rows wait for a build with the feature on
https://demo.myedit.online (requirements.md, top). The spec is `ready_for_rd` (no status warning needed).

## Not added (value check)
- MUI (every supported language walked for the tooltip translation and truncation): not part of this draft (REQ-001). Two language rows (TC-027, TC-028) check that 「AI」 stays untranslated and the tooltip is translated; the rest waits for the MUI section and the language list (Q-8).
- The label's and the tooltip's look (size, colour, shape, R-015): park as a question — the UI design is not drawn yet and no design is read in this run (Q-3).
- MyEdit Business label (R-028): drop from this table — it has its own spec and belongs in a MyEdit Business table.
- The Figma 「✅Spec」 and 「Planning」 pages: not read and not owed in this run (REQ-001); the spec says its tables hold every rule of the 「✅Spec」 page, and 「Planning」 is background only (older proposals, not this version's rules).
- Pages behind every other entry point (pass 12): merged into TC-008 (every page with the logo reached from the header and account menus); the label is no entry and links nowhere, so no per-entry UI pass applies.
- Browsers other than Chrome (KP-064): not added — this table is desktop Chrome (REQ-001).
- Parked, kept in the table (value check 4): TC-023 – TC-026 need touch input (a phone browser or touch emulation; the web runner clicks with a mouse); TC-029 needs a connection from another region; TC-030 waits for the production release.
- Regression rows from past tickets (rule 3): none — the Knowledge Center eBug registry could not be read in this session (list_ebugs refused) and no ECL query is part of this run; add them at the first run.
- Build checks (standing input 3): none — there is no Testing Request or RD Note for a build with the feature yet.

## Questions for PM
- Q-4 position across differing headers · Q-5 width or touch decides Mobile web behaviour · Q-6 Tab away from the label · Q-7 what a click does to the tooltip · Q-8 language list and translations (requirements.md › Open questions).
- Also for RD: Q-1 (the spec's own question on the official site and SEO headers). For the Designer: Q-2 (the two redesigned headers), Q-3 (the label's look).
