# Knowledge Center — myedit/podcast-studio-remove-my-library-and-music-library-names (web)

Connection: `cl-knowledge-center-myedit` (read-only). Every reply said 「📌 專案：MyEdit（myedit）」.

## Sources and authority

| Source | Authority | Used for |
|---|---|---|
| [myedit/features/podcast-studio-remove-my-library-and-music-library-names.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/podcast-studio-remove-my-library-and-music-library-names.md), version cbdda8d7 (spec set 2026-12-29) | Approved spec, `ready_for_rd` (PM 2026-12-02); may set Expected Results | All requirements |
| RD answer #ccb8c4e17a58 (Wei Lu, 2026-12-09), merged into the spec | Answered question; may set Expected Results | R-001, R-003, R-004, R-020, R-021 |
| RD answer #e9050f7882b4 (Wei Lu, 2026-12-09), merged into the spec | Answered question; may set Expected Results | R-025 |
| Spec change log (4 entries, newest 2026-12-09 17:16) | Record of the spec's changes | Confirms no change after the two RD answers; KC search marks the spec 「尚未上線，預計 2027-01-28 隨 v6.1 上線」 |
| [myedit/product-rules/derived-podcast-library.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/product-rules/derived-podcast-library.md) | Code-derived, not confirmed by a person (「自動整理的產品現況，不是 PM 規格」); may not set an Expected Result | Context only: today's panel parts (compact panel, See All with three columns, close, Storage); it calls the Add Audio panel 「My Cloud Library」, while the RD answer #ccb8c4e17a58 says the name on screen is 「My Library」 (`launcher.sidebar.title.library`) and the 「My Cloud Library」 key is unused. The RD answer wins; TC-001 / TC-008 check that neither name shows. |
| [myedit/features/podcast-studio-support-import-source-from-creations.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/podcast-studio-support-import-source-from-creations.md) (v6.2, 2027-02-25) | Approved spec of a later version | Not this build: it later removes 「Import Music」 and the Music 「Uploads」 tab and replaces See All. Rows here follow this feature's spec; re-check the Music rows when that version reaches the test site. |
| [myedit/features/podcast-studio-change-my-favorites-to-pinned.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/podcast-studio-change-my-favorites-to-pinned.md) (v6.1) | Approved spec of a sibling feature in the same version | Not this table: favorite → pin icons in the same panels. The 「as today」 rows of this table compare panel parts other than the favorite / pin icon. |
| Historical question #c08274bc29f8 (music uploaded in the Music panel and the Uploads page) | Merged question, another feature | n/a to this table |

## Not checked
- `list_ebugs` (scope all): the call was refused in this session (no permission), so known tickets were not read.
  It lists only agent-registered tickets in any case; ECL tickets outside the registry were not checked.
- The S17 Figma (Design status pending, due 2027-01-04): not read in this run, not owed.
