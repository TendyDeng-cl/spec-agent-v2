import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

type RecordValue = Record<string, unknown>;
export type Attachment = {
  group: string;
  path: string;
  caption?: string;
  originalPath?: string;
  sourcePath?: string;
  requirementIds?: string[];
  crop?: { x: number; y: number; width: number; height: number };
};
export type HumanReport = {
  summary: { actual: string; expected: string };
  preconditions: string[];
  steps: string[];
  result: string;
  expectResult: string;
  environment: string;
  scope: string;
  detailedReproduction: string;
  technicalNotes: string;
};

function record(value: unknown): RecordValue {
  return value && typeof value === "object" && !Array.isArray(value) ? value as RecordValue : {};
}

function text(value: unknown, field: string): string {
  // Presence checking never rewrites meaningful text, including CRLF and format characters.
  if (typeof value !== "string" || !value.replace(/[\p{Default_Ignorable_Code_Point}\p{Cc}]/gu, "").trim()) {
    throw new Error(`humanDelivery.${field} must contain visible information`);
  }
  return value;
}

function list(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || !value.length) throw new Error(`humanDelivery.${field} must be a nonempty array`);
  return value.map((item, index) => text(item, `${field}[${index}]`));
}

export function readHumanReport(value: unknown): HumanReport {
  const input = record(value);
  const summary = record(input.summary);
  return {
    summary: { actual: text(summary.actual, "summary.actual"), expected: text(summary.expected, "summary.expected") },
    preconditions: list(input.preconditions, "preconditions"),
    steps: list(input.steps, "steps"),
    result: text(input.result, "result"),
    expectResult: text(input.expectResult, "expectResult"),
    environment: text(input.environment, "environment"),
    scope: text(input.scope, "scope"),
    detailedReproduction: text(input.detailedReproduction, "detailedReproduction"),
    technicalNotes: input.technicalNotes === undefined ? "" : text(input.technicalNotes, "technicalNotes")
  };
}

export function sha256(bytes: string | Buffer): string {
  return crypto.createHash("sha256").update(bytes).digest("hex");
}

export function verifyHumanDelivery(manifest: RecordValue): void {
  if (manifest.deliveryFormat !== "html-v1") return;
  const delivery = record(manifest.humanDelivery);
  const html = fs.readFileSync(String(delivery.htmlPath));
  const markdown = fs.readFileSync(String(delivery.markdownPath));
  if (sha256(html) !== delivery.htmlSha256 || sha256(markdown) !== delivery.markdownSha256 ||
      sha256(String(manifest.description)) !== delivery.descriptionSha256) {
    throw new Error("Human delivery content changed; regenerate a new revision before publication");
  }
  const embedded = Array.isArray(manifest.embeddedAttachments) ? manifest.embeddedAttachments : [];
  for (const raw of embedded) {
    const member = record(raw);
    const bytes = fs.readFileSync(String(member.path));
    if (sha256(bytes) !== member.sha256 || !html.toString("utf8").includes(bytes.toString("base64"))) {
      throw new Error(`HTML embedded member differs from the prepared file: ${member.path}`);
    }
  }
  const sources = Array.isArray(manifest.sourceAttachments) ? manifest.sourceAttachments : [];
  for (const raw of sources) {
    const source = record(raw);
    if (sha256(fs.readFileSync(String(source.path))) !== source.sha256 ||
        (source.originalPath && sha256(fs.readFileSync(String(source.originalPath))) !== source.originalSha256)) {
      throw new Error(`Prepared evidence changed: ${source.path}`);
    }
  }
  const uploads = Array.isArray(manifest.uploadFiles) ? manifest.uploadFiles : [];
  for (const raw of uploads) {
    const upload = record(raw);
    if (sha256(fs.readFileSync(String(upload.path))) !== upload.sha256) {
      throw new Error(`Direct upload changed: ${upload.path}`);
    }
  }
}

