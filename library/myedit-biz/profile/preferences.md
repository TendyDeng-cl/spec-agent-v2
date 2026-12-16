# Website preferences

- **MyEdit Figma account (user, 2026-11-25; PM back to qa1 the same day).** MyEdit and MyEdit Biz follow the usual
  split: Design through `figma-design` (qa-dm), PM and MX through `figma-pm` (qa1). qa-dm alone was tried first, but its
  View seat in PM Workspace hit Figma's call limit after two reads of the MyEdit PM file (`product.json` ›
  `figma.servers`, `reading-the-spec.md` step 10).
- **Consent dialogs on test accounts (user, 2026-11-26).** The app's data-processing and consent dialogs on a test
  account or test phone (MyEdit 「Allow Data Processing for Better Experience」: tick the box, Continue; cookie
  banners) are accepted by the agent in any case or task, without asking; passwords and purchases keep their rules.
- **MyEdit web flow (user, 2026-11-25).** MyEdit / MyEdit Biz eBugs follow the user's `ebug-writing` and `create-ebug` skills, copied into this repo with `myedit-qa-knowledge` and the skills they hand on to (`review-ebug`, `verify-ebug`, `publish-ebug-verification`, `create-to-pm`) (user, 2026-11-30: `.claude/skills/`, from the Contract Runner at 16c339596; plain Node, no `tsx`; scratch in git-ignored `.scratch/`), not
  overlay rules 1–3 and 5 (profile › *MyEdit and MyEdit Biz*; `check_ebug_format.py --product MyEdit`); their
  analyses also read the Knowledge Center MCP (`spec-agent-v2.md` standing input 7); credits are read with
  `device-web.ts credits` and the build from `version.json` (`run-web.md`). OCR and page thumbnails work on
  Windows too (`lib/ocr.ts`, `lib/image.ts`; README › Windows OCR languages).
- **MyEdit bugs: both skills, always (user, 2026-11-25).** Before drafting and before filing any MyEdit / MyEdit Biz
  eBug, read and apply `ebug-writing` and `create-ebug` in full (Figma images fetched, comparison image for UI bugs,
  draft shown before Create, their `validate-ebug-form-contract.ts` gate); every subagent brief repeats this. The
  same goes for the bug drafts in run reports and review pages (`ebugs.md`, user 2026-11-25). The
  PowerDirector eBug rules above do not apply to them (profile › *MyEdit and MyEdit Biz*).
- **MyEdit SEO bugs: `[Strapi]`, Marketing (user, 2026-11-26).** Every MyEdit / MyEdit Biz SEO bug has `[Strapi]`
  right after the source tag and Bug belongs to `Marketing`, over the RD / PC-Doc / UX → PM owners (`ebug-writing`
  › form-value contract; `validate-ebug-form-contract.ts` fails one without both).
- **MyEdit domain knowledge (user, 2026-11-25).** The Contract Runner's MyEdit domain knowledge and shared guides were
  imported once as `library/myedit/knowledge/` KP-001 – KP-075 (sources local in `sources/2026-11-25-contract-runner-domain/`,
  the MyEdit Biz part kept there for later); every MyEdit analysis applies them through Standing inputs 6 (cited or n/a
  under *Domain rules*), the spec winning for its tool's values.

## MyEdit and MyEdit Biz (user, 2026-11-25)

**Mandatory, every MyEdit / MyEdit Biz eBug (user, 2026-11-25: 「之後發 bug 前務必要套用 ebug-writing 跟 create-ebug 這兩個 skill」).**
These products' failures are drafted and filed **only** by the user's `ebug-writing` and `create-ebug` skills. They
replace this overlay's reviewer rules 1–3 and 5, AGENTS.md's PowerDirector eBug rules (text bugs `[UI]`, Spec Link
lines, owner/type rules) and any summary in this repo; where anything here differs, the skills win. No summary of
them is kept here on purpose: a summary drifted from the skills once (R1 Video Enhancer, 2026-11-25) and bugs were
filed with a wording bug tagged `[UI]` and Figma nodes without their images.

Before drafting, and again before filing, in every session and every subagent that writes or files a MyEdit bug:
1. Read in full, from disk: `ebug-writing/SKILL.md` and every file it names (`ebug-format-template.md`, the
   prompt snippet, lessons learned), and `create-ebug/SKILL.md` with `references/if3-tr-ebug.md`,
   `references/ebug-creation-sop.md`, `references/ui-comparison-image.md` and the scripts its final gate names. They
   live in this repo (`.claude/skills/`, mirrored to `.codex/skills/`; copied from the Contract Runner at 16c339596,
   user 2026-11-30): read and run those copies, not the Contract Runner's or `~/.claude/skills/`. To take a newer
   Contract Runner version, copy the skill folders again, drop `--import tsx` (plain Node runs them), and run
   `node scripts/sync-skills.ts` and `node --test .codex/skills/create-ebug/tests/*.ts`.
2. Follow their workflow, not the casebook's shortcut: Knowledge Center gate; Parent TR from the live IF3 TR query;
   build from `version.json`; Figma evidence **fetched** for every bug whose Expect Result has a Figma node (the PM
   board through `figma-pm`, the Design board through `figma-design`; "no saved image" is not "no design"), and the
   combined actual-left / spec-right comparison image for every UI bug; draft in the live form, one page at a time,
   and hand it to the user before Create unless the user asked in that turn to publish.
3. Run `create-ebug`'s `validate-ebug-form-contract.ts` on the live form before Create and on the saved detail after.
   `check_ebug_format.py --product MyEdit` is only an extra pre-check; its pass never stands in for the skills' gate.
4. The same applies to every place a draft is shown: the drafts file, the review page and the eBug section of run
   reports (`report.md`, `report.zh-Hant.md`, their HTML copy), user 2026-11-25. Brief every drafting, reporting or filing subagent with steps 1–3 word for word. Never edit an already-filed ticket without
   the user's explicit go-ahead for that ticket.

The casebook still dedupes (rule 7, per product: MyEdit and MyEdit Biz are separate pools), keeps no comments on
existing tickets (rule 6) and builds the review page.
