# Image to Video: Remove 'Create with AI' — requirements (web)
Spec: kc-image-to-video-remove-create-with-ai-20261229-41f1123.md, the Knowledge Center PM spec
`myedit/features/image-to-video-remove-create-with-ai.md` (PM Christine Lin, updated 2026-12-01, ready_for_rd, Jira ME-1843,
Design not needed), version 41f1123, read 2026-12-29. Text spec: no PDF and no boards. Its Figma link (node 827-742,
the button being removed) was not read in this run and is not owed for this draft.

**The rows wait for the build.** RD started development on 2026-12-29 and the test site (https://demo.myedit.online) has
no build with this feature yet: on 2026-12-29 demo still shows 「Create Image with AI」 (Knowledge Center, code-derived
page). Every row's Precondition starts with 「The test site runs a build with this feature (confirmed by QA)」; until
QA confirms such a build, the rows are not run.

Tags: [KC] the PM spec, with the User Flow item named (拿掉的功能 = removed, 拿掉後的照片格 = photo slot after removal,
不變 = unchanged); [KB: KP-…] product domain knowledge; [Req: REQ-…] the request ledger. Sources and their authority:
`knowledge-center.md`. Platform: web, desktop Chrome at 1440 × 900 unless a row says otherwise; the phone-width row holds
the page at 375 × 812 (CDP device-metrics override, as in the product's other web tables). Draft for [Req: REQ-001].

## Custom tab photo slot
- R-001 [KC: User Flow 拿掉的功能] On the Image to Video Custom tab, 「Create Image with AI」 (AI-generating the source photo) is removed entirely: the photo slot does not show it, whichever model is chosen.
- R-002 [KC: User Flow 拿掉後的照片格] The Custom tab's photo slot keeps only 「Import a Photo」, and a photo chosen through it appears in the slot.
- R-003 [KC: User Flow 拿掉後的照片格 (PM confirmed 2026-12-01)] No replacement entry is added: the photo slot offers no entry that leads to AI Image Generator or another tool for making the source photo.
- R-004 [KC: User Flow 拿掉的功能 (removed entirely); Q-2] With a photo already in the Custom tab's photo slot, hovering the photo shows no 「Create Image with AI」.

## Unchanged areas
- R-005 [KC: User Flow 不變] With 「Specify last frame」 on, the first and last frame slots show no 「Create Image with AI」 (they never had it) and each still takes a photo as before.
- R-006 [KC: User Flow 不變] The Templates tab is unchanged: its photo slot shows no 「Create Image with AI」 (it never had it) and still takes a photo.

## Phone-width layout
- R-007 [KC: User Flow 拿掉的功能 (removed entirely); KB: KP-052; Q-4] At a phone-width window, the Custom tab shows no 「Create Image with AI」, and 「Import a Photo」 stays visible and usable.

## Open questions
- Q-1 [R-001, R-002; ask PM] The spec says only 「Import a Photo」 stays in the photo slot and the feature needs no Design, but it does not say whether the slot's look changes (where 「Import a Photo」 sits, its size, any helper text) once the second button is gone. Assumption: only 「Create Image with AI」 disappears; the rows check that it is gone and that 「Import a Photo」 is shown and works, not the layout (TC-001, TC-002).
- Q-2 [R-004; ask PM] The spec speaks of the empty photo slot. It does not say what hovering a photo already in the slot offers. The Knowledge Center's code-derived page (not confirmed by PM) says that after the removal, desktop hover offers only replacing the photo. Assumption: the feature is removed entirely, so hover shows no 「Create Image with AI」; the replace control's name and look are not checked (TC-004).
- Q-3 [R-002, R-005, R-006; ask PM or RD] What 「Import a Photo」 opens is not in this spec. A separate spec, 「Import Source from 'Creations' & 'Uploads' to All Tools」 (also planned for v6.1), gives Image to Video's photo import (start and end frames included) a new import popup. Which arrives first on demo is not known. Assumption: the rows check only that a photo chosen from the computer ends up in the slot, through whatever menu or picker the build shows first (TC-002, TC-006, TC-007, TC-008).
- Q-4 [R-007; ask PM] The spec names no layout; it says the button is removed entirely. The Knowledge Center's code-derived page says the phone layout with a photo offers only replace and crop. Assumption: the removal also holds at phone width, both on the empty slot and with a photo added (TC-008).

## Added 2026-12-29 — coverage passes and standing inputs

Pass notes: 1 (flow arrows) none in a text spec (`arrows.json` empty); 3 (fields) no text input; 4 (numbers) the spec
states none; 5 (persistence) n/a: the removal changes nothing saved; 6 (MX) n/a: no credits or tiers named; 7 (PM-only)
the spec is PM-only with Design not needed, so every row is PM-only; 8 (exits) n/a: no new screen or dialog; 9 (hidden
clauses) none: every clause is on screen; 10 (variants) the model choice on R-001 (TC-001 default, TC-005 another model)
and the layouts (desktop rows, phone width TC-008); 10b (control states) the photo slot empty and with a photo (TC-001,
TC-004); 11 (controls) no `inventory.json` (Figma not read); 12 (entry points) the spec names only the tool's Custom and
Templates tabs, both covered; other ways into the tool (another tool's Continue Editing) are not named and not added.

### Job states

| Job | Start | Success | Failure | Leave and return |
|---|---|---|---|---|
| Photo import through 「Import a Photo」 | TC-002 | TC-002 | n/a (import errors are not changed by this spec) | n/a (spec silent) |

### Error classes

| Class | Row |
|---|---|
| Any error | n/a (the spec names no error) |

### Exit × stage

| Exit | Custom tab, empty slot | Custom tab, photo added |
|---|---|---|
| Switch to the Templates tab | TC-007 | n/a (spec silent; sharing photos between tabs is unchanged) |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Default model on arrival | TC-001 |
| R-001 | Another model chosen in the Model list | TC-005 |
| R-001 | Phone-width layout (R-007) | TC-008 |

### Domain rules
- Cited: KP-052 (R-007: 「Import a Photo」 stays visible and usable at phone width).
- n/a (this change only removes one button and adds nothing; the rest of Image to Video is unchanged and belongs to its own table): KP-001 (no model-dependent input is changed); KP-002, KP-003, KP-004, KP-005 (no limit, prompt, number or stepper is changed); KP-006 (import errors unchanged, Job states); KP-007, KP-008, KP-009, KP-010, KP-011 (no job is added or changed; the removed in-slot generator is gone); KP-012, KP-013, KP-014, KP-015, KP-016, KP-017 (no result or download is changed); KP-018, KP-019, KP-020, KP-021, KP-022, KP-023 (no timeline, canvas or editor); KP-024 (no multi-step flow is changed); KP-025, KP-026, KP-027 (no leave dialog is changed); KP-028 (layout change covered only as R-007, no setting changes); KP-029 (no playback); KP-030 (Templates unchanged, R-006); KP-031, KP-032, KP-033, KP-034, KP-035, KP-036, KP-037 (no library item is changed); KP-039, KP-040, KP-041, KP-042, KP-043 (no credit or account rule is changed); KP-044, KP-045, KP-046, KP-047 (no entry, menu or route is changed); KP-048, KP-049 (no Open in Editor or Agent change); KP-050, KP-051, KP-053 (no control state, menu or overlay added); KP-054, KP-055, KP-056, KP-057, KP-058, KP-059 (no theme, style, dropdown or chip change; Design not needed); KP-060 (no time code); KP-061, KP-062, KP-063 (MUI is not part of this draft); KP-064 (Chrome only, run-web.md); KP-066, KP-067, KP-068 (no storage rule); KP-069, KP-070 (no import orientation or file name change); KP-071, KP-072, KP-073, KP-074, KP-075 (not a new tool).

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-007 |
