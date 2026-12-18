# AI Mini Drama — MyEdit web

Use this repo’s .claude/skills/spec-casebook/references/run.md and run-web.md with scripts/device-web.ts. Use the selected table in order, including the remaining cases in TC-301–329 in the main draft. Keep the 7-row retest separate. The 47 manual rows are human-only.

- Demo https://demo.myedit.online, English Chrome 1440 × 900 unless the row overrides the locale, display scale or mobile profile. Restore settings after each override.
- Use the registered MyEdit account and profile for each required state. At segment start record the live build, profile and port, account, plan, opening credits and used/total storage. Verify Free, full or near-full storage only on matching accounts.
- Identify projects by ID, saved stage, selected version, availability and ownership. Record media names, sizes, dimensions and associated rows before use. Keep originals unchanged. Do not create missing fixtures through an unauthorized paid action.
- Apply the paid submission limits and approval scope in each row. Record credits and ledger before and after chargeable actions. Row limits do not authorize spending. Record missing prerequisites against the affected checks.
- No live account, inventory or build data was collected during case preparation.

## Reusable inputs

Run `git lfs pull` before use. Verify the downloaded bytes against [the SHA-256 inventory](fixtures/manifest.csv).

- `fixtures/upload/` contains character and scene images, including unsupported format, oversize and resolution checks.
- `fixtures/boundary/` contains matched PNG and MP4 samples, plus `anchor.srt` with single-line and two-line cues. [Dimensions](fixtures/boundary/dimensions.csv) use 16:9 as the reference. For TC-317 compare the image ratio with the rendered card ratio.
- `fixtures/storage/` contains capacity fillers. Use only the sizes needed for an authorized test account after preparing its projects. The filenames identify the original batches.