function escape(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

function imageMime(bytes: Buffer): string | undefined {
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "image/png";
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "image/jpeg";
  if (/^GIF8[79]a/.test(bytes.subarray(0, 6).toString("ascii"))) return "image/gif";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return undefined;
}

export function buildDescription(report: HumanReport, htmlName: string, markdownName: string, direct: Attachment[]): string {
  return [
    `Summary:\n實際：${report.summary.actual}\n預期：${report.summary.expected}`,
    `Preconditions:\n${report.preconditions.map(item => `- ${item}`).join("\n")}`,
    `Repro Steps:\n${report.steps.map((item, index) => `${index + 1}. ${item}`).join("\n")}`,
    `Result:\n${report.result}\n中文摘要：${report.summary.actual}`,
    `Expect Result:\n${report.expectResult}\n中文摘要：${report.summary.expected}`,
    `Environment:\n${report.environment}`,
    `Reproducibility / Scope:\n${report.scope}`,
    `Attachments:\nDetailed reproduction and technical notes (download from HTML): "${markdownName}"\nEvidence images and captions: "${htmlName}"${direct.map(item => `\n{${path.basename(item.path)}}`).join("")}`,
    "<Codex Reviewed>"
  ].join("\n\n");
}

const ZOOM_SCRIPT = `const dialog=document.getElementById('zoom');let trigger;
document.querySelectorAll('button[data-image]').forEach(button=>button.addEventListener('click',()=>{trigger=button;dialog.querySelector('img').src=document.getElementById(button.dataset.image).src;dialog.showModal();}));
dialog.querySelector('button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{dialog.querySelector('img').removeAttribute('src');trigger?.focus();});`;

export function prepareHumanDelivery(
  outputDir: string,
  shortDescription: string,
  report: HumanReport,
  attachments: Attachment[],
  verificationContract?: RecordValue
) {
  const deliveryDir = path.join(outputDir, "delivery");
  const stem = path.basename(outputDir).replace(/[^A-Za-z0-9._-]/g, "_");
  const htmlName = `[Evidence] ${stem}-Evidence.html`;
  const markdownName = `[For AI] ${stem}-Reproduction.md`;
  const htmlPath = path.join(deliveryDir, htmlName);
  const markdownPath = path.join(deliveryDir, markdownName);
  const imageMembers: Array<Attachment & { bytes: Buffer; mime: string }> = [];
  const direct: Attachment[] = [];
  const sourceAttachments = attachments.map(item => {
    const bytes = fs.readFileSync(item.path);
    if (["highlight", "spec", "expected"].includes(item.group)) {
      const mime = imageMime(bytes);
      if (mime) imageMembers.push({ ...item, bytes, mime });
      else direct.push(item); // Spec source TXT/PDF remains an independent upload.
    } else if (item.group !== "actual") direct.push(item);
    return {
      ...item, bytes: bytes.length, sha256: sha256(bytes),
      ...(item.sourcePath ? { sourceSha256: sha256(fs.readFileSync(item.sourcePath)) } : {}),
      ...(item.originalPath ? { originalSha256: sha256(fs.readFileSync(item.originalPath)) } : {})
    };
  });
  const names = [htmlName, markdownName, ...attachments.map(item => path.basename(item.path))].map(name => name.toLowerCase());
  if (new Set(names).size !== names.length) throw new Error("Attachment filenames must be unique within this issue");

  const description = buildDescription(report, htmlName, markdownName, direct);
  const markdown = [
    `# ${shortDescription}`,
    `## Description/Suggestion\n\n${description}`,
    `## Detailed reproduction\n\n${report.detailedReproduction}`,
    `## Technical notes\n\n${report.technicalNotes || "No additional technical notes provided."}`,
    `## Local evidence provenance\n\n\x60\x60\x60json\n${JSON.stringify(sourceAttachments, null, 2)}\n\x60\x60\x60`,
    ...(verificationContract ? [`## Verification contract\n\n\x60\x60\x60json\n${JSON.stringify(verificationContract, null, 2)}\n\x60\x60\x60`] : [])
  ].join("\n\n") + "\n";

  const figures = imageMembers.map((item, index) => `<figure><button class="image-button" type="button" data-image="image-${index}" aria-label="放大 ${escape(path.basename(item.path))}"><img id="image-${index}" alt="${escape(item.caption || path.basename(item.path))}" src="data:${item.mime};base64,${item.bytes.toString("base64")}"></button><figcaption>${escape(item.caption || path.basename(item.path))}</figcaption></figure>`);
  const actualFigures = figures.filter((_, index) => imageMembers[index].group === "highlight");
  const expectedFigures = figures.filter((_, index) => imageMembers[index].group !== "highlight");
  const specText = direct.filter(item => item.group === "spec" && path.extname(item.path).toLowerCase() === ".txt")
    .map(item => `<figure><figcaption>${escape(path.basename(item.path))}</figcaption><pre>${escape(fs.readFileSync(item.path, "utf8"))}</pre></figure>`).join("");
  const scriptHash = crypto.createHash("sha256").update(ZOOM_SCRIPT).digest("base64");
  const html = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'sha256-${scriptHash}'; base-uri 'none'; form-action 'none'">
<title>${escape(shortDescription)}</title><style>
*{box-sizing:border-box}body{margin:0;background:#f1f4f8;color:#17263c;font:16px/1.6 system-ui,sans-serif}main{max-width:1160px;margin:auto;padding:28px}h1{font-size:26px;line-height:1.4}h2{font-size:20px;margin-top:0}h3{font-size:16px}section{background:white;border:1px solid #dbe2ec;border-radius:14px;padding:24px;margin:20px 0}p,li,figcaption{overflow-wrap:anywhere}pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}.comparison{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0 0 20px}img{max-width:100%;height:auto;display:block}.image-button{display:block;width:100%;padding:0;background:#f6f8fb;border:1px solid #dbe2ec;border-radius:8px;overflow:hidden;cursor:zoom-in}figcaption{font-size:14px;color:#52647c;margin-top:8px}a{color:#2359a8}dialog{max-width:96vw;max-height:94vh;padding:16px;border:0;border-radius:12px;overflow:auto}dialog::backdrop{background:#101c30cc}dialog img{max-width:none}dialog button{position:sticky;top:0;padding:8px 16px;cursor:pointer}details{margin-top:16px}summary{cursor:pointer}@media(max-width:700px){main{padding:16px}section{padding:18px}.comparison{grid-template-columns:1fr}h1{font-size:21px}}
</style></head><body><main>
<h1>${escape(shortDescription)}</h1>
<section><h2>這是什麼問題</h2><p><strong>實際：</strong>${escape(report.summary.actual)}</p><p><strong>預期：</strong>${escape(report.summary.expected)}</p></section>
<section><h2>怎麼看到問題</h2><h3>準備事項</h3><ul>${report.preconditions.map(item => `<li>${escape(item)}</li>`).join("")}</ul><ol>${report.steps.map(item => `<li>${escape(item)}</li>`).join("")}</ol></section>
<section><h2>看圖對照</h2><div class="comparison"><div><h3>實際結果</h3>${actualFigures.join("")}</div><div><h3>預期／規格</h3>${expectedFigures.join("")}${specText}${!expectedFigures.length && !specText ? `<pre>${escape(report.expectResult)}</pre>` : ""}</div></div></section>
<section><h2>這次確認到哪裡</h2><pre>${escape(report.scope)}</pre><details><summary>環境資訊</summary><pre>${escape(report.environment)}</pre></details><p><a download="${escape(markdownName)}" href="data:text/markdown;charset=utf-8;base64,${Buffer.from(markdown).toString("base64")}">下載 For AI 詳細重現檔</a></p>${direct.length ? `<h3>另附檔案</h3><ul>${direct.map(item => `<li>${escape(path.basename(item.path))}</li>`).join("")}</ul>` : ""}</section>
</main><dialog id="zoom" aria-label="原尺寸圖片"><button type="button">關閉</button><img alt="原尺寸證據圖片"></dialog><script>${ZOOM_SCRIPT}</script></body></html>`;
  fs.mkdirSync(deliveryDir, { recursive: true });
  fs.writeFileSync(markdownPath, markdown, { encoding: "utf8", flag: "wx" });
  fs.writeFileSync(htmlPath, html, { encoding: "utf8", flag: "wx" });
  return {
    description,
    sourceAttachments,
    uploadFiles: [{ group: "evidence", path: htmlPath }, ...direct].map(item => {
      const bytes = fs.readFileSync(item.path);
      return { ...item, bytes: bytes.length, sha256: sha256(bytes) };
    }),
    embeddedAttachments: [
      ...imageMembers.map(item => ({ group: item.group, path: item.path, bytes: item.bytes.length, sha256: sha256(item.bytes), embeddedIn: { path: htmlPath, kind: "html-image" } })),
      { group: "for-ai", path: markdownPath, bytes: Buffer.byteLength(markdown), sha256: sha256(markdown), embeddedIn: { path: htmlPath, kind: "html-md" } }
    ],
    humanDelivery: { htmlPath, markdownPath, htmlSha256: sha256(html), markdownSha256: sha256(markdown), descriptionSha256: sha256(description) }
  };
}
