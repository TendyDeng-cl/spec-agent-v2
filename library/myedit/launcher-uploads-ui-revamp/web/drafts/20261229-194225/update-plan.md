# Update plan — myedit/launcher-uploads-ui-revamp / web: new table → draft 20261229-194225

A new table: only 「Not added」 applies (SKILL.md step 2.3). 82 rows (TC-001 – TC-082), every row `new`, all waiting
for a demo build with the feature (RD started 2026-12-29). The spec is `ready_for_rd` (KC, 2026-12-08).

## Not added (value check)
- Mobile-web rules (R-049 – R-052: Cloud › Uploads, always-visible card controls, ⋯ bottom sheet, phone picker, no drag and drop, same addresses): park — this table is desktop Chrome (REQ-001); Q-12 asks QA whether a mobile-web pass is wanted.
- MUI (translations of the new strings 「Your files have been uploaded.」, 「Drop files here to upload」, 「Leave this page?」, the leave text, 「You can upload up to 20 files at a time」, the four empty-state lines): drop for this draft — MUI is not part of it (REQ-001); KP-061 – KP-063 listed n/a.
- R-028 the recording browser limit (Podcast Studio only in desktop Chrome and Edge): drop — an unchanged rule, and runs use Chrome only.
- R-029 different cover icons for recordings: drop — a designer's option, not a rule.
- R-032 other project-file rules unchanged (e.g. a project after a file it uses is deleted): drop — states no change and gives no expected result.
- The 20-file limit's reasons (save-rate limit, about 20 s for 20 files, loss on leaving, shared rate with project saves): drop — rationale, not behaviour; the 20 s is an estimate, not a limit (R-045 keeps the rule).
- Upload-time Recent-Gen-style behaviour, Open in Editor and batch download on this page: not in this spec (Open in Editor is S06, batch download S12); no rows.
- The Video Editor Uploads panel, the Photo Editor V2 Uploads panel and the tools' 「Choose from MyEdit」 popup, which share pins, sort and the delete confirmation with this page: other features' specs and tables; only the Podcast Studio My Cloud Library pin link is checked here (TC-020), because this spec states it.
- Exact error-dialog texts for format, size and storage full: not in the spec (「as today」); rows compare with production My Library instead of quoting text (TC-058, TC-059, TC-064).
- Code-derived Knowledge Center documents (storage thresholds 300 MB / 900 MB, upload constraints, today's My Library menus): drop as sources of expected results — written from code and not confirmed (profile › Standing input 7).
- Light Mode checks (KP-054, KP-055, KP-057): drop — neither the spec nor a read Design says the page is a Light Mode page.
- Parked: TC-064 (storage full) needs an account whose storage is already full; Blocked (test-data) without one, never made by filling an account (KP-067). TC-021 (Favorite carried over) needs a Favorite set on demo before the build arrives. TC-038 needs the microphone allowed in Chrome.

## Questions for PM
- Q-1 Image / Video card names · Q-2 what a ticked checkbox offers · Q-3 empty line for Audio All / Uploads tag · Q-5 browser Back and reload during an upload · Q-6 tab switch during an upload · Q-7 in-progress card place under other sorts · Q-8 Favorites carried over as pins · Q-9 old-link list and the Podcast Recordings tag · Q-10 signed-out visitors · Q-11 search scope, tab switch and letter case.

## Questions for RD
- Q-4 which files are 「the first 20」, and whether invalid files count toward the 20.

## Questions for you
- Q-12 whether a mobile-web pass of this page is wanted (a phone-width window or a phone).
