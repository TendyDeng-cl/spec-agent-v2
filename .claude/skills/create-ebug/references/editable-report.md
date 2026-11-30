# Editable report input

## UI comparison image requirement

For UI bugs, follow [UI comparison image](ui-comparison-image.md): one combined
image with highlighted actual UI left, matching spec right, and a green highlight
on the corresponding spec element. Store it in the existing highlight group
with a readable Comparison_<feature>.png filename and the user's upload selection.
Keep required actual/spec sources, recordings and fixtures. Rebuild and re-review
the pair when a source/target changes. This overrides separate-image-only UI
examples, adds no schema/group, and does not change publication authority.


Run the renderer from the canonical workspace. Paths resolve relative to the input JSON. All attachments are embedded for offline review and ZIP export.

```json
{"schemaVersion":"ebug-review/v1","title":"eBug review","cases":[{"caseId":"ISSUE-001","sourceText":"Exact source issue","status":"draft","shortDescription":"MyEdit 5.9.0 - [AIAgent]AI Image Generator (Download): Download does not start","description":"Repro Steps:\n1. ...\n\nResult:\n...\n\nExpect Result:\n...\n\nNote:\n<GPT Reviewed>","target":{"product":"MyEdit","version":"5.9.0","buildNo":"","parentTR":"","owner":"","tags":"","severity":"Must Fix"},"attachments":[{"group":"actual","path":"Actual_UI.png","filename":"Actual_UI.png","upload":false}],"annotations":[{"x":20,"y":20,"width":100,"height":100,"label":"ISSUE"}]}]}
```

Use unique case IDs containing letters, digits, hyphens or underscores. Target fields may include productId, project, templateId, releaseLabel, creator, bugSource, bugBelong, previousBuild, priority, reproduce, language and source references. All are editable and exported. Template-specific severity values are preserved alongside the standard options.

Attachments require unique readable filenames, group and upload selection. The first actual image is the screenshot editor source. Other images remain unchanged ordered attachments. Originals remain in the ZIP. Replacement updates the first actual and generated highlight while retaining the original under originals/. Description/Suggestion is exact filing text; edit Note/Figma within it, without a second field automatically rewriting content.

Browser Save/Restore is convenience storage. JSON/ZIP is the authoritative handoff; Save edited HTML embeds the current state for offline reopening. Excluding a card records its ID in deletedCaseIds. Freeze reviewed.json and its ZIP assets before publication; use final attachment paths/order/upload flags rather than rebuilding the initial config.
