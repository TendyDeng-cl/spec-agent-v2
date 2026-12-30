# Update plan — myedit/podcast-studio-remove-filler-words / web: new table → draft 20261229-215524

New table: no approved version. 106 rows (TC-001 – TC-106), 121 requirements, 12 Open questions. Request REQ-001.

**Waiting for the build.** The test site (https://demo.myedit.online) has no build with this feature yet (RD has just
started). Every row starts with 「The test site runs a build with this feature (confirmed by QA)」. The earlier-clip
fixtures (FW-E, FW-EN, FW-M, FW-M2) must be made on demo *before* the feature build is deployed (`../../fixtures.md`).

Spec status: `ready_for_rd` (Knowledge Center, updated 2026-12-28, no open questions on the spec), so nothing to flag
under standing input 7.

## Found by the analysis
- Annotation trace: 33 blocks over 12 text boards (one per spec section), all traced; 2 are labels (goal, Figma links).
- Pass 2 (job states): six jobs; Restore all, Add a word and the transition have no stated failure, retry or cancel
  (cells n/a with the reason); leaving during Restore all is Q-12 (TC-106).
- Pass 8 (exit × stage): six stages × six exits; only removing has a stated 「Leave site?」.
- Pass 9 (hidden clauses): every credit rule (no charge on opening, charge on Transcribe / Detect, no refund on cancel or
  nothing found, refund on failure, nothing for Remove / Restore / Add) is read on the account balance; export and
  "removing not completed after leaving" are read on the exported file and the reopened project.
- Pass 10 (variants): the four plans for 「+ Add a word」 (Free, Creator Pro crown; Audio Pro, Studio Pro direct), the
  two too-few-credits windows, one and several earlier clips, each way to close the input, each leave route, each cut
  key, kept vs removed overlap, custom word kept vs deleted on restore. No settings are combined, so no Combinations grid.
- Pass 10b (control states): 「Remove all (N)」 / 「Remove all」 at each event (untick, Keep, Undo Keep, Remove, Restore,
  Add a word detecting, all removed, new clip): TC-032 – TC-034, TC-040, TC-041, TC-044, TC-056, TC-062, TC-011.
- Pass 11 (controls): no Figma inventory (Figma not read in this run); every control the spec names is pressed by a
  row (rail item, X, ticks, Remove all, Restore all, toolbar Play / Keep / Undo Keep / Remove / Edit Transcript /
  Restore, + Add a word, ×, Add, delete icon, Detect button and link, Retry, Upgrade now, popup X and mask, search bar).
- Pass 12 (entries): the rail is the primary entry; the Agent route reaches Podcast Studio (TC-101, TC-102).
- Standing input 6: 73 product rules read; R-116 – R-121 added from KP-007/008, KP-039/040/043, KP-050/056,
  KP-052/028, KP-060, KP-053; the rest cited or n/a under *Domain rules*.
- Standing input 7: Knowledge Center read (knowledge-center.md, mcp-checkpoints.md); no conflict with the spec; no
  credit amount found (Q-1). `list_ebugs` was refused by this session's permissions, so known tickets were not checked.

## Not added (value check)
- Toolbar position (R-049): park as not testable — a PM suggestion the designer decides; the Design is not read in
  this run. R-121 keeps a team-rule check that the toolbar is shown whole.
- Highlight and active-state looks (R-030), crown placement (R-109), toast style (R-056): no look is asserted — the
  spec leaves them to the designer and no Design was read.
- Re-translation of 「Remove」 / 「Edit Transcript」 (R-105): drop — MUI is not part of this draft.
- Exact credit numbers for Transcribe + detection and for 「Detect」: not asserted — the spec gives none (Q-1); rows
  check the charge equals the number shown.
- Non-English default words (R-032): no per-language row — the spec rules that the engine decides for every language,
  so there is no expected list to check.
- Old (12/07) rules in the change log (Detect on open, 1 credit, 「N new clips · Detect」): drop — replaced on 12/15,
  not in the current spec.
- Detect / Remove all / Restore all failures (TC-029, TC-090, TC-091): park — need a failure fixture from RD
  (`needs: failure-fixture`).
- After upgrade (TC-099) and after expiry (TC-100): park — need a purchase or an expired subscription
  (`needs: purchase`, `needs: expired-plan`). No free route found: a plan cannot be changed without a purchase.
- Too few credits (TC-027, TC-028): kept, but Blocked (test-data) when no such account exists; credits are never spent
  on purpose to make one.
- Microphone (TC-081): a test-computer setting, not parked; Blocked only if the computer has none.

## Questions for PM
- Q-1 credit numbers (also RD) · Q-2 tentative earlier-clip wording · Q-5 「Edit Transcript」 name · Q-6 Agent triggers and
  reply · Q-7 total after a single Remove or Keep · Q-8 「No filler words left to remove.」 with unticked or kept words left
  · Q-9 custom word limits · Q-10 fade pass rule · Q-11 NEW tag lifetime · Q-12 leaving while restoring.

## Questions for RD
- Q-3 hand edits after 「Detect」 · Q-4 pasted clips from an earlier project. Also: a way to force the three failures.

## Questions for you
- None blocking. Review the fixture plan: the earlier-clip projects must be made before the build reaches demo.
