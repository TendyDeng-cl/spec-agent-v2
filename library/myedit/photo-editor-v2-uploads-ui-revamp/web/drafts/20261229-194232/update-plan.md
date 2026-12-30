# Update plan — myedit/photo-editor-v2-uploads-ui-revamp / web: new table → draft 20261229-194232

New table: 61 rows (TC-001 – TC-061), 51 requirements (R-001 – R-051), 9 Open questions. Spec status in the
Knowledge Center is `ready_for_rd`. No build with the feature is on demo yet: every row waits for one (requirements.md).

## Not added (value check)
- Figma reads (Photo Editor V2 node 5236-3199, Cloud P2 S08 and S00): park — not read in this run and not owed by it; layout, colours, the divider's look and the exact Pin icon states are not checked beyond what the spec text says.
- Today's format list and size limit as numbers: park — the spec keeps 「today's」 checks without values; the rows compare with the build before this feature (Q-9).
- Dialog wording for the 20-file limit, non-image, size, storage-full and delete dialogs: drop as Expected text — not in this spec; rows compare with the Launcher page or the earlier build. The Launcher spec's 「You can upload up to 20 files at a time」 is kept in Notes only (TC-014).
- Toast after a finished upload (Launcher spec: 「Your files have been uploaded.」): drop — stated for the Launcher page only.
- 「Leave this page?」 dialog during an upload: drop as a rule — stated for the Launcher page only; what the editor does is Q-7 (TC-059).
- Background replace on click or edge drop (code-derived current behaviour): drop — not in this spec; TC-054 and TC-055 use the add path.
- What happens to a canvas object when its file is deleted: drop — existing project behaviour, unchanged by this spec (Launcher spec 收錄範圍).
- Clearing the search: drop as a check — no stated result (TC-061 step 4 is a reset only).
- Window sizes other than 1440 × 900, zoom, UI languages (KP-052, KP-061 – KP-063): drop — desktop only and MUI not part of this draft.
- eBug regression rows (coverage rule 3): none — the feature has no build yet; `list_ebugs` was refused in this session (knowledge-center.md).
- Storage-full rows (TC-026): park — need an account whose storage is already full (KP-067).

## Questions for PM
- Q-1 Back button on earlier design projects (TC-006).
- Q-2 Which tab the MyEdit logo uses (TC-007).
- Q-3 One remembered sort option for the Launcher page and the editor, or one each (TC-034).
- Q-4 Name and format of the downloaded file (TC-043).
- Q-5 Search over files not yet loaded (TC-051).
- Q-6 What a signed-out user sees (TC-058).
- Q-7 Leaving by the logo while a file is still uploading (TC-059).
- Q-8 Which project types 「all project types」 means (PM or RD) (TC-003, TC-004, TC-006).
- Q-9 Today's formats, size limit and dialog wording (RD or QA) (TC-015, TC-024 – TC-026, TC-056).

## Questions for you
- None that block the draft. A reviewer may want to confirm that the Launcher Uploads spec's shared rules (pinned and other files sorted on their own, first 20 files kept) may set Expected Results here, as this draft assumes from the spec's Related Specs line.
