# UI eBug comparison image

For every UI bug, prepare and attach one combined comparison image. This applies
to normal creation, JSON/batch creation, RD-to-PM creation and authorized UI
evidence updates. Apply it to visual/layout defects, not every bug involving a UI
action. It overrides older separate-image-only or source-image-only UI rules;
other bug types keep their existing evidence requirements.

## Required composition

- **Left:** the saved actual UI screenshot with the affected element highlighted
  in red. Use the real capture, not a reconstruction.
- **Right:** the matching approved Figma/spec image, with the corresponding
  comparison element highlighted in green (#00A651). Both boxes must identify the
  same control and state, not a neighboring or unrelated element.
- Label the panels "Actual - highlighted UI" and "Figma / Spec - expected".
  Keep labels outside the evidence and enough context to identify the control.
  Use a readable filename such as Comparison_prompt_box_border.png.
- Compose existing screenshot pixels deterministically. Do not use generative
  image editing, redraw controls/text, stretch screenshots, or invent a missing
  design. Pad different frame heights with neutral space. If full frames make
  the target unreadable, use traceable native-scale detail crops and retain the
  full originals locally.
- For grouped findings, identify which state/element each pair demonstrates.
  Add clearly named comparison images when one pair cannot support the claimed
  states. One representative pair does not prove every group member.

## Draft and upload contract

Keep unmodified actual, spec and highlighted UI sources locally. Record their
paths/SHA-256, the exact Figma node or spec location, target boxes and coordinate
spaces, composition transform, and combined file path/SHA-256 in the material record.

Use the combined image as the existing **highlight** attachment group. An isolated
red-box screenshot alone does not satisfy the UI comparison requirement. Keep
existing actual, spec, applicable recording and fixture rules and upload order.
The standalone highlighted source need not also be uploaded unless selected by
the user or needed to explain the bug. This uses existing report fields and groups.

Show/select the final pair in the editable report. Preserve the user's final
bytes, filenames, order, exclusions and annotations on replay. Rebuild and inspect
the pair if either source or target changes; never pair new UI with stale spec.

If no corresponding approved spec image is available, retain the factual UI
capture and report the missing comparison source. Obtain the source or explicit
user direction before declaring the UI bundle ready. Never fabricate a right
panel or claim a green target was verified. A text-only spec does not silently
satisfy the combined-image requirement.

## Review and verification

Open every exact final output individually. Check bug/state, corresponding red
and green targets, readable panels and the per-file limit. Recheck SHA-256 before
upload. A filename check is not content inspection.

After an authorized submission/update, verify the saved comparison filename.
Where available, download it through the authorized session and compare SHA-256
with the visually reviewed local image. Report limitations rather than claiming
byte verification. Preserve original remote attachments on existing tickets
unless removal/replacement is authorized. This skill update alone does not
authorize editing historical tickets.
