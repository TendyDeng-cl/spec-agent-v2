# Required MyEdit eBug format

Apply this format when reviewing or drafting MyEdit and MyEdit Biz eBugs. Check the actual title and Description/Suggestion, not only a local summary. Record description-format defects under R03 and title-format defects under R04; the R01–R10 record shape stays unchanged.

## Short Description

```text
MyEdit <Version> - [AIAgent]<featurename> (sub feature): description
MyEdit <Version> - [AIFound]<featurename> (sub feature): description
MyEdit <Version> - [Manual]<featurename> (sub feature): description
```

- Use the actual product name: `MyEdit Biz` for Business reports, never relabel them `MyEdit`.
- Choose exactly one provenance tag by how the bug was found: `[AIAgent]` for figma-runner or spec-runner bugs, `[AIFound]` for AI exploratory testing, `[Manual]` for bugs QA found during manual testing and filed manually. `/` means alternatives and is not filed literally. Use the supplied valid tag; when the origin is unclear, ask instead of guessing.
- Retain required owner, `[UI]`, and `[Side Effect]` tags after the hyphen, alongside the provenance tag, before the feature name. Those tags do not replace the product/version or feature.
- Name the affected subfeature in parentheses when there is one. Omit parentheses when no distinct subfeature applies; do not invent one. Keep a concrete failure description after `: `.
- Example: `MyEdit Biz 1.10.0 - [AIAgent][JT][UI] AI Video Generator (Select Model): Flux 3 description is truncated`.
- Do not use `[Agent Filed]` for a new title. During review, flag a missing/invalid provenance tag or the old product-hyphen-version order rather than silently changing the source.

## Description/Suggestion

Use these four exact headings, in this order, each on its own line, with nonempty content and a blank line between sections:

```text
Repro Steps:
1. Open the specified page.
2. Select Model > Flux 3 > Audio On.
3. Enter the recorded prompt > Generate > Download.

Result:
Describe the observed result and supporting measurements.

Expect Result:
Describe the required behavior and retain any unresolved acceptance limit.

Note:
Build: Record the actual build and any collection-time limitation.
Environment: Preserve captured environment values when applicable.
Record relevant source links, comparison results, actual Reproduce probability,
fixtures, evidence filenames, and limitations here.
```

- Number the actions consecutively from `1.`. Use as many steps as the actual path needs; three is an example, not a minimum. `>` expresses a real UI navigation/action sequence; it is optional when no such sequence exists.
- Require `Result:` and `Expect Result:`; `Actual:`, `Expected:`, `Issue:`, and an unnumbered `Steps:` paragraph do not substitute for them.
- Start with `Repro Steps:`. Put Build and the required Evidence Suite Environment block inside `Note:`, with Environment immediately after Build. Do not lose or invent any values when moving them.
- Keep prompts/settings/fixtures needed for execution in the numbered steps or refer explicitly to their exact Note entry or attached file. Put observations in Result and requirements in Expect Result; keep historical and current observations distinguishable.
- Keep PM spec/Figma links in Note under the existing R09 applicability rules. Formatting does not waive any other review rule or make an unresolved measurement a confirmed defect.
- Preserve the system hyperlink exception for `>` text after a URL. Judge the authored actions, not hyperlink rendering.

## Reviewed-final and existing-report handling

Check this format before producing the editable review handoff. A malformed returned final requires a corrected final or an explicit user exception; do not rewrite frozen text silently. A review request alone does not authorize editing existing eBugs. An explicit request to reformat existing reports authorizes that maintenance; preserve facts, uncertainty, attachments, identity, links, and workflow state unless separately instructed.
