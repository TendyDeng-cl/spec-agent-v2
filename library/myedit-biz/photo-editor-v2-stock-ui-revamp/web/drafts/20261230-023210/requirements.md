# Photo Editor V2: 'Stock' UI Revamp — requirements (web)
Spec: kc-photo-editor-v2-stock-ui-revamp-20261230-5f2b225.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/photo-editor-v2-stock-ui-revamp.md`, PM Christine Lin, ready_for_rd, updated 2026-12-22, Jira MB-494,
version 5f2b2259494d63d3a48ebbd7462ad436e5527536; read 2026-12-30 with get_document on cl-knowledge-center-myedit-biz).
Text-only spec set `specs/2026-12-30`; its Figma links (B09, B00) are not read in this run and not owed.

**The rows wait for the build.** RD has only just started (2026-12-30): the test site https://business-demo.myedit.online
has no build with this feature yet. Every row's Precondition begins 「The test site runs a build with this feature
(confirmed by QA)」; nothing here has been run.

Tags: [KC] the KC spec (board `kc-spec`; `UF n` = User Flow row n, `Diff n` = Different from MyEdit item n, `Scope` = the
Scope table); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: there is no Design yet (status pending, UI Owner Mini): every row is PM-only (Notes 「PM-only: no Design
frame yet」, coverage pass 7). On-screen texts are quoted only where the spec gives them; where it only names a thing,
the rows describe it and the wording is an Open question.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. Roles: `web/fixtures.md`.
MUI: not part of this draft (REQ-001).

## Rail
- R-001 [KC: intro; UF 1; Diff 2] The Photo Editor's left rail shows the panel formerly named 「Photo Stock」 as 「Stock」; no entry reads 「Photo Stock」.
- R-002 [KC: UF 1; Diff 1] The rail lists, from the top: Uploads, Creations, AI Generate, Text, Brand Kit, Elements, Stock, Background, with Projects at the bottom (Brand Kit right after Text, Stock right after Elements).

## Stock panel
- R-003 [KC: intro; UF 2] The Stock panel shows Recently used at the top and the stock photo library below it.
- R-004 [KC: UF 2] Recently used in the panel shows the latest 3 photos plus a See all link.
- R-005 [KC: intro; UF 2] The Stock panel has no search field.
- R-006 [KC: UF 2] The stock library title keeps a See all link; clicking it opens a page that shows only the stock library.
- R-007 [KC: UF 2] The library page's thumbnails are larger than the library thumbnails in the panel.
- R-008 [KC: UF 2] The library page has a back arrow that returns to Stock.

## Recently used
- R-010 [KC: UF 3] A stock photo the user adds to a project appears in Recently used, newest first (at the front).
- R-011 [KC: UF 3] Adding a photo that is already in Recently used again moves it to the front (it is listed once).
- R-012 [KC: UF 3] Recently used holds stock photos added to any project, not only the open one.
- R-013 [KC: UF 3] Recently used keeps up to 50 photos (Q-3 for which photo leaves at the 51st). Values: 49 → 50, 50 → 51.
- R-014 [KC: UF 3] The list is saved on the user's device (in the browser): it is still there after a reload and after the browser is closed and reopened.
- R-015 [KC: UF 3; UF 6] The list is kept separately for each account that signs in on the device: another account in the same browser does not see it, and each account's list is unchanged by the other's adds (replaces today's one shared list).
- R-016 [KC: UF 3] The list is lost when the user clears browser data.
- R-017 [KC: UF 3] No backend: the list is not carried to another computer or browser (the same account signed in elsewhere does not see it).
- R-018 [KC: intro; UF 3; Diff 3; Related Specs] Within the same browser the list is shared with the Business Video Editor's Stock › Image: a photo added in either editor appears in the other's Recently used (Q-8).
- R-019 [KC: UF 3] Recently used is hidden when it is empty.

## See all (Recently used)
- R-021 [KC: UF 4] Recently used's See all lists every recently used stock photo, newest first.
- R-022 [KC: UF 4] The Recently used See all page has a back arrow that returns to Stock.
- R-023 [KC: UF 4] When Recently used is shown, the panel has two See all links: one for Recently used and one for the stock library.
- R-024 [KC: UF 4] When Recently used is hidden because it is empty, only the library's See all remains.

## Premium stock
- R-025 [KC: UF 5; Diff 4] For a user without Biz Pro, premium stock photos keep today's Premium mark (Q-6).
- R-026 [KC: UF 5] For a user without Biz Pro, choosing a premium stock photo brings today's upgrade prompt (Q-6).
- R-027 [KC: UF 5] The mark and the prompt are for users without Biz Pro only: a Biz Pro user sees no Premium mark and gets no upgrade prompt on premium stock photos.

## Other editors (AI Product Post, Design from Scratch)
- R-028 [KC: UF 6] AI Product Post uses the same editor: its rail shows 「Stock」, not 「Photo Stock」.
- R-029 [KC: UF 6] Design from Scratch uses the same editor: its rail shows 「Stock」, not 「Photo Stock」.
- R-030 [KC: UF 6] AI Product Post, Design from Scratch and the Photo Editor share the same Recently used (same account, same browser).
- R-031 [KC: UF 6] The new list replaces today's recently used list (Q-4 for what happens to today's entries).

## Platform and sign-in
- R-033 [KC: Scope; Diff 5] Desktop only: with the browser window narrower than 1200 px the small-screen mask covers the editor; at 1200 px and wider there is no mask (Q-5). Values: 1199, 1200.
- R-035 [KC: Diff 5] The Launcher requires sign-in, so there is no guest version: a signed-out visitor cannot reach the editor's Stock panel (Q-7).

## Open questions
- Q-1 There is no Design yet (pending, UI Owner Mini; the library See all entry and page are not drawn, PM 2026-12-22), so the spec gives only names: 「Stock」, 「Recently used」, 「See all」. Today's code shows 「Recently Used」 and 「See All」 (code-derived document, not confirmed). Assumption: the labels read as the spec writes them; a casing difference is recorded as a Fail (question) for PM/Design, not filed as a defect. R-003, R-004, R-006, R-023; TC-003, TC-005.
- Q-2 The spec does not name the stock library's title (today's code shows 「Stock Photos」, unconfirmed). Assumption: rows check that a title with a See all link sits above the library and record its words without judging them. R-006; TC-003, TC-005.
- Q-3 「Up to 50 photos」: the spec does not say which photo leaves when a 51st is added. Assumption: the oldest (the least recently added) leaves. R-013; TC-016.
- Q-4 「This replaces today's recently used list」: the spec does not say whether the photos in today's (shared) list carry over to each account's new list or are dropped. Nothing can be assumed: TC-042 records what Recently used shows after the update, and any outcome is recorded as a Fail (question) for PM. R-031; TC-042.
- Q-5 The spec puts the mask 「below 1200 px」; the product's code-derived small-screen rule (unconfirmed) is worded per tool and gives its own threshold. The spec gives no mask text. Assumption: the spec wins: 1199 px is masked, 1200 px is not; the mask's words are recorded, not judged. R-033; TC-044, TC-045.
- Q-6 「Today's Premium mark and upgrade prompt」: the spec gives neither the mark nor the prompt's text, nor whether the mark also shows on the library See all page and in Recently used. Assumption: they match a baseline taken in the old Photo Stock panel before the feature build (fixtures.md), and the mark shows wherever a premium photo's thumbnail is shown. R-025, R-026; TC-030, TC-031, TC-032.
- Q-7 「No guest version」: the spec does not say what a signed-out visitor gets on the editor address. Assumption: sign-in is asked for and the Stock panel cannot be reached without it; the page shown is recorded. R-035; TC-046.
- Q-8 The shared list needs the Business Video Editor Stock revamp (B16, video-editor-stock-ui-revamp) on the same site; the spec does not say whether the two ship together. Assumption: both are on the test site; until B16 is there, TC-027 – TC-029 are Blocked (test-data). RD can say when B16 is deployed. R-018; TC-027, TC-028, TC-029.
- Q-9 The spec does not say what Recently used shows when one of its photos has been removed from the stock library (the Video Editor spec B16 says 「the way it does today」). No row: a tester cannot remove a stock photo from the library. R-010.
- Q-10 The spec does not say what Stock shows when the user leaves a See all page through another rail item and comes back (the See all page or the panel). Nothing can be assumed: TC-026 records it and any outcome is recorded as a Fail (question) for PM. R-008, R-022; TC-026.
- Q-11 The spec says 「added to any project」 but not whether a stock photo dropped onto the background or onto a photo to replace it counts as added. Assumption: every way a stock photo gets onto the canvas, replacing included, adds it to Recently used. R-010; TC-047.

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (all requirements); build wait stated above; MUI not part (update-plan › Not added) |

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 entries for CyberLink, myedit-biz or this feature) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Open the Stock panel | n/a (spec silent) | TC-003 | n/a (spec silent) | n/a (spec silent) | TC-026 | n/a (spec silent) | n/a (no notice) |
| Add a stock photo (Recently used update) | n/a (spec silent) | TC-009, TC-011 | n/a (spec silent) | n/a (spec silent) | TC-017 | n/a (instant) | n/a (no notice) |

### Error classes
Coverage pass 2: the spec names no error codes or failure causes.

| Job | Any failure |
|---|---|
| Open the Stock panel | n/a (spec silent) |
| Add a stock photo (Recently used update) | n/a (spec silent) |

### Exit × stage
Coverage pass 8: every page the feature opens × every way out the spec states.

| Stage | Back arrow | Another rail item |
|---|---|---|
| Stock panel | n/a (no back arrow on the panel) | TC-026 |
| Library See all page | TC-006 | TC-026 |
| Recently used See all page | TC-024 | TC-026 |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-002 | Projects is not in the ordered list but at the bottom of the rail | the rail read from top to bottom, Projects' place noted | TC-002 |
| R-012 | the list is not per project | a photo added in another project shows in this one | TC-014 |
| R-015 | the list is per account in the same browser | a second account in the same Chrome profile | TC-019, TC-020, TC-029 |
| R-016 | the list lives in browser storage | clearing the site's data | TC-022 |
| R-017 | no backend, no sync | the same account in another Chrome profile | TC-021 |
| R-018 | the list is shared with the Video Editor | the Video Editor's Stock › Image Recently used | TC-027, TC-028 |
| R-030 | the list is shared with AI Product Post and Design from Scratch | each editor's Stock panel after an add in another | TC-035, TC-036, TC-039, TC-040 |
| R-031 | today's list is replaced | Recently used after the update for an account that had old entries | TC-042 |

### Variants
Coverage pass 10.

| Requirement | Variant | Rows |
|---|---|---|
| R-010 | Add method=click in the library | TC-009 |
| R-010 | Add method=drag onto the canvas | TC-010 |
| R-010 | Add method=drag to replace | TC-047 |
| R-010 | Add method=click on the library page | TC-007 |
| R-011 | Re-add from=library | TC-012 |
| R-011 | Re-add from=Recently used | TC-013 |
| R-011 | Re-add from=Recently used See all | TC-025 |
| R-025 | Place=panel library | TC-030 |
| R-025 | Place=library page | TC-031 |
| R-027 | Plan=Biz Pro | TC-033 |
| R-027 | Plan=without Biz Pro | TC-030, TC-032 |
| R-026 | Plan=without Biz Pro | TC-032 |
| R-030 | Entry=AI Product Post | TC-035, TC-036 |
| R-030 | Entry=Design from Scratch | TC-039, TC-040 |

### Combinations
- Not combined: Add method, Re-add from, Place, Plan, Entry (each is a way to reach one rule; the spec chooses none of them together)

### Entry points
Coverage pass 12: the full table runs in the Photo Editor; AI Product Post and Design from Scratch (UF 6) each get a UI pass in their own Section (Stock label, panel, both See all pages and back arrows, one add, the shared list).

| Entry | Section | Rows |
|---|---|---|
| Photo Editor | all other Sections | TC-001 – TC-033, TC-042 – TC-047 |
| AI Product Post | AI Product Post editor | TC-034 – TC-037 |
| Design from Scratch | Design from Scratch editor | TC-038 – TC-041 |
