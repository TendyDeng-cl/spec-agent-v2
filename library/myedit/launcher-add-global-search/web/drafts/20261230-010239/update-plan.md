# Update plan — myedit/launcher-add-global-search / web: new table → draft 20261230-010239

New table, so only "Not added" and the notes a reviewer needs.

- Spec: Knowledge Center PM spec `myedit/features/launcher-add-global-search.md`, status `ready_for_rd` (updated
  2026-12-22, version 6b0dde9). Figma not read in this run (not owed); MUI not part of this draft.
- Rows wait for a build: the test site has no build with this feature yet; every Precondition starts with 「The test
  site runs a build with this feature (confirmed by QA)」.
- 102 rows (TC-001 – TC-108; IDs were planned by section, so TC-055, TC-059, TC-071, TC-082, TC-092 and TC-101 are
  unused): Header 12, Open and close 11, Recent searches and Recommended 9, Results 25, Keywords and labels 10,
  Choosing a result 11, Leaving the Agent 7, Guest 2, Mobile web 8, GA events 7. 108 requirements, 5 not testable
  (R-033, R-071, R-075, R-076, R-107).
- Annotation trace: 83 blocks on 11 boards (`boards/kc-*.md` hold the text spec one rule per line), all traced.
- Fixtures the rows need (none exist yet): 「QAGS」-named project, creation and upload (image, video and audio
  uploads; a video creation and a video upload far down their tabs); 4 projects, 4 creations, 4 uploads named with
  「video」; 3+ Background Removal creations; an account with no recent searches; a second test account
  (TC-057) and a second Chrome profile on the same account (TC-028); a Mac (TC-009).
- Credits: TC-051 (one AI Image Generator generation) and the Agent rows TC-077, TC-083 – TC-086, TC-089 (a short
  Agent prompt each).

## Not added (value check)
- What Agent's running step does after Leave (background completion and My Library, lost results, Story to Video, per tool; kc-9-agent-leave rows 4–7): drop — RD's description of Agent's own existing behaviour, not a rule of this feature; the leave dialog and what Leave clears are covered (TC-083 – TC-088).
- The browser's own leave prompt when the tab or browser is closed on the Agent page (kc-9-agent-leave row 1): drop — existing Agent page behaviour, not reached through the search.
- 「Agent does no next step after Leave」 (kc-9-agent-leave row 2): merge — folded into TC-084 (the Agent page opens as a new empty conversation); a step that silently continues cannot be seen from the page.
- Popular Tools list per version, shared by PC and mobile; mobile keeps desktop-only tools (R-033): drop — the build's list is not given and random picks cannot prove a tool is never left out.
- The maintained Google Sheet keyword list and the team's process for it (R-071): drop — a team process; the rows use the spec's table (Q-8).
- The inherited 「below 1200 px an import tool shows its intro page at /edit」 rule (R-075): drop — not reachable from the search, where the Launcher is mobile at that width (Q-10).
- The unsupported-browser notice (R-076): drop — no text is stated and the table runs in Chrome, a supported browser.
- GA DebugView check and the FCS GA tag spec (R-107): drop — Web Commerce's release process.
- A Mac run of every Ctrl-key row: merge — one Mac row (TC-009) covers ⌘K hint, ⌘K and ⌘+A; parked until a Mac is available.
- The global search's Projects group listing only finished projects (Projects search-bar spec, rule 7): not added — stated in another spec, not in this one; a reviewer may add it.
- Regression rows from tickets (rule 3): none — no ticket exists for a feature still in development, and list_ebugs was not available in this session.

## Questions for PM
- Q-2 Leave dialog text while Agent is generating (the spec's own open item).
- Q-3 Home's Agent input with unsent text: PM rule asks first, RD's current-site description does not.
- Q-4 Choosing Agent on the Agent page mid-conversation.
- Q-5 Ctrl+K from inside another text field.
- Q-6 What saves a recent search (Recommended pick, Recent results pick) and what a repeated search does.
- Q-7 Rank position of a tool listed in two menus.
- Q-9 Recommended for you: 3 different tools? Pool with no pins or for a Guest?
- Q-12 Upload line wording.
- Q-13 Place of 「Recent results from {top tool}」 among the groups.

## Questions for you
- Q-1 When the Design (Figma) is read; it sets layout, looks and the strings the spec text does not quote.
- Q-8 Access to the Global Search Google Sheet, or confirmation that the spec's keyword table is complete.
- Q-10 Whether the below-1200 px /edit rule needs a check outside the search.
- Q-11 Whether the mobile rows also need a real phone (keyboard).
