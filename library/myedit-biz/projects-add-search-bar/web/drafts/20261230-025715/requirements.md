# Projects: Add Search Bar — requirements (web)
Spec: kc-projects-add-search-bar-20261230-7582ca7.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/projects-add-search-bar.md`, PM Christine Lin, ready_for_rd, updated 2026-12-08, version token
7582ca7, Jira MB-487, Design pending; read 2026-12-30). Text-only spec set `specs/2026-12-30`, board `kc-spec`.

**The rows wait for the build.** RD has only just started (2026-12-30): the test site https://business-demo.myedit.online
has no build with this feature yet, so no row can run until QA confirms a build that has it. Every row's Precondition
begins 「The test site runs a build with this feature (confirmed by QA)」 (REQ-001).

Tags: [KC:<section> <row>] a row of the KC spec (board `kc-spec`); [Req: REQ-…] the request ledger; [Rule n: …] the
coverage rules. Source order: no Design has been read (Design pending; the Figma boards B03 / B00 were not read in this
run, Q-1), so every row is written from the PM spec alone (coverage pass 7: Notes 「PM-only: no Design frame read」).
Code-derived Knowledge Center documents are context only (`knowledge-center.md`).
Platform: web, desktop Chrome at 1440 × 900 on https://business-demo.myedit.online, English UI, signed in, unless a row says
otherwise. MUI: not part of this draft (REQ-002).

Fixtures (test data the run prepares; names are test data, not spec text). Account A:
- Image: 「QA Sunset Poster」, 「qa sunrise banner」, 「QAPoster」, 「Gamma Card」, plus enough projects (「QA Bulk 01」 …) that some
  load only after scrolling, one of them 「QA Deep Item」.
- Video: 「QA Sunset Clip」, 「Intro Video」.
- Advisor: a product named 「QA Sunset Lamp」 whose description contains 「Moonlight」 (the word is not in any project name).
- Marketing Video: a Promotion Video project 「QA Sunset Promo」 and a Showcase Video project 「QA Sunset Showcase」.
Account B: Marketing Video projects of Promotion Video only. Account C: no projects in any tab.

## Rename
- R-001 [KC:Rename 1] The Projects page title reads 「Projects」, not 「My Projects」.
- R-002 [KC:Rename 1] The Launcher sidebar label of the page reads 「Projects」, not 「My Projects」.
- R-003 [KC:Rename 1; KC:Different 1] Tabs, sorting and project cards stay as they are today: the page has the four tabs 「Image」, 「Video」, 「Advisor」, 「Marketing Video」.
- R-004 [KC:Rename 2; KC:Rename 3] The Projects panel in the editors' left rail reads 「Projects」 in the Photo Editor and in the Video Editor; a rail that still shows 「My Projects」 is a bug.
- R-005 [KC:Rename 2] The link in the AI Marketing Video leave dialog that read 「My Projects」 reads 「Projects」 (Q-9).
- R-006 [KC:Rename 2] The user menu entry that read 「My Projects」 reads 「Projects」.
- R-007 [KC:Rename 2] Every other place that showed 「My Projects」, other link text included, shows 「Projects」 (Q-10).
- R-008 [KC:Rename 3] The rename ships in 1.12 in every language (Q-13; only English is in this draft, REQ-002).
- R-009 [KC:Rename 3] The left rail label does not break in the middle of a word in any language (only English is in this draft, REQ-002).

## Page search: opening the field
- R-010 [KC:Search 1] A search icon sits next to sorting and New Project on the Projects page (Q-3, Q-4).
- R-011 [KC:Search 1] Clicking the search icon expands a search field with the placeholder 「Search projects」.
- R-012 [KC:Search 1] Clicking the search icon puts the cursor in the field: typing goes into it without another click.

## Page search: filtering
- R-013 [KC:intro; KC:Search 2] Typing filters the project cards of the current tab by name as the user types (no Enter needed).
- R-014 [KC:Search 2] The match is case-insensitive.
- R-015 [KC:Search 2] The match is partial: text from the middle of a name matches.
- R-016 [KC:Search 2; KC:Different 2] Advisor cards are matched by product name (Q-11).
- R-017 [KC:Search 2] The selected sort still applies to the filtered cards.
- R-018 [KC:Search 2] A name changed in an editor is reflected in search: the new name finds the project, the old one no longer does (Q-6).
- R-019 [KC:Search 2] The text is matched exactly as typed: leading and trailing spaces are not removed and spaces count as search text.
- R-020 [KC:Search 2] If the user types only spaces, only projects whose names contain spaces are shown (or No results).
- R-021 [KC:Search 2; KC:Search 4a] A field holding only spaces counts as having text: clicking outside does not collapse it and Esc does nothing.
- R-022 [KC:Search 2] Search covers every project in the tab, including ones not loaded by scrolling yet (Q-14).
- R-023 [KC:Search 2] A loading state shows until the results arrive (Q-8).
- R-024 [KC:Search 2] More results still load while scrolling the filtered list.
- R-025 [Rule 2: wait thresholds] While search results load, no stretch is longer than 5 s with no animation or 10 s with an animation.

## Page search: Marketing Video tags and generating tasks
- R-026 [KC:Search 3; KC:Different 3] In the Marketing Video tab, search works together with the selected tag (「All」 / 「Promotion Video」 / 「Showcase Video」): only cards that match the text and belong to the tag are shown.
- R-027 [KC:Search 3; KC:Search 9] Marketing Video tasks that are still generating are matched by name like other projects.

## Page search: closing and clearing
- R-028 [KC:Search 4; KC:Search 4a] × clears the text and collapses the field, and the full list returns (the list is never filtered without the search text showing).
- R-029 [KC:Search 4a] With the field empty, clicking outside it collapses it back to the icon.
- R-030 [KC:Search 4a] With the field empty, pressing Esc collapses it back to the icon.
- R-031 [KC:Search 4a] With text in the field, clicking outside does not collapse it (text and filtered list stay).
- R-032 [KC:Search 4a] With text in the field, Esc does nothing: it neither clears the text nor collapses the field.
- R-033 [KC:Search 4a] Deleting all the text keeps the field open with the full list.
- R-034 [KC:Search 4a] After all the text is deleted, clicking outside collapses the field.

## Page search: tabs, pages and reload
- R-035 [KC:Search 5] Switching tabs keeps the search text and uses it to filter the new tab.
- R-036 [KC:Search 5a] Switching to another Launcher page in the sidebar (for example 「Home」 or 「Creations」) and back to Projects keeps the search text and the filtered list.
- R-037 [KC:Search 5a] Going to a MyEdit Business page outside the Launcher and back clears the search: Projects opens with the field collapsed and the full list (Q-7).
- R-038 [KC:Search 5a] Reloading the page clears the search: Projects opens with the field collapsed and the full list.

## Page search: no results
- R-039 [KC:Search 6] When nothing matches, the page shows 「No results found.」 with the hint 「Please try a different search.」.
- R-040 [KC:Search 6] The search text is not repeated in the No results message.
- R-041 [KC:Search 6] With No results shown, Create New / New Project stays available (Q-3).
- R-042 [KC:Search 7] Whenever search text is entered and nothing matches, the No results message is shown even if a Marketing Video tag is selected.
- R-043 [KC:Search 7] The tag's own empty page is used only when there is no search text.

## Page search and global search
- R-044 [KC:Search 8] The sidebar Search (B01) still searches all of MyEdit Business, while the page search filters only the current tab (Q-12).
- R-045 [KC:Search 8] The page search field and the sidebar Search field do not share text.
- R-046 [KC:Search 9] The Projects group of global search (B01) lists only finished projects, not Marketing Video tasks that are still generating (Q-12).

## Create New
- R-047 [KC:Create New] Every tab (Image, Video, Advisor, Marketing Video) shows 「Create New」 once it has projects.
- R-048 [KC:Create New Image] 「Create New」 on the Image tab opens the same choose-a-size popup as 「Start new design」 in the Launcher sidebar.
- R-049 [KC:Create New Video] 「Create New」 on the Video tab opens an empty Video Editor in a new browser tab, the same as 「Start New Project」 on the empty tab.
- R-050 [KC:Create New Advisor] 「Create New」 on the Advisor tab goes to AI Marketing Advisor to add a new product (no change).
- R-051 [KC:Create New Marketing Video] 「Create New」 on the Marketing Video tab opens the AI Marketing Video mode-select page in a new browser tab (no change).
- R-052 [KC:Create New] A tab with no projects shows no 「Create New」: it shows the empty page with 「Start New Project」.

## Scope
- R-053 [KC:Scope; KC:Different 4] Desktop only: with the browser window below 1200 px wide, today's small-screen mask is shown over Projects (Q-5).
- R-054 [KC:Scope; KC:Different 4] On phones and tablets, today's small-screen mask is shown (Q-15).

## Open questions
- Q-1 The spec names its Figma boards (B03 Projects: Add Search Bar, node 7416-105327; spec index B00, node 7416-104349), and its Design is still pending; neither was read in this run. Assumption: every row follows the KC text; layout, icon look and any string the boards add are checked when a Design is read, and the Design wins where newer (coverage pass 7). All rows. No row: the boards were not read in this run.
- Q-2 The spec follows MyEdit S03 (`features/launcher-projects-add-search-bar.md` in the MyEdit knowledge base) for everything it does not list as different, but that document is not on the MyEdit Biz connection and was not read. Assumption: only rules written in this spec are rows. No row: the MyEdit document was not read.
- Q-3 The spec names the button beside the search icon 「New Project」 (Page Search 1, 6) and 「Create New」 (Rename 1, Create New 3.2). Assumption: they are the same button, labelled 「Create New」 on a tab with projects; the run records the label seen. R-010, R-041; TC-008, TC-032.
- Q-4 The spec does not say whether the search icon shows on a tab with no projects (sorting and Create New show only when the tab has projects). Assumption: none; the run records whether the icon shows and any outcome is a Fail (question) for PM. R-010; TC-010.
- Q-5 「Below 1200 px wide」 leaves exactly 1200 px open (the code-derived small-screen rule masks at 1200 px and below). Assumption: 1199 px is masked and 1201 px is not; the run records 1200 px and any outcome is a Fail (question) for PM. R-053; TC-055, TC-056, TC-057.
- Q-6 「A name changed in an editor is reflected in search」: the editors open in another browser tab, and the code-derived page document says the Image and Video lists are read once and a name changed in another browser tab shows only after a reload. Assumption: after renaming in the editor and coming back to the Projects browser tab without reloading, the new name finds the project. R-018; TC-018.
- Q-7 Which pages count as 「a MyEdit Business page outside the Launcher」 is not stated (the spec gives no example). Assumption: a tool page opened in the same browser tab counts; the run records the page used. R-037; TC-047.
- Q-8 The loading state shown while results arrive is not described (spinner, skeleton cards or text). Assumption: any visible loading indicator in the card area; the run records its look. R-023; TC-024.
- Q-9 The spec does not say how the AI Marketing Video leave dialog is opened or what the rest of the dialog says. Assumption: it opens when leaving AI Marketing Video while it asks first; only the link text 「Projects」 is checked. R-005; TC-005.
- Q-10 「Other link text」 is not listed: the places beyond the page, sidebar, editors' rail, leave dialog and user menu are unknown. Assumption: no 「My Projects」 text remains on any page the run visits; each place where it remains is recorded. R-007; TC-007.
- Q-11 「Advisor cards are matched by product name」 does not say whether the product description (also shown on the card) is matched. Assumption: only the product name; text found only in the description gives No results. R-016; TC-016.
- Q-12 R-044 – R-046 rest on the sidebar Search of B01 (Launcher: Add Global Search), a separate feature not yet on the test site. Assumption: those rows run once a build has both features, else they are Blocked. R-044, R-045, R-046; TC-031, TC-049.
- Q-13 The spec says the rename ships in 1.12, while the Knowledge Center lists this spec as due with v2.1 on 2027-01-28. Assumption: the rename may already be on a 1.12 build before page search arrives; the rename rows run on whichever build has it, the search rows on a build with search. R-008; TC-001.
- Q-14 The number of projects shown before scrolling is not stated, so the fixture size is not known. Assumption: the fixture has enough projects that 「QA Deep Item」 appears only after scrolling, checked by the tester before the row. R-022, R-024; TC-024, TC-025.
- Q-15 The spec says phones and tablets get the mask but not how a desktop run should stand in for them. Assumption: Chrome device emulation of a phone and a tablet counts; the run records which devices were emulated. R-054; TC-058, TC-059.
- Q-16 The spec gives × only with text in the field; it does not say whether × shows or what it does when the field is empty. Assumption: the run records it; any outcome is a Fail (question) for PM. R-028; TC-043.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Code-derived documents (「未經人確認」) and the RD tech guide
are context only: they point at what the spec leaves unsaid (Q-5, Q-6, Q-14, Q-15), never a row's only basis.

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
| REQ-001 | this draft (all requirements); rows wait for the build (header above); every Precondition begins with the build line |
| REQ-002 | MUI not part of this draft: R-008, R-009 English only (Variants n/a), update-plan › Not added |

### Job states
Coverage pass 2: the one job the feature runs is the page search (Create New only opens existing pages).

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Page search | TC-024 | TC-011, TC-024 | n/a (spec silent) | n/a (spec silent) | TC-045, TC-046 | TC-024 | n/a (no notice: the list itself changes) |

### Error classes
Coverage pass 2: the spec names no error codes and no failure of the page search.

| Job | Any failure |
|---|---|
| Page search | n/a (spec silent: no error class or failure message is stated) |

### Exit × stage
Coverage pass 8: every state of the search field × every way out the spec names.

| Stage | × | Esc | Click outside | Switch tab | Other Launcher page | Page outside the Launcher | Reload |
|---|---|---|---|---|---|---|---|
| Field open, empty | TC-043 | TC-039 | TC-038 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Field with text | TC-037 | TC-041 | TC-040 | TC-044 | TC-045, TC-046 | TC-047 | TC-048 |
| Field with only spaces | n/a (counts as text: TC-037) | TC-022 | TC-022 | n/a (counts as text: TC-044) | n/a (counts as text: TC-045) | n/a (counts as text: TC-047) | n/a (counts as text: TC-048) |
| Text deleted (field open, empty after typing) | n/a (as empty: TC-043) | n/a (as empty: TC-039) | TC-042 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-016 | the product description is not matched | text found only in an Advisor product's description gives No results | TC-016 |
| R-022 | projects not loaded yet are searched too | a project that appears only after scrolling is found without scrolling | TC-024 |
| R-045 | the two search fields keep separate text | text typed in one field is absent from the other | TC-049 |
| R-046 | generating task cards are left out of global search | the same name typed in global search and in page search | TC-031 |

### Variants
Coverage pass 10.

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Editor=Photo Editor | TC-003 |
| R-004 | Editor=Video Editor | TC-004 |
| R-008 | Language=English | TC-001 |
| R-008 | Language=other languages | n/a (MUI not part of this draft, REQ-002) |
| R-009 | Language=English | TC-003, TC-004 |
| R-009 | Language=other languages | n/a (MUI not part of this draft, REQ-002) |
| R-013 | Tab=Image | TC-011 |
| R-013 | Tab=Video | TC-014 |
| R-013 | Tab=Advisor | TC-015 |
| R-013 | Tab=Marketing Video | TC-027 |
| R-026 | Tag=All | TC-027 |
| R-026 | Tag=Promotion Video | TC-028 |
| R-026 | Tag=Showcase Video | TC-029 |
| R-035 | Tab=Video | TC-044 |
| R-035 | Tab=Advisor | TC-044 |
| R-035 | Tab=Marketing Video | TC-044 |
| R-036 | Page=Home | TC-045 |
| R-036 | Page=Creations | TC-046 |
| R-042 | Tag=All | TC-033 |
| R-042 | Tag=Promotion Video | TC-034 |
| R-042 | Tag=Showcase Video | TC-035, TC-036 |
| R-047 | Tab=Image | TC-050 |
| R-047 | Tab=Video | TC-051 |
| R-047 | Tab=Advisor | TC-052 |
| R-047 | Tab=Marketing Video | TC-053 |
| R-052 | Tab=Image | TC-054 |
| R-052 | Tab=Video | TC-054 |
| R-052 | Tab=Advisor | TC-054 |
| R-052 | Tab=Marketing Video | TC-054 |
| R-054 | Device=phone | TC-058 |
| R-054 | Device=tablet | TC-059 |

### Combinations
In the Marketing Video tab the user chooses a tag and types search text together (R-026, R-042).
- Setting Tag: All, Promotion Video, Showcase Video
- Setting Search: matching, no match
- Not combined: editor, language, tab, page, device (each is the place or device a rule holds in, not a setting chosen with a tag)

| Combination | Rows |
|---|---|
| Tag=All · Search=matching | TC-027 |
| Tag=All · Search=no match | TC-033 |
| Tag=Promotion Video · Search=matching | TC-028 |
| Tag=Promotion Video · Search=no match | TC-034 |
| Tag=Showcase Video · Search=matching | TC-029 |
| Tag=Showcase Video · Search=no match | TC-035 |
