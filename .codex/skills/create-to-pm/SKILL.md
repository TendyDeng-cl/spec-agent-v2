---
name: create-to-pm
description: Publish an RD-originated local Markdown issue directly to CyberLink eBug, use an [RD Filed] Short Description, preserve the RD source text, use source-image-only uploads for non-UI issues and a combined actual/spec comparison for UI bugs, change BugBelong to PM after creation, and record the resulting eBug code in the source issue list. Use when the user says "create to pm", asks to file an RD issue to PM, or wants an eBug created and routed to PM without a separate draft; UI comparison evidence remains required.
---

# Create to PM

Publish one RD issue at a time through the user's logged-in Chrome session, route it to PM, and record its eBug code in the source Markdown.

## UI evidence exception

For UI bugs, [the UI comparison contract](../create-ebug/references/ui-comparison-image.md)
overrides source-image-only/no-highlight rules below: highlighted actual UI left,
matching Figma/spec right, green highlight on the corresponding spec element,
together in one image. Preserve RD source text and routing. Obtain missing
capture/design evidence or explicit user direction rather than inventing it.
Non-UI issues keep their existing attachment rules.

## Required instructions

Before operating:

1. Read `../create-ebug/SKILL.md` and its required eBug creation SOP for the current field map and success signals.
2. Read and use `chrome:control-chrome` for all eBug UI interaction.
3. Obtain the current `ebugTarget` values from the user, task context, or visible Product/Project selectors. Do not assume version or build values from this skill.

The rules below override conflicting `create-ebug` defaults except the required UI comparison image above and the [Knowledge Center expectation gate](../create-ebug/SKILL.md#knowledge-center-expectation-gate). For MyEdit/MyEdit Biz, direct publication and preserved RD source text do not bypass that gate; obtain an informed user override for a conflicting expectation before creation.

## Workflow

1. Read the source issue Markdown and its parent issue list.
2. Use the issue heading as the bug-specific title. Use the exact text under `## 原文` as Description/Suggestion; do not rewrite, expand, translate, or add acceptance criteria.
3. Build Short Description as:

   `${product} - ${version} [RD Filed] ${featureName} : ${issueTitle}`

   Never use `[Agent Filed]` in this workflow.
4. Do not create a local eBug draft, manifest, prepared-materials directory, or `published-ebug.md` unless the user separately requests one.
5. Handle attachments as follows:

   - For a non-UI issue with no source image, publish with no attachment.
   - For non-UI issues, upload only the relevant source images, once each.
   - Do not require or manufacture `spec`, `actual`, and `highlight` groups.
   - For non-UI issues, do not generate a highlight copy unless the user asks for annotation.
   - Keep every uploaded file within the eBug per-file limit and use a human-readable filename when a rename is needed.

6. Open the eBug form in Chrome and use the target-dependent values plus these fixed values:

   - Bug Source: `RD`
   - Bug belongs to: `RD` during initial creation
   - Reproduce probability: `1 out of 1 times`
   - Previous build: `Unknown`
   - Severity: `Must Fix`
   - Priority(RD): `N/A`

7. Verify the live Short Description begins with `[RD Filed]` and Description/Suggestion exactly matches `## 原文`.
8. Create the eBug directly. This is an external side effect; proceed only when the user has explicitly asked to publish or create it. Do not stop at a draft checkpoint in this workflow.
9. Confirm the detail page exposes a BugCode and shows `NewCreated - RD`.
10. On the created detail page:

    - Click `Edit BugBelong`.
    - Set `Bug Belongs to` to `PM`.
    - Click `Save`.
    - Confirm the detail page shows `Bug belongs to: PM` and Status Log contains `NewCreated - PM`.

11. Track the eBug code in the source issue Markdown, not in a separate create-ebug record:

    ```markdown
    eBug: [<BugCode>](https://ecl.cyberlink.com/Ebug/eBugHandle/HandleMainEbug2.asp?BugCode=<BugCode>)
    Bug belongs to: PM
    eBug status: NewCreated - PM
    ```

    Append a dated comment recording that the eBug was published and BugBelong changed from RD to PM. Add the same eBug link and status beside the issue in the parent issue list.
12. Keep the updated eBug detail tab open as a deliverable and report the BugCode, PM routing, and tracking-file links.

## Guardrails

- Create and verify one eBug before moving to the next issue.
- Never create a second eBug for an issue that already records an eBug code unless the user explicitly requests a duplicate.
- If creation succeeds but BugCode cannot be read, stop before creating the next issue and report the uncertain result.
- If changing BugBelong fails, leave the created eBug open for handoff and do not claim it is routed to PM.
- Do not change Owner, Main Handler, comments, tags, or other workflow fields.
- Do not commit local tracking changes unless the user asks.
