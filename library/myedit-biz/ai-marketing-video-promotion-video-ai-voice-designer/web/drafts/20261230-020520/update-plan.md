# Update plan — myedit-biz/ai-marketing-video-promotion-video-ai-voice-designer / web: new table → draft 20261230-020520

## Spec files
- New: kc-ai-marketing-video-promotion-video-ai-voice-designer-20261230-54243b8.md (KC PM spec, version 54243b83f5f7ba7471e95258d6b1209190feed72). Text spec, no PDF; the Figma link is not read in this run and not owed.
- Spec status: `ready_for_rd` (no warning needed). Design: pending (UJ): every row is PM-only. Not yet released (v2.1, planned 2027-01-28).
- **The rows wait for the build:** demo (https://business-demo.myedit.online) has no build with the feature yet; every Precondition begins 「The test site runs a build with this feature (confirmed by QA)」 (REQ-001).

## Case changes
- New (10): TC-001 – TC-010, all `new`. Sections: Voice-over option 3 (TC-001, TC-002, TC-009), Plans and credits 4 (TC-003 – TC-006), Designed voices in Select a Voice 2 (TC-007, TC-008), Signed out 1 (TC-010).

## Found by the analysis
- Annotation trace: 10 blocks traced (6 to requirements, 3 labels for the source lines, 2 to the spec's own Open questions Q-1 – Q-4).
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame yet」.
- Pass 9 hidden clauses: no plan gate for Free (R-003 → TC-003), credits charged (R-006 → TC-005, TC-006).
- Pass 10 variants: Plan = Free / Biz Pro for using the feature (TC-003, TC-004) and for the charge (TC-005, TC-006).
- Rule 2 wait thresholds: the design wait (R-010 → TC-002).
- Every Open question has an observing row: Q-1 TC-002 / TC-009, Q-2 TC-005 / TC-006, Q-3 TC-007, Q-4 TC-008, Q-5 TC-001, Q-6 TC-010, Q-7 TC-001.
- Passes 1, 3, 8, 10b, 11, 12: nothing to apply: the spec draws no arrow, input, dialog, control state or second entry, and no `inventory.json` exists (no Figma read).

## Not added (value check)
- MyEdit's AI Voice Designer flow, screens, texts, languages and price: the spec says Biz follows MyEdit but states none of it, and MyEdit is not a source of this table — no rows asserting them; Q-1, Q-2 (TC-002 records the flow).
- Failure, retry, Stop, leave-and-return and done notice of the design job: spec silent — Q-1 (Job states grid n/a).
- Editing, renaming or deleting a designed voice: spec silent — drop until stated (Q-1).
- Showcase Video: the spec's scope is the Promotion Video Voice-over only — drop.
- Custom (Voice Clone) open to all plans (MB-436): another feature's spec; only the plan parity of R-005 is checked here (TC-003).
- Code-derived Select a Voice details (tabs Voice Profiles / Voice Clone, 「Voice Profile Limit Reached」 text): context only, not an expected result — Q-3, Q-4.
- MUI: not part of this draft (REQ-001); no mui.json written.
- Regression rows from open tickets: none read (list_ebugs refused in this session; feature not released yet).

## Parked (kept, Blocked until the fixture exists)
- Every row: no build with the feature on demo yet (REQ-001).
- TC-008: an account with 10 Custom (Voice Clone) voices (each clone costs credits).

## PM-only rows
- TC-001 – TC-010 (KC spec): no Design frame yet (pending, UJ). Re-check every row when the Design arrives (pass 7).

## Questions for PM
- Q-2 Credit price of one designed voice, free trial, refund on failure (with RD).
- Q-5 Exact label and place of the option (with Design).
- Q-6 Signed-out visitor choosing AI Voice Designer.
- Q-7 Design pending: re-check rows when it arrives.

## Questions for RD (the spec's own, 「待 RD 開發時確認」)
- Q-1 Flow, screens, texts, languages and how the voice is applied.
- Q-3 Which Select a Voice tab holds a designed voice.
- Q-4 Shared 10-voice limit with Custom.

## Questions for you
- None: the draft waits for a build and for the answers above.
