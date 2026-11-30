import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

test("action recording displays a timed click pulse at the delivered coordinates", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "ebug-cursor-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const run = (command: string, args: string[]) => {
    const result = spawnSync(command, args, { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    return result;
  };
  run("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "color=blue:size=240x160", "-frames:v", "1", path.join(root, "frame-00000.png")]);
  const frames = Array.from({ length: 11 }, (_, index) => ({ file: `frame-${String(index).padStart(5, "0")}.png`, elapsedMs: index * 100 }));
  for (const frame of frames.slice(1)) fs.copyFileSync(path.join(root, "frame-00000.png"), path.join(root, frame.file));
  const config = path.join(root, "capture.json"), output = path.join(root, "result.mp4");
  fs.writeFileSync(config, JSON.stringify({ frames, clicks: [{ x: 70, y: 60, atMs: 400 }] }));
  run(process.execPath, [".codex/skills/create-ebug/scripts/encode-action-recording.ts", config, output]);
  const pixel = (time: string) => {
    const result = spawnSync("ffmpeg", ["-v", "error", "-ss", time, "-i", output, "-vf", "format=rgb24,crop=1:1:70:42", "-frames:v", "1", "-f", "rawvideo", "-"]);
    assert.equal(result.status, 0, result.stderr.toString());
    return result.stdout;
  };
  const before = pixel("0.1"), during = pixel("0.6");
  assert.ok(before[2] > 180 && before[0] < 70, "Before the click the target pixel remains blue");
  assert.ok(during[1] > 130 && during[2] > 170, "The cyan click ring appears around the delivered target");
  const repeated = spawnSync(process.execPath, [".codex/skills/create-ebug/scripts/encode-action-recording.ts", config, output]);
  assert.notEqual(repeated.status, 0, "Existing recording must not be overwritten");
});
