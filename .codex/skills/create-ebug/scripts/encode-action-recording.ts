import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

// Encode continuously captured live frames. The cursor is an explicitly labelled
// action overlay, positioned only from coordinates delivered to the UI channel.
const [capturePath, output] = process.argv.slice(2);
if (!capturePath || !output) throw new Error("Usage: encode-action-recording.ts <capture.json> <new-output.mp4>");
if (fs.existsSync(output)) throw new Error("Output already exists; choose a new recording filename");
const capture = JSON.parse(fs.readFileSync(capturePath, "utf8")) as {
  frames: Array<{ file: string; elapsedMs: number }>;
  clicks: Array<{ x: number; y: number; atMs: number }>;
};
if (!capture.frames.length || !capture.clicks.length) throw new Error("Live frames and actual click coordinates are required");
for (const click of capture.clicks) {
  if (![click.x, click.y, click.atMs].every(Number.isFinite) || click.x < 0 || click.y < 0 || click.atMs < 0) {
    throw new Error("Invalid click coordinates or timing");
  }
}
const folder = path.dirname(path.resolve(capturePath));
const lines: string[] = [];
capture.frames.forEach((frame, index) => {
  if (!/^frame-\d+\.png$/.test(frame.file)) throw new Error("Unsafe live frame filename");
  const duration = index + 1 < capture.frames.length
    ? (capture.frames[index + 1].elapsedMs - frame.elapsedMs) / 1000 : 0.2;
  if (!(duration > 0)) throw new Error("Frame timestamps must increase");
  lines.push(`file '${frame.file}'`, `duration ${duration.toFixed(4)}`);
});
lines.push(`file '${capture.frames.at(-1)!.file}'`);
fs.writeFileSync(path.join(folder, "cursor-frames.ffconcat"), lines.join("\n") + "\n");
// Supersampled RGBA assets avoid the green fringe of chroma-keyed cursors.
const pointerShape = [[4, 3], [4, 31], [11, 24], [17, 38], [23, 35], [17, 22], [29, 22]];
function insidePolygon(x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = pointerShape.length - 1; i < pointerShape.length; j = i++) {
    const [xi, yi] = pointerShape[i], [xj, yj] = pointerShape[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function edgeDistance(x: number, y: number): number {
  return Math.min(...pointerShape.map(([ax, ay], i) => {
    const [bx, by] = pointerShape[(i + 1) % pointerShape.length];
    const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
    return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
  }));
}
function rgbaAsset(filename: string, size: number, sample: (x: number, y: number) => number[]): string {
  const pixels = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const sums = [0, 0, 0, 0];
    for (let sy = 0; sy < 4; sy++) for (let sx = 0; sx < 4; sx++) {
      const rgba = sample(x + (sx + 0.5) / 4, y + (sy + 0.5) / 4);
      for (let c = 0; c < 3; c++) sums[c] += rgba[c] * rgba[3] / 255;
      sums[3] += rgba[3];
    }
    for (let c = 0; c < 3; c++) pixels[(y * size + x) * 4 + c] = sums[3] ? Math.round(sums[c] * 255 / sums[3]) : 0;
    pixels[(y * size + x) * 4 + 3] = Math.round(sums[3] / 16);
  }
  const asset = path.join(folder, filename);
  fs.writeFileSync(asset, Buffer.concat([Buffer.from(`P7\nWIDTH ${size}\nHEIGHT ${size}\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n`), pixels]));
  return asset;
}
const cursor = rgbaAsset("action-cursor.pam", 44, (x, y) => {
  if (insidePolygon(x, y)) return edgeDistance(x, y) < 1.4 ? [25, 30, 40, 255] : [255, 255, 255, 255];
  if (insidePolygon(x - 1, y - 2)) return [0, 0, 0, 65];
  return [0, 0, 0, 0];
});
const ring = rgbaAsset("action-click-ring.pam", 48, (x, y) => {
  const distance = Math.hypot(x - 24, y - 24);
  return Math.abs(distance - 18) < 1.5 ? [65, 195, 255, 210] : [0, 0, 0, 0];
});
const expression = (axis: "x" | "y") => {
  let value = String(capture.clicks.at(-1)![axis]);
  for (let i = capture.clicks.length - 2; i >= 0; i--) {
    value = `if(lt(t,${capture.clicks[i + 1].atMs / 1000}),${capture.clicks[i][axis]},${value})`;
  }
  return value;
};
let screen = "screen0";
const rings = capture.clicks.map((click, index) => {
  const next = `screen${index + 1}`;
  const filter = `[${screen}][ring${index}]overlay=x=${click.x - 24}:y=${click.y - 24}:enable='between(t,${click.atMs / 1000},${click.atMs / 1000 + 0.55})':shortest=1[${next}];`;
  screen = next;
  return filter;
}).join("");
// Windows ffmpeg builds often ship without a fontconfig default and crash in
// drawtext unless a font file is named. EBUG_OVERLAY_FONT overrides the choice.
const fontCandidates = [process.env.EBUG_OVERLAY_FONT,
  process.platform === "win32" ? path.join(process.env.WINDIR ?? "C:\\Windows", "Fonts", "arial.ttf") : undefined];
const fontFile = fontCandidates.find((candidate): candidate is string => !!candidate && fs.existsSync(candidate));
const fontOption = fontFile ? `fontfile='${fontFile.replace(/\\/g, "/").replace(/:/g, "\\:")}':` : "";
const filter = `[0:v]pad=ceil(iw/2)*2:ceil(ih/2)*2,drawtext=${fontOption}text='ACTION CURSOR OVERLAY':x=12:y=h-32:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.8[screen0];` +
  `[2:v]split=${capture.clicks.length}${capture.clicks.map((_, i) => `[ring${i}]`).join("")};` + rings +
  `[${screen}][1:v]overlay=x='${expression("x")}-4':y='${expression("y")}-3':shortest=1[out]`;
execFileSync("ffmpeg", ["-v", "error", "-n", "-f", "concat", "-safe", "0", "-i", path.join(folder, "cursor-frames.ffconcat"),
  "-loop", "1", "-i", cursor, "-loop", "1", "-i", ring, "-filter_complex", filter, "-map", "[out]", "-r", "15", "-c:v", "libx264", "-crf", "24",
  "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.resolve(output)], { stdio: "inherit" });
