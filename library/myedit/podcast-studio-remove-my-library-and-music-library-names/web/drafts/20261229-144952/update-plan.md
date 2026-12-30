# Update plan — myedit/podcast-studio-remove-my-library-and-music-library-names / web: new table → draft 20261229-144952

Spec status: `ready_for_rd` (PM 2026-12-02; last change 2026-12-09). Knowledge Center: planned for v6.1 (2027-01-28).
The test site (https://demo.myedit.online) has no build with this feature yet: every row waits for QA to confirm one.

## Not added (value check)
- R-026 translations of the two changed strings into the UI languages: park — MUI is not part of this draft (REQ-001); add an MUI section when the languages are asked for.
- R-027 strings no longer shown need no translation: drop — translation work, nothing on screen.
- R-028 `podcast.import_library.dialog.title` unused in the code: drop — code fact; its on-screen side is checked by TC-001 and TC-008 (R-003).
- Exact spacing and positions from the S17 Figma: not added — the Figma is not read in this run (Design pending, due 2027-01-04); rows compare positions with a baseline and Q-5 holds the assumption.
- Favorite / pin icons in the same panels: not added — another v6.1 feature (Podcast Studio: Change 'My Favorites' to 'Pinned'), its own table.
- Later changes to the Music panel (no 「Import Music」 or 「Uploads」, a new See All window): not added — a v6.2 spec (Support Import Source from 'Creations'); re-check TC-013 – TC-020 when that version reaches the test site.
- Known tickets (rule 3): none added — the Knowledge Center `list_ebugs` call was refused in this session and no ECL query was run.

## Questions for PM
- Q-1 Launcher's My Library split vs the unchanged `launcher.sidebar.title.library` (TC-027, TC-028).
- Q-5 tab position and spacing while the Design is pending (TC-001, TC-008, TC-013, TC-018).

## Questions for RD
- Q-2 which action opens the remove-clip dialog (TC-029).
- Q-3 where 「This audio has been deleted.」 shows and how to get a deleted or expired creation clip (TC-030, TC-031).
- Q-4 how Audio Editor and Online Voice Recorder open their project in Podcast Studio (TC-023 – TC-026).
