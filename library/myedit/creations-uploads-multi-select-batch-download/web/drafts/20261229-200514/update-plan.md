# Update plan — myedit/creations-uploads-multi-select-batch-download / web: new table → draft 20261229-200514

New table: no approved version, so only "Not added" applies (SKILL.md step 2). Summary for the reviewer below it.

## Not added (value check)
- MUI rows: drop — not part of this draft (REQ-001); the table has no MUI section.
- Figma Design / PM boards (S12 node 6507-21154, Design node 11451-210486, S00): park — not read in this run and not owed by it; layout, colours and any text the spec does not quote are not asserted. Read them before the first run.
- ⌘ (macOS) variants of R-012, R-013, R-016, R-018, R-020: merge — the Mac key is checked once for Select All and clear (TC-011); the other Ctrl+A rows run on Windows.
- Mobile rows beyond entering select mode (download, delete, Select All on a phone-width window): drop — the table's platform is desktop Chrome; the mobile rules are entering select mode and the bar (TC-067, TC-068), and how to leave is Q-3.
- Uploads page variants of failed / generating / premium / Classic / tag rules: drop — the spec states those for Creations only (Uploads page items still uploading: Q-14, TC-066).
- A 100- or 101-file split and a third ZIP (_3): merge — the 50 / 51 boundary (TC-031, TC-032, TC-064) checks the split rule; a larger count adds run time only.
- A Classic result that fails to download inside a covered selection ("only files actually put in the ZIP count"): park — needs a failure fixture that depends on RD's open Q3; TC-053 checks the count against the ZIP's contents.
- Studio Pro / Creator Pro account with Classic results: drop — the spec states the Classic rule only for accounts without those plans; nothing to assert for the others.
- Regression rows from tickets (rule 3): not added — `list_ebugs` was refused in this session and no ECL query ran; no ticket list was read (mcp-checkpoints.md).
- Build checks (standing input 3): not added — no Testing Request or build with this feature exists yet.
- Parked rows (kept in the table, recorded Blocked until the fixture exists): TC-047 (plan upgrade purchase), TC-056 (storage-full account with locked files; never made by filling the account, KP-067), TC-037 (video download limit, Q-13), TC-040 (download failure fixture, Q-12, if the ZIP is built on the server).

## Summary for the reviewer
- 69 rows, all `new`: Select mode 23, Bulk delete 5, Batch download 14, Premium creations in a download 15, Uploads page 10, Mobile 2. P1 16, P2 42, P3 11.
- check.ts: no errors; two warnings, both from the Figma boards not being read in this run (no `arrows.json`, no `figma-frames.json`): they clear when the Figma reads are done before the first run.
- Requirements R-001 – R-060; 50 spec clauses traced (annotation-trace.json); 16 Open questions, each with a row.
- Every row waits for a demo build with the feature (Precondition item 1).
- Fixtures the run needs: a Studio Pro test account and a test account without Creator Pro / Studio Pro (premium creations, Image Enhancer (Classic) results with free downloads left), 51+ small creations and 51+ uploaded files in one tab, video creations over 1 GB together, three creations with the same name, failed and generating items, disposable items for delete rows, a Mac for TC-011.
- Run order: TC-054, TC-055 before TC-053 (it uses the Classic free downloads), TC-069 after TC-053; delete rows use disposable items.

## Questions for PM
- Q-1, Q-2, Q-3, Q-4, Q-5, Q-8, Q-9, Q-10, Q-11, Q-12 (toast text), Q-13, Q-14, Q-15, Q-16 (requirements.md › Open questions).

## Questions for RD
- Q-6 (ZIP name time), Q-7 (size limit), Q-12 / Q-15 (spec Q3: ZIP built on the server or in the browser).

## Spec status
- The Knowledge Center spec is `ready_for_rd` (standing input 7: nothing to name).
