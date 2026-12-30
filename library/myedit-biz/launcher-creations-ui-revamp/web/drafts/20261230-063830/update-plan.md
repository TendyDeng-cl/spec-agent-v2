# Update plan — myedit-biz/launcher-creations-ui-revamp / web: new table → draft 20261230-063830

## Spec files
- New: kc-launcher-creations-ui-revamp-20261230-d697616.md (Knowledge Center PM spec, version d69761631f07, read 2026-12-30). Text spec, no PDF; Figma not read and not owed (REQ-001).
- Spec status: `ready_for_rd` (no warning needed). Design: pending (UJ), icon pending: every row is PM-only. Not live yet (KC: planned 2027-01-28 with v2.1).
- **The rows wait for a build (REQ-002):** demo has no build with this feature; every Precondition starts 「The test site runs a build with this feature (confirmed by QA)」.

## Case changes
- New (153): TC-001 – TC-153, all `new`. Sections: Entry, sidebar and wording 13, Tabs, grid and cards 5, Loading 2, Empty states 4, What is saved to Creations 25, Generating, failed and expiring 7, Pin and sort 13, Tool tags 23, Page search 9, Card actions 8, Creations that need an upgrade 11, Creation names 13, Long-task emails 5, Small screens 2, Editor panels 6, Entry › … 7.

## Found by the analysis
- Annotation trace: every line of `extracted/boards/kc-spec.md` traced to R-…, Q-n or a label (headings, sources).
- Pass 2 job states / error classes: long video task, image task, first load, page search (grids in requirements.md); the spec names no error classes.
- Pass 4 numbers: 128-character name boundary from both sides (TC-132: 116 + 12 = 128 kept; TC-133: 140 shortened), 1200 px from both sides (TC-139 at 1199, TC-140 at 1200), 5 tag placeholders (TC-019), more than 5 added tags (TC-089, the replaced Figma limit).
- Pass 5 persistence: sort per browser (TC-065 – TC-068), customized tag row per account (TC-087, TC-088), tag reset per visit (TC-082), pin after reload (TC-069).
- Pass 7 PM-only: all rows (no Design source read).
- Pass 8 exits: error dialog confirm, upgrade dialog close / Upgrade now, search ×, More list (Exit × stage grid).
- Pass 9 hidden clauses: 13 lines (submission-time naming, per-browser / per-account storage, counts without generating or failed cards, search reaching unloaded items, names independent of later source changes).
- Pass 10 variants: one row per saved tool (13 Image, 4 Video), per not-saved tool (4 projects + Batch Editor + 2 non-credit versions), per sort value (4), per tab for counts, per failure email (3), per editor panel (2 × 3).
- Pass 11 controls: no Figma inventory; the text-read control list is in `extracted/board-notes.md` › Controls (text-read), each with its rows.
- Pass 12 entry points: sidebar primary; account menu, address, old link, Agent link, tool link, long-task start and email link each get a UI-pass row (TC-147 – TC-153).
- One-way state: the tag row of A is automatic until the first add or remove (TC-085). Run TC-070 – TC-084 before TC-085 – TC-092. Destructive rows on U (TC-118, TC-119) run last for U; TC-131 needs names recorded before the build reaches demo.

## Not added (value check)
- MUI (the 8 languages of every renamed string, translated emails): left out of this draft (REQ-001); wording and translations still open with the content team (Q-5, R-013, R-116).
- Figma B04 4.1–4.12 and B00 (layouts, icons, the full 4.11 string list, 4.12 EDM list as drawn): not read in this run (REQ-001, Q-19); no figma-frames.json (check.ts warns: expected, Figma not owed) and no inventory.json; arrows.json is empty (a text spec draws no flow arrows).
- Select mode and batch download (bottom bar, 「{n} Selected」, Select All behaviour while loading, batch download dialogs): B12's own spec, not this one; this table checks only that upgrade-needed cards are included (TC-117, TC-118).
- Open in Editor flow details: B06's own spec; TC-108 / TC-109 check only that it opens (Q-18).
- Uploads page rename details (B05): another spec; only the sidebar name 「Uploads」 is checked here.
- Download limits and plan gates "as today" (R-121): not testable, the spec does not state them.
- Mobile / tablet (R-122): web tables run in desktop Chrome only.
- Today's countdown wording 「{N} hours left」 and the 1200 px inclusive mask: code-derived (KC, unconfirmed); used only for Q-7 / Q-15, not asserted.
- Translated tag truncation ("long or translated tool names"): the translated part needs another site language and belongs with MUI; TC-017 checks English tags only.
- ⌘+A (Mac): this run machine is Windows; Ctrl+A is checked (TC-117).
- Regression rows from eBugs: list_ebugs was refused in this session and ECL was not queried (rule 3); none added.

## Parked (kept, Blocked until the fixture exists)
- Every row: no build with this feature on demo yet (REQ-002).
- TC-053 – TC-055, TC-074, TC-096, TC-136 – TC-138: need a way to make a generation fail (fixtures.md).
- TC-056: account S with full storage and a result in its 24-hour countdown.
- TC-110 – TC-120, TC-145, TC-146: account U holding a creation that needs an upgrade (Q-16); TC-120 also a plan purchase route (never bought without the user).
- TC-134 – TC-138, TC-153: access to A's mailbox.
- TC-021 – TC-024: a new account E with no creations.

## PM-only rows
- TC-001 – TC-153 (KC PM spec): no Design frame read (Design pending, UJ; Figma not read in this run). Re-check every row when the Design is read (pass 7).

## Questions for PM
- Q-2 old /assets links (proposed in Figma) · Q-3 full new sentences; Agent reply wording vs the Agent cloud-storage spec · Q-4 which links, same or new tab · Q-6 empty-state categories · Q-7 expiring card look · Q-8 unpin and pin persistence · Q-9 page search matching · Q-10 More (0) · Q-11 duplicate-name number format · Q-12 how {source} is shortened · Q-13 which long-task tools open Creations · Q-14 tools outside the spec's lists · Q-15 exactly 1200 px · Q-16 which creations need an upgrade · Q-18 which editor Open in Editor opens.
- Q-1 demo address, Q-17 image generating cards: RD. Q-5 translations: content team. Q-19 Figma: QA.

## Questions for you
- Which web-account profiles play roles A, B, E, U and S, and how can a generation be made to fail on demo (fixtures.md)?
