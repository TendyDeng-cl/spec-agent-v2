# Knowledge Center — myedit-biz/photo-editor-v2-photo-edit-by-chat (web), draft 20261230-025715

Standing input 7 (analysis.md, product profile). Each source is marked by its authority: only an approved spec or a
person's decision sets an expected result; code-derived documents (「未經人確認」) and search summaries are context and
point at what the spec leaves unsaid (Open questions), never a row's only basis.
Connection: cl-knowledge-center-myedit-biz only, read-only; every reply said 「📌 專案：MyEdit Biz（myedit-biz）」.

| Source | Authority | Used for |
|---|---|---|
| [features/photo-editor-v2-photo-edit-by-chat.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/photo-editor-v2-photo-edit-by-chat.md) | PM spec, `ready_for_rd` (「PM 已確認，RD 可開工」), updated 2026-12-29 (Erin Chiu), Jira MB-513, version f6b7034; Design pending (Mini); KC search lists it as planned for v2.1 on 2027-01-28 | the spec file; R-001 – R-071 |
| Spec change log (get_spec_change_log, 3 entries) | record of PM edits | 2026-12-11 created from MyEdit's live tool and set ready_for_rd; 2026-12-29 default model → Nano Banana 3, menu synced with MyEdit's latest (20 models), limits for Seedream 5 Pro (600) and FLUX 3.1 Image (2500) |
| [question #ceddb545a537](https://rdccwebengine.clt.gocyberlink.com/questions/ceddb545a537) (list_questions specPath: 1) | answered by PM (Erin Chiu, 2026-12-29), promoted into the spec | R-059 – R-063 (menu, default, limits) |
| [product-rules/derived-photo-editor-ai-tools.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-photo-editor-ai-tools.md) | code-derived (Kevin Yang, 2026-12-29, unconfirmed) | context: other AI Tools' Done / Discard / Show Original (same as the spec, R-048 – R-055); a background image's AI Tools list has only AI Replace and AI Removal, so 「after AI Extender」 cannot hold there (Q-3); AI Replace's inappropriate-result cover (same as the spec, R-058) |
| [product-rules/derived-cloud-storage.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-cloud-storage.md) (search) | code-derived | the current 「almost full / full」 prompts before AI generation, with 「Generate Anyway」 (Q-10, TC-045 Notes); not used as an expected result |
| [features/launcher-creations-ui-revamp.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/features/launcher-creations-ui-revamp.md) (search) | PM spec, ready_for_rd, planned for v2.1 (2027-01-28) | renames My Generated Assets to 「Creations」 in the same release: Q-11 |
| [tech-guides/derived-iris-agent-host.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/tech-guides/derived-iris-agent-host.md) (search) | code-derived | the Agent's Photo Edit by Chat results already have their own My Library folder (context for R-057); no price numbers (Q-5) |
| [product-rules/derived-subscription-plans.md](https://rdccwebengine.clt.gocyberlink.com/doc/myedit-biz/product-rules/derived-subscription-plans.md) (search) | code-derived | Biz plans are Free and Pro; Photo Editor is 「Limited」 for Free (context for TC-046) |
| myedit/product-rules/derived-photo-edit-by-chat-conversation-flow.md, myedit/product-rules/derived-edit-by-text-model-constraints.md | cited by the spec as its MyEdit reference | not readable on the MyEdit Biz connection (get_document: outside this project's folder): Q-1 |
| list_ebugs (all, open) | agent-registered tickets only | not called: the tool was refused by this session's permissions (no ticket data; not proof of none) |
