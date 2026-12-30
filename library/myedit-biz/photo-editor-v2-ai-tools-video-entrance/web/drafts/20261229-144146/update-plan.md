# Update plan — myedit-biz/photo-editor-v2-ai-tools-video-entrance / web: new table → draft 20261229-144146

New table (no approved version). Spec: the Knowledge Center PM spec, version f4dae64 (ready_for_rd, updated 2026-12-11,
Jira MB-500). The rows wait for the build: the test site has no build with this feature yet (RD started 2026-12-29).

## Not added (value check)
- MUI rows: not part of this draft (REQ-002) — no MUI section, no mui.json.
- R-017 (dialog style and colours per UI spec): drop — no Biz UI spec exists (#c835ce2165a2) and the Figma links are not read in this run (Q-1, Q-11).
- R-033 (MyEdit drops its Cutout restriction on Selected Photo): drop — MyEdit's behaviour belongs to a MyEdit table, not this Biz one.
- Figma sources (Video Tool Popup Dialog 3201-5927, Image to Video flow 3180-188941, MyEdit UI 4123-24394): not read in this run and not owed (task brief); no Figma inventory, so no control-trace.json (Q-11).
- Regression rows from tickets: none — list_ebugs was refused in this session and the feature has no build yet.
- A separate 「same as Top Menu Use Photo」 image comparison: merge — the spec's 「跟 Top Menu 的 Use Photo 一致」 is about which photos may use Selected Photo (Cutout, Mask, rotation), covered by TC-015 – TC-017.
- Selected Photo too large, Selected Photo file size: merge — one too-large and one file-size fixture each, built with Entire Canvas (TC-027, TC-028), since the Selected Photo image cannot be saved for the direct-upload comparison.

## PM-only rows
- TC-001 – TC-031 (KC spec, board kc-spec): no Design frame yet (no MyEdit Biz Design; Design #c835ce2165a2, 2026-12-11).

## Questions for PM
- Q-2 – Q-9, Q-11, Q-12 (requirements.md › Open questions). Q-1 is for Design, Q-10 for QA.

## Questions for you
- None that block the draft: every open point is an Open question with its row.
