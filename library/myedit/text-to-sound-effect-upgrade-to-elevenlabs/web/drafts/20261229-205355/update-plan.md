# Update plan — myedit/text-to-sound-effect-upgrade-to-elevenlabs / web: new table → draft 20261229-205355

New table (no approved version). 79 rows from the Knowledge Center PM spec
`myedit/features/text-to-sound-effect-upgrade-to-elevenlabs.md` (version 12d0448, ready_for_rd, updated 2026-12-16,
ME-1844), drafted without human review (REQ-001). Every row waits for a demo build with the feature: none exists yet.
Spec status is `ready_for_rd`, so no status warning applies.

## Not added (value check)
- Model quality (ElevenLabs instead of MMAudio, R-072): drop — 「better, more realistic」 has no observable expected result; the model is not named in the tool.
- Feature id and action ID (R-070): drop — not shown in the site; the ledger read in TC-026 records what it shows.
- Landing page copy (R-003): drop — the spec leaves it to SEO / marketing and defines no text.
- CMS as the source of examples (R-058): drop — not visible; Inspiration rows use the examples shown.
- Release order with the Creations revamp (R-057): drop as a row of its own — the Creations rows (TC-041, TC-042) need Cloud P2 on the build anyway.
- Generating every Duration × results combination: merge — all 18 priced combinations (5, 17, 30 s × 1–6 results) are read on the Generate button with no credits spent (TC-022 – TC-024); four generations (5 s × 1, 5 s × 2, 10 s × 3, 30 s × 6) check the charge and the output. The other durations 6–29 are covered by the slider and input rows, not priced one by one.
- Other entries of the tool (top menu, Launcher, landing-page CTA): not added — this spec changes only the left tool bar entry (pass 12, `### Entry points`).
- The Light Mode, zoom and UI-language product rules (KP-052 zoom, KP-054, KP-055, KP-057, KP-061 – KP-063): not added — the spec does not say the page is Light Mode, the Design is pending (Q-2), and MUI is not part of this draft.
- Figma (PC E-1 – E-9, Mobile MA-1 – MA-6): not read in this run by instruction, so there is no control inventory, arrows.json or figma-frames.json; the rows quote only the spec's text (Q-2).
- Regression rows from tickets: none — `list_ebugs` was refused in this session (mcp-checkpoints.md).
- Parked (need fixtures the run cannot make): TC-048, TC-049, TC-062 (failure fixture from RD); TC-043 – TC-045 (almost-full, full and full Studio Pro accounts, KP-067); TC-046, TC-047 (low and exact balances); TC-052 (Premium account with 50 generations that day, costly); TC-040 (39 results, costly).

## Questions for PM
- Q-1 rate per result and rounding · Q-3 length tolerance · Q-5 same-minute names and time zone · Q-6 slider delay · Q-7 results still generating on Discard / reload · Q-8 failed cards and the leave dialog · Q-9 reload resets settings? · Q-10 all-fail: cards or present failure flow. Q-2 (Design pending) for PM / Design, Q-4 (phone-layout width) for RD.

## Questions for you
- None: the draft goes to the review page as it is.
