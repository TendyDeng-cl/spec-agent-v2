# Update plan — myedit/photo-editor-v2-pip-bg-tools / web: new table → draft 20261229-213413

New table (no approved version): 95 rows, all `new`, from the Knowledge Center PM spec (version d7aacbd, `ready_for_rd`,
updated 2026-12-24). Every row waits for a demo build with the feature (RD started 2026-12-29); each Precondition
begins 「The test site runs a build with this feature (confirmed by QA)」. Drafted unattended (REQ-001): a person
reviews it on the review page before anything is approved.

## Spec status
- The spec is `ready_for_rd`, but its **Pricing Plan Differences** section is marked TBD by PM (final behaviour was due
  2026-12-18, still TBD on 2026-12-24): the Plans rows (TC-072 – TC-082) assert the tentative rules and carry Q-1 – Q-4.
- Not released yet (planned 2027-01-28 with v6.1, per the Knowledge Center board).

## Not added (value check)
- Figma boards 00–04 and the Design file, slide deck p.21–55: not read in this draft (REQ-001, not owed). Control
  looks, positions, icons, colours and any text the spec does not quote are not checked; every row is PM-only. A later
  draft that reads the Figma may change rows (pass 7).
- MUI rows: not part of this draft (REQ-001); KP-061 – KP-063 n/a.
- Exact processing, error and too-few-credit texts: the spec gives none (it says 「same as the standalone tools」), so
  rows compare with the standalone tool on the same build instead of quoting a text (TC-007, TC-036, TC-050, TC-058,
  TC-060, TC-083, TC-084).
- Fixed credit numbers for AI Background: the only number found (「2 Credits per 4 images」) is a code-derived Knowledge
  Center page, which may not set an Expected Result; rows compare with the standalone AI People Background (Q-3).
- Regression rows from tickets (rule 3): `list_ebugs` was refused in this session's permission mode and the product has
  no other ticket query here; no regression rows. Check before the first run.
- Build checks (standing input 3): no Testing Request or RD Note exists yet.
- Old Image Plan behaviour: no expected result (Q-4); TC-082 only records.
- A row per AI Background style or per template: templates and styles come from CMS data that the spec does not list;
  TC-018 picks one template per category and TC-057 compares the whole style list with the standalone tool.
- AI Shadow job failure and too few credits for AI Shadow: no fixture and the spec states no AI Shadow charge in BG
  Tools (Job states grid n/a).
- Park: TC-060 needs an account with too few credits for one AI Background generation and TC-082 an old Image Plan
  account; TC-090 – TC-092 need an AI Magic Designer project made before AI Magic Designer moved to MyEdit Business.
  Keep them and mark `needs` when `phases.json` is written.

## Knowledge to park
- One code-derived fact (standalone Background Removal blur radius and recent colours) is kept in
  knowledge-center.md › To park at the wrap-up, not in the product's inbox, because this draft writes only inside the
  feature's folder. Park it when the draft is approved.

## Questions for PM
- Q-1 – Q-12, in requirements.md › Open questions (Q-4 is also Knowledge Center question #7de9db16876b, waiting for
  Web Commerce).

## Questions for you
- None needed to start: confirm on the review page that a demo build with the feature exists before the first run.
