# Photo Editor V2: Add 'Creations' UI on Editing Page Left Panel — requirements (web)
Spec: kc-photo-editor-v2-add-creations-ui-on-left-panel-20261230-2b0d03a.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/photo-editor-v2-add-creations-ui-on-left-panel.md`, owner Christine Lin, ready_for_rd, updated
2026-12-02, Jira MB-480, version 2b0d03a64f8a7a148fee1a345ae46c1922203bf6; read 2026-12-30). Text spec set `specs/2026-12-30`.

**The rows wait for the build (REQ-002).** RD has only just started (MB-480; the Knowledge Center lists the feature for
v2.1, 2027-01-28). The test site https://business-demo.myedit.online has no build with this feature yet, so no row can
run until QA confirms a build that has it; every row's Precondition begins 「The test site runs a build with this feature
(confirmed by QA)」.

Tags: [KC] the KC spec (board `kc-spec`; the heading and item number follow, e.g. [KC 7.1#3]); [Req: REQ-…] the request
ledger; [Rule n: …] the coverage rules.
Source order: the spec's Design is pending (owner Mini) and the B07 Figma it links is not read in this run (REQ-001), so
every row is PM-only (Notes 「PM-only: B07 Design pending, not read」, coverage pass 7). On-screen strings in rows come only
from this spec (REQ-001). Linked B04 (Launcher Creations) is context for Open questions only (`knowledge-center.md`).
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo (en) unless a row says otherwise. MUI: not part of this
draft (REQ-003).
Accounts (roles, no credentials here): A = an account whose creations need no upgrade, with image creations from at least
two tools (one AI Image Generator), at least one video creation, and credits for at least two AI Image Generator runs;
E = an account with no image creations; W = an account whose plan leaves a watermark, with at least two creations that
need an upgrade.

## Rail and entry
- R-001 [KC 7.1#1; KC Different #1; KC 7.2#1] The Photo Editor rail lists, in this order, Uploads, Creations, AI Generate, Text, Brand Kit, Elements, Stock, Background, with Projects at the bottom (Brand Kit right after Text; 「AI Generate」 directly below Creations).
- R-002 [KC intro] Clicking Creations in the rail opens the Creations panel with the user's image creations.
- R-003 [KC 7.1#1] The Creations panel shows image creations only: the user's video creations are not listed.
- R-004 [KC 7.2#1] The 「AI Generate」 rail item uses the same design as MyEdit (Q-1).

## Made with dropdown
- R-005 [KC 7.1#2] The Made with dropdown shows All by default.
- R-006 [KC 7.1#2] The dropdown lists All first, then each tool that has image creations, sorted by tool name (A–Z).
- R-007 [KC 7.1#2] The tools are in the same order as the More list on the Launcher Creations page (Q-2).
- R-008 [KC Different #2] The dropdown lists Business tools (MyEdit Biz tool names); a tool with no image creations of the user is not listed.
- R-009 [KC 7.1#2] Only one tool can be selected at a time: selecting a tool shows only that tool's creations, selecting another replaces it, and All shows every image creation again.
- R-010 [KC 7.1#2] The panel has no tags (no tool tag row as on the Launcher Creations page).

## Sort
- R-011 [KC 7.1#3] Sort offers 「Created (New-Old)」, 「Created (Old-New)」, 「Alphabetical (A-Z)」, 「Alphabetical (Z-A)」, with 「Created (New-Old)」 the default.
- R-012 [KC 7.1#3] Each sort option orders the panel's creations by creation time (newest or oldest first) or alphabetically (A–Z or Z–A) (Q-19).
- R-013 [KC 7.1#3] The sort choice is remembered per browser: it is kept after a reload and in another Photo Editor project in the same browser, while a browser that never chose one shows the default.
- R-014 [KC 7.1#3] The sort is remembered the same way as on the Launcher Creations page (Q-3).

## Pinned
- R-015 [KC 7.1#4] Pinned creations come first in their own row or rows, then a thin divider, and the other creations start on a new row.
- R-016 [KC 7.1#4] Pins are shared with the Launcher Creations page: a creation pinned in the panel shows pinned there, and one pinned there shows pinned in the panel.

## Thumbnail actions
- R-017 [KC 7.1#5] Hovering a thumbnail shows More and the pin at the top right, More to the left of the pin.
- R-018 [KC 7.1#5] More opens an info card with the file name, the creation date and time, the resolution, and Download and Delete (Q-7, Q-11).
- R-019 [KC 7.1#5] Download in the info card downloads the creation (Q-10).
- R-020 [KC 7.1#5] Delete in the info card shows the same confirmation as on the Launcher Creations page; confirming deletes the creation (Q-6).

## Thumbnails
- R-021 [KC 7.1#6] Each thumbnail shows its tool tag at the bottom left and no name under the thumbnail.
- R-022 [KC 7.1#6] A long or translated tool name in the tag is cut off with …, and hovering it shows the full name (Q-18).

## Search
- R-023 [KC 7.1#7] Search filters the panel by creation name (Q-8).
- R-024 [KC 7.1#7] With no match the panel shows 「No results found.」 and 「Please try a different search.」, without repeating the search text.

## No creations
- R-025 [KC 7.1#8; KC Different #4] With no image creations the panel shows 「You don't have any image creations yet」 and a 「Explore Product Tools」 button.
- R-026 [KC 7.1#8] 「Explore Product Tools」 opens the Launcher in a new tab; the Photo Editor tab stays open.

## Adding to the canvas
- R-027 [KC 7.1#9] Clicking a thumbnail adds the creation to the canvas, the same as today's Photos panel (Q-9).
- R-028 [KC 7.1#9] Dragging a thumbnail onto the canvas adds the creation to the canvas, the same as today's Photos panel (Q-9).

## Generating and failed results
- R-029 [KC 7.1#10] A creation still being generated shows today's processing UI in the panel (Q-16).
- R-030 [Rule 2: wait thresholds] While a creation is generating, the panel never shows more than 10 s with nothing moving (or 5 s with no animation).
- R-031 [KC 7.1#11] Failed results are not shown in the panel (Q-13).

## AI Generate
- R-032 [KC 7.2#2; KC intro] Clicking 「AI Generate」 in the rail opens the AI Image Generator panel.
- R-033 [KC 7.2#2; KC Different #3] The AI Generate panel offers the same models and settings as the Business AI Image Generator tool.
- R-034 [KC 7.2#2; KC Different #3] A generation in the AI Generate panel costs the same credits as the same generation in the Business AI Image Generator tool, and the balance drops by that amount.
- R-035 [KC 7.2#4] The AI Generate panel keeps its Edit and Recent Gen tabs.
- R-036 [KC 7.2#4] After Generate, the panel switches to Recent Gen.
- R-037 [KC 7.2#4] A result in Recent Gen can be added to the canvas.
- R-038 [KC 7.2#3; KC 7.2#4] A result is saved to Creations with the AI Image Generator tag: it shows in the Creations panel and on the Launcher Creations page Image tab.
- R-039 [KC 7.2#3] A new AI Generate result appears first in the Creations panel and can be added to the canvas from there (Q-17).

## Creations that need an upgrade
- R-040 [KC Upgrade#1] A result whose watermark can only be removed by upgrading the plan is a creation that needs an upgrade (the rows below use account W's).
- R-041 [KC Upgrade#2] A creation that needs an upgrade shows a small premium icon at the top left of its thumbnail (final UI by the designer).
- R-042 [KC Upgrade#3; KC Upgrade#4] Clicking such a creation does not add it to the canvas; the upgrade window titled 「Upgrade to use this creation」 opens instead.
- R-043 [KC Upgrade#3] Dragging such a creation onto the canvas does not add it; the same upgrade window opens.
- R-044 [KC Upgrade#3] Download in such a creation's info card opens the same upgrade window and downloads nothing.
- R-045 [KC Upgrade#4] The upgrade window is the same window as on the Launcher Creations page (Q-15).
- R-046 [KC Upgrade#4] 「Upgrade now」 in the upgrade window opens the subscription window as it does today.
- R-047 [KC Upgrade#4] Closing the upgrade window leaves the canvas unchanged (Q-15).
- R-048 [KC Upgrade#3] Pin, Delete and search work on such a creation as on any other.
- R-049 [KC Upgrade#4] After upgrading, the premium icon disappears and the creation can be added to the canvas as usual.

## Scope
- R-050 [KC Scope; KC Different #5] Desktop only: with the browser window below 1200 px wide the Photo Editor shows the small-screen mask, and at 1200 px it does not (Q-12).

## Open questions
- Q-1 「AI Generate」 「uses the same design as MyEdit」, but the MyEdit S07 design is not on this connection and the B07 Figma is not read in this run. Assumption: the item reads 「AI Generate」 and sits right below Creations; its look is recorded and compared with MyEdit's Photo Editor when MyEdit has it. R-004; TC-004.
- Q-2 The Launcher Creations page's More list holds only the tools not in its tag row (B04 4.5), so 「the same order as the More list」 can be compared only for those tools. Assumption: every tool in the dropdown is in A–Z order by tool name, and the tools also in More appear in the same relative order. R-007; TC-006.
- Q-3 Is the panel's sort choice the same stored choice as the Launcher Creations page's (changing it on one changes the other), or its own choice stored the same way (per browser)? Assumption: its own choice, stored per browser; TC-022 records whether a choice made on the Launcher page carries over. R-014; TC-022.
- Q-4 The spec does not say how a creation is unpinned in the panel. Assumption: clicking the pin of a pinned creation unpins it and it goes back below the divider in sort order. R-015; TC-027.
- Q-5 The spec does not say how pinned creations behave with a Made with filter, a search or a sort in the panel (B04 says, for the Launcher page, they stay first and are sorted apart from the others). Assumption: the same as the Launcher page. R-015; TC-028.
- Q-6 Delete shows 「the same confirmation as on the Creations page」, but the spec gives neither its text nor its buttons, nor what cancelling does. Assumption: the dialog matches the Launcher page's word for word; confirming removes the creation from the panel and the Launcher page; cancelling keeps it. R-020; TC-034, TC-035, TC-036.
- Q-7 The spec does not say how the info card closes (close button, click outside, Esc). Assumption: clicking outside the card closes it with nothing changed; each way is recorded. R-018; TC-037.
- Q-8 The spec does not say whether search applies together with the Made with filter, how it is cleared, or whether a generating item can be found. Assumption: search applies within the selected tool, and clearing it shows the filtered list again. R-023; TC-040.
- Q-9 Clicking or dragging adds 「the same as today's Photos panel」, but the new rail has no Photos item. Assumption: 「Photos panel」 means today's panel of the user's photos (now Uploads); a creation is added the same way an image from it is (same placement and size rules). R-027, R-028; TC-043, TC-044.
- Q-10 The spec does not say which file Download in the info card gives (name, format). Assumption: the creation's image file downloads; its name and format are recorded, not judged. R-019; TC-033.
- Q-11 The spec does not give the format of the creation date and time and of the resolution in the info card. Assumption: they match what the Launcher Creations page shows for the same creation; the format is recorded. R-018; TC-032.
- Q-12 The small-screen mask's text is not given, nor whether 「below 1200 px」 means narrower than 1200 (1199 masked, 1200 not) or a height limit too. Assumption: 1199 px wide is masked, 1200 px is not; the mask text is recorded. R-050; TC-065, TC-066.
- Q-13 How can QA get a failed AI Image Generator result on demo to check that failed results stay out of the panel? Assumption: the row is parked until a failure fixture exists. R-031; TC-053.
- Q-14 The B07 Figma (node 7416-112810) and the B00 index were not read in this run, and the spec's Design is pending: the layout (where Made with, sort and search sit), the icons and any string the Design adds are not in these rows. Assumption: rows follow the text spec and are re-checked when the Design is read (coverage pass 7). No row: it is a source not yet read, not app behaviour.
- Q-15 The spec gives the upgrade window's title only (B04 also gives a body text) and does not name its close control. Assumption: rows check the title from this spec and compare the rest with the Launcher Creations page's window; closing means the window's own close control. R-045, R-047; TC-058, TC-060.
- Q-16 「Today's processing UI」 is not described, nor where a generating creation sits in the panel. Assumption: it looks like the processing state the Photo Editor shows today, and the generating item is listed first after any pinned row (as B04 places generating cards); both are recorded. R-029; TC-049.
- Q-17 A new result 「appears first」; the spec does not say whether that is before or after pinned creations, or under a sort other than the default. Assumption: first after the pinned row, with the default sort 「Created (New-Old)」. R-039; TC-052.
- Q-18 The spec does not say which tool names are long enough to be cut off at 1440 × 900. Assumption: the tool with the longest name among the user's image creations; when no tag is cut, the row records that and is checked again with a narrower window. R-022; TC-031.
- Q-19 「Alphabetical」 is not said to sort by creation name, and the panel shows no name under the thumbnail. Assumption: alphabetical by creation name, checked through the info card's file name. R-012; TC-013, TC-014.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. B04 (approved spec) is cited only in Open questions (Q-2,
Q-3, Q-5, Q-15, Q-16); rows quote this spec only (REQ-001).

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
| REQ-001 | this draft (all requirements, strings from the spec only; Q-14 for the unread Figma) |
| REQ-002 | the build note at the top; every row's Precondition |
| REQ-003 | no MUI section, no mui.json (update-plan › Not added) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| AI Generate (image) | TC-048, TC-049 | TC-050, TC-051, TC-052 | TC-053 | n/a (spec silent) | n/a (spec silent) | TC-049 | n/a (spec silent) |
| Add a creation to the canvas | n/a (spec silent) | TC-043, TC-044, TC-052 | n/a (spec silent) | n/a (spec silent) | n/a (instant) | n/a (instant) | n/a (spec silent) |
| Download from the info card | n/a (spec silent) | TC-033 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Delete from the info card | n/a (spec silent) | TC-035 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes or classes.

| Job | Failure (any class) |
|---|---|
| AI Generate (image) | TC-053 (failed results stay out of the panel) |
| Add, Download, Delete | n/a (spec names no failure) |

### Exit × stage
Coverage pass 8: every popup the feature opens × every way out the spec names.

| Stage | Close control | Cancel | Click outside or Esc |
|---|---|---|---|
| Made with dropdown | n/a (spec names none; selecting closes it, TC-007) | n/a (not named) | n/a (spec silent) |
| Sort menu | n/a (spec names none; choosing closes it, TC-011) | n/a (not named) | n/a (spec silent) |
| Info card | n/a (spec silent, Q-7) | n/a (not named) | TC-037 |
| Delete confirmation | n/a (not named, Q-6) | TC-036 | n/a (spec silent) |
| Upgrade window | TC-060 | n/a (not named) | n/a (spec silent) |
| Subscription window | n/a (today's window, not this feature) | n/a (not this feature) | n/a (not this feature) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-001 | 「Uploads」 is only the first rail item's name here; nothing is uploaded | the rail as drawn | TC-001 |
| R-013 | the sort is stored per browser, not per account | the same account in a second Chrome profile shows the default | TC-021 |
| R-016 | pins are stored once and shared by the panel and the Launcher page | pin on one, reload the other | TC-025, TC-026 |
| R-031 | a failed generation is kept out of the panel | the Launcher page shows the failed card; the panel does not | TC-053 |
| R-034 | the credits charged equal the tool page's cost | the credit balance before and after one generation | TC-047 |
| R-038 | the result is saved to Creations | the Launcher Creations page Image tab after a reload | TC-051 |

### Variants
Coverage pass 10.

| Requirement | Variant | Rows |
|---|---|---|
| R-012 | Sort=Created (New-Old) | TC-011, TC-015 |
| R-012 | Sort=Created (Old-New) | TC-012, TC-016 |
| R-012 | Sort=Alphabetical (A-Z) | TC-013, TC-017 |
| R-012 | Sort=Alphabetical (Z-A) | TC-014, TC-018 |
| R-009 | Made with=All | TC-005, TC-009 |
| R-009 | Made with=one tool | TC-007, TC-008 |
| R-013 | same browser, after reload | TC-019 |
| R-013 | same browser, another project | TC-020 |
| R-013 | another browser profile | TC-021 |
| R-027 | creation that needs no upgrade | TC-043 |
| R-042 | creation that needs an upgrade | TC-055 |
| R-050 | window 1199 px wide | TC-065 |
| R-050 | window 1200 px wide | TC-066 |
| R-025 | account with no creations at all, or with video creations only | TC-041 |

### Combinations
- Setting Sort: Created (New-Old), Created (Old-New), Alphabetical (A-Z), Alphabetical (Z-A)
- Setting Made with: All, one tool

| Combination | Rows |
|---|---|
| Sort=Created (New-Old) · Made with=All | TC-011 |
| Sort=Created (Old-New) · Made with=All | TC-012 |
| Sort=Alphabetical (A-Z) · Made with=All | TC-013 |
| Sort=Alphabetical (Z-A) · Made with=All | TC-014 |
| Sort=Created (New-Old) · Made with=one tool | TC-015 |
| Sort=Created (Old-New) · Made with=one tool | TC-016 |
| Sort=Alphabetical (A-Z) · Made with=one tool | TC-017 |
| Sort=Alphabetical (Z-A) · Made with=one tool | TC-018 |
