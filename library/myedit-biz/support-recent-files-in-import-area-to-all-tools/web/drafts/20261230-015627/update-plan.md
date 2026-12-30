# Update plan — myedit-biz/support-recent-files-in-import-area-to-all-tools / web: new table → draft 20261230-015627

## Spec files
- New: kc-support-recent-files-in-import-area-to-all-tools-20261230-69f87c1.md (KC PM spec, ready_for_rd, updated 2026-12-02, MB-483, version 69f87c1). Text spec, no PDF, no Figma read in this run (not owed by it).
- Spec status: `ready_for_rd`. Not live yet (KC board: v2.1, 2027-01-28). Design: pending (Mini, due 2027-01-05): every row is PM-only.
- **The rows wait for the build:** demo has no build with this feature yet; every Precondition begins 「The test site runs a build with this feature (confirmed by QA)」 (REQ-003).

## Case changes
- New (56): TC-001 – TC-056, all `new`. Sections: Recent on the tool page 15, No files / signed out / samples 9, Tools with several import areas 7, Clicking Recent files and samples 7, Row layout / See all / window width 7, Entry › Launcher file-select popup 7, Entry › Empty editor state 4.

## Found by the analysis
- Annotation trace: 38 blocks of `kc-spec` traced; the Figma and MyEdit S11 link blocks go to Q-1.
- Pass 4 numbers: 5 files at most (TC-001, TC-003), 3 samples at most and every fill count 1+3 / 2+3 / 3+2 / 4+1 / 5+0 (TC-019 – TC-024, TC-047), 1199 / 1200 px (TC-043, TC-044).
- Pass 9 hidden clauses: last used kept per account (R-018 → TC-009), click / Choose from Cloud update last used (R-031 → TC-007, R-039 → TC-041), same validation as an upload (R-029, R-030 → TC-032 – TC-034), file not passed on upgrade (R-034 → TC-037).
- Pass 10 variants: AI Replace / Image to Video (TC-025 – TC-028), AI Try On / AI Virtual Model / Product Video (TC-029 – TC-031), image-only / video-only tool (TC-010, TC-011), Upload / Creation deleted (TC-013, TC-014) and clicked (TC-032, TC-033).
- Pass 12 entries: tool page (primary), Launcher file-select popup (TC-046 – TC-052), empty editor state (TC-053 – TC-056). No toolbar sheet for myedit-biz.
- Ordering: account E rows run in file order as E gains files (TC-016, TC-017, TC-018, TC-019, TC-020 with TC-021, TC-047, TC-042, TC-035, TC-049, TC-022, TC-023, TC-024); the deletion rows TC-013, TC-014 run after every other account R row.

## Not added (value check)
- MUI (translation, truncation): not part of this draft — REQ-002; no mui.json written.
- Figma B11 / B00 and the MyEdit S11 spec: not read in this run — Q-1; the rows are re-checked when the Design arrives (pass 7).
- The Choose from Cloud popup's own layout, search, sort, tags and multi-select: B10's table — only its opening and media filter are checked here (TC-040, TC-050, TC-056).
- The upgrade window's body text, 「Upgrade now」 and what happens after upgrading: B04's table — only its title and that nothing loads are checked here (Q-6).
- Dragging a Recent thumbnail into the import area: spec silent — drop.
- A mobile version: the spec states there is none; only the mask is checked (TC-045).
- Open tickets as regression rows (rule 3): `list_ebugs` was refused in this session; ECL not queried — none known.

## Parked (kept, Blocked until the fixture exists)
- All rows: no build with this feature on demo yet (REQ-003).
- TC-006 a failed creation: no way known to make a generation fail on demand.
- TC-009 second and third Chrome profiles: the user signs them in (the agent never types a password).
- TC-036 – TC-038, TC-051 account W with a creation that needs an upgrade on its plan: QA names the account.
- Accounts R, E, W are roles only: map them to test accounts in `web/fixtures.md` before the first run.

## PM-only rows
- TC-001 – TC-056 (KC spec): no Design frame yet (B11 Design pending, due 2027-01-05). Re-check every row when the Design arrives.

## Questions for PM
- Q-2 Which editors' empty state shows Recent; 「empty tool page」.
- Q-3 Does an open Recent row update live when a file is deleted.
- Q-4 1200 px exactly: masked or not.
- Q-5 Widths at which samples and files are dropped.
- Q-6 Closing the upgrade window outside the Creations page.
- Q-7 Which samples fill the slots, in what order.
- Q-8 Premium icon on an upgrade-needed creation in Recent; counts toward 5.
- Q-9 Where Agent shows Recent.
- Q-10 「Choose from Cloud only」 for side-by-side upload boxes.
- Q-11 Should files the tool's own checks reject be listed.

## Questions for you
- Q-1 Design pending and Figma not read: re-draft when the B11 Design arrives?
- Which test accounts take roles R, E and W, and which video-only tool and generating tool to use (TC-004, TC-011)?
