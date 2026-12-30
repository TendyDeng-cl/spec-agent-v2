# Knowledge Center — myedit/agent-skill-creative-cover (web), draft 20261230-111612

Connection: cl-knowledge-center-myedit (read-only use). Every reply checked: 「📌 專案：MyEdit（myedit）」.
Standing input 7 (product profile). Authority: an approved spec or an answered question may set an Expected Result;
a `derived-` document (written from code or the site by the schedule, 未經人確認) may not.

## The feature's spec
- `myedit/features/agent-skill-creative-cover.md` — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/agent-skill-creative-cover.md
  - Version 9f6189d15f8e3e71cc1978b2023bd8a3d664e67e; spec_status ready_for_rd (「PM 已確認，RD 可開工」, set 2026-12-29 14:50);
    not live, planned 2027-01-28 with v6.1. Authority: approved spec → sets Expected Results.
  - Change log (get_spec_change_log, 6 entries, all 2026-12-29 by Christine Lin): first version 13:56; language default
    rules, language reuse for a second video, auto-use without selecting the skill, newest-cover revisions and
    another frame, user title used as given, H.265 sent to RD at 14:05; guide card steps text 14:11; dropdown
    description shortened to 「Create a cover from your video.」 14:16; ready_for_rd 14:50. The spec text read is the
    newest (after all six changes).
  - Linked questions: list_questions by spec path returned 0 visible; the spec lists one pending RD question
    #325cace18140 (H.265 auto-convert), not visible to this account → Q-1.

## Shared rules the spec names (approved specs, used as rules)
- `myedit/features/agent-skill-ux-improvement.md` (ready_for_rd, 2026-12-23) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/agent-skill-ux-improvement.md
  - Skills bubble shows once; later new skills do not bring it back (they use the NEW badge in the dropdown) → R-005.
  - Placeholder: replaces the default 「Describe what you would like to create, or upload images, videos, or audio files to get started.」;
    switching skill shows that skill's; removing the skill or leaving Auto restores the default; disappears when the
    user starts typing → R-008, R-009.
- `myedit/features/agent-skill-collapsible-skill-guide.md` (ready_for_rd, 2026-12-15; #c359f30eae7d, #4441e5df6559, #33eab047108e answered) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/agent-skill-collapsible-skill-guide.md
  - Card under the input on Home and Agent; Hide collapses to one line 「You’ll get:」 + result line + tags + Show
    example; whole collapsed card expands on click; remembered choice per account shared by all skills; every send
    collapses it without changing the remembered choice; chat-room card floats above the input and never covers the
    latest Agent message; ✕ on the skill removes the card; switching skill switches the card → R-010, R-015 – R-020, R-073.
  - First card tag written as an action (e.g. 「Upload 3–6 photos」) and result tags only for confirmed content; the
    Creative Cover spec gives 「1 video · …」 → Q-5. Example video autoplay is overridden by Creative Cover's still
    example image (the feature spec is newer and specific) → R-014.
- `myedit/features/launcher-creations-ui-revamp.md` (ready_for_rd, 2026-12-22, not live, v6.1) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/launcher-creations-ui-revamp.md
  - Agent creations are named from the first attached file: {source}_{YYMMDD}_{HHMM} (send time), no file → the tool
    name the Agent used → R-050, Q-7.
  - In-progress cards are listed first in Creations; failed Agent-skill cards show 「Failed」 and retry in the Agent →
    differs from the Creative Cover rule "failure: not saved to Creations" → Q-8.
  - Creations URL …/cloud/creations/image (All) → R-052 (path quoted from this spec).

## Search results used as context only (not Expected Results)
- search_knowledge 「Agent Skill Creative Cover 影片封面 標題語言 Skills 下拉」: only the feature spec and engine docs
  (WebCES / Editing Service title rendering, not relevant to expected results).
- search_knowledge on Agent credits, processing and preview: `myedit/product-rules/derived-agent-in-chat-tools.md`
  (code-derived, 未經人確認): preview popup has Open in Editor (image → Photo Editor in a new tab) and Download; download
  name 「myedit_<月日時分秒>.<副檔名>」; image generating card counts down from 1 minute. Not used as Expected Results:
  the download name is Q-7, the editor that opens is recorded in TC-045.
- search_knowledge on Skills dropdown: `myedit/features/agent-skills-add-view-tutorial-examples-link-to-the-skill-guide.md`
  (ready_for_rd, v6.1) lists Creative Cover's SEO page as 「待補 / 網址待確認」 → Not added (no URL to test).
  `derived-agent-skills-menu.md` (code-derived): dropdown preview images are still until hovered → context only.
- search_knowledge on Agent attachment limits: `myedit/product-rules/derived-agent-attachment-limits.md`
  (code-derived): the Agent input takes MP4 and MOV up to 4 GB, so a 257 MB MP4 reaches the Send step as the spec
  requires; other containers (e.g. WebM) are refused by the input's own dialog, so the "other unsupported format"
  row uses an MP4/MOV container with an unsupported codec. The input also has resolution, aspect-ratio and duration
  ranges for videos (values not stated there) → Q-11.

## Not available in this run
- list_ebugs: refused by the session's permissions (not run); no ticket rows can be added (rule 3). Re-check before
  the first run.
- The RD Google Slides "Creative Cover Kickoff 1222": no connector in this run → Q-12.
