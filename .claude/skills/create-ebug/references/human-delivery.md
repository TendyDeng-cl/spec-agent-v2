# New QA report text and attachment delivery

Use this presentation for new or materially revised create-ebug QA drafts, following the Summary-first layout and Evidence HTML / For AI separation in ebug-creator v1.16.2. This does not adopt its title tags, Severity policy, batch schema, content-approval receipts, browser routing or source-routing rules. Keep the existing create-ebug publication workflow. RD-original transfers belong to create-to-pm and retain their source text.

## Description

Generate these sections in order from `humanDelivery`:

1. `Summary:` — two short lines, `實際：` and `預期：`. State a known reproduction-critical condition here or in Preconditions.
2. `Preconditions:` — necessary starting state, exact fixture names and relevant settings.
3. `Repro Steps:` — numbered, observed actions in order. Quote named controls, menu items and files with ASCII double quotes. Do not shorten away a trigger.
4. `Result:` — concise English observation and its Traditional Chinese summary.
5. `Expect Result:` — source-supported English expectation and its Traditional Chinese summary.
6. `Environment:` — product, full tested build, TR context when applicable, and captured platform details. Preserve all available suite-environment values and material identity differences.
7. `Reproducibility / Scope:` — observed N/M and tested scope. If unmeasured, say so; never invent 1/1 or imply another build was tested. Put detailed limitations and diagnostics in For AI Markdown.
8. `Attachments:` — Evidence HTML, the For AI file downloadable inside it, and every separately uploaded input/recording/diagnostic/Spec-source file.

The generated text ends with `<Codex Reviewed>`. Summary is for a Traditional Chinese review audience; other prose is English, except the separate Result/Expect Result summaries and verbatim UI/source text. Use plain language; internal Test Case/Claim IDs and repo paths belong in the Markdown provenance, not the remote description.

`humanDelivery.environment` must contain visible information. Preserve meaningful formatting and CRLF bytes; invisible-only content is not environment information. If data cannot be obtained from existing sources, state what is known and why relevant values are unavailable. Do not start a product test to fill a report field. For unchanged approved/historical drafts keep their exact content; this is a new-output format, not a migration.

## Direct files and embedded members

| Role | Delivery |
| --- | --- |
| `[Evidence] <slug>-Evidence.html` | Direct upload. Self-contained comparison page, desktop side-by-side / narrow stacked layout, image zoom and For AI download. |
| `[For AI] <slug>-Reproduction.md` | Generated locally and fully embedded in HTML as a downloadable file. Includes the exact Description, complete observed reproduction, technical notes, evidence hashes/provenance and optional verificationContract. Do not upload twice. |
| `[Result] *.png` | Marked actual result, embedded in HTML. Inspect every red box and label; full unmarked actual originals remain under expanded/actual locally. |
| `[Expected] *`, `[Spec] *` images | Embedded in HTML with captions. Expected images need a cited accepted basis; never generate a replacement product/Spec screenshot. |
| `[Spec] *.txt` | When no Spec image exists, show the source text in HTML and upload its TXT separately. Source PDFs and other non-image references also remain direct uploads. |
| `[Source] *` | Exact project/media/fixture bytes, separately uploaded. HTML cannot replace a required starting file. |
| `[Recording] *` | Existing original recording, separately uploaded. No implicit recording, trimming or transcoding. |
| `[RD Log] *` | Existing reproduction-matched log/dump/Iris package, separately uploaded. Report missing diagnostics honestly; this format does not initiate collection or introduce a new diagnostics filing gate. |

The semantic groups remain `spec`, `actual`, `highlight`, `fixture`, with optional `expected`, `diagnostic`, `recording`. Display labels do not replace evidence provenance. The helper requires spec/actual/highlight as before, and each actual screenshot needs grounded `boxes` to generate its marked result. New filenames default to these roles; give explicit readable filenames when necessary.

Do not ZIP screenshots, HTML or Markdown. A Source ZIP is permitted when reproduction needs a project/media directory structure. Preserve original names, relative paths and every byte, including zero-byte inputs; inspect its member list and compare extracted members with the input SHA256 inventory. Put that inventory and extraction instructions in `detailedReproduction`/`technicalNotes`; list every contained reproduction input. The helper stages an existing ZIP byte-for-byte as a fixture and does not create it or certify its members. Source ZIPs, diagnostics and recordings are never hidden inside the Evidence HTML. The 5 MiB per-direct-file check still applies; this change does not import v1.16.2's Source 100 MB policy or establish an IF3 server limit.

