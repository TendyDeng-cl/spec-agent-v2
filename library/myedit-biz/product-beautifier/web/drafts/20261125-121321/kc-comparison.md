# Draft 20261125-121321 against the MyEdit Biz Knowledge Center (REQ-002, 2026-11-25)

Knowledge Center read on 2026-11-25 (code checked to 11/25):
- `myedit-biz/features/product-beautifier.md` (PM confirmed, ready for RD; updated 2026-11-13)
- `myedit-biz/features/photo-editor-v2-product-beautifier.md` (PM confirmed; updated 2026-11-04)
- `myedit-biz/product-rules/derived-upload-limits.md` (from code, 2026-11-20)
- `myedit-biz/tech-guides/derived-generate-button-and-credit-gate.md` (from code, 2026-11-19)
- `myedit-biz/product-rules/derived-photo-editor-ai-tools.md` (from code, 2026-11-17)
- `myedit-biz/tech-guides/derived-image-to-image-process-tools.md` (from code)

**Result:** 196 → 200 cases, 232 → 244 requirements (R-233 – R-244), 28 → 30 open questions (Q-29, Q-30); check.ts: no errors.
Applied 2026-11-25 on the user's go-ahead (inputs in `conversion/kc.json`); the full-cloud-storage case is left for now (REQ-003).

## Matches (no change)

Entry card copy, import window, top menu, SEO page strings; formats, 50 MB and its message; format and 16384 px
messages; Notice strings and order; field names, defaults (Original / 2K / Original), 8 ratios, the RD size table and
the 16 px tolerance; 5 presets with hex and order; unlimited custom colours, arrows, no scroll bar, reset on re-entry;
Safari arrow fix (#36cefbc35e0e); Recent Gen empty text; Undo / Redo not shown; cloud icon bottom-right (#2a9eb6a35651);
Recent Gen selection and scroll on return (#a4d02cce6992); Compare disabled in Edit; Pan mode in Recent Gen; Download
No Watermark, file name and real JPEG (#4c9df9a8fb84, #e19e6cd6d411); Replace Image clears Recent Gen, assets kept;
Continue Editing both ways incl. Image to Video; My Generated Assets folder, Create New, preview info, empty state;
credit gate (sign-in, Biz Pro buy credits, others upgrade); Photo Editor fields, hint text, no cancel, Done replaces
the image keeping position, angle and longer side, results saved after Discard; the two open RD questions (canvas
edits sent, Undo after Done) are left untested as the KC says.

## Differences

| Rows | Draft expects | Knowledge Center | Applied |
|---|---|---|---|
| TC-017, TC-018, TC-019 | 「Minimum image size: 300 x 300 pixels. Try choosing a different photo.」 | Spec (#c7007d292e73): same. Code since 2026-11-20 (PR #2568, upload-limits, not confirmed by a person): 「… Try choosing another photo.」 | Spec text kept; rows note the code wording; **Q-29** for PM |
| TC-187 | 「Generating your image...」 in Photo Editor | Spec: 「Generating your image...」. Code (photo-editor-ai-tools, 11-17): 「Generating your images...」 (plural, shared with Product Background) | Spec text kept; row notes the code wording; **Q-30** for PM |
| TC-038, TC-055–062, TC-091–099, TC-187 | 1K 3, 2K 6, 4K 6 credits | Only "credits differ by resolution"; no numbers (Figma's 2 is not fixed) | Kept; the 17 rows note that the numbers come from the user's credit table (2026-10-30) |
| TC-105, TC-106 | Generation-stage 「Unsupported Aspect Ratio」, 1:3 ~ 3:1 | Error Handling table not yet in the spec (KC Open question); site-wide import limit is 1:256 | Kept; Notes cite the KC open question |

## Not covered by any row

| KC rule | Source | Applied |
|---|---|---|
| SEO page and top-menu entries also show NEW | product-beautifier.md › User Flow | **TC-197** (top menu, R-234), **TC-198** (SEO page, R-233), P3 |
| AI Tools lists Flat Lay, Ghost Mannequin, Product Beautifier | photo-editor-v2-product-beautifier.md | Added to **TC-185** (R-236) |
| Background image selected: no product tools in AI Tools; after Cutout all AI tools are disabled | photo-editor-ai-tools (code) | **TC-200** (R-237), **TC-201** (R-238), P2 |
| Done cannot be pressed while generating or with no finished result selected; Discard cannot be pressed while generating | photo-editor-ai-tools (code) | Added to **TC-187** (generating), **TC-188** and **TC-192** (R-239) |
| Discard has no confirmation and drops the session (results stay in My Generated Assets) | photo-editor-ai-tools (code) | Added to **TC-183** (R-240) |
| Show Original only on Recent Gen with a finished result selected; Compare disabled on Edit in Photo Editor | photo-editor-ai-tools (code) | Added to **TC-186**, **TC-187**, **TC-188** (R-241) |
| Generating thumbnails show a spinner and no cloud icon; with cloud storage full no thumbnail shows it | photo-editor-ai-tools (code) | Spinner added to **TC-187** (R-242); full storage **left for now** (R-243, REQ-003) |
| Phone: SEO page says desktop only | product-beautifier.md › Continue | Not added: web tables run in a PC browser only (R-235, REQ-004) |
| MyEdit Business Agent runs Product Beautifier with the tool defaults; no button back to the tool page | product-beautifier.md › Continue | Not added: Agent feature, out of scope (R-244) |

Rows marked (code) rest on the Knowledge Center's documents derived from the code, which no person has confirmed yet; their Notes say so.
