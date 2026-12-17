---
name: myedit-qa-knowledge
description: Ground MyEdit and MyEdit Biz QA in the matching knowledge MCP during contract and Test Case authoring/review, observed web UI validation, before and after an Evidence Suite Run or standalone Evidence Run, and before eBug creation. Use also for unresolved product questions in those workflows.
---

# MyEdit QA Knowledge

Apply this companion skill automatically to MyEdit or MyEdit Biz QA. The existing authoring, model, collection, review, and guidance skills retain ownership of their artifacts and gates. Other products continue through their existing workflows.

## Route and preflight

1. Determine product from the user's instructions, active agent assignment, feature/source identity, and existing route configuration. Treat `MyEdit Business` as `MyEdit Biz` (`myedit-biz`); MyEdit is `myedit`. Resolve conflicting assignments before selecting a connection. Do not change a feature's `product` membership to manufacture a route.
2. Determine target origin, environment, build/version, account alias/plan, and relevant model/options from the authorized task and existing configuration. Keep unknown values explicit. Use established suite routing rather than inventing a URL. Inspect configuration without exposing credentials.
3. Discover the runtime's existing tools and their current definitions. Use the designated connection, with the explicit inherited-behavior exception below:

   | Product | Existing search tool | Existing document tool |
   | --- | --- | --- |
   | MyEdit | `mcp__cl_knowledge_center_myedit__search_knowledge` | `mcp__cl_knowledge_center_myedit__get_document` |
   | MyEdit Biz | `mcp__cl_knowledge_center_myedit_biz__search_knowledge` | `mcp__cl_knowledge_center_myedit_biz__get_document` |

   Tool names may be normalized differently by another client: match its discovered connection and schema, not a guessed endpoint. Search takes `{query: string}`; get_document takes `{path: string}`. Read the live tool instructions before calling; fetch a server skill through its `get_skill` only when its described workflow applies.
4. Use the first required stage search to verify access on the selected connection. For initial capability orientation outside a suite, search `MyEdit MCP 功能與知識庫索引` or `MyEdit Biz MCP 功能與知識庫索引`. Verify the response's `📌 專案` matches the intended product. On mismatch, discard the result as support. Outside a suite, correct routing and repeat. Within a suite, record the mismatch and keep the two-search limit. Never search both products to resolve an ambiguous assignment.
5. Record tool availability, authentication/access outcome, returned project, source applicability, and remaining prerequisites in the checkpoint log below. A successful search verifies access, not the target website's environment, build, account, UI, or all requirements. Empty results, inaccessible sources, and unsupported checks remain unresolved.

Revalidate checkpoint applicability when agent, product, environment, build, account, connection, or session changes. Within a suite, record invalidated context and defer dependent work if the opening result no longer applies. An agent responsible for an MCP checkpoint must use its own connection. Suite workers use the controller's recorded context for their assigned work. Reuse configured remote access; never copy tokens into skills, prompts, logs, or repository files. If unavailable, report the missing connection/access and defer dependent cases while continuing independent work.

## Mandatory checkpoints

### Biz behavior inherited from MyEdit Agent

During an Evidence Suite Run, record unresolved MyEdit Biz inheritance questions and the Biz source that refers to MyEdit Agent. Defer the MyEdit lookup and any resulting expectation decision to separate follow-up work outside the suite. Apply the steps below only outside a suite.

When a MyEdit Biz source explicitly says the behavior under review follows
MyEdit Agent (for example, generation animations and text), follow that reference
before concluding that the expectation agrees, conflicts, or is undocumented.
This is a scoped cross-product lookup, not ambiguous product routing: the task
remains MyEdit Biz. It also applies to standalone behavior questions and eBug
expectation checks, not only Evidence workflows.

