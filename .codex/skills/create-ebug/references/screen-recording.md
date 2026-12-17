# Live UI screen recording

When reproducing a bug in the live UI for create-ebug, record the actual actions so RD can follow the steps, transitions, and failure. Capture a decisive screenshot during the same reproduction. Keep existing evidence immutable; recordings belong to the local eBug draft, not a rewritten Evidence Run.

## Source fixture and action recording

For a reproduction that imports a video, upload two separate attachments: the exact original input under `fixture[]` (`Fixture_source_*.mp4`, preserving its actual extension), and a recording of the live browser actions under `recording[]` (`Repro_*_RefinedCursor.mp4`). The input video is not a recording of the steps. Preserve the source bytes and provenance; never use a generated sample to stand in for the actual reproduction input. When the journey uses no source video, mark this fixture not applicable and still record the actions.

## Capture

Use the connected Chrome control skill for browser interactions as before. Recording is a passive capture channel, not permission to switch browser automation or repeat credit-consuming actions. If only archived screenshots are available, preserve the screenshot workflow and report that no reproduction video was captured; do not manufacture a video from stills. An additional reproduction must fit the existing testing authorization and credit ceiling.

On Windows, require `ffmpeg` and `ffprobe` on PATH. Use an exact, observed window title for the product window. Keep that window visible and unobscured; gdigrab window capture does not cover separate native dialogs or other windows. If those are decisive, use an available supported recorder covering the required surface and document its scope.

```powershell
node .codex/skills/create-ebug/scripts/record-screen.ts .scratch/ebug-recordings/entrance-repro.mp4 "Exact observed Chrome window title" 90
```

Run with an interactive terminal session (`tty: true`) and a short yield, leaving the recorder running while operating the live UI. Wait for FFmpeg to show advancing `frame=` output before the first reproduction action. A process handle alone does not prove capture started. The duration is a hard stop (default 90 seconds, maximum 300). Output must be a new MP4; existing files are never overwritten. Capture is silent, with the mouse pointer, at 15 fps. Leave unrelated windows and sensitive account content outside the captured surface.

Check a short capture preview before spending credits: some GPU-accelerated or obscured windows can produce black frames with gdigrab. If the target renders black, use an available supported recorder and verify its preview before reproducing.

Show the starting state, perform the authorized reproduction steps at a readable pace, capture the screenshot at the failure, and leave the final state visible briefly. Send `q` to the same terminal session to stop gracefully and finalize the MP4, then collect its successful exit. If recording ends before the failure or fails, preserve the partial file and report the gap; do not silently repeat costly or uncertain product actions. Stop the run-owned recorder when the journey is interrupted; never leave it capturing during eBug form entry.

## Cursor and click visibility

Verify that the recording shows the pointer and the click targets. Native capture uses `-draw_mouse 1`; confirm the pointer is actually visible in the preview. For Browser Use, default to the refined generated action cursor from `encode-action-recording.ts`: antialiased white pointer, dark outline, soft shadow, and a subtle cyan click ring. When browser capture omits the system pointer, use this explicitly labelled action cursor overlay based on the exact coordinates delivered to the browser, with a brief click pulse. Never describe this overlay as the Windows cursor or invent unobserved pointer movement.

For this fallback, continuously capture the live viewport during the actions, preserving each frame's `elapsedMs` and following destination tabs. Before each click, inspect the target's current bounding rectangle, deliver a coordinate click at that target, and record its actual `x`, `y`, and `atMs`. Await both the bounded capture and action tasks, including failures, before encoding. Save `capture.json` with `frames: [{file: "frame-00000.png", elapsedMs: 0}, ...]` and `clicks: [{x: 100, y: 100, atMs: 1200}, ...]`. Frame paths are relative to this JSON and timestamps must increase. This is a recording of live actions, not a slideshow built from archived screenshots.

```powershell
node .codex/skills/create-ebug/scripts/encode-action-recording.ts <capture.json> <new-output.mp4>
```

The encoder preserves frame timing, adds an antialiased standard white pointer with a dark outline and soft shadow at the delivered click position, plus a subtle cyan click ring, and visibly labels `ACTION CURSOR OVERLAY`. The cursor changes position between observed clicks; it does not assert a physical mouse trajectory. Review each click moment and the destination state before uploading. Keep the raw capture and click log alongside the video.

## Review and attach

Probe the output with `ffprobe -v error -show_streams -show_format -of json <video.mp4>`. Confirm a video stream, nonzero duration, and a readable frame size. Play the complete video with an available video preview/player: verify the starting state, every repro action, and final failure are visible and legible. A probe or sampled frames alone do not prove a useful walkthrough. Note any capture gaps; do not present an incomplete clip as complete reproduction evidence.

Keep the original outside the material `outputDir` because preparation cleans that directory. Add the reviewed video to the preparation config:

```json
"recording": [
  { "path": ".scratch/ebug-recordings/entrance-repro.mp4", "filename": "Repro_entrance_returns_404.mp4" }
]
```

Include `actual` screenshots and `spec` as before. Every issue screenshot requires a highlighted copy with the issue boxed before upload, even with a reviewed recording. Preserve the original actual screenshot separately and visually inspect each highlight for correct placement and readability. Add the video filename and useful timestamps next to the written repro steps in Description/Suggestion. Preserve numbered text steps for search and reference.

Apply the per-file size limit to videos too. If necessary, make a separate compressed copy using FFmpeg (H.264 MP4, no audio, a higher CRF value or smaller dimensions only as far as text remains readable), then probe, play, and size-check that exact copy again. Preserve the original; never rename a different container to `.mp4`. If still oversized, split into consecutively named clips without losing steps and list each in `recording[]`; verify the complete sequence. Never replace real motion with a screenshot slideshow.

Upload the manifest's individual files through the appropriate legacy or IF3 UI and verify every filename, including all clips and the separate source-video fixture, on the resulting detail page. Download the recording and any source-video fixture from the attachment links and verify their SHA-256 against the exact upload copies. IF3 video acceptance remains a live check: if rejected, retain the local video and describe the attachment blocker rather than claiming RD received it. A recording does not change draft/publish authorization.
