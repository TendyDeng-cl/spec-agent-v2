# AI Marketing Video (Promotion Video): AI Voice Designer — requirements (web)
Spec: kc-ai-marketing-video-promotion-video-ai-voice-designer-20261230-54243b8.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/ai-marketing-video-promotion-video-ai-voice-designer.md`, PM Christine Lin, ready_for_rd, updated
2026-12-02, Jira MB-490, version 54243b83f5f7ba7471e95258d6b1209190feed72, read 2026-12-30). Text spec, spec set
`specs/2026-12-30`; its Figma link (Section 1, node 92-3) is not read in this run and not owed.

**The rows wait for the build.** RD has only just started (MB-490); the test site https://business-demo.myedit.online has no
build with this feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed by
QA)」: nothing here can run until QA confirms such a build is on demo.

Tags: [KC] the KC spec (board `kc-spec`, one line per table row); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is no Design yet (status pending, UJ), so every row is PM-only (Notes 「PM-only: no Design frame yet」,
coverage pass 7). The spec says the flow and screens follow MyEdit's AI Voice Designer but states none of them; MyEdit is
not a source of this table (separate product and Knowledge Center), so no screen, string, language, price or limit is taken
from it: each is an Open question for RD, as the spec itself lists.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. Accounts: a Free account and a
Biz Pro account (roles only; the run maps them in `web/fixtures.md`). MUI: not part of this draft (REQ-001).

## Voice-over option
- R-001 [KC] In AI Marketing Video (Promotion Video), the Voice-over offers a new option, 「AI Voice Designer」 (Q-5 for its exact label and place).
- R-002 [KC] The AI Voice Designer flow and screens follow MyEdit's AI Voice Designer — NOT TESTABLE as stated: the spec gives no flow, screen, string or language list, and says RD confirms MyEdit's current behaviour during development (Q-1). TC-002 records what the build shows.
- R-009 [KC] A voice made with AI Voice Designer can be used as the Promotion Video's Voice-over voice (the point of adding the option to Voice-over; how it is applied is Q-1).
- R-010 [Rule 2: wait thresholds] While a voice is being designed, no wait with nothing else to do lasts longer than 5 s with no animation or 10 s with an animation.

## Plans and credits
- R-003 [KC] AI Voice Designer is not limited to Biz Pro: a Free account can use it (no plan limitation stops it).
- R-004 [KC] A Biz Pro account can use AI Voice Designer.
- R-005 [KC] The plan rule is the same as for Custom (Voice Clone): no plan gate on either for Free or Biz Pro (PM 2026-12-02).
- R-006 [KC] Using AI Voice Designer charges credits as usual (PM 2026-12-02): the credit balance goes down when a voice is designed; the amount is not stated (Q-2).

## Designed voices in Select a Voice
- R-007 [KC] A designed voice appears in 「Select a Voice」; which tab holds it is not stated (Q-3).
- R-008 [KC] Whether designed voices share the 10-voice limit with 「Custom」 is not stated (Q-4).

## Open questions
- Q-1 (RD; the spec's own question, 「待 RD 開發時確認」) The spec says the AI Voice Designer flow and screens follow MyEdit's current AI Voice Designer, but states none of them: the steps, the screens and their texts, the supported languages, and how the result is applied to the Voice-over. Assumption: TC-002 records the flow the build shows step by step and any difference from what RD confirms is recorded as a Fail (question), not judged; TC-009 assumes the designed voice can be chosen for the Voice-over and narrates the generated video. R-002, R-009; TC-002, TC-009.
- Q-2 (RD / PM; the spec's own question on credits) 「照常扣點」 (credits as usual) gives no price: how many credits one designed voice costs on Biz, whether there is a free trial, and whether a failed design is refunded. Assumption: the rows check only that the balance goes down after a voice is designed and record the amount; the amount is not judged until a price is stated. R-006; TC-005, TC-006.
- Q-3 (RD; the spec's own question) Which tab of 「Select a Voice」 holds a designed voice. Assumption: none; TC-007 records the tab and the card, and any outcome is recorded as a Fail (question) for RD until answered. R-007; TC-007.
- Q-4 (RD; the spec's own question) Whether designed voices and Custom (Voice Clone) voices share the 10-voice limit (with 10 Custom voices, can a voice still be designed; does a designed voice count toward the 10). Assumption: none; TC-008 records what happens and any outcome is recorded as a Fail (question) until answered. R-008; TC-008.
- Q-5 (Design / PM) The spec names the option 「AI Voice Designer」 but gives no exact on-screen label, its place in the Voice-over panel, or its look (Design pending). Assumption: the option reads 「AI Voice Designer」 and sits inside the Voice-over area of the Promotion Video settings page. R-001; TC-001.
- Q-6 (PM) What a signed-out visitor gets when choosing AI Voice Designer in the Voice-over (sign-in first, or allowed): the spec's plan rule names only Free and Biz Pro. Assumption: none; TC-010 records what happens and any outcome is recorded as a Fail (question). R-003; TC-010.
- Q-7 (Design) There is no Design yet (status pending, owner UJ): every row is written from the PM spec. Assumption: rows quote only the spec's words; they are re-checked when the Design arrives and the Design wins where newer (coverage pass 7). All rows; TC-001.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Code-derived documents only point at what the spec leaves
unsaid (Q-3, Q-4); the MB-436 spec (Custom open to all plans) explains R-005 and is another feature's table.

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 entries for CyberLink, myedit-biz or this feature) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | unattended draft rules: build-wait note above and every Precondition; no MUI; Open questions Q-1 – Q-7 instead of invented values (R-001 – R-009) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason. The spec states no job screen, status, failure or notice (Q-1).

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Design a voice (AI Voice Designer) | TC-002 | TC-003, TC-004 | n/a (spec silent: Q-1, Q-2) | n/a (spec silent: Q-1) | n/a (spec silent: Q-1) | n/a (spec silent) | n/a (spec silent: Q-1) | n/a (spec silent: Q-1) | TC-002 | n/a (spec silent: Q-1) |
| Generate the Promotion Video with a designed voice | n/a (existing Promotion Video job, unchanged by this spec) | TC-009 | n/a (existing job, unchanged) | n/a (existing job, unchanged) | n/a (existing job, unchanged) | n/a (existing job, unchanged) | n/a (existing job, unchanged) | n/a (existing job, unchanged) | n/a (existing job, unchanged) | n/a (existing job, unchanged) |

### Error classes
Coverage pass 2: the spec names no error codes or failure causes.

| Job | Any failure |
|---|---|
| Design a voice (AI Voice Designer) | n/a (spec silent: Q-1, Q-2) |

### Exit × stage
Coverage pass 8: the spec draws no dialog or screen for AI Voice Designer, so no exit is stated.

| Stage | Close / Cancel |
|---|---|
| AI Voice Designer (any step) | n/a (spec silent: Q-1; TC-002 records each exit the build shows) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-003 | no plan gate for Free (nothing is shown that blocks a Free account) | a Free account completes a design with no limitation or upgrade popup | TC-003 |
| R-006 | credits are charged | the credit balance read before and after one designed voice, for each plan | TC-005, TC-006 |

### Variants
Coverage pass 10: one setting, Plan (no Combinations grid).

| Requirement | Variant | Rows |
|---|---|---|
| R-003 | Plan=Free | TC-003 |
| R-003 | Plan=Biz Pro | TC-004 |
| R-004 | Plan=Biz Pro | TC-004 |
| R-005 | Plan=Free | TC-003 |
| R-005 | Plan=Biz Pro | TC-004 |
| R-006 | Plan=Free | TC-005 |
| R-006 | Plan=Biz Pro | TC-006 |
