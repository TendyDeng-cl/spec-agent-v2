import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import test from "node:test";
import { renderAnnotations } from "../scripts/annotation-renderer.ts";

const require = createRequire(import.meta.url);
let runtime: any;
try { runtime = require("@napi-rs/canvas"); } catch {
  runtime = require(path.join(process.env.ANNOTATION_NODE_MODULES
    || path.join(os.homedir(), ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"), "@napi-rs/canvas"));
}

test("annotations preserve screenshot pixels and render thin boxes and orange labels without covering the issue", async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ebug-annotations-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const source = path.join(dir, "actual.png"), target = path.join(dir, "highlight.png");
  const canvas = runtime.createCanvas(320, 180), ctx = canvas.getContext("2d");
  ctx.fillStyle = "#183048";
  ctx.fillRect(0, 0, 320, 180);
  fs.writeFileSync(source, canvas.toBuffer("image/png"));
  await renderAnnotations(source, target, [{ x: 240, y: 90, width: 40, height: 40,
    label: "Long label near the right edge must wrap and stay visible" }]);
  const image = await runtime.loadImage(target);
  ctx.drawImage(image, 0, 0);
  const pixel = (x: number, y: number) => Array.from(ctx.getImageData(x, y, 1, 1).data);
  assert.deepEqual(pixel(10, 160), [24, 48, 72, 255], "background must not become black during asynchronous image decoding");
  assert.deepEqual(pixel(260, 110), [24, 48, 72, 255], "no label or focus tint may obscure the issue interior");
  assert.deepEqual(pixel(250, 90), [224, 65, 65, 255]);
  assert.deepEqual(pixel(250, 93), [24, 48, 72, 255], "default red border must be only 2 px");
  const data = ctx.getImageData(0, 0, 320, 180).data;
  let orange = 0, redText = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] === 245 && data[i + 1] === 158 && data[i + 2] === 11) orange++;
    if (data[i] === 198 && data[i + 1] === 40 && data[i + 2] === 40) redText++;
  }
  assert.ok(orange > 100, "orange label border is present");
  assert.ok(redText > 20, "antialiased red text is present");
});
