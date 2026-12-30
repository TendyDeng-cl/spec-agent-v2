# Knowledge Center — myedit/video-editor-stock-ui-revamp (web), draft 20261229-210356

Connection: `cl-knowledge-center-myedit` (read-only). Every reply said 「📌 專案：MyEdit（myedit）」. Calls are logged in
`mcp-checkpoints.md`. Authority follows the product profile (standing input 7): an approved spec or an answered
question may set an Expected Result; a document derived from the code (「未經人確認」) or a search summary may not.

## The spec
- [KC] `myedit/features/video-editor-stock-ui-revamp.md` — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/video-editor-stock-ui-revamp.md
  Status `ready_for_rd` (PM 已確認，RD 可開工), PM Christine Lin, updated 2026-12-22, Jira ME-1846, Priority P1,
  Alpha 2027-01-12, RD Jack Chen, release planned 2027-01-28 with v6.1 (尚未上線). Authority: approved spec.
- Answered questions merged into it (authority: PM answers): #7637921d29d0 (Video tab shows 2, Image and Audio 3) and
  #cda2bf1ee166 (no category on audio rows). Links in `extracted/boards/kc-7-answers.md`.
- Change log (7 entries, newest 2026-12-28): the 2026-12-22 PM edit (library See all) is in the copy read; the
  2026-12-28 entry is a Design-only Figma update (「Top_Navigation_PC … header light mode」) with no spec text change.
  The Design is not read in this run (Q-1).

## Related specs (approved, used for shared rules)
- [KC: photo-editor-v2-stock-ui-revamp] `myedit/features/photo-editor-v2-stock-ui-revamp.md` (ready_for_rd, 2026-12-01,
  ME-1847) — https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/photo-editor-v2-stock-ui-revamp.md
  Shares the Image Recently used list in the same browser (#6e246e9106fe); its Stock panel has Recently used (latest 3
  + See all) and a library See all (#8f3a3128a4c6). It also says its Stock Recently used replaces today's stock
  recently-used list, which was shared by every account and becomes per account; whether existing entries carry over
  is not said (Q-6). Used for R-023 and TC-046, TC-047.
- [KC: video-editor-add-upload-ui-on-left-panel] (S15, ready_for_rd) — rail order Uploads, Creations, Text, Subtitles,
  Stickers, Stock, Transitions, Projects at the bottom; today's Videos, Photos and Music panels are replaced by
  Uploads, Creations and Stock; the editor opens on Uploads › Video. Agrees with R-001, R-003.
- [KC: video-editor-video-as-pip] (`need_rd_check`, planned v6.2 2027-02-25): clicking a video in the left panel
  (Uploads, Creations, Stock) will add a Video PiP instead of the hint. Not part of this spec or its release; TC-017
  and TC-025 expect today's hint as this spec says and say so in Notes.

## Current behaviour (code-derived, not confirmed — never an Expected Result)
- `myedit/product-rules/derived-video-editor-video-panel.md` (2026-12-28): today's Videos panel has 「Upload your
  video」, 「My Uploads」 and 「Stock Videos」 each with 「See All」; clicking a video shows 「Drag a video to the timeline
  to add it.」 by the cursor; a drop off the timeline shows 「Drag the video onto the timeline to add it.」; the first
  video in an empty project opens the aspect-ratio choice; a first-time bubble 「Drag a video to the timeline to add
  it.」 with 「Got it」 shows by Stock Videos once per browser; a failed Stock list load shows an empty list with no
  message. Used only as context: the hint string itself comes from the spec. The first-time bubble and the drop-off
  hint are today's behaviour the spec does not mention (the 「unchanged existing behaviour」 rule of the KC server
  says they stay); they are not added as rows (update-plan.md › Not added).
- `myedit/product-rules/derived-video-editor-music-panel.md` (2026-12-28): today's Music panel has Music and Sound
  Effects tabs from the CMS; one preview plays at a time and stops on switching tab, on See all, when the timeline
  plays and on any click outside a play button; + pauses the video and adds the audio at the playhead, asking before
  it overlaps an audio clip; it has no Premium lock UI. Context for R-034 and R-039 only.
- `myedit/product-rules/derived-photo-panel-stock-and-uploads.md` (search excerpt): today a photo click in the Video
  Editor adds an overlay from the playhead, centred, 5 s; blocked with hints on an empty project, at the end of the
  main track, or with 6 overlaps. Context only: R-031 rests on the spec sentence.

## Not found
- How today's Recently used treats a stock item removed from the library (spec §Recently used 4 says 「the way it
  does today」): no document found → Q-4.
- Which stock items are Premium today and what their marks and upgrade prompts look like in the Video Editor: no
  document found (the music panel document says it saw no Premium lock UI) → Q-5.
- `list_ebugs` could not be called (permission denied in this session): open tickets for the feature are not
  checked (0 would not be proof anyway: it lists only agent-registered tickets).
