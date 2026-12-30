# Update plan — myedit/launcher-add-pinned-tools-section / web: new table → draft 20261230-011101

New table (no approved version). 59 rows, all `new` (IDs TC-015, TC-024 and TC-045 were not used); 53 requirements (R-049 not testable); 7 Open questions.
Spec: the Knowledge Center spec `myedit/features/launcher-add-pinned-tools-section.md`, version 8140669, status
`ready_for_rd` (standing input 7: no status warning). The test site has no build with this feature yet: every row waits
for QA to confirm one. Figma not read in this run (task scope); MUI not part of this draft.

## Not added (value check)
- GA events (R-049): drop — the spec says GA is defined elsewhere (PM, 2026-11-30).
- Which tools Popular Tools lists (§Home 3): drop — defined per version, not by this spec.
- The read time of about 0.25 s (§Cat 9): drop as a check — an RD measurement given as a reason, not a limit; TC-050 / TC-051 check the no-placeholder rule.
- Server-error variant of a failed save or read (§Cat 8, §Cat 9): park — no way to force a server error on demo yet (Q-4); the network-down rows run.
- Leave-before-save rule on unpin (§Cat 8): merge — the spec states one rule for pin and unpin; TC-046 / TC-047 check it on pin.
- Account switch while a save is pending: drop — the spec rules it site-wide session behaviour with nothing pin-specific (#bf224eda461a); TC-055 checks the idle case.
- A second-session sync without reload (two tabs of one account): drop — the spec states pins are the same per account across sessions, checked after reload and in a second profile (TC-021 – TC-023); live sync is not stated.
- MUI rows for the new strings 「Unpin」 and 「Tool unpinned.」: not in this draft (REQ-001).
- Section headings and icon looks: recorded, not judged, until the Design is read (Q-7).

## PM-only rows
- Every row: the spec is a PM text spec and its Figma is not read in this run; rows quote the spec text.

## Questions for PM
- Q-1 pin toast on Home; Q-2 Popular Tools card of a pinned tool; Q-3 meaning of 「切換分頁」; Q-7 heading texts and which Figma file is current (also Design).

## Questions for RD
- Q-4 how to force a failed save / read (request names or a test switch); Q-5 how to delist a tool on demo; Q-6 what selects the mobile layout.
