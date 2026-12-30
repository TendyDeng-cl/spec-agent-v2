# Image to Video: Remove 'Create with AI' — requirements (web)
Spec: kc-image-to-video-remove-create-with-ai-20261230-e89817c.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/image-to-video-remove-create-with-ai.md`, PM Christine Lin, ready_for_rd, updated 2026-12-09, Jira
MB-469, version e89817c, moved from the MyEdit spec on 2026-12-01; read 2026-12-30 with get_document on
cl-knowledge-center-myedit-biz). Text spec, board `kc-spec`; no PDF.

**The rows wait for the build.** RD has only just started MB-469 (planned for v2.1, 2027-01-28 by the product board):
https://business-demo.myedit.online has no build with this feature yet and still shows the button. Every row's
Precondition starts 「The test site runs a build with this feature (confirmed by QA)」; run nothing until QA confirms it.

Tags: [KC] the KC spec (board `kc-spec`); [KC:rule <doc>] a Knowledge Center document (standing input 7,
`knowledge-center.md`; code-derived ones never set an Expected Result); [Req: REQ-…] the request ledger.
Source order: Design is `not_needed` (KC spec); the spec's Figma link (MyEdit board, behaviour reference only) was not
read in this run and is not owed. Every row is written from the KC spec. The spec changes part of an existing tool:
what it does not mention keeps working as before.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo. MUI: not part of this draft (REQ-001).

## Image to Video › Custom tab
- R-001 [KC] On the Image to Video Custom tab, the photo slot has no 「Create Image with AI」 button (the AI-generated source photo is removed entirely; Q-1).
- R-002 [KC] The empty photo slot keeps only 「Import a Photo」 as its way to add a photo.
- R-003 [KC] 「Import a Photo」 still works: the photo chosen with it is placed in the slot (the kept part of the slot).
- R-004 [KC] No replacement entry is added: nothing in or beside the photo slot leads to AI Image Generator or another tool to make the photo.
- R-005 [KC] The removal is complete: once a photo is in the slot, no control of the slot offers 「Create Image with AI」 or opens its dialog (Q-3).

## Specify last frame (unchanged)
- R-006 [KC] With 「Specify last frame」 on, the first and last frame slots show 「Import a Photo」 and no 「Create Image with AI」 (unchanged: they never had the button).
- R-007 [KC] With 「Specify last frame」 on, 「Import a Photo」 still places a photo in the last frame slot (unchanged).

## Product Video
- R-008 [KC] In Product Video (same dialog as Image to Video), the Custom tab photo slot has no 「Create Image with AI」 and keeps only 「Import a Photo」 (Q-2).
- R-009 [KC] Product Video adds no replacement entry to AI Image Generator or another tool beside the photo slot.
- R-010 [KC] In Product Video's Custom tab, 「Import a Photo」 still places the chosen photo in the slot.

## Templates tab (unchanged)
- R-011 [KC] Product Video's Templates tab is unchanged: its photo slot offers 「Import a Photo」 and no 「Create Image with AI」 (Q-2).
- R-012 [KC] Image to Video's Templates tab is unchanged: its photo slot offers 「Import a Photo」 and no 「Create Image with AI」; going back to the Custom tab still shows no 「Create Image with AI」.

## Other entries to the Custom tab
- R-013 [KC; KC:rule derived-image-to-video] The Custom tab reached through the other entries of the same tool (Image to Video Template, AI Model Lab) has no 「Create Image with AI」 either (Q-4).

## Look
- R-014 [KC] The photo slot keeps the existing MyEdit Biz styling: its colours and icon are the ones the Biz site showed before the change, not MyEdit's.

## Open questions
- Q-1 The spec names the removed button 「Create Image with AI」, while its title says 'Create with AI' and a MyEdit screen in the 2025-11-25 meeting notes reads 「Create with AI」. Which label the Biz site shows today is not stated. Assumption: neither label nor any other AI photo button appears in the slot; TC-001 checks both. R-001; TC-001.
- Q-2 The spec says the button is removed from 「Product Video」 without naming a tab, and lists the Templates tab as unchanged. Assumption: in Product Video the button is gone from the Custom tab, and the Templates tab shows only 「Import a Photo」 as before. R-008, R-011; TC-006, TC-008.
- Q-3 The spec describes only the empty photo slot (「只留 Import a Photo」); it does not say what the slot offers once a photo is in it (a replace control, cropping). Assumption: no state of the slot offers 「Create Image with AI」; the label of the replace control and what it opens are recorded, not judged. R-005; TC-004.
- Q-4 The spec names the Image to Video Custom tab and Product Video only. The Knowledge Center's code-derived rules (not confirmed by PM) say the same tool also opens from Image to Video Template and AI Model Lab. Assumption: the button is gone on every entry. R-013; TC-010, TC-011.
- Q-5 The spec does not say what happens to images a user made with 「Create Image with AI」 before the change (whether they stay in the user's generated assets and can still be imported into the slot). Assumption: none; TC-013 records what the site does and any outcome goes to PM as a question. R-001; TC-013.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Only the spec sets an Expected Result; the code-derived
`derived-image-to-video` documents give the entries to visit (Q-4), the filled-slot state (Q-3) and context (Q-5).

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: no CyberLink, myedit-biz or feature entries exist) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (R-001 – R-014); every row's Precondition starts with the build confirmation; no MUI section |

### Job states
Coverage pass 2: the feature removes a control and runs no job of its own; the one job its rows run is the kept import.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Import a Photo into a slot | n/a (spec silent) | TC-002, TC-005, TC-007 | n/a (import rules are not part of this spec) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice stated) |

### Error classes
Coverage pass 2: the spec names no error codes or failure messages.

| Job | Error classes |
|---|---|
| Import a Photo into a slot | n/a (spec names none: import errors are not part of this spec) |

### Exit × stage
Coverage pass 8: the feature opens no screen or dialog of its own (it removes one); the file picker is the browser's.

| Stage | Exit |
|---|---|
| Photo slot, file picker open | n/a (spec silent: the picker is the browser's, unchanged) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-004 | no replacement entry anywhere near the slot | every control of the photo slot and the panel around it, hovered and read | TC-003, TC-006 |
| R-005 | the removed dialog cannot be reached from a filled slot | every control of the filled slot pressed once | TC-004 |
| R-013 | the removal does not depend on the entry | the Custom tab opened from each entry | TC-010, TC-011 |

### Entry points
Coverage pass 12: the full set of rows runs on the primary entry (Image to Video › Custom); every other entry gets its pass.

| Entry | Rows |
|---|---|
| Image to Video › Custom tab (primary) | TC-001 – TC-005, TC-012, TC-013 |
| Image to Video › Templates tab | TC-009 |
| Product Video › Custom tab | TC-006, TC-007 |
| Product Video › Templates tab | TC-008 |
| Image to Video Template → Custom tab | TC-010 |
| AI Model Lab → Image to Video Custom tab | TC-011 |
