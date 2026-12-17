import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

function canvasRuntime(): any {
  const locations = [
    "@napi-rs/canvas",
    ...(process.env.ANNOTATION_NODE_MODULES
      ? [path.join(process.env.ANNOTATION_NODE_MODULES, "@napi-rs/canvas")] : []),
    path.join(os.homedir(), ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@napi-rs/canvas")
  ];
  for (const location of locations) {
    try { return require(location); } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "MODULE_NOT_FOUND") throw error;
    }
  }
  throw new Error("Annotation rendering requires @napi-rs/canvas. Set ANNOTATION_NODE_MODULES to its node_modules directory.");
}

type Rect = { x: number; y: number; width: number; height: number };

/** Crop an image region to PNG; rejects regions outside the source image. */
export async function cropImage(source: string, target: string, region: Rect): Promise<void> {
  const { createCanvas, loadImage } = canvasRuntime();
  const image = await loadImage(fs.readFileSync(source));
  const { x, y, width, height } = region;
  if (x < 0 || y < 0 || width <= 0 || height <= 0 || x + width > image.width || y + height > image.height) {
    throw new Error("Spec crop is outside the original image");
  }
  const canvas = createCanvas(width, height);
  canvas.getContext("2d").drawImage(image, x, y, width, height, 0, 0, width, height);
  fs.writeFileSync(target, canvas.toBuffer("image/png"));
}

const overlap = (a: Rect, b: Rect): number => Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x))
  * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));

/** Render labels with real system fonts; never cover the issue with a bitmap-font banner. */
export async function renderAnnotations(source: string, target: string, rawBoxes: unknown[]): Promise<void> {
  const { createCanvas, loadImage } = canvasRuntime();
  const image = await loadImage(fs.readFileSync(source));
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0);
  const boxes = rawBoxes.map(raw => {
    const b = raw as Record<string, unknown>;
    const box: Rect & Record<string, unknown> = { ...b, x: Number(b.x), y: Number(b.y), width: Number(b.width ?? b.w), height: Number(b.height ?? b.h) };
    if (![box.x, box.y, box.width, box.height].every(Number.isFinite) || box.width <= 0 || box.height <= 0) {
      throw new Error(`Invalid highlight box for ${source}`);
    }
    return box;
  });
  const labels: Rect[] = [];
  for (const box of boxes) {
    const stroke = Number(box.strokeWidth) || 2;
    ctx.strokeStyle = "#E04141";
    ctx.lineWidth = stroke;
    ctx.strokeRect(box.x + stroke / 2, box.y + stroke / 2, box.width - stroke, box.height - stroke);
    // Preserve legacy labelScale input: the old default 4 now maps to 15 px.
    const fontSize = Math.max(10, Math.min(32, (Number(box.labelScale) || 4) * 3.75));
    ctx.font = `${fontSize}px Arial, "Microsoft JhengHei", sans-serif`;
    ctx.textBaseline = "middle";
    const text = String(box.label || "Highlight");
    const maxTextWidth = Math.max(20, canvas.width - 40);
    const lines: string[] = [];
    let line = "";
    for (const character of text) {
      if (line && ctx.measureText(line + character).width > maxTextWidth) {
        lines.push(line.trimEnd());
        line = "";
      }
      line += character;
    }
    if (line) lines.push(line.trimEnd());
    const width = Math.min(canvas.width - 20, Math.max(...lines.map(l => ctx.measureText(l).width)) + 20);
    const height = lines.length * (fontSize + 3) + 10;
    const clamp = (value: number, max: number) => Math.max(10, Math.min(value, max - 10));
    const candidates = [
      { x: box.x, y: box.y - height - 8 },
      { x: box.x, y: box.y + box.height + 8 },
      { x: box.x + box.width + 8, y: box.y },
      { x: box.x - width - 8, y: box.y }
    ].map(p => ({ x: clamp(p.x, canvas.width - width), y: clamp(p.y, canvas.height - height), width, height }));
    const obstacles = [...boxes, ...labels];
    const label = candidates.reduce((best, candidate) =>
      obstacles.reduce((sum, r) => sum + overlap(candidate, r), 0)
        < obstacles.reduce((sum, r) => sum + overlap(best, r), 0) ? candidate : best);
    labels.push(label);
    ctx.beginPath();
    ctx.roundRect(label.x, label.y, width, height, 5);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = "#F59E0B";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#C62828";
    lines.forEach((l, index) => ctx.fillText(l, label.x + 10, label.y + 5 + (fontSize + 3) * (index + 0.5)));
  }
  fs.writeFileSync(target, canvas.toBuffer("image/png"));
}
