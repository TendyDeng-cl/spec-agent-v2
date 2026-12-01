// Build the Product Beautifier (web) draft from the one-time conversion of the MyEdit web spec contract runner
// agent's contracts and cases (REQ-001). Inputs, all English, in ./conversion/:
//   contracts.json  every source contract with its R- id, kind, source slide / document and English statement
//   openq.json      the source's open questions in English
//   cases.json      the source cases in their execution order: id, English title, budget, phase segment
//   rulings.json    user rulings and TR tickets after the W1 round (REQ-006 – REQ-009)
//   rows-*.json     each source case's rows (section, precondition, action, expected, priority, claims, notes, source)
// Writes requirements.md, draft.csv, phases.json and boards.json beside this script.
// Usage: node library/myedit-biz/product-beautifier/web/drafts/20261125-121321/build-draft.ts
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const conv = (f: string) => JSON.parse(readFileSync(join(here, 'conversion', f), 'utf8'));

type Contract = { id: string; rid: string; kind: string; section: string; slide?: number; node?: string; node_id?: string;
  doc?: string; text_en: string; reason_en?: string };
type Row = { section: string; precondition: string; action: string; expected: string; priority: string; claims: string[];
  fixtures: string[]; notes: string; source: string };
type Case = { id: string; title_en: string; phase: string; segment: string; budget?: { gen?: number; credits?: number; downloads?: number };
  manual?: boolean };

const contracts: Contract[] = conv('contracts.json');
const openq: { id: string; status: string; question_en: string; assumption_en: string; affects: string[] }[] = conv('openq.json');
const meta: { phases: { id: string; name: string; note: string; segments: { id: string; name: string; note?: string }[] }[]; cases: Case[] } = conv('cases.json');
const rowsByCase = new Map<string, { title_en: string; rows: Row[] }>();
for (const f of readdirSync(join(here, 'conversion')).filter(f => /^rows-\d+\.json$/.test(f)))
  for (const c of conv(f)) rowsByCase.set(c.case, c);

const rid = new Map(contracts.map(c => [c.id, c.rid]));

// Sections of the table, in user-journey order (formats.md)
const SECTIONS = ['Entry', 'Import and upload errors', 'Settings', 'Background colors', 'Generation and credits',
  'Result viewer and toolbar', 'Replace, download and open', 'Continue in other tools', 'Account and credit gates',
  'My Generated Assets', 'Photo Editor', 'Manual quality review'];

// Rows keep their case's execution order inside each section; TC ids follow that final order.
const ordered: { row: Row; kase: Case; n: number }[] = [];
for (const kase of meta.cases) {
  const src = rowsByCase.get(kase.id);
  if (!src) throw new Error(`No rows for ${kase.id}`);
  src.rows.forEach((row, n) => ordered.push({ row, kase, n }));
}
const bad = ordered.filter(o => !SECTIONS.includes(o.row.section));
if (bad.length) throw new Error(`Unknown section: ${bad.map(o => `${o.row.source} "${o.row.section}"`).join(', ')}`);
ordered.sort((a, b) => SECTIONS.indexOf(a.row.section) - SECTIONS.indexOf(b.row.section)
  || meta.cases.indexOf(a.kase) - meta.cases.indexOf(b.kase) || a.n - b.n);

const csvCell = (s: string) => /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const header = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const lines = [header.join(',')];
const tcOf = new Map<string, string[]>(); // source case id → TC ids
const tcByContract = new Map<string, string[]>();
const idOf = new Map<string, string>(); // `<source case>#<row index>` → TC id
const out: string[][] = []; // rows in file order, cells in header order
ordered.forEach((o, i) => {
  const id = `TC-${String(i + 1).padStart(3, '0')}`;
  const refs = [...new Set(o.row.claims)].map(c => { const r = rid.get(c); if (!r) throw new Error(`Unknown claim ${c} in ${o.row.source}`); return r; });
  for (const c of o.row.claims) tcByContract.set(c, [...(tcByContract.get(c) ?? []), id]);
  tcOf.set(o.kase.id, [...(tcOf.get(o.kase.id) ?? []), id]);
  idOf.set(`${o.kase.id}#${o.n}`, id);
  const notes = [o.row.notes, o.row.fixtures?.length ? `Fixtures: ${o.row.fixtures.join(', ')}` : '', `Source: ${o.row.source}`]
    .filter(Boolean).join('\n');
  out.push([id, o.row.section, o.row.precondition, o.row.action, o.row.expected, o.row.priority, refs.join(', '), notes,
    'new', 'REQ-001: converted from the source case']);
});

