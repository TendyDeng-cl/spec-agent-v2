# MCP checkpoints — myedit/story-to-video-support-url-input (web)

Append-only.

## 2026-12-30 11:04 +0800 — analysis (new table draft 20261230-110337)
- Product / connection: MyEdit · `cl-knowledge-center-myedit` (read-only).
- Environment / build: https://demo.myedit.online; no build with this feature yet (RD just started), build not read.
- Calls and outcome:
  - `get_document myedit/features/story-to-video-support-url-input.md` → version af3415d, ready_for_rd, same text as the spec file; not live yet (planned 2027-01-28, v6.1).
  - `get_spec_change_log` (same path) → 1 entry, 2026-12-16 creation.
  - `search_knowledge "Story to Video URL input URL tag paste"` → only this spec's sections (plus unrelated WebCES pages).
  - `list_specs status=ready_for_rd` → this spec listed: Alpha 2027-01-12, P1, RD HenryYH Hsieh; Agent Skill: Story to Video listed with 1 unassigned question.
  - `get_document myedit/features/agent-skill-story-to-video.md` → original spec (flow, output, Desktop only).
  - `search_knowledge "Agent skill guide card collapsed Story to Video You'll get"` → Collapsible Skill Guide final copy (You’ll get sentence, skill order); derived menu page (code, unconfirmed).
  - `list_ebugs scope=all` → refused by the session's permission mode; not retried.
- Unresolved: the Agent's replies for errors and for other skills (AI RD); unsupported page types; extra credits for reading a URL; tag width and style (Figma not read); feature eBugs (list_ebugs refused). See requirements.md › Open questions.