## Material configuration

Start from [human-delivery.config.sample.json](../examples/human-delivery.config.sample.json):

```text
node .codex/skills/create-ebug/scripts/prepare-ebug-materials.ts config.json
```

- Set `deliveryFormat: "html-v1"`, `ebugTarget`, `featureName`, the existing `[Agent Filed]` Short Description, `humanDelivery` and the evidence arrays. Do not supply `description`: the generator builds it from the same fields used by HTML and Markdown.
- `humanDelivery`: `summary: {actual, expected}`, nonempty `preconditions` and `steps` arrays, `result`, `expectResult`, `environment`, `scope`, `detailedReproduction`, optional `technicalNotes`. These must describe existing evidence; the sample contains documentation placeholders, not observations.
- Evidence items use `path`, optional `filename` and `caption`. Actual items also use `boxes` and optional `highlightFilename`. Spec may use `text` instead of `path`. Optional top-level arrays `expected`, `diagnostic`, `recording` take existing file items.
- For a reliable Spec region, optionally add `crop: {x,y,width,height,requirementIds:[...],visuallyChecked:true}` to its image item. Inspect those source pixels first. Cropping supports non-interlaced 8-bit RGB/RGBA PNG, copies pixels only and keeps the original, crop coordinates, requirement IDs and hashes locally. Keep whole clauses, IDs, units and necessary notes visible. If no reliable crop is available, retain a readable full Spec image or use source text; do not guess or convert a missing screenshot into a fabricated one.
- Choose a new output directory for each HTML revision. Existing output is never removed by HTML mode. An unmarked config or `individual-v1` retains legacy individual-file preparation and its original free-text Description.

Output keeps the existing manifest/verificationContract and adds:

- `deliveryFormat: "html-v1"`, `descriptionLayout: "qa-v3"` and `humanDelivery` paths / Description, HTML and Markdown SHA256 values.
- `sourceAttachments`: all prepared evidence, original source paths, sizes and SHA256 values, plus Spec crop provenance when present. Actual originals remain local.
- `embeddedAttachments`: image/Markdown path, size, SHA256 and `embeddedIn: {path,kind}`. Supported kinds are `html-image` and `html-md`.
- `uploadFiles`: **only** HTML and independent files, with each direct file's size and SHA256. `attachmentSizes` applies only to these direct uploads. Preserve the existing `expanded` paths and counts for verification consumers.

The HTML has no external assets. PNG/JPEG/GIF/WebP images are identified by file bytes, not extension. Captions and report text are escaped; the fixed zoom script is CSP hash-bound. A readable text Spec is shown next to actual evidence. Full technical notes and local provenance stay in the downloadable Markdown.

## Review and publication

Inspect the marked images, Spec crops and rendered HTML on desktop and a narrow viewport. Test image zoom/close and download the embedded Markdown, comparing it with the local Markdown bytes. Confirm every fixture in steps is delivered, either independently or in an inspected Source ZIP. This inspection does not authorize a remote create.

Use the existing materials-review/publication authorization. Before uploading, check the Description and file set still match the prepared hashes. A read-only local check is available from repo root:

```text
node --input-type=module -e "import fs from 'node:fs'; import {verifyHumanDelivery} from './.codex/skills/create-ebug/scripts/human-delivery.ts'; verifyHumanDelivery(JSON.parse(fs.readFileSync('OUTPUT/manifest.json','utf8')));"
```

Upload only `manifest.json.uploadFiles`, using the actual ASP or IF3 upload controls. Check the per-file limit against the **generated HTML**, which includes base64 overhead. If it exceeds the permitted size, keep the draft and report the limit; do not silently delete evidence, transcode originals, ZIP the page or fall back to another delivery format. A different attachment plan can be prepared for review when requested.

After publication verify the actual BugCode, direct attachment names and status signals as before. Where remote downloads are available, compare uploaded HTML and independent-file SHA256 values, and verify the downloaded HTML still contains the expected image/Markdown bytes. Local hash validation alone is not remote download verification. `record-published-ebug.ts` repeats the local integrity checks before writing the record and preserves the new metadata and existing fix history.
