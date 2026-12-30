# Podcast Studio: Refine Header Layout — requirements (web)
Spec: kc-podcast-studio-refine-header-layout-20261229-5385d25.md (the Knowledge Center spec
`myedit/features/podcast-studio-refine-header-layout.md`, version 5385d25, PM Christine Lin, ready_for_rd, updated
2026-11-26, Jira ME-1811; read 2026-12-29 with get_document, exact text). Text spec only: its two Figma links (Design
`AsfR3p4UiQhQ6XcBTogzRd` node 6248-85131; PM page 〈[MyEdit] Podcast〉 ›「✅Refine header layout」 node 13072-2724) are
not read in this run and are not owed by it (Q-1).

**Waiting for the build.** RD has only just started (2026-12-29): the test site https://demo.myedit.online has no build
with this feature yet, and the Knowledge Center plans the release with v6.1 on 2027-01-28. Every row waits for that build;
each row's Precondition starts "The test site runs a build with this feature (confirmed by QA)".

Platform: web, desktop Chrome at 1440 × 900 on demo, signed in with the default test account, unless a row says otherwise.
Tags: [KC] the spec (sections: Goal, User Flow ❶ ❷ ❸ and its rows, 範圍); [KC#<id>] an answered Knowledge Center
question; [KC:<doc>] another Knowledge Center document (authority in `knowledge-center.md`); [KB: KP-…] product domain
knowledge (`knowledge.md`).

**Baseline ("as now", "unchanged").** The spec defines several items by "the same as now" (each menu's functions, the
header's right side, the rest of the screen, the Audio Merger header). Rows judge them against a baseline: screenshots
and the menu item lists of the old Podcast Studio and Audio Merger screens, taken before the feature build reaches the
site under test (the production site https://myedit.online keeps the old header until v6.1 ships). The spec says the
look follows the Photo Editor / Video Editor headers ("實際樣式由 designer 決定，以 Photo Editor／Video Editor 的 header 為準"),
so place and form are judged against the Photo Editor header on the same build and viewport.

## Header menus (❶)
- R-001 [KC: User Flow ❶] In the Podcast Studio editor the header's top menus read 「Image」, 「Video」 and 「Audio」; 「Image Tools」, 「Video Tools」 and 「Audio Tools」 are no longer shown.
- R-002 [KC: User Flow ❶, Goal; KB: KP-045] The three menus have the same names, order and place as the top menus of the Photo Editor and Video Editor headers.
- R-003 [KC: User Flow ❶] Only the menus' names and place change: each menu keeps its existing items and behaviour, and an item opens the same tool as before the change (Q-5).

## File name and save status (❷)
- R-004 [KC: User Flow ❷] The project file name sits inside the header, to the right of the menus; it is no longer shown below the header.
- R-005 [KC: User Flow ❷] The save status moves with the file name: it sits beside the file name inside the header and is no longer shown below the header.
- R-006 [KC: User Flow ❷] The save status is presented the way Photo Editor presents it: for the same state, the same form (icon, text, tooltip) in the same place relative to the file name (Q-7).
- R-007 [KC: User Flow intro 「其餘畫面不變」, and the Knowledge Center rule that existing behaviour a spec does not mention stays as it is] The file name in its new place keeps its existing behaviour: it can be renamed as before, and the new name is kept after a reload and shown on the project's My Projects card.
- R-020 [KC: User Flow ❷; KB: KP-052; KC:derived-audio-merger-timeline-rules (code-derived: the name shows at most 20 characters)] A long file name stays inside its place in the header without overlapping the menus, the save status or Undo / Redo (Q-4).

## Undo / Redo (❸)
- R-008 [KC: User Flow ❸] Undo and Redo sit on the left side of the header, in the place Photo Editor puts them; they are no longer on the right side (Q-1).
- R-009 [KC: User Flow ❸; KB: KP-050] Undo and Redo in their new place keep their existing behaviour: Undo reverts the last edit, Redo applies it again, and each one's enabled or disabled look matches whether it can act (as in the baseline for the same steps).

## What stays as it is
- R-010 [KC: User Flow, row 「header 右側（Get Credits、Export & Share、頭像）」] The header's right side keeps 「Get Credits」, 「Export & Share」 and the avatar as now: same items, order, place and behaviour as the baseline.
- R-011 [KC: User Flow intro 「只改 header 的三個地方，其餘畫面不變」] Only the three header items change; the rest of the editor screen (side bar, editing panel, timeline, controls) is unchanged from the baseline (Q-2).
- R-012 [KC: User Flow, row 「返回鍵」 (PM 2026-11-26)] No back button (the Phase 1 Podcast Back Button) is added: the Podcast Studio header has none, as now.
- R-013 [KC: 範圍 (PM 2026-11-26)] The Audio Merger editing screen is not changed: it keeps its current header (Q-3).

## Goal
- R-014 [KC: Goal] Moving between Podcast Studio, Photo Editor and Video Editor, the user sees the same header arrangement: the same menus, the file name and save status in the same place, Undo / Redo in the same place. Observed by the comparison rows of R-002, R-006 and R-008.

## Product rules (domain knowledge, standing input 6)
- R-015 [KB: KP-047, KP-051, KP-058] Opening one of the three menus closes any other; each menu opens beside its name without covering it, shows every item or scrolls to it, and an open menu does not make the other header items unclickable.
- R-016 [KB: KP-052, KP-053] In a smaller window (1280 × 720) and at 150 % browser zoom every header item (menus, file name, save status, Undo / Redo, 「Get Credits」, 「Export & Share」, avatar) stays visible and usable without overlapping another; an open menu or tooltip does not hide them once closed.
- R-017 [KB: KP-056] The menus and Undo / Redo show visible hover and focus feedback in their new place, and a disabled Undo or Redo still reads as disabled.
- R-018 [KB: KP-028] Resizing the window keeps the open project, its file name and its save status.

## Entry points (pass 12)
- R-019 [KB: KP-044; KC:Launcher Direct Top Menu Feature Links rule 9; KC:podcast-studio-remove-my-library-and-music-library-names (PM 2026-12-02)] Every way into the Podcast Studio editor shows the new header (R-001, R-004, R-005, R-008, R-010): the Podcast Studio intro page (primary), the Launcher top menu (straight to /edit), a project card in My Projects › Audio, and projects opened from Audio Editor and Online Voice Recorder, which open the same Podcast Studio editor.
- R-021 [KC:derived-podcast-shared-project (code-derived)] A shared Podcast Studio project link opened by another signed-in account shows a header; whether the new layout applies there is not stated (Q-6).

## Open questions
- Q-1 [R-008, R-002, R-006] The spec gives the new order only in part: menus, then the file name and save status to their right, and Undo / Redo "on the left, placed as in Photo Editor"; the exact look is left to the designer and the Figma links are not read in this run. Assumption: the left side follows the Photo Editor header item for item (order, spacing, icons); TC-002, TC-010 and TC-016 compare it with Photo Editor side by side. Ask PM / Design.
- Q-2 [R-011] The file name, save status and Undo / Redo leave the bar below the header, where (per a code-derived Knowledge Center page) the transcript search box also sits. The spec says the rest of the screen is unchanged but not whether that bar stays, shrinks or goes, nor where the search box ends up. Assumption: the search box stays in place and works; TC-022 and TC-023 record what remains of the bar. Ask PM / RD.
- Q-3 [R-013] Per a code-derived Knowledge Center page, Audio Merger and Podcast Studio share the same outer header component (logo, top menus, credits, avatar). The spec says Audio Merger keeps its current header. Assumption: Audio Merger's whole header, top menus included, stays as it is now (「Image Tools」 / 「Video Tools」 / 「Audio Tools」); TC-024 records it. Ask PM / RD.
- Q-4 [R-020] The spec does not say how a long file name shows in its new, narrower place (cut short, with what mark, and whether the full name shows on hover). Assumption: it is shortened inside its space the way Photo Editor shortens names and never overlaps its neighbours; TC-015 records the form. Ask PM / Design.
- Q-5 [R-003] "Each menu keeps its existing functions" could mean the same items as the old Podcast Studio menus, or the same items as the Photo Editor / Video Editor menus of the same name. Assumption: the old Podcast Studio menus' items; TC-003 – TC-006 compare with the baseline and also record any difference from the Photo Editor menus. Ask PM.
- Q-6 [R-021] The spec does not say whether the read-only view of a shared Podcast Studio project link (seen by another account) gets the new header. Assumption: it does, with the same three changes; TC-031 records it. Ask PM.
- Q-7 [R-006] Which save states the Podcast Studio header can show is not in the spec (a code-derived page lists saving, saved, offline, storage full and others). Assumption: every state it shows today is shown in Photo Editor's form; TC-012 (saving, saved), TC-013 (offline) and TC-014 (storage full) check them. Ask RD.

## Knowledge Center (standing input 7, checkpoint 2026-12-29)
Source log: `knowledge-center.md` and `mcp-checkpoints.md` in this draft. Only the spec and answered questions set an
Expected Result; code-derived pages (「自動整理的產品現況，不是 PM 規格」) are context for Open questions and test setup only.

### Domain rules
| Entry | Requirements |
|---|---|
| KP-028 | R-018 (TC-025) |
| KP-044 | R-019 (TC-027, TC-028, TC-029, TC-030) |
| KP-045 | R-002 (TC-002) |
| KP-047, KP-051, KP-058 | R-015 (TC-007) |
| KP-050 | R-009 (TC-018) |
| KP-052, KP-053 | R-016 (TC-025), R-020 (TC-015) |
| KP-056 | R-017 (TC-008) |
| KP-064 | n/a (this table runs in desktop Chrome only, run-web.md; the spec names no browser) |
| KP-025, KP-026, KP-027 | n/a (leaving the editor is not changed by this spec; menu items leave from an auto-saved project in TC-006) |
| KP-054, KP-055, KP-057 | n/a (the spec states no theme for the header; its look follows the Photo Editor header, R-002, R-006, R-008) |
| KP-061, KP-062, KP-063 | n/a (MUI is not part of this draft, REQ-001) |
| KP-001, KP-002, KP-003, KP-004, KP-005, KP-006 | n/a (no model, limits, prompt, numeric field, stepper or import in this change) |
| KP-007, KP-008, KP-009, KP-010, KP-011, KP-012, KP-013, KP-014, KP-015, KP-016, KP-017 | n/a (no generation job, download or export result changes in this spec) |
| KP-018, KP-019, KP-020, KP-021, KP-022, KP-023, KP-024 | n/a (no selection, timeline, text or multi-step flow change; the timeline is only used to make edits) |
| KP-029, KP-030 | n/a (no playback or template behaviour in this change) |
| KP-031, KP-032, KP-033, KP-034, KP-035, KP-037 | n/a (no library item is made; the renamed project's card is R-007) |
| KP-039, KP-040, KP-041, KP-042, KP-043 | n/a (no credit charge; 「Get Credits」 stays as now, R-010) |
| KP-046, KP-048, KP-049 | n/a (no route limit, Open in Editor or MyEdit Agent change) |
| KP-059, KP-060 | n/a (no category chips; no time code change) |
| KP-036, KP-066, KP-067, KP-068, KP-069, KP-070 | n/a (no storage-full save, import or download in this change; the storage-full save state is TC-014, parked without filling an account, KP-067) |
| KP-071, KP-072, KP-073, KP-074, KP-075 | n/a (not a new tool: no NEW tag, Pricing entry, tab title or card) |

## Added 2026-12-29 — coverage passes and standing inputs
Pass 1 (flow arrows): the text spec draws no arrows; the Figma links are not read in this run (Q-1). Pass 2: the only
job the change shows is the project's automatic save (its status moves, R-005). Passes 3 and 4: the one input is the
file name (R-007, R-020); the spec states no number. Pass 5: the renamed name after a reload (R-007). Pass 6: no MX
flow. Pass 7: the spec is PM text; no Design was read, so every row is PM-only. Pass 8: exits are not changed (no back
button, R-012). Pass 10: save states are variants (Q-7); appearances are not drawn in the text. Pass 10b: Undo / Redo
states (TC-018). Pass 11: no inventory.json (no Figma read); the controls the spec names are pressed by TC-003 – TC-008,
TC-011, TC-017, TC-018 and TC-020. Pass 12: R-019.

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-021 (the whole draft) |

### Job states
| Job | Start | Success | Failure | Retry | Leave and return |
|---|---|---|---|---|---|
| Automatic project save (save status beside the file name) | TC-012 | TC-012 | TC-013 (offline) | TC-013 (back online) | TC-011 (reload keeps the new name) |

### Exit × stage
| Stage | Header menu item | Back button |
|---|---|---|
| Project open, saved | TC-006 | TC-021 (none exists, R-012) |

### Error classes
| Job | Offline | Storage full |
|---|---|---|
| Automatic project save | TC-013 | TC-014 |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-007 | The new name is kept by the cloud project, not only shown | A page reload and the project's card in My Projects › Audio | TC-011 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-006 | Save state: saving | TC-012 |
| R-006 | Save state: saved | TC-010, TC-012 |
| R-006 | Save state: offline | TC-013 |
| R-006 | Save state: storage full | TC-014 |
| R-001 | Project state: with clips | TC-001 |
| R-001 | Project state: new, empty | TC-026 |

### Entry points
- primary: Podcast Studio intro page (/en/audio-editor/podcast-studio) › a project under 「Recently Used」 or a new project (KC:derived-tool-landing-page-entry-area) — Sections "Header menus" to "New empty project".
- Launcher top menu › Podcast Studio, straight to /en/audio-editor/podcast-studio/edit (KC:Launcher Direct Top Menu Feature Links, rule 9, planned with v5.12) — Section "Entry › Launcher top menu" (TC-027).
- My Projects › Audio › a Podcast Studio project card (KC:derived-tool-landing-page-entry-area 「More projects」) — Section "Entry › My Projects" (TC-028).
- Audio Editor project (KC:podcast-studio-remove-my-library-and-music-library-names, PM 2026-12-02) — Section "Entry › Audio Editor" (TC-029).
- Online Voice Recorder project (same source) — Section "Entry › Online Voice Recorder" (TC-030).
- Shared project link, another account (KC:derived-podcast-shared-project, code-derived) — Section "Entry › Shared project link" (TC-031, Q-6).