// REQ-002: Knowledge Center rules (conversion/kc.json): notes and Expected lines on converted rows, then new rows
// placed right after the row they extend (REQ-033); converted rows keep their ids.
const kc = conv('kc.json');
const row = (id: string) => { const r = out.find(x => x[0] === id); if (!r) throw new Error(`kc.json names ${id}, which is not a row`); return r; };
const addRefs = (r: string[], refs: string[] = []) => { r[6] = [...new Set([...r[6].split(', ').filter(Boolean), ...refs])].join(', '); };
const touched = (r: string[]) => { if (!r[9].includes('REQ-002')) r[9] += '; REQ-002: Knowledge Center rule added'; };
for (const e of kc.edits) {
  const r = row(e.id);
  if (e.expected) {
    const ls = r[4].split('\n');
    const at = e.expected_after ? ls.indexOf(e.expected_after) : -1;
    if (e.expected_after && at < 0) throw new Error(`${e.id}: no line "${e.expected_after}"`);
    ls.splice(at < 0 ? ls.length : at + 1, 0, ...e.expected.split('\n'));
    r[4] = ls.join('\n');
  }
  if (e.notes) r[7] = `${e.notes}\n${r[7]}`;
  addRefs(r, e.refs); touched(r);
}
for (const id of kc.credit_rows) { const r = row(id); r[7] = `${kc.credit_note}\n${r[7]}`; }
for (const n of kc.new_rows) {
  const at = out.indexOf(row(n.after));
  out.splice(at + 1, 0, [n.id, n.section, n.precondition, n.action, n.expected, n.priority, n.refs.join(', '), n.notes, 'new', 'REQ-002: Knowledge Center rule with no row']);
}
// REQ-006 – REQ-009: user rulings and TR tickets after the W1 round (conversion/rulings.json), on the rows they name
const rulings = conv('rulings.json');
for (const e of rulings.rows) {
  const r = row(e.id);
  for (const [from, to] of e.replace ?? []) { if (!r[4].includes(from)) throw new Error(`${e.id}: no "${from}" in its Expected Result`); r[4] = r[4].split(from).join(to); }
  if (e.expected) r[4] = e.expected;
  if (e.drop_note) r[7] = r[7].split('\n').filter((l: string) => !l.startsWith(e.drop_note)).join('\n');
  r[7] = `${e.note}\n${r[7]}`;
  addRefs(r, e.refs);
  r[9] += `; ${e.req}: ${e.reason}`;
}
const ruled = (rid: string, text: string) => {
  const e = rulings.requirements.find((x: { rid: string }) => x.rid === rid);
  if (!e) return text;
  if (!text.includes(e.replace[0])) throw new Error(`${rid}: no "${e.replace[0]}"`);
  return `${text.split(e.replace[0]).join(e.replace[1])} ${e.note}`;
};
const kcAnswered = new Map<number, string>(rulings.answered.map((a: { kc_question: number; answer: string }) => [a.kc_question, a.answer]));
const kcRows = new Map<string, string[]>(); // R- id → rows citing it
for (const r of out) for (const ref of r[6].split(', ')) if (/^R-2[34]\d$/.test(ref)) kcRows.set(ref, [...(kcRows.get(ref) ?? []), r[0]]);
for (const r of out) lines.push(r.map(s => csvCell(String(s ?? ''))).join(','));
writeFileSync(join(here, 'draft.csv'), '﻿' + lines.join('\r\n') + '\r\n');

// requirements.md: one line per contract, grouped by the source's own section, in source order
const tag = (c: Contract) => c.doc
  ? `[PM:${c.doc}; ${c.id}]`
  : `[DS:figma slide ${String(c.slide).padStart(2, '0')} ${c.node} ${c.node_id}; ${c.id}]`;
