#!/usr/bin/env node
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

// Capture only; product interaction remains in the authorized UI control channel.
const [output, title, secondsText = "90"] = process.argv.slice(2);
const seconds = Number(secondsText);
if (!output || !title || !Number.isFinite(seconds) || seconds < 1 || seconds > 300 ||
    path.extname(output).toLowerCase() !== ".mp4") {
  console.error('Usage: record-screen.ts <new-output.mp4> <exact-window-title> [seconds:1..300]');
  process.exit(1);
}
if (process.platform !== "win32") {
  console.error("This recorder requires Windows gdigrab. Use the platform's supported recorder elsewhere.");
  process.exit(1);
}
fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
const child = spawn("ffmpeg", [
  "-hide_banner", "-n", "-f", "gdigrab", "-framerate", "15", "-draw_mouse", "1",
  "-i", `title=${title}`, "-t", String(seconds), "-an", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2",
  "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-pix_fmt", "yuv420p",
  "-movflags", "+faststart", path.resolve(output)
], { stdio: "inherit", windowsHide: true });
child.on("error", (error) => { console.error(error.message); process.exitCode = 1; });
child.on("exit", (code) => { process.exitCode = code ?? 1; });
