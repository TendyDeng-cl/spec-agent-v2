# Launcher Projects: Add Search Bar — requirements (web)
Spec: kc-launcher-projects-add-search-bar-20261230-190b3ec.md (Knowledge Center spec
`myedit/features/launcher-projects-add-search-bar.md`, version 190b3ecbcc9960c4ac465d0edcf5d8c91cbc2ee7, PM Christine Lin,
ready_for_rd, updated 2026-12-17, Jira ME-1851, 8 linked questions: 7 answered and merged, 1 closed without answer).

**The rows wait for the build.** RD started development on 2026-12-30; the test site https://demo.myedit.online has no
build with this feature yet. Every row's Precondition starts 「The test site runs a build with this feature (confirmed by
QA)」: no row runs until QA confirms such a build is on demo (read the build from `version.json`, `run-web.md`).

Tags: [KC 改名 n] / [KC 搜尋欄 n] / [KC Scope] the spec's table rows (boards `kc-2-rename`, `kc-3-search`, `kc-4-scope`
in `specs/2026-12-30/extracted/boards/`); [KC#<id>] one of its answered questions (merged into the spec rows);
[KB: KP-…] domain knowledge; [Req: REQ-…] the request ledger.
Platform: web, desktop Chrome at 1440 × 900 (product profile), signed in on demo. The spec is for PC only; the mobile rows
use Chrome DevTools device emulation with a phone user agent, only to see the not-supported notice.
Figma: the spec's Figma links (S03 · Projects: Add Search Bar, S00 Spec Index, the Launcher Design file) are not read in
this analysis and are not owed by it (REQ-001). On-screen text in rows comes word for word from the spec text.
Knowledge Center: `knowledge-center.md` (sources and their authority), `mcp-checkpoints.md` (calls made).
This draft answers [Req: REQ-001].

## Rename
- R-001 [KC 改名 1] On the Launcher Projects page the page title reads 「Projects」, not 「My Projects」.
- R-002 [KC 改名 1] The Launcher left sidebar item for this page reads 「Projects」, not 「My Projects」.
- R-003 [KC 改名 1] The page's tabs, New Project, sort and the project card actions stay as they were: same controls, each doing what it did before this change.
- R-004 [KC 改名 2] The My Projects tab of the Photo Editor left panel now reads 「Projects」.
- R-005 [KC 改名 2] The My Projects tab of the Video Editor left panel now reads 「Projects」.
- R-006 [KC 改名 2] The mobile not-supported notice (before: 「My Projects isn’t available on mobile…」) names the page 「Projects」, not 「My Projects」 (full wording: Q-1).
- R-007 [KC 改名 2] The link to the page in the user menu reads 「Projects」.
- R-008 [KC 改名 2] The Podcast 「More projects」 link text changes to 「Projects」 (Q-2).
- R-009 [KC 改名 2; KB: KP-045] The page carries the same name 「Projects」 in every place that links to it; no label for it still reads 「My Projects」 (the spec's list ends with 「等」: Q-2).
- R-043 [KB: KP-044] Each renamed link (sidebar, user menu, Podcast link) opens the Projects page.

## Search entry
- R-010 [KC 搜尋欄 1] The Projects page shows a search icon beside New Project and the sort control.
- R-011 [KC 搜尋欄 1] Clicking the search icon expands a search field whose placeholder reads 「Search projects」.
- R-012 [KC 搜尋欄 9; KC#a1a1911dec05] The search icon, the expanded field (width, how it expands) and the × button follow Design's new search design, not an existing search bar such as Podcast Library's. — NOT TESTABLE: Design's answer says QA does not verify the look until the new design is out; interaction rules still hold (Q-7).

## Filtering
- R-013 [KC 搜尋欄 2] Search filters only the tab that is open; projects of other tabs never appear in the results.
- R-014 [KC 搜尋欄 2] Projects are matched by name, ignoring upper and lower case.
- R-015 [KC 搜尋欄 2] A partial match is enough: the search text may sit at the start, in the middle or at the end of the name.
- R-016 [KC 搜尋欄 2; KC#b40417ce31d0] Results are filtered straight from the list already on the page, at once as the user types, with no loading indicator.
- R-017 [KC 搜尋欄 2; KC#7d471a2f70ff; KC#b40417ce31d0] The search covers every project of the tab (the tab still loads all its projects when it is entered); there is no load-more on scrolling, neither before nor during a search.
- R-018 [KC 搜尋欄 2] The chosen sort still applies to the filtered results; changing the sort during a search reorders the results.
- R-019 [KC 搜尋欄 2; KB: KP-020] A project renamed in its editor (Photo Editor, Video Editor) is found by its new name and no longer by its old one.
- R-020 [KC 搜尋欄 2; KC#6d69a874e8ec] The text is matched exactly as typed: leading and trailing spaces are not removed and count as search text.
- R-021 [KC 搜尋欄 2; KC#6d69a874e8ec] When the field holds only spaces, only projects whose names contain a space are shown.
- R-022 [KC 搜尋欄 2; KC#6d69a874e8ec] When the field holds only spaces and no name in the tab contains a space, the no-results state shows (「No results found.」).
- R-023 [KC 搜尋欄 2, 3a, 8; KC#6d69a874e8ec] A field holding only spaces counts as 「has text」: a click outside does not collapse it and the Podcast demo project card is hidden.
- R-024 [KC 搜尋欄 2] Other characters are matched as typed too: punctuation such as 「(1)」 or 「_」 finds the names that contain it.

## Clear and collapse
- R-025 [KC 搜尋欄 3] Clicking × clears the text, collapses the search field to the icon and shows the full list again.
- R-026 [KC 搜尋欄 3a] With the field empty, a click outside it collapses it back to the icon.
- R-027 [KC 搜尋欄 3a; KC#2e8b0c4de8ec] With the field empty, Esc collapses it back to the icon.
- R-028 [KC 搜尋欄 3a; KC#8a4a859844bf] With text in the field, a click outside does not collapse it: the text and the filtered list stay.
- R-029 [KC 搜尋欄 3a; KC#2e8b0c4de8ec] With text in the field, Esc does nothing: the text is not cleared and the field does not collapse.
- R-030 [KC 搜尋欄 3a; KC#8a4a859844bf] When the user deletes all the text, the field stays expanded and the full list shows; a later click outside collapses it.

## Tabs and navigation
- R-031 [KC 搜尋欄 4] Switching tabs keeps the search text and filters the new tab with it.
- R-032 [KC 搜尋欄 4a; KC#f80f3ff89c5c; KC#8a4a859844bf] Going to another Launcher sidebar page (e.g. Home, Creations) and back to Projects keeps the search text, the filtered results and the expanded field.
- R-033 [KC 搜尋欄 4a; KC#f80f3ff89c5c] Going from the Projects page to a MyEdit page outside the Launcher and coming back does not keep the search: the field is collapsed and the full list shows.
- R-034 [KC 搜尋欄 4a; KC#f80f3ff89c5c] After a page reload the search is not kept: the field is collapsed and the full list shows.

## No results
- R-035 [KC 搜尋欄 5; KC#85ccadae9b0a] When nothing matches, the centre of the list area shows the finished design's light grey illustration with two lines: 「No results found.」 and 「Please try a different search.」 (illustration and layout: Q-3).
- R-036 [KC 搜尋欄 5] In the no-results state New Project stays above the list and still works.

## Special cards and global search
- R-037 [KC 搜尋欄 6] The Launcher header global search and the Projects search are independent: neither shows or takes the other's text.
- R-038 [KC 搜尋欄 7] In the AI Video Storyteller tab, task cards still generating or failed (named like 261104_1530) are filtered by name with the other cards.
- R-039 [KC 搜尋欄 7] The header global search's Projects group lists only completed projects, never the generating or failed task cards.
- R-040 [KC 搜尋欄 8] In the Podcast tab the 「建立示範專案」 (create demo project) card is hidden while the search field has text.
- R-041 [KC 搜尋欄 8] Once the search text is cleared, the demo project card shows again under its usual conditions.

## Scope
- R-042 [KC Scope; KB: KP-046] The Projects page is for PC only: on mobile it is not supported, from the Launcher's own navigation and from a direct link to the page alike (the notice of R-006).

## Open questions
- Q-1 (PM) The spec changes 「My Projects」 to 「Projects」 in the mobile not-supported notice but quotes only its start (「My Projects isn’t available on mobile…」). What is the full new text? Assumption: the existing notice with 「My Projects」 replaced by 「Projects」; the rows check only that it names the page 「Projects」 and record the full text. R-006, R-042; TC-080, TC-081.
- Q-2 (PM) The spec says the user menu, Podcast's 「More projects」 「等」 link texts change to 「Projects」. Does 「More projects」 become exactly 「Projects」, and which other places does 「等」 cover (for example the Podcast Studio editor's side bar, or an editor panel's link to the page)? Assumption: 「More projects」 reads 「Projects」, and any label for this page that still reads 「My Projects」 is a miss. R-008, R-009; TC-006, TC-007.
- Q-3 (Design) The no-results illustration and layout follow the finished Projects design and the illustration file on SharePoint; neither was opened in this analysis (Figma not read, the SharePoint folder needs access). Please give QA the design frame and the illustration to compare with. Assumption: a light grey illustration shows in the centre of the list area with the two lines; the row records a screenshot for the comparison. R-035; TC-050, TC-052.
- Q-4 (PM) What happens in a tab that has no projects at all? Is the search icon shown there, and when search text is carried into such a tab by a tab switch (R-031), does it show the no-results state or the usual empty 「no projects」 page? (A code-derived Knowledge Center guide says the action area of an empty tab shows only once the tab has loaded and the field has text or is open; not confirmed by PM.) No assumption: the row records what shows, and any outcome is recorded as a Fail (question) for PM. R-031; TC-047.
- Q-5 (PM) The spec says a name changed in the editor is reflected in the results (R-019), but not what happens when a project is renamed inline on its card during a search so that it no longer matches (or starts to match). Does the card leave (or join) the results at once? No assumption: the row records it as a Fail (question) for PM. R-019; TC-048.
- Q-6 (Design / PM) Is the × button shown while the field is expanded but still empty, and if so does it collapse the field? The spec states only that × clears the text and collapses the field. Assumption: when × shows, clicking it collapses the field to the icon with the full list; the row records whether it shows. R-025; TC-036.
- Q-7 (Design) Has Design's new search design (KC#a1a1911dec05) been delivered? The Knowledge Center change log lists a Design update on 2026-12-11 with responsive rules (at 125 / 150 dpi and in other languages, the search bar shrinks to 200 px / 160 px at the shortest). Until the design link is posted on that question, the look and the responsive behaviour are not checked (R-012). No row: the appearance check waits for the design (spec row 9).

## Added 2026-12-30 — coverage passes and standing inputs

### Job states
| Job | Start/loading | Success | Failure | Retry | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|
| Filter the tab by name | TC-012 (no loading indicator, R-016) | TC-012 | n/a (filtering works on the list already on the page; the spec names no failure) | n/a (no failure) | n/a (nothing to stop) | TC-042, TC-044, TC-046 | TC-024 (whole tab of many projects, instant) | n/a (results replace the list; no notice in the spec) |

### Error classes
| Job | Any error class |
|---|---|
| Filter the tab by name | n/a (the spec names no error class: filtering runs on the list already on the page) |

### Exit × stage
| Stage | × | Click outside | Esc | Switch tab | Other Launcher page and back | Page outside the Launcher and back | Reload |
|---|---|---|---|---|---|---|---|
| Expanded, empty | TC-036 | TC-031 | TC-032 | n/a (no text to keep; R-031 is about text) | n/a (no text to keep) | n/a (not kept even with text: TC-044) | n/a (not kept even with text: TC-046) |
| Text typed | TC-030 | TC-033 | TC-034 | TC-040 | TC-042, TC-043 | TC-044, TC-045 | TC-046 |
| Spaces only | n/a (spaces count as text, KC#6d69a874e8ec: TC-030 covers ×) | TC-020 | n/a (spaces count as text: TC-034 covers Esc) | n/a (as text: TC-040) | n/a (as text: TC-042) | n/a (as text: TC-044) | n/a (as text: TC-046) |
| Text deleted to empty | n/a (field empty: TC-036) | TC-035 | n/a (field empty: TC-032) | n/a (no text to keep) | n/a (no text to keep) | n/a (no text to keep) | n/a (no text to keep) |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-017 | Every project of the tab is searched, also those below the fold; no load-more | A tab with more projects than fit on one screen, searching for the one at the end before any scrolling, then scrolling the results | TC-024 |
| R-020 | Spaces are not trimmed before matching | Names chosen so that a leading or trailing space changes which names match | TC-019 |
| R-037 | The two searches share no text | Typing in one and reading the other, both ways | TC-066 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-013 | Design tab | TC-012 |
| R-013 | Video Editor tab | TC-040 |
| R-013 | AI Video Storyteller tab | TC-060 |
| R-013 | AI Mini Drama tab | TC-025 |
| R-013 | Podcast tab | TC-062 |
| R-014 | lower-case search text | TC-012 |
| R-014 | upper-case search text | TC-013 |
| R-015 | text at the start of the name | TC-012 |
| R-015 | text in the middle or at the end of the name | TC-014 |
| R-019 | renamed in Photo Editor | TC-017 |
| R-019 | renamed in Video Editor | TC-018 |
| R-020 | trailing space | TC-019 |
| R-020 | leading space | TC-019 |
| R-032 | Home and back | TC-042 |
| R-032 | Creations and back | TC-043 |
| R-033 | back by the browser's Back button | TC-044 |
| R-033 | back through the Launcher sidebar | TC-045 |
| R-035 | Design tab | TC-050 |
| R-035 | each other tab (Video Editor, AI Video Storyteller, AI Mini Drama, Podcast) | TC-052 |
| R-041 | cleared by × | TC-064 |
| R-041 | cleared by deleting the text | TC-065 |

### Entry points
| Entry | Source | Platforms | Section |
|---|---|---|---|
| Launcher › left sidebar › 「Projects」 (primary) | spec 改名 1 | web (PC) | all sections above |
| Launcher › user menu › 「Projects」 | spec 改名 2 | web (PC) | Entry › User menu › Projects |
| Podcast › 「More projects」 link (renamed) | spec 改名 2; KC derived-seo-entry-top-section (where the link sits) | web (PC) | Entry › Podcast link |
| Photo Editor › left panel 「Projects」 tab › its link to the full page | spec 改名 2 (the panel); KC derived-my-projects › Editor Side Panel (the link) | web (PC) | Entry › Editor panel |
No editor-toolbar sheet exists for this product (`product.json` has no `entry_points`), so `entry-points.ts` has nothing to read.

### Flow arrows walked by existing rows
None: the spec set is a text spec; its Figma flows are not read in this analysis (REQ-001), so there is no `arrows.json`.

### Build checks
None: no Testing Request or RD build note exists yet (RD has only just started).

### Domain rules
| Entry | Requirements |
|---|---|
| KP-045 Same feature, same name in every menu | R-009 |
| KP-044 Entries lead to the right flow | R-043 |
| KP-046 Routes enforce access limits | R-042 |
| KP-020 Every view shows the latest value | R-019 |
| KP-050 Control state matches its value | n/a (the search field has no disabled state in the spec; the closed question KC#e9dcd63b749e left it undefined) |
| KP-052 Narrow windows and high scaling stay usable, KP-053 Overlays do not hide needed controls, KP-056 Every control state has visible feedback, KP-058 Dropdowns open beside their selector | n/a (look and responsive layout of the search wait for Design's new design, spec row 9, Q-7) |
| KP-051 One menu of a group open at a time | n/a (the search is a field, not a menu or popover) |
| KP-031 Saved items survive a reload, KP-068 Persistence is checked after a reload | n/a (search saves nothing; the reload rule is R-034) |
| KP-061 Whole UI in the chosen language, KP-062 No raw keys or untranslated defaults, KP-063 Longer translations stay readable | n/a (the spec gives English strings only; MUI is not part of this draft, REQ-001) |
| KP-064 Same behaviour in every supported browser | n/a (this draft runs in desktop Chrome only, REQ-001) |
| KP-001 – KP-006: KP-001, KP-002, KP-003, KP-004, KP-005, KP-006 | n/a (no model, input limit, prompt, numeric field, stepper or import in this feature) |
| KP-007, KP-008, KP-009, KP-010, KP-011 | n/a (no job runs; filtering is instant on the loaded list) |
| KP-012, KP-013, KP-014, KP-015, KP-016, KP-017 | n/a (no result, download or export) |
| KP-018, KP-019, KP-021, KP-022, KP-023 | n/a (no canvas, timeline or generated project) |
| KP-024, KP-025, KP-026, KP-027, KP-028, KP-029, KP-030 | n/a (no multi-step flow, unsaved changes, playback or template) |
| KP-032, KP-033, KP-034, KP-035 | n/a (no library item is saved or changed) |
| KP-036, KP-037, KP-066, KP-067 | n/a (no generation and no storage rule in this feature) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (no credits, trial or plan limit) |
| KP-047 | n/a (no nested submenu in this feature) |
| KP-048, KP-049 | n/a (no Open in Editor, not a MyEdit Agent skill) |
| KP-054, KP-055, KP-057 | n/a (not a Light Mode tool page; look waits for the design) |
| KP-059, KP-060 | n/a (no category chips, no timecodes) |
| KP-069, KP-070 | n/a (no import, no download) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: a change to an existing page) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-043 (the whole draft; build-waiting Preconditions on every row) |