const sections = [...new Set(contracts.map(c => c.section || 'Other'))];
const req: string[] = [
  '# Product Beautifier — requirements (web)',
  'Spec: spec set `specs/2026-11-25` (30 Figma slides of 「[MyEdit Biz] Product Beautifier」 iX0CWAXfDynuI0xjDUzsQO, page 2070:2, read by the source tool;',
  'PM / RD / user answers `pm-*.md`; the source contract catalogs `contracts-*.yaml`).',
  '',
  'Converted one time from the MyEdit web spec contract runner agent (REQ-001): each source contract is one requirement,',
  'its id kept in the source tag. Statements are English translations of the source contracts; the Figma boards were not',
  're-read here (`boards.json` lists them with their fingerprints).',
  '',
];
for (const s of sections) {
  req.push(`## ${s}`);
  for (const c of contracts.filter(c => (c.section || 'Other') === s)) {
    const tail = c.kind === 'limitation-to-testable' || c.kind === 'not-testable'
      ? ` — NOT TESTABLE: ${c.reason_en || c.kind}`
      : c.kind === 'human-testable' ? ' (manual judgment)' : c.kind === 'safari-color-arrow-regression' ? ' (Safari)' : '';
    req.push(`- ${c.rid} ${tag(c)} ${ruled(c.rid, c.text_en)}${tail}`);
  }
  req.push('');
}
req.push(`## ${kc.section}`);
for (const k of kc.requirements) req.push(`- ${k.rid} ${k.tag} ${ruled(k.rid, k.text)}${k.not_testable ? ` — NOT TESTABLE: ${k.not_testable}` : ''}`);
req.push('');
const open = openq.filter(q => q.status === 'open');
const done = openq.filter(q => q.status !== 'open');
const refsOf = (ids: string[]) => {
  const r = (ids ?? []).map(i => rid.get(i)).filter(Boolean) as string[];
  const t = [...new Set((ids ?? []).flatMap(i => tcByContract.get(i) ?? []))];
  return [r.join(', '), t.join(', ')].filter(Boolean).join('; ');
};
req.push('## Open questions');
open.forEach((q, i) => req.push(`- Q-${i + 1} ${q.question_en}${q.assumption_en ? ` Assumption: ${q.assumption_en}` : ''}${refsOf(q.affects) ? ` (${refsOf(q.affects)})` : ''} [source ${q.id}]`));
// REQ-002 questions: refs name the requirement by its contract id or a row id
// a question a ruling answered (rulings.json) moves to Answered; the open ones keep counting on
type KcQ = { question_en: string; assumption_en: string; refs: string[] };
const kcRefs = (q: KcQ) => q.refs.map(x => rid.get(x) ?? x).join(', ');
kc.questions.filter((_: KcQ, i: number) => !kcAnswered.has(i)).forEach((q: KcQ, i: number) => {
  req.push(`- Q-${open.length + i + 1} ${q.question_en} Assumption: ${q.assumption_en} (${kcRefs(q)}) [REQ-002]`);
});
req.push('', '## Answered questions');
done.forEach(q => req.push(`- ${q.id}: ${q.question_en} ${q.assumption_en}${refsOf(q.affects) ? ` (${refsOf(q.affects)})` : ''}`));
kc.questions.forEach((q: KcQ, i: number) => { if (kcAnswered.has(i)) req.push(`- ${q.question_en} ${kcAnswered.get(i)} (${kcRefs(q)}) [REQ-002]`); });
// Pass 9 grid: clauses the screen may not show (check.ts flags "upload" and similar words)
const HIDDEN: [string, string, string][] = [
  ['BIZ-PB-1102-DOWNLOAD-B001', 'the uploaded file\'s base name is not kept and no sequence number is added', 'the saved file name of the download, compared with the uploaded fixture\'s name'],
  ['BIZ-PB-1030-S002-B009', 'none: "upload" is the on-screen text', 'the SEO import area text on screen'],
  ['BIZ-PB-1103-IMPORT-B001', 'the import window is not the tool\'s Edit page until an image is chosen', 'the page shown before and after a file is chosen'],
  ['BIZ-PB-1111-NOTICE-OPEN', 'the Notice opens on import, not on entry', 'the dialog appearing right after the file is chosen'],
  ['BIZ-PB-1030-S010-B001', 'no batch upload requirement', 'one image per generation in the series (manual comparison)'],
];
req.push('', '### Hidden clauses', '', '| Requirement | Hidden clause | Observed through | Rows |', '|---|---|---|---|');
for (const [id, clause, how] of HIDDEN) req.push(`| ${rid.get(id)} | ${clause} | ${how} | ${(tcByContract.get(id) ?? []).join(', ')} |`);
req.push('', '### Request ledger coverage', '', '| Ledger entry | Requirements |', '|---|---|',
  `| REQ-001 | ${contracts.filter(c => !/not-testable|limitation/.test(c.kind)).map(c => c.rid).join(', ')} |`,
  ...rulings.ledger.map((l: { req: string; covers: string }) => `| ${l.req} | ${l.covers} |`), '');
writeFileSync(join(here, 'requirements.md'), req.join('\n'));

// phases.json: the source's execution order and dispatch groups
const phases = meta.phases.map(p => ({
  id: p.id, name: p.name, round: p.id === 'W1', note: p.note,
  origin: Object.fromEntries([...meta.cases.filter(c => c.phase === p.id).flatMap(c => (tcOf.get(c.id) ?? []).map(t => [t, p.id])),
    ...p.segments.flatMap(s => (kc.phase_rows[s.id] ?? []).map((t: string) => [t, p.id]))]),
  segments: p.segments.map(s => ({ id: s.id, name: s.name, ...(s.note ? { note: s.note } : {}),
    // run order inside a segment follows each source journey, not the table's section order
    cases: meta.cases.filter(c => c.phase === p.id && c.segment === s.id)
      .flatMap(c => [...(rowsByCase.get(c.id)?.rows ?? []).keys()].map(n => idOf.get(`${c.id}#${n}`)!))
      .concat(kc.phase_rows[s.id] ?? []) })),
}));
writeFileSync(join(here, 'phases.json'), JSON.stringify({ draft: '20261125-121321', current: meta.phases.map(p => p.id), needs: {}, unavailable: {}, phases }, null, 1) + '\n');

// summary for the hand-over
const testable = contracts.filter(c => !/not-testable|limitation/.test(c.kind));
const uncovered = testable.filter(c => !tcByContract.has(c.id));
console.log(JSON.stringify({ rows: ordered.length, contracts: contracts.length, testable: testable.length, uncovered: uncovered.map(c => c.id),
  open_questions: open.length, answered: done.length,
  by_section: Object.fromEntries(SECTIONS.map(s => [s, ordered.filter(o => o.row.section === s).length])),
  by_priority: Object.fromEntries(['P1', 'P2', 'P3'].map(p => [p, ordered.filter(o => o.row.priority === p).length])),
  by_case: Object.fromEntries(meta.cases.map(c => [c.id, (tcOf.get(c.id) ?? []).length])) }, null, 1));
