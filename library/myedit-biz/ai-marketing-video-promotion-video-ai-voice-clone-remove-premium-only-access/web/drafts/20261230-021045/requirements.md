# AI Marketing Video (Promotion Video): AI Voice Clone: Remove Premium-Only Access — requirements (web)
Spec: kc-ai-marketing-video-promotion-video-ai-voice-clone-remove-premium-only-access-20261230-21d00b1.md (the MyEdit Biz
Knowledge Center PM spec `myedit-biz/features/ai-marketing-video-promotion-video-ai-voice-clone-remove-premium-only-access.md`,
PM Christine Lin, ready_for_rd, updated 2026-11-27, Jira MB-436, version token 21d00b17922c0dc4d24cb0d24ecdc714f5dee85a, read
2026-12-30 with get_document on cl-knowledge-center-myedit-biz). Text-only spec set `specs/2026-12-30`, no PDF.

**The rows wait for the build.** RD has only just started this feature: the test site (https://business-demo.myedit.online)
has no build with it yet, so no row can run until QA confirms a build that carries it. Every row's Precondition begins
with 「The test site runs a build with this feature (confirmed by QA)」. The Knowledge Center lists the spec as not yet
released, planned for 2027-01-28 with v2.1.

Tags: [KC] the KC spec (board `kc-spec`, one line per table row; the heading named after the tag); [link: <doc>] a
current-behavior document the spec links (`extracted/links.json`, code-derived, used only for navigation and gaps, never as
an expected result); [Req: REQ-…] the request ledger.
Source order: Design status is `not_needed` and the Figma section the spec names as its source is not read in this run (not
owed, REQ-001), so every row is written from the KC text (Notes 「PM-only: no Design frame (Design not needed)」, coverage
pass 7). Every on-screen text a row expects is quoted word for word from the spec; the spec quotes no message text, so rows
expect behavior (a dialog appears or not, a voice is applied, credits move) and never quote a message.
Plans: MyEdit Biz has Free and Pro (Biz Pro). "Free" = a signed-in account without Biz Pro.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo (https://business-demo.myedit.online).
Where the voice dialog opens (from the linked current-behavior document, navigation only): the Promotion Video setup page's
Voice profile, and the storyboard page's Output Settings › Voice-over › Voice profile. The dialog has the 「Voice Profiles」
tab (preset voices) and the Voice Clone tab (custom voices, first card 「Clone Voice」).
MUI: not part of this draft (REQ-003).

## Scope
- R-001 [KC: User Flow › 與現況的差異; Req: REQ-001] In AI Marketing Video (Promotion Video), the 「Voice-over」 「Custom」 (voice clone) feature is no longer locked to Premium (Biz Pro): a signed-in Free account can create, rename, delete and use custom voices.
- R-002 [KC: User Flow › 與現況的差異 (範圍)] The change applies to the Voice-over of AI Marketing Video (Promotion Video): the voice dialog opened from the setup page and from the storyboard page.

## Create, rename and delete custom voices (Free account)
- R-003 [KC: User Flow › gate removal table (建立自訂聲音); link: derived-voice-selection-and-voice-clone] A signed-in Free account that clicks 「Clone Voice」 on the Voice Clone tab is not stopped at a plan limitation: no plan limitation dialog appears and the create-voice flow opens.
- R-004 [KC: User Flow › gate removal table (建立自訂聲音)] A Free account can finish creating a custom voice: the new voice then appears on the Voice Clone tab.
- R-005 [KC: Pricing Plan Differences (建立自訂聲音)] Creating a custom voice charges credits as usual with no free trial, the same on every plan: Free and Biz Pro are charged the same amount (the amount is not stated, Q-1).
- R-006 [KC: User Flow › gate removal table (改名、刪除)] A Free account can rename a custom voice with no plan limitation; the new name is kept.
- R-007 [KC: User Flow › gate removal table (改名、刪除)] A Free account can delete a custom voice with no plan limitation; the voice is gone from the Voice Clone tab.
- R-008 [KC: Pricing Plan Differences (自訂聲音數量上限)] An account holds at most 10 custom voices, the same on every plan (Free and Biz Pro): with 10 voices an 11th cannot be created (what the site shows then is not stated, Q-4).
- R-009 [KC: 與現況的差異 (不再鎖 Premium); Q-3] With the lock removed, the Voice Clone tab shows a Free account no Premium mark on 「Clone Voice」 or on its custom voices (assumption, Q-3).

## Use a custom voice for the voice-over (Free account)
- R-010 [KC: User Flow › gate removal table (對話框按 Select)] A Free account that picks a custom voice in the voice dialog and clicks 「Select」 gets no plan limitation dialog: the custom voice becomes the Voice profile.
- R-011 [KC: Pricing Plan Differences (用自訂聲音生成)] A Free account can generate the video storyboard with a custom voice; credits are charged as usual, the same as Biz Pro for the same media and settings (amount not stated, Q-1).
- R-012 [KC: User Flow › gate removal table (分鏡頁換成自訂聲音重新配音)] On the storyboard page, a Free account that switches the voice to a custom voice and regenerates the voice-over gets no plan limitation dialog: the voice-over is regenerated with the custom voice.
- R-013 [KC: User Flow › gate removal table (用目前的自訂聲音重新配音)] On the storyboard page, a Free account whose current voice is a custom voice and who regenerates the voice-over after editing a subtitle gets no plan limitation dialog: the voice-over is regenerated.
- R-014 [KC: User Flow › gate removal table (含 Apply & Export)] A Free account whose current voice is a custom voice and who exports with an unapplied subtitle edit and chooses 「Apply & Export」 gets no plan limitation dialog: the voice-over is regenerated and the video is exported.
- R-015 [KC: Pricing Plan Differences (重新配音)] Regenerating the voice-over with a custom voice: each project's first 3 regenerations are free, later ones are charged as usual, the same on every plan (Free and Biz Pro).

## Premium preset voices (unchanged)
- R-016 [KC: Pricing Plan Differences (Voice Profiles 分頁標 Premium 的預設聲音)] Preset voices marked Premium on the 「Voice Profiles」 tab stay Biz Pro only (only Custom opens): a Free account cannot apply one, and a Biz Pro account still can.

## Signed out
- R-017 [KC: User Flow › gate removal table; Q-2] The spec removes only the Biz Pro gate and does not mention sign-in: a signed-out visitor who clicks 「Clone Voice」 is asked to sign in first and no voice is created (assumption, Q-2).

## Open questions
- Q-1 Credit amounts. The spec says creating a custom voice, generating with one and paid voice-over regenerations charge credits 「照常扣點」 (as usual), the same on every plan, but gives no amount; the linked code-derived document says a code comment reads 20 credits for creating a voice and that the real values come from the billing configuration, and that generating with a cloned voice uses the Voice Clone billing item. How many credits does each action cost? Assumption: the Free account is charged exactly what the Biz Pro account is charged for the same action on the same content; each amount is recorded, not judged against a number. R-005, R-011, R-015; TC-002, TC-006, TC-010, TC-014, TC-015, TC-016. Ask PM (RD for the billing configuration).
- Q-2 Signed-out visitors. The spec removes the Biz Pro gate only and says nothing about sign-in; today (code-derived document) a signed-out visitor is asked to sign in before creating or applying a custom voice. Does that stay? Assumption: yes, 「Clone Voice」 asks a signed-out visitor to sign in first and nothing is created. R-017; TC-019. Ask PM.
- Q-3 The Premium mark. Today a user without Biz Pro sees a Premium icon on the Voice Clone cards (code-derived document). The spec says Custom is no longer locked but does not say whether that mark goes away. Assumption: a Free account sees no Premium mark on 「Clone Voice」 or on its custom voices, while Premium preset voices on 「Voice Profiles」 keep theirs. R-009; TC-003. Ask PM.
- Q-4 The 11th custom voice. The spec keeps the limit of 10 for every plan but does not say what the user sees on trying to add an 11th (the code-derived document names a limit message). Assumption: an 11th voice cannot be created on either plan and the same response appears for Free and Biz Pro; the message shown is recorded, not judged. R-008; TC-012, TC-017. Ask PM.

## Added 2026-12-30 — coverage passes and standing inputs

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries apply) |

### Knowledge Center (standing input 7)
See `knowledge-center.md`. Only the spec sets expected results; the two linked current-behavior documents are code-derived
(「未經人確認」) and only give navigation and the gaps behind Q-1 – Q-4.

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-017 (this draft, written from the KC text only; Q-1 – Q-4 hold what the spec does not settle) |
| REQ-002 | every row's Precondition (build confirmation first); the note at the top of this file |
| REQ-003 | MUI not part of this draft (update-plan › Not added) |

### Job states
Coverage pass 2: rows = jobs whose plan gate this spec removes. The spec changes only who may run them; their other states
are not part of this change.

| Job | Start / loading | Success | Failure | Retry | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|
| Create custom voice (Free) | TC-001 | TC-002 | n/a (spec silent: unchanged by this spec) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Generate storyboard with a custom voice (Free) | TC-006 | TC-006 | n/a (spec silent: unchanged by this spec) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Regenerate voice-over with a custom voice (Free) | TC-007 | TC-007, TC-008 | n/a (spec silent: unchanged by this spec) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Apply & Export with a custom voice (Free) | TC-009 | TC-009 | n/a (spec silent: unchanged by this spec) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the refusals it names for these jobs.

| Job | Plan limitation (removed for Custom) | Custom voice limit of 10 | Premium preset voice (still Biz Pro) |
|---|---|---|---|
| Create custom voice | TC-001 | TC-012, TC-017 | n/a (not a preset voice) |
| Rename / delete custom voice | TC-004, TC-011 | n/a (no limit on rename or delete) | n/a (not a preset voice) |
| Apply a voice (「Select」) | TC-005 | n/a (no limit on applying) | TC-013, TC-018 |
| Regenerate / Apply & Export | TC-007, TC-008, TC-009 | n/a (no limit on regenerating) | n/a (spec names only Custom here) |

### Exit × stage
Coverage pass 8: the dialogs these rows open. The spec draws no exits and changes none.

| Stage | Close (X) | Cancel |
|---|---|---|
| Voice dialog | n/a (spec silent: unchanged) | n/a (spec silent: unchanged) |
| Create-voice dialog | n/a (spec silent: unchanged) | n/a (spec silent: unchanged) |
| Delete confirmation | n/a (spec silent: unchanged) | n/a (spec silent: unchanged) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-005 | the same charge on every plan | the credit balance before and after on the Free and the Biz Pro account | TC-002, TC-014 |
| R-011 | the storyboard's voice-over really uses the custom voice, charged as on Biz Pro | playing a scene, and the credit balance before and after on both accounts | TC-006, TC-015 |
| R-012 | the voice-over is regenerated with the custom voice, not only relabelled | playing a scene after the regeneration | TC-007 |
| R-015 | the free count is per project and the same on every plan | the credit balance after each of four regenerations in one new project, on both accounts | TC-010, TC-016 |

### Variants
Coverage pass 10: one setting, Plan, so no Combinations grid. 「Premium」 names a voice mark, not a plan.

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Plan=Free | TC-001, TC-002, TC-005 |
| R-001 | Plan=Biz Pro | TC-014, TC-015 |
| R-001 | Plan=Premium | n/a (Premium is Biz Pro, the line above) |
| R-005 | Plan=Free | TC-002 |
| R-005 | Plan=Biz Pro | TC-014 |
| R-008 | Plan=Free | TC-012 |
| R-008 | Plan=Biz Pro | TC-017 |
| R-009 | Plan=Free | TC-003 |
| R-009 | Plan=Biz Pro | n/a (Biz Pro never had the lock) |
| R-011 | Plan=Free | TC-006 |
| R-011 | Plan=Biz Pro | TC-015 |
| R-015 | Plan=Free | TC-010 |
| R-015 | Plan=Biz Pro | TC-016 |
| R-016 | Plan=Free | TC-013 |
| R-016 | Plan=Biz Pro | TC-018 |
| R-016 | Plan=Premium | n/a (Premium names the voice mark, not a plan) |

### Entry points
Coverage pass 12: where the voice dialog opens in Promotion Video. Both are named by the spec (「對話框按 Select」,
「分鏡頁換成自訂聲音重新配音」).

| Entry | Rows |
|---|---|
| Setup page › Voice profile (primary) | TC-001 – TC-006, TC-011 – TC-015, TC-017 – TC-019 |
| Storyboard page › Output Settings › Voice-over | TC-007 – TC-010, TC-016 |
