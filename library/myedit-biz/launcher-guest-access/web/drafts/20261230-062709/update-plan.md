# Update plan — myedit-biz/launcher-guest-access / web: new table → draft 20261230-062709

New table: no approved version. Spec: kc-launcher-guest-access-20261230-c6bc9f2.md (Knowledge Center
`myedit-biz/features/launcher-guest-access.md`, ready_for_rd, MB-470). 64 rows, all `new` (P1 18, P2 35, P3 11), from
R-001 – R-058 (R-041, R-056, R-058 not testable). Every row waits for a build with this feature on the test site.

## Not added (value check)
- MUI section: not part of this draft (task brief, REQ-001); no mui.json written.
- Guest rules of the sidebar Search (Global Search): drop — they belong to the Global Search spec
  (`launcher-add-global-search.md`, PM answer to question #f65e849157d8), not to this spec; that feature's table covers them.
- Guests see no pin button and no Pinned Tools section: drop — stated in the Pinned Tools spec, not this one.
- Tip bubbles after sign-in (R-041) and unchanged existing click_point_type values (R-056): not testable — the spec names
  no rule or list to check against.
- Success metrics (R-058): drop — product metrics, not app behaviour.
- The small-screen mask's text and the not-enough-credits prompt's text: not asserted — the spec quotes neither
  (TC-011 records the mask text; TC-030 / TC-031 compare with today's prompt, Q-8).
- The MyEdit Figma 「[MyEdit] Launcher Guest Access」 v0.5: older spec / other product — flow reference with MyEdit screens,
  not read in this run and not owed; no row rests on it.
- Code-derived sign-in dialog details (dialog size, loading spinner, error dialogs on account-data failure): drop —
  existing shared-dialog behaviour the spec does not change; only 「same dialog, no new style」 is checked (TC-051).
- Regression rows from past tickets (coverage rule 3): none added — list_ebugs was refused in this session and no ECL
  query was run; recheck before the first run.
- Parked, not dropped: TC-030, TC-031 (low-credit account), TC-042, TC-064 (Biz Pro account), TC-052 (new e-mail
  address), TC-053 – TC-055 (Google / Facebook / Apple test accounts), TC-058 (session expiry trigger), TC-013 (phone
  emulation): `phases.json` › needs.

## PM-only rows
- TC-001 – TC-064 (PM KC spec): the spec says no Design is needed (`design: not_needed`); written from the PM spec.

## Questions for PM
- Q-1 where the existing navigation rules send a guest (TC-014 – TC-018).
- Q-2 AI Marketing Advisor / AI Product Post guest entry (TC-020).
- Q-3 Email sign-up outcome and prompt text, spec vs code-derived document (TC-052).
- Q-6 Earn Free Credits / Feedback for a guest with no account menu (TC-034).
- Q-7 page_view 「paid」 = Biz Pro? (TC-062 – TC-064).
- Q-8 which not-enough-credits prompt and threshold (TC-030, TC-031).

## Questions for you
- Q-4 which ways close the sign-in dialog (RD; TC-027, TC-056).
- Q-5 how to expire a session on demand (RD; TC-058).
- Test accounts for the parked rows (phases.json) and a `web/fixtures.md` once the build arrives.
