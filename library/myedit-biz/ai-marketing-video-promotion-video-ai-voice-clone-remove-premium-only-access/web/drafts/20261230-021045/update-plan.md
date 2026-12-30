# Update plan — myedit-biz/ai-marketing-video-promotion-video-ai-voice-clone-remove-premium-only-access / web: new table → draft 20261230-021045

## Spec files
- New: kc-ai-marketing-video-promotion-video-ai-voice-clone-remove-premium-only-access-20261230-21d00b1.md (KC PM spec, version 21d00b1). Text-only set, no PDF.
- Spec status: `ready_for_rd` (no warning needed). Design: `not_needed`. Not released yet (KC: planned 2027-01-28, v2.1).
- The rows wait for a build: business-demo has no build with this feature yet (REQ-002).

## Case changes
- New (19): TC-001 – TC-019, all `new`. Sections: Custom voices: create and manage (Free) 6, Use a custom voice (Free) 6, Premium preset voices (Free) 1, Biz Pro account (unchanged) 5, Signed out 1.

## Found by the analysis
- Annotation trace: 20 blocks traced (13 spec lines, 7 items of the two linked current-behavior documents); headings and the Figma source line as labels.
- Pass 7 (PM-only): all rows, Notes 「PM-only: no Design frame (Design not needed)」.
- Pass 9 hidden clauses: same charge on every plan (R-005 → TC-002, TC-014), the voice-over really uses the custom voice (R-011 → TC-006, TC-015; R-012 → TC-007), free count per project (R-015 → TC-010, TC-016).
- Pass 10 variants: Plan Free / Biz Pro for every 「所有方案一樣」 rule (R-005, R-008, R-011, R-015) and for Premium preset voices (R-016).
- Pass 4 numbers: 3 free regenerations then a charge (TC-010, TC-016); limit 10 (TC-012, TC-017).
- Pass 12 entry points: setup page (primary) and storyboard page (Entry points grid).
- Order: TC-011 (delete) runs after the rows that need a custom voice; TC-012 / TC-017 need 10 voices on each account and go last in their section.

## Not added (value check)
- MUI: not part of this draft (REQ-003); no mui.json written.
- The Figma section the spec names as its source (1N3oLYaY17ASx7Tww9yfec node 90-3): not read in this run and not owed (REQ-001); rows are written from the KC text.
- Message texts from the code-derived documents (limit message, plan limitation dialog, sign-in prompt): not quoted, the spec gives none — Q-2, Q-4.
- Credit numbers (20 credits in a code comment, 4 / 6 units): code-derived only, never an expected result — Q-1.
- The create-voice dialog's own rules (15–60 s recording, 3 s countdown, name up to 50 characters, script languages, microphone errors, Voice unclear / Generation failed): existing behavior this spec does not change — drop (another feature's table).
- Rename and delete on Biz Pro: unchanged and not a 「所有方案一樣」 rule of this spec — drop.
- Reopening a saved project with a custom voice, direct export without regeneration: never gated, not changed by this spec — drop.
- Insufficient credits on the Free account: the spec says only 「照常扣點」; the usual credit check is unchanged — drop.
- AI Voice Designer and the ElevenLabs V4 voice clone upgrade: separate specs of the same period — other features.
- Known tickets (rule 3): list_ebugs refused in this session; none read, so no regression rows.

## Parked (kept, Blocked until the fixture exists)
- Every row: until QA confirms a demo build with this feature (REQ-002).
- TC-012, TC-017: 10 custom voices on the Free and on the Biz Pro account (10 paid creations each).
- TC-002 – TC-010, TC-014 – TC-016: a Free and a Biz Pro test account with enough credits; TC-002, TC-014 a microphone.

## PM-only rows
- TC-001 – TC-019 (KC spec): no Design frame (Design not needed).

## Questions for PM
- Q-1 Credit amounts for creating a custom voice, generating with one and paid regenerations.
- Q-2 Sign-in still required for signed-out visitors?
- Q-3 Does the Premium mark leave the Voice Clone cards for Free accounts?
- Q-4 What does the user see on trying to add an 11th custom voice?

## Questions for you
- None.
