# Photo Editor V2: 'Stock' UI Revamp — requirements (web)
Spec: kc-photo-editor-v2-stock-ui-revamp-20261229-89a0bb8.md (the MyEdit Knowledge Center PM spec
`myedit/features/photo-editor-v2-stock-ui-revamp.md`, PM Christine Lin, `ready_for_rd`, updated 2026-12-01, Jira ME-1847,
version 89a0bb8, retrieved 2026-12-29 with get_document as exact text, with the answers of its linked questions
#6e246e9106fe (2026-12-11) and #8f3a3128a4c6 (2026-12-22)). Text spec set `specs/2026-12-29`, board `kc-spec`.

**The rows wait for the build.** RD has only just started (2026-12-29); the test site https://demo.myedit.online has no
build with this feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed by
QA)」: no row runs until QA confirms that build is on demo.

Tags: [KC:UF<n>] a row of the spec's User Flow table; [KC:Goal] / [KC:Scope] its Goal and Scope; [KC:Q#<id>] an answer of
a linked question (printed in the spec); [KB: KP-…] product domain knowledge; [Req: REQ-…] the request ledger.
Source order: the Figma links the spec names (Design 0mEboBdpPsDa6oodR38edR 5249-2130; PM 〈[MyEdit] Cloud P2〉 S09 and
S00) are not read in this run and are not owed, so every row is written from the PM text (Notes 「PM-only: Design not read
in this draft」, coverage pass 7) and every on-screen text a row expects is the spec's own wording (Q-11). The Design
does not draw the Stock photos See all entry and page yet (spec, #8f3a3128a4c6).
Platform: web, desktop Chrome, 1440 × 900, on demo. Accounts: two signed-in MyEdit test accounts, called A and B in the
rows (no names or e-mail addresses are written here). The Video Editor rows (R-018) also need the Video Editor
'Stock' UI Revamp on the same build (KC `myedit/features/video-editor-stock-ui-revamp.md`, a separate feature).
MUI: not part of this draft (REQ-001).

## Left rail (Photo Editor)
- R-001 [KC:UF1] Signed in, the Photo Editor's left rail lists, in this order, 「Uploads」, 「Creations」, 「AI Generate」, 「Text」, 「Elements」, 「Stock」, 「Background」, with 「Projects」 at the bottom.
- R-002 [KC:Goal; KC:UF1] The rail item 「Photos」 is renamed 「Stock」: the rail shows 「Stock」 and no 「Photos」.
- R-003 [KC:UF2] Clicking 「Stock」 in the rail opens the Stock panel.

## Stock panel
- R-004 [KC:Goal; KC:UF2] When Recently used is shown, the Stock panel shows 「Recently used」 first and the stock library (「Stock photos」) under it.
- R-005 [KC:UF2] Recently used in the panel shows the newest 3 stock photos and a 「See all」.
- R-006 [KC:Goal; KC:UF2] The Stock panel has no search field in this version.
- R-007 [KC:UF2; KC:Q#8f3a3128a4c6] The 「Stock photos」 title keeps its 「See all」.
- R-008 [KC:UF4; KC:Q#8f3a3128a4c6] When Recently used is shown, the panel has two 「See all」: one for Recently used and one for 「Stock photos」.
- R-009 [KC:UF3; KC:UF4] When the account has no recently used stock photo, Recently used is hidden and only the 「Stock photos」 「See all」 remains.

## Recently used list
- R-010 [KC:UF3] A stock photo the user adds to a project appears in Recently used, newest first.
- R-011 [KC:UF3] Adding a stock photo that is already in Recently used again moves it to the front; it is listed once.
- R-012 [KC:UF3] Photos added in any of the user's projects count: a stock photo added in another project appears in the same Recently used.
- R-013 [KC:UF3; KC:Q#6e246e9106fe] Recently used keeps at most 50 stock photos: when a 51st is added, the oldest leaves the list.

## Where the list is kept
- R-014 [KC:UF3; KC:Q#6e246e9106fe; KB: KP-031; KB: KP-068] The list is kept on the device (in the browser): after a page reload, or after closing the tab and opening the editor again, in the same browser with the same account, Recently used is unchanged.
- R-015 [KC:UF3; KC:Q#6e246e9106fe] On the same computer the list is kept per account: an account that signs in sees only its own list, never another account's photos.
- R-016 [KC:UF3; KC:Q#6e246e9106fe] No backend service keeps the list: in another browser, or on another computer, with the same account, the list is not there.
- R-017 [KC:UF3; KC:Q#6e246e9106fe] Clearing the browser data loses the list.
- R-018 [KC:Goal; KC:UF3; KC:Q#6e246e9106fe] In the same browser and account, the list is the same one as the Video Editor's Stock › Image Recently used, in both directions.

## See all — Recently used
- R-019 [KC:UF4; KB: KP-020] The Recently used 「See all」 opens a page that lists every recently used stock photo, newest first.
- R-020 [KC:UF4] That page has a back arrow that returns to the Stock panel.

## See all — Stock photos
- R-021 [KC:UF2; KC:Q#8f3a3128a4c6] The 「Stock photos」 「See all」 opens a page that shows only the stock library.
- R-022 [KC:UF2; KC:Q#8f3a3128a4c6] Its thumbnails are larger than the panel's.
- R-023 [KC:UF2; KC:Q#8f3a3128a4c6] That page has a back arrow that returns to the Stock panel.

## Signed out (Guest)
- R-024 [KC:UF6; KC:UF4; KB: KP-041] Signed out, the Stock panel shows no Recently used, only the stock library, with only the 「Stock photos」 「See all」, even in a browser that holds a signed-in account's list.

## Magic Designer and Create from Scratch
- R-025 [KC:UF5; KB: KP-045] In Magic Designer, the rail shows 「Stock」 in place of 「Photos」.
- R-026 [KC:UF5; KB: KP-045] In Create from Scratch, the rail shows 「Stock」 in place of 「Photos」.
- R-027 [KC:UF5] Magic Designer, Create from Scratch and the Photo Editor share one Recently used list (same browser, same account).
- R-028 [KC:UF5; KC:Q#6e246e9106fe] That list replaces today's stock recently used in Magic Designer and Create from Scratch: it is still in the browser, but kept per account instead of one list for every account.

## Scope
- R-029 [KC:Scope] Desktop only (the Photo Editor does not support phones) — NOT TESTABLE: a scope statement of an existing rule this spec does not change; the table runs on desktop Chrome.

## Open questions
- Q-1 The spec says Recently used shows 「the newest 3 + See all」 but not what it shows with only 1 or 2 photos, nor whether its 「See all」 is shown then. Assumption: Recently used shows the 1 or 2 photos, and its 「See all」 is shown whenever Recently used is (R-008 counts two See all whenever it shows). R-005, R-008; TC-005.
- Q-2 Which images enter Recently used: the spec says stock photos (圖庫照片) added to a project. The KC code-derived panel document (unconfirmed) says the current list also holds AI-generated images (not uploads). Assumption: only stock photos enter the list; a photo from 「Uploads」 and an image from 「AI Generate」 do not. R-010; TC-012, TC-013.
- Q-3 Which ways of adding count: the spec says 「added to a project」 without naming how. Assumption: clicking a stock photo, dragging it onto the canvas and using it to replace the background all count as adding. R-010; TC-006, TC-007.
- Q-4 What clicking a thumbnail does on the Recently used row of the panel, on the Recently used See all page and on the Stock photos See all page is not stated. Assumption: it adds that stock photo to the project like a click in the library, so it moves (or comes) to the front of Recently used. R-010, R-011; TC-010, TC-016, TC-019.
- Q-5 What happens to the list a browser already holds when this build arrives (today's stock recently used in Magic Designer and Create from Scratch, one list for every account) is not stated: kept for the account that signs in first, kept for every account, or dropped. No assumption: the row records which photos each account sees after the build; any outcome is recorded as a Fail (question) for PM, not a pass. R-028; TC-036.
- Q-6 A signed-out user can add stock photos (they see the library); the spec does not say whether those photos enter the account's Recently used after signing in. Assumption: they do not (no list exists while signed out). R-024; TC-032.
- Q-7 The rail order (R-001) does not say which items show when signed out; the KC code-derived panel document says 「Uploads」 shows only when signed in. Assumption: signed out, 「Stock」 still comes right after 「Elements」 and before 「Background」, with no 「Photos」; the other items are recorded. R-001, R-002; TC-031.
- Q-8 The spec gives the rail order for the Photo Editor only; for Magic Designer and Create from Scratch it says only that 「Photos」 becomes 「Stock」. Assumption: those rows check the rename and record where 「Stock」 sits. R-025, R-026; TC-033, TC-038.
- Q-9 The Recently used See all lists every recently used photo (R-019, up to 50, R-013), while the KC code-derived panel document (unconfirmed, from today's code) says the expanded list takes only the first 20. Assumption: the spec: all, up to 50. R-013, R-019; TC-020.
- Q-10 The 50-photo limit needs at least 51 different stock photos, and the spec says the library 「is still small」. How many stock photos does the library hold, and if fewer than 51, how can the limit be reached? Assumption: the library holds at least 51; otherwise TC-020 – TC-022 are Blocked (test data). R-013; TC-020, TC-021, TC-022.
- Q-11 No Design was read in this draft (run brief) and the Design does not draw the Stock photos See all entry and page yet: every text a row expects (「Stock」, 「Recently used」, 「Stock photos」, 「See all」) is the spec's wording and every layout check is the spec's words. Assumption: the spec's wording is what the screen shows; when the Design is read it wins where it differs (pass 7). R-004, R-005, R-007, R-021, R-022; TC-005, TC-017.

## Knowledge Center (standing input 7, checkpoint 2026-12-29)
See `knowledge-center.md` for each source and its authority. Code-derived documents (「未經人確認」) only point at what
the spec leaves unsaid (Q-2, Q-7, Q-9); they set no expected result.

## Added 2026-12-29 — coverage passes and standing inputs

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| KP-020 | R-019 (the panel's newest 3 and the See all page show the same latest order) |
| KP-031 | R-014 |
| KP-041 | R-024 |
| KP-045 | R-002, R-025, R-026 |
| KP-068 | R-014 (persistence checked by reloading and reopening, not by the screen before) |
| KP-001, KP-002, KP-003, KP-004, KP-005, KP-006 | n/a (the feature has no model, input, limit message, number field, stepper or import) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (the feature runs no job) |
| KP-012, KP-013, KP-014, KP-015, KP-016, KP-017, KP-069, KP-070 | n/a (no download, export, orientation, audio or duration in this spec) |
| KP-018, KP-019, KP-021, KP-022, KP-023 | n/a (no canvas selection, timeline, text box or editor hand-over rule in this spec) |
| KP-024, KP-025, KP-026, KP-027, KP-030 | n/a (no multi-step flow, unsaved changes, leave dialog or template overwrite) |
| KP-028, KP-052, KP-053 | n/a (the spec states no layout or window-size rule; the table runs at 1440 × 900) |
| KP-029, KP-060 | n/a (no playback, media time or timecode) |
| KP-032, KP-033, KP-034, KP-035, KP-036, KP-037, KP-066, KP-067 | n/a (nothing is saved to the library or cloud: the list is kept in the browser, R-014) |
| KP-039, KP-040, KP-042, KP-043 | n/a (no credits, charge or trial) |
| KP-044, KP-046 | n/a (the entries into the editors and their desktop-only route are unchanged; R-029) |
| KP-047, KP-051, KP-058, KP-059 | n/a (no submenu, menu group, dropdown or category chip in this spec) |
| KP-048, KP-049 | n/a (no Open in Editor or Agent skill) |
| KP-050, KP-054, KP-055, KP-056, KP-057 | n/a (the spec states no control state, theme or style; no Design read, Q-11) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft, REQ-001) |
| KP-064 | n/a (the list is browser-local on purpose, R-016; the table runs on Chrome) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: a panel change inside existing editors) |

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (all requirements); rows wait for the build (every Precondition); MUI not part of it |

### Entry points
Coverage pass 12. The full table runs from the primary entry; each other entry has a UI pass in its own Section.

| Entry | Source | Platforms | Section |
|---|---|---|---|
| Photo Editor (V2) › left rail › 「Stock」 (primary) | KC:UF1, UF2 | web | Left rail … Signed out (Guest) |
| Magic Designer › left rail › 「Stock」 | KC:UF5 | web | Entry › Magic Designer |
| Create from Scratch › left rail › 「Stock」 | KC:UF5 | web | Entry › Create from Scratch |
| Video Editor › Stock › Image (another feature's panel, the shared list's other side only) | KC:UF3 | web | Storage and sharing (TC-028, TC-029) |

### Job states
Coverage pass 2. The feature runs one job, the list update when a stock photo is added.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Add a stock photo (Recently used update) | n/a (spec states no loading state) | TC-005, TC-008 | n/a (spec silent) | n/a (spec silent) | TC-023, TC-024 | n/a (spec states no wait) | n/a (spec states no notice) |

### Error classes
Coverage pass 2: the spec names no error class and no failure for its one job.

| Job | Any error |
|---|---|
| Add a stock photo (Recently used update) | n/a (spec states no error) |

### Exit × stage
Coverage pass 8: every page the feature opens × every way out the spec names.

| Stage | Back arrow | Another rail item |
|---|---|---|
| See all — Recently used page | TC-015, TC-035, TC-040 | n/a (spec silent) |
| See all — Stock photos page | TC-018, TC-035, TC-040 | n/a (spec silent) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | none: 「Uploads」 is a rail label, not an upload | the rail on screen | TC-001 |
| R-011 | the re-added photo is listed once, not twice | the Recently used See all page after re-adding | TC-009, TC-022 |
| R-014 | the list is kept in the browser, not only on the open page | reload, then close the tab and reopen the editor | TC-023, TC-024 |
| R-015 | the browser keeps one list per account | account B, then account A, in the same Chrome profile | TC-025, TC-026, TC-037 |
| R-016 | no backend service: nothing follows the account to another browser | the same account in another browser on the same computer | TC-027 |
| R-017 | the list lives in the browser's site data | clearing the test site's browser data, then signing in again | TC-041 |
| R-024 | a signed-in account's list held by the browser is not shown signed out | sign out in the browser that holds account A's list | TC-030 |
| R-028 | the old shared list's fate when the build arrives | a Chrome profile prepared before the build, both accounts after it | TC-036 |

### Variants
Coverage pass 10.

| Requirement | Variant | Rows |
|---|---|---|
| R-010 | Add method=click in the library | TC-005 |
| R-010 | Add method=drag onto the canvas | TC-006 |
| R-010 | Add method=replace the background | TC-007 |
| R-018 | Direction=Video Editor to Photo Editor | TC-028 |
| R-018 | Direction=Photo Editor to Video Editor | TC-029 |
| R-027 | Editor=Photo Editor | TC-034 |
| R-027 | Editor=Magic Designer | TC-033, TC-039 |
| R-027 | Editor=Create from Scratch | TC-038 |

### Combinations
- Not combined: add method, direction, editor (the editor is the entry and the direction a sharing check; add methods run on the primary entry only, pass 12)
