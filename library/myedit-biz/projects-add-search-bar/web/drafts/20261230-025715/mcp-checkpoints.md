# MCP checkpoints — myedit-biz/projects-add-search-bar (web)

Append-only audit (myedit-qa-knowledge format). Records only calls actually made.

## 2026-12-30 02:57 TST · Test Case creation · draft 20261230-025715
- Agent: Claude Code (spec-agent-v2), unattended draft. Product: MyEdit Biz. Connection: cl-knowledge-center-myedit-biz (read-only). Env: demo (https://business-demo.myedit.online); no build with the feature yet; no site run.
- Spec text: read before this session from the Knowledge Center (version 7582ca7), copied in by new-draft.ts.
- Calls: get_spec_change_log projects-add-search-bar.md (ok, 6 entries, newest 2026-12-22); list_questions specPath (ok, 0); list_questions id 9ef024eb36d1 and bbbd0b2f6cc0 (ok, both promoted); get_document of both questions (ok); get_document product-rules/derived-my-projects-page.md (ok); get_document tech-guides/feature-projects-add-search-bar.md (ok); search_knowledge 「Projects page search bar filter projects by name」 (ok, 8); search_knowledge 「Launcher small-screen mask below 1200 px text」 (ok, 8); list_specs ready_for_rd (ok: the spec listed, Alpha 2027-01-12, P1, RD daniel lin, Design in progress); list_ebugs scope all (refused by the session's permissions: not run).
- Returned project: MyEdit Biz on every reply.
- Result: R-001 – R-054 from the spec; code-derived and RD documents only as context (Q-5, Q-6, Q-13, Q-14, Q-15).
- Status: resolved for authoring. Unresolved: Q-1 – Q-16. Not checked: eBugs (list_ebugs not run), production, the Figma boards (not read in this run), the MyEdit S03 document (other connection).

## Next checkpoints (to record when they happen)
- Test Case review, before and after the run, before each eBug: fresh stage-specific searches (analysis.md standing input 7).
