# Update plan — myedit/video-editor-add-creations-ui-on-left-panel / web: new table → draft 20261229-210209

New table (REQ-001), written without human review for review afterwards. 53 requirements (R-050 not testable),
81 rows (all `new`), 15 Open questions. Spec status `ready_for_rd` (Knowledge Center, 2026-12-01); RD has only just
started, so demo has no build with the feature yet: every row's Precondition begins 「The test site runs a build with
this feature (confirmed by QA)」 and nothing runs until QA confirms one.

## Not added (value check)
- Figma reads (Design ZB9BpGIGsjikfB5p7sc8ma node 6288-19500, PM Cloud P2 S14 and S00): not read in this run and not owed (task scope); no control inventory, flow arrows or Design strings. The Design update of 2026-12-29 18:03 (audio card pin and More) is Q-12.
- R-050 desktop only: not testable here — a scope statement; the editor's own phone block is not part of this feature.
- MUI: not part of this draft (task scope); KP-061 – KP-063 n/a.
- Regression rows from past tickets (rule 3): none — `list_ebugs` was refused in this session and the eCL query is not run in an unattended draft; recheck before the first run.
- Build checks (standing input 3): none — no Testing Request or build exists yet.
- Light Mode (KP-054, KP-055, KP-057), narrow windows (KP-052), overlay placement (KP-053) and hover / focus looks (KP-056): not added — the spec does not say the Video Editor is a Light Mode page, and layout and state looks come from the Design, not read in this run.
- Delete confirmation, sign-in prompt and subscription dialog wording: not quoted — the spec points to today's dialogs (Creations page, Projects panel, subscription dialog) without their text; rows compare with them on the site instead.
- Aspect ratio prompt wording: not quoted — only a code-derived Knowledge Center page (not human-confirmed) gives it; rows say 「today's aspect ratio prompt」.
- Per-tool rows of Made with: merged — the tools are the account's own at run time; each tab has one list row (TC-015 – TC-017) and one filter row (TC-018).
- Parked, kept in the table: TC-076 (after an upgrade; needs a purchase, never bought) and TC-077 (a creation the editor cannot use; needs such a creation). Mark both under `unavailable` in `phases.json` when the run plan is written.
- Repeat of every add row on every sort or filter: not added — adding does not depend on the list's order or filter in the spec.
