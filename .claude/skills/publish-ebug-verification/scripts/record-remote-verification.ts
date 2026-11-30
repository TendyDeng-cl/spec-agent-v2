#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

type R = Record<string, unknown>;
function rec(value: unknown): R { return value && typeof value === "object" && !Array.isArray(value) ? value as R : {}; }
function text(value: unknown): string { return typeof value === "string" ? value.trim() : ""; }
function required(value: R, key: string): string { const result = text(value[key]); if (!result) throw new Error(`${key} is required`); return result; }
function load(): R { const [first, second] = process.argv.slice(2); if (!first || first === "--help") { process.stdout.write("Usage: record-remote-verification.ts <config.json> | --config-json '<json>'\n"); process.exit(first ? 0 : 1); } return rec(first === "--config-json" ? JSON.parse(second || "") : JSON.parse(fs.readFileSync(first, "utf8"))); }

function main(config: R): R {
  const verificationPath = path.resolve(required(config, "verificationPath"));
  const verification = rec(JSON.parse(fs.readFileSync(verificationPath, "utf8")));
  const attemptDir = path.dirname(verificationPath);
  const evidencePackage = rec(JSON.parse(fs.readFileSync(path.join(attemptDir, "evidence", "evidence-package.json"), "utf8")));
  const expected = Array.isArray(evidencePackage.attachments) ? evidencePackage.attachments.map((item) => text(rec(item).filename)).filter(Boolean) : [];
  const uploaded = Array.isArray(config.uploadedAttachments) ? config.uploadedAttachments.map(text).filter(Boolean) : [];
  if (expected.length !== uploaded.length || expected.some((name) => !uploaded.includes(name))) throw new Error("uploadedAttachments must exactly match the Evidence Package");
  const expectedTag = ["verified", "verified_with_follow_up"].includes(required(verification, "result")) ? "[Agent][Verification][Passed]" : "[Agent][Verification][Failed]";
  if (required(config, "tag") !== expectedTag) throw new Error(`tag must be ${expectedTag}`);
  if (config.commentVisible !== true) throw new Error("commentVisible must confirm the saved comment in remote history");
  const postedAt = required(config, "postedAt");
  if (Number.isNaN(Date.parse(postedAt))) throw new Error("postedAt must be ISO-8601");
  const output = path.join(attemptDir, "remote-update.json");
  if (fs.existsSync(output)) throw new Error(`Remote update record already exists: ${output}`);
  const record = { schemaVersion: "ebug_remote_verification_update/v1", bugCode: required(verification, "bugCode"), verificationId: required(verification, "verificationId"), localResult: required(verification, "result"), postedAt, postedBy: required(config, "postedBy"), tag: expectedTag, uploadedAttachments: uploaded, commentVisible: true };
  fs.writeFileSync(output, `${JSON.stringify(record, null, 2)}\n`, { flag: "wx" });
  return { remoteUpdatePath: output, record };
}

try { process.stdout.write(`${JSON.stringify(main(load()), null, 2)}\n`); } catch (error) { process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`); process.exit(1); }