1. Read the applicable Biz source and identify the exact inherited behavior.
2. Discover and preflight the MyEdit connection separately. Make a fresh
   `search_knowledge` call for that shared behavior, verify `📌 專案: MyEdit`
   (allowing the response's punctuation/format), and read the relevant full
   document when needed to establish conditions, revision, and source authority.
3. Compare the inherited rule with the proposed expectation and any explicit
   Biz-specific exceptions. Do not import unrelated MyEdit rules, limits, or
   release scope. Distinguish code-derived documentation from approved specs
   and human decisions; unresolved source conflicts still require clarification.
4. Record both product connections, the Biz inheritance statement and source,
   the MyEdit rule and source/revision, applicability, and the resulting
   comparison in `mcp-checkpoints.md`. Identify the knowledge bases used in the
   answer and cite both sources so the inheritance is traceable.

If the MyEdit connection is unavailable or the inherited rule cannot be found,
report that specific gap as unresolved. A Biz-only search is not sufficient to
declare an inherited rule undocumented. For eBug creation, apply the existing
expectation gate to the completed comparison; a conflicting expectation still
requires the user's explicit informed override before remote creation.

At every applicable checkpoint below, make a fresh, stage-specific search on the selected MCP. For an Evidence Suite Run, the controller owns two checkpoints, one at each suite boundary, with at most one `search_knowledge` invocation per checkpoint on the selected product connection. Log unavailable access, errors, empty results, or a project mismatch at the affected boundary and leave dependent questions unresolved. A suite checkpoint never triggers another search to retry, correct routing, or resolve inheritance. Use applicable full documents from the selected product when needed. The opening search also verifies MCP access and supplies Knowledge Center context for pre-test validation. Read relevant full documents with get_document when excerpts cannot establish scope, conditions, revision, or a disputed rule. Earlier results can provide context but do not replace that stage's call. Log failed attempts honestly; never label an unperformed stage checked.

| Checkpoint | Required validation and owner |
| --- | --- |
| eBug creation | `create-ebug` (including alternate creation routes): freshly check the proposed Expect Result against applicable Knowledge Center behavior before drafting; enforce the [expectation gate](../create-ebug/SKILL.md#knowledge-center-expectation-gate), record any explicit informed user override, and recheck final scope before submission. A filing request alone does not override a discrepancy. |
| Contract creation | `create-update-spec`: check requirements, scope, supported behavior, constraints, legacy rules, and assumptions before defining contracts. |
| Contract review | Authoring workflow: recheck the draft against sources for inconsistencies, omitted requirements, unsupported assumptions, and unresolved questions before finalizing the catalog. |
| Test Case creation | `create-update-spec`: check prerequisites, steps, inputs, expected results, and their contract provenance before finalizing cases. |
| Test Case review | `test-case-reviewer`: check coverage, traceability, expected results, edge cases, and assumptions. For semantic review or repair during a suite, reuse the opening result and pass unresolved questions to the controller. Resolve `revise` before dispatch. |
| Pre-test validation | `build-observed-web-ui-model`: build or refresh relevant observed screens, controls, states, and behaviors in the actual target browser; reconcile with MCP sources, contracts, and planned cases before collection. When validation is part of a suite or standalone run preflight, reuse the opening checkpoint results for this stage. |
| Before an Evidence Suite Run | Suite controller: record the run start time, run the [spec-change check](#suite-spec-change-check) for changes since each spec's last sync, then, if the product route and tool are available, search once for the suite's planned behavior, prerequisites, and known uncertainties. Pass the result and checkpoint-log location to preflight and Test Case workers. |
| After an Evidence Suite Run | Suite controller: after all Test Case work and retries are terminal, record the run end time, run the [spec-change check](#suite-spec-change-check) for changes between the run start and end times, then, if the product route and tool are available, search once using the summarized outcomes and unresolved discrepancies, including blocked or partial outcomes. Record both results before dispatching the final report. |
| Before a standalone Evidence Run | Collector: search for the run's prerequisites and planned actions. Recheck product, target, build, account, input revisions, and model freshness. |
| After a standalone Evidence Run | Collector: after persisting artifacts, including blocked or partial outcomes, search for the observed outcome or discrepancy. If the collector terminated first, the reviewer performs and records the search as delayed recovery. |

The two suite checkpoints cover primary, supplement, and replacement attempts, per-case review, and recovery. Workers use the opening result, record new Knowledge Center questions in terminal summaries for the closing search, and follow the existing guidance workflow for material uncertainty. Defer affected cases when a prerequisite remains unresolved and continue independent work. A failed or empty suite search is logged at that boundary and does not trigger per-case searches. Knowledge Center questions that need a separate product connection remain unresolved for follow-up.

The controller uses worker terminal summaries and enforces the existing single-worker lifecycle. The preflight worker performs observed-model exploration before collection. Standalone collectors perform their own pre-test validation. A missing model, browser capability, or required setup remains an unresolved prerequisite.

Preserve the observed-model skill's observation-first method: during exploration use sources only to scope the area, fixtures, and authorized actions; compare expected values during reconciliation. Record actual screenshots and actions using that skill's format and renderer. Refresh the relevant observations when target/build/session changes or intervening actions invalidate them. Record what could not be observed. Model candidates still require human decisions through `resolve-candidate-contracts` before promotion.

## Decide expectations and handle uncertainty

- Keep normative sources, historical context, observations, and unresolved decisions distinct. A current applicable approved specification or explicit traceable human decision supports an expectation. An MCP summary, clean search result, or present UI behavior alone does not establish one. Preserve source links, applicable dates/status, environment, and conditions. Respect the live MCP instructions for draft Spec warnings and meeting/spec conflicts.
- Omission from a newer spec establishes neither removal nor continued applicability. Search the older rule, current shared rule, and superseding decisions. If applicability remains unclear, record a focused question; do not silently retain or retire behavior. Distinguish an explicitly forbidden outcome from an unspecified outcome.
- Preserve established contracts under the existing partial-update policy while investigating omissions; omission alone does not retire them. Explicitly log retained rules and their provenance. Defer execution only where a material applicability question remains; do not turn every unchanged legacy rule into a new approval gate.
- For credits, establish amount/unit, action/model/options, plan/account, environment, effective date, and success/failure/refund conditions relevant to the case. Stage data cannot establish production charges. Unknown dimensions stay unresolved; a search grants no additional authorization to spend credits or mutate external systems.
- Source expected behavior into feature contracts through the existing authoring process and retain supported provenance. Local Product Knowledge remains contextual: load it through the established loader, report conflicts, and emit `knowledge_suggestions[]` where appropriate. Never write product knowledge on the agent's initiative or add unsupported fields to workflow YAML.
- Before asking the user about an uncertain workflow requirement, behavior, or result, use the applicable MCP checkpoint, inspect relevant documents and configuration, and investigate available evidence. Within a suite, carry newly discovered questions to the controller for its closing search. Determine whether the result answers the actual question; `no issues` is not proof of completeness. Continue autonomously when the applicable sources settle it.
- If ambiguity or conflict still affects expected behavior, scope, method, prerequisites, or verdict, use `testing-guidance-controller` to record it and defer the complete affected Test Case. Continue unaffected work. Explain what was checked, findings, remaining uncertainty, and the specific decision needed. For product routing ambiguity, use the available choice tool with MyEdit and MyEdit Biz options before any product search.
- After a run, preserve its reviewed contract/Test Case baseline and recorded Evidence. Investigate disagreements and route corrections through authoring, review, and an authorized new run; never alter recorded observations or retrofit expectations to produce a pass. MCP output is context, not evidence that a UI action ran. Collection remains distinct from the review verdict.
- Reading/searching is automatic within the QA task. Remote questions, notifications, answers, and knowledge writes follow their tools' explicit authorization/confirmation and permission requirements; this skill does not authorize sending them. Report unavailable writer permissions without attempting a write known to be forbidden.

### Suite checkpoint resume

Assign the suite a stable identity and log path before the opening checkpoint. Reuse both on resume. At each boundary, the sole suite controller reads the existing `mcp-checkpoints.md` before deciding whether to invoke the tool.

1. If that boundary has a recorded outcome, reuse it. If it has an attempt marker without an outcome, append an interrupted/unknown outcome and leave dependent questions unresolved. The marker consumes the boundary even if the call was never dispatched.
2. If the product route is unresolved or the matching search tool is unavailable, append a terminal unattempted/unavailable outcome with the reason. Any needed lookup belongs to follow-up work once that boundary is closed.
3. Otherwise, append an attempt marker to the log containing the suite identity, boundary (opening or closing), timestamp, selected product, and intended query. Flush the write to disk and confirm it succeeded before invoking `search_knowledge`. If that cannot be confirmed, stop checkpoint dispatch and record or report the logging blocker.
4. Invoke the selected search tool once and append its outcome. A failed call, empty result, or mismatched project consumes the boundary. Keep any extra MyEdit Biz inheritance lookup in separate follow-up work.

The spec-change check below is read-only and repeatable, so a resumed boundary may run it again; it never consumes or replaces the boundary's one search.

### Suite spec-change check

The two suite checkpoints also detect whether a PM changed, in the Knowledge Center, a spec that the suite's Test Cases and contracts were built from. The suite records the changes and runs as planned; updating contracts or Test Cases stays human-reviewed follow-up work.

1. Before the opening boundary's first call, append the run start time (Taiwan time, UTC+8) to `mcp-checkpoints.md` and flush it. On resume, reuse the recorded start time; never record a new one. Record the run end time the same way before the closing boundary's first call.
2. Run `node --import tsx .codex/skills/evidence-suite-controller/scripts/resolve-kc-spec-sources.ts --spec-source <resolved_spec_source> <test_case_yaml...>` once per distinct resolved Spec Source at the opening boundary, with that job group's Test Cases, and keep its output in the log. It lists, per feature, each Knowledge Center `features/` spec path, its product, and `synced_on`, the newest snapshot's retrieval date. A feature without such a snapshot is reported as skipped with the reason; do not search for its spec. When `synced_on` is null, the sync date is unknown: report the spec's newest entries as unverified.
3. For each distinct Knowledge Center path across all groups, call `get_spec_change_log` once, merging the Test Case ids and features that list it; when groups give different `synced_on` dates, use the earliest. Call it with `limit: 20` on the connection matching its `product`, even when that is the other product's connection; these read-only calls are not the deferred inheritance lookups. When all 20 returned entries fall inside the window, call once more with `limit: 100`; if the oldest of those is still inside the window, log the result as truncated. Do not read snapshot files or the full spec.
4. Opening: keep entries dated after `synced_on`, up to the recorded run start time. List entries dated on `synced_on` itself separately as possibly already synced. Closing: keep entries dated from the recorded run start time to the run end time. Change-log times are Taiwan time (UTC+8); compare them with run times in that zone.
5. Append, per spec, the window checked and each kept entry (time, author, what changed) to `mcp-checkpoints.md`, or `no changes`. A failed call is logged as `unchecked` for that spec and does not stop the suite.
6. Include every kept entry in the final summary with the feature and Test Case ids it may affect, and say that those contracts and Test Cases may need a human-reviewed update before they are trusted. Never edit specs, contracts, or Test Cases from this check.

## Checkpoint record and handoff

Keep an append-only Markdown audit alongside authoring/review output as `mcp-checkpoints.md`; use one per feature task, one shared log per suite, or one per standalone Evidence Run. Include their paths in worker prompts and terminal summaries. When a reviewer has a read-only run, write the recovery note beside its review output and link the run. This is a companion audit, not a new Evidence, Test Case, model, or verdict schema, and is never Claim Evidence.

For each preflight, checkpoint, invalidation, or recovery, record:

- timestamp with timezone, stage, responsible agent/session, product and connection;
- environment/origin/build and account alias/plan (unknown explicitly), feature, contract/Claim IDs, exact input revisions/digests, and run/attempt identity when applicable;
- actual tool/query, success/error/no-results, returned project, relevant result excerpts and source links/revision or retrieval date;
- question checked, applicability, discrepancies, checks MCP cannot substantiate, unresolved prerequisites, and action/owner or follow-up reference;
- status in plain words: resolved, unresolved, blocked, or not applicable with reason. Separate verified MCP access from unverified UI/build/setup. Do not record credential values or raw authentication failures containing secrets.

Reuse existing guidance/open-question artifacts for decisions according to their owning skill; link them from this log without changing their schemas. Logs must distinguish instructions installed, MCP calls actually made, model observations collected, and QA runs actually executed. A log path alone proves none of these occurred.

## Portability and verification

Distribute this skill plus the linked workflow skills and repository instructions. Each machine supplies its own established MCP configuration, access, and browser capabilities. Verify MyEdit and MyEdit Biz independently using separate preflights when testing both connections or resolving explicit inherited behavior; keep their product rules separate except for the traced inheritance above.

Before completing an integration change, validate skill frontmatter and local links, and walk through routing, access failure, ambiguous product, stage/production mismatch, legacy omission, observed/expected conflict, and suite checkpoints covering primary, supplement, and replacement attempts, plus standalone run checkpoints. Report remaining capability gaps and distinguish static instruction validation from live workflow execution.
