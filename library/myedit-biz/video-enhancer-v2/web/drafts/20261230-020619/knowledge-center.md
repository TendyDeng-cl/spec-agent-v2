# Knowledge Center — Video Enhancer V2 (web), draft 20261230-020619

Connection: `cl-knowledge-center-myedit-biz` only (read-only). Every reply used below said 「📌 專案：MyEdit Biz（myedit-biz）」.
Calls and times: `mcp-checkpoints.md`.

## Spec and status
- `myedit-biz/features/video-enhancer-v2.md` — https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/video-enhancer-v2.md
  Status `ready_for_rd` (PM confirmed), PM Phoebe Chang, updated 2026-12-16, Alpha 2027-01-12, Priority P1, RD Barry Fang,
  Design 「設計中（UI Owner：Mini），待與 RD Tune」, target v2.1 (FCS 2027-01-28). **Authority: approved spec** (sets
  Expected Results). Version read: 3f17fcbcc04de953b76a984d1a41ff5cdb9baf8d (the spec file of this spec set).
- Change log (8 entries, newest 2026-12-16 17:32): all changes are already in the version read; nothing after it.
  Ready for RD since 2026-12-16 11:53; the Open Questions section was removed then (no pending question).
- Linked questions: #29f701c5bb02 (BytePlus 2× frame rate) and #5cf43cfd95fb (Trim Video shared hint), both closed
  without an answer; the spec settled both by following the MyEdit spec (change log 2026-12-16 11:45). No row rests on them.

## Shared rules read
| Source | Authority | What applies | Used in |
|---|---|---|---|
| `myedit-biz/features/launcher-creations-ui-revamp.md` (MB-478, ready_for_rd, v2.1) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-creations-ui-revamp.md | approved spec | Video Enhancer results are their own cards in Creations › Video with a Video Enhancer tag, no folder; e-mail links go to …/creations/video on All | R-013, R-080 (cited `[KC: launcher-creations-ui-revamp.md 4.1]`); Q-25 (both must be in the same build) |
| `myedit-biz/features/rounded-seconds-in-video-and-audio-results.md` (ready_for_rd, 1.12) | approved spec | Pre-generation credit text shows seconds rounded up, no tolerance | Agrees with R-068; no new requirement |
| `myedit-biz/product-rules/derived-video-trim-dialog.md` | code-derived, 「未經人確認」: **may not set an Expected Result** | Current Trim Video dialog: Cancel / Trim, times to 0.1 s, Esc does not close | Only used to word the rows' steps (Start Time / End Time typed to 0.1 s); no Expected Result rests on it |
| `myedit-biz/product-rules/derived-my-library.md` | code-derived: may not set an Expected Result | Completed long-task cards have Download | Used only as the route to read the result file in the combination rows |
| `myedit-biz/tech-guides/derived-video-enhancer.md` (updated 2026-12-28) | code-derived: may not set an Expected Result | An older, unrouted Video Enhancer exists in the Biz code (four check boxes, 1843 MB / 3 min / 1080p / H.264-only, per-checkbox action ids) | Conflicts with the spec's 「MyEdit Biz 沒有舊版 Video Enhancer」: Q-15; TC-008 and TC-012 check none of it remains |

## Not readable here
- The credit table the spec cites, `myedit/credit-actions/videoenhancev2.md`, is in the MyEdit project; this connection
  refuses it by design (another project's path). No price is invented: Q-1.
- `list_ebugs` was refused in this session (permission), so the agent-registered tickets were not listed; rule 3 recheck
  rows: none (a new feature with no build yet).

## Differences that go to PM
- Q-15 (spec vs code-derived page: the old Biz Video Enhancer).
- Nothing else in the Knowledge Center disagrees with the spec.
