#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

type R = Record<string, unknown>;
function rec(value: unknown): R { return value && typeof value === "object" && !Array.isArray(value) ? value as R : {}; }
function text(value: unknown): string { return typeof value === "string" ? value.trim() : ""; }
function required(r: R, key: string): string { const value = text(r[key]); if (!value) throw new Error(`${key} is required`); return value; }
function load(): R { const [first, second] = process.argv.slice(2); if (!first || first === "--help") { process.stdout.write("Usage: update-local-ebug-state.ts <config.json> | --config-json '<json>'\n"); process.exit(first ? 0 : 1); } return rec(first === "--config-json" ? JSON.parse(second || "") : JSON.parse(fs.readFileSync(first, "utf8"))); }

function statusSync(config: R): R {
  const ebugDir = path.resolve(required(config, "ebugDir")); const manifestPath = path.join(ebugDir, "manifest.json"); const manifest = rec(JSON.parse(fs.readFileSync(manifestPath, "utf8"))); const ebug = rec(manifest.ebug);
  if (required(config, "bugCode") !== required(ebug, "bugCode")) throw new Error("Observed BugCode does not match manifest");
  if (config.bugCodeVisible !== true) throw new Error("Remote status requires visible matching BugCode");
  const observedAt = required(config, "observedAt"); if (Number.isNaN(Date.parse(observedAt))) throw new Error("observedAt must be ISO-8601");
  const snapshot = { schemaVersion: "ebug_remote_status/v1", syncId: required(config, "syncId"), observedAt, workflowState: required(config, "workflowState"), statusLog: required(config, "statusLog"), closedBuildNo: text(config.closedBuildNo), testingRequests: Array.isArray(config.testingRequests) ? config.testingRequests : [], statusHistory: Array.isArray(config.statusHistory) ? config.statusHistory.map(text).filter(Boolean) : [], bugCodeVisible: true };
  const checks = Array.isArray(ebug.remoteStatusChecks) ? ebug.remoteStatusChecks : [];
  fs.writeFileSync(manifestPath, `${JSON.stringify({ ...manifest, ebug: { ...ebug, remoteStatus: snapshot, remoteStatusChecks: [...checks, snapshot] } }, null, 2)}\n`, "utf8");
  return { manifestPath, remoteStatus: snapshot };
}

try { const config = load(); if (required(config, "action") !== "status_sync") throw new Error("action must be status_sync"); process.stdout.write(`${JSON.stringify(statusSync(config), null, 2)}\n`); } catch (error) { process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`); process.exit(1); }
