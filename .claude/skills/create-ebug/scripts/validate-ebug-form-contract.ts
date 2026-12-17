import fs from 'node:fs';
import path from 'node:path';

// Validate a current-value DOM snapshot against the ebug-writing contract.
const [option, input] = process.argv.slice(2);
const config = JSON.parse(option === '--config-json' ? input : fs.readFileSync(option, 'utf8'));
const errors: string[] = [];
const expected = config.expected;
const live = config.live;
const requireMatch = (name: string, value: unknown, wanted: unknown) => {
  if (String(value) !== String(wanted)) errors.push(`${name}: expected ${wanted}, observed ${value}`);
};
for (const name of ['productId', 'templateId', 'version', 'buildNo', 'parentTR']) {
  if (!expected[name]) errors.push(`Missing resolved expected.${name}`);
  requireMatch(name, live[name], expected[name]);
}
const isUx = expected.issueClassification === 'ux' || String(live.shortDescription ?? '').includes('[UX]');
const isSideEffect = String(live.shortDescription ?? '').includes('[Side Effect]');
const requiredFixLevel = isUx ? 'Better Fix' : 'Must Fix';
if (isUx && expected.bugBelong !== 'PM') errors.push('UX bugs must belong to PM');
const requiredPriority = expected.priorityOverride ?? expected.priorityBefore ?? 'N/A';
for (const [name, wanted] of Object.entries({bugSource:'QA', bugBelong:isUx?'PM':expected.bugBelong, severity:requiredFixLevel, priority:requiredPriority})) requireMatch(name, live[name], wanted);
for (const name of ['reproduceOut','reproduceTimes']) {
  const count = Number(live[name]);
  if (!Number.isInteger(count) || count < 2 || count > 5) errors.push(`${name} must be an integer from 2 through 5`);
}
if (Number(live.reproduceOut) > Number(live.reproduceTimes)) errors.push('ReproduceOut exceeds ReproduceTimes');
// Source tag: [AIAgent] figma-runner/spec-runner, [AIFound] AI exploratory testing,
// [Manual] QA manual testing filed manually.
const title = String(live.shortDescription ?? '');
const head = `${expected.product} ${expected.version} - `;
const sourceTags = ['[AIAgent]', '[AIFound]', '[Manual]'].filter(tag => title.includes(tag));
if (!sourceTags.some(tag => title.startsWith(`${head}${tag}`)) || !title.includes(`${expected.featureName}: `)) errors.push('Short Description violates the required title format');
if (sourceTags.length > 1) errors.push('Short Description must use exactly one source tag: [AIAgent], [AIFound] or [Manual]');
if (/[.。]\s*$/.test(String(live.shortDescription ?? ''))) errors.push('Short Description must not end with a period or Chinese full stop');
if (expected.issueClassification === 'functional_spec_text_mismatch' && expected.bugBelong !== 'RD') errors.push('Functional specification text mismatches must belong to RD');
if (expected.bugBelong === 'PC-Doc' && live.shortDescription?.includes('[UI]')) errors.push('A wording-only defect cannot use [UI]');
const description = String(live.description ?? '');
// Explicitly requested Notes are permitted by ebug-writing; validate the body
// without changing or replacing the original live snapshot.
const noteBoundary = '\n\nNote:\n';
const descriptionBody = expected.allowNote === true || isSideEffect ? description.split(noteBoundary)[0] : description;
if (isSideEffect) {
  const note = description.includes(noteBoundary) ? description.slice(description.indexOf(noteBoundary) + noteBoundary.length) : '';
  const productionLines = note.split('\n').map(line => line.trim()).filter(line => /^Production: \[(OK|NG)\]$/.test(line));
  if (productionLines.length !== 1) errors.push('Side Effect Note must contain exactly one Production: [OK] or Production: [NG] line');
  else requireMatch('previousBuild', live.previousBuild, productionLines[0] === 'Production: [NG]' ? 'Yes' : 'No');
}
if (!isSideEffect) requireMatch('previousBuild', live.previousBuild, 'Unknown');
if (!/^Repro Steps:\n1\. [\s\S]+\n\nResult:\n[^\n]+\n\nExpect Result:\n[^\n]+$/.test(descriptionBody)) errors.push('Description must contain ordered Repro Steps, one-sentence Result, and Expect Result');
if (!description.includes('(ref to attachment)')) errors.push('Result must refer to attachments');
if (/(?:Build No|Environment:|Impact:|Evidence:|Severity:|Source:|TC-AID-|<GPT Reviewed>)/.test(description)) errors.push('Description contains a prohibited administrative section or internal identifier');
if (!live.createButtonPresent || live.bugCodePresent) errors.push('The snapshot is not an unpublished draft');
const files = expected.attachments ?? [];
if (!files.length) errors.push('No expected attachments');
const order = {actual:0,spec:1,highlight:2,fixture:3};
let previous = -1;
files.forEach((file: {path:string;group:keyof typeof order}, index:number) => {
  const rank = order[file.group];
  if (rank === undefined || rank < previous) errors.push(`Attachment ${index+1} violates evidence order`);
  previous = rank;
  if (!fs.existsSync(file.path) || fs.statSync(file.path).size > 5242880) errors.push(`Attachment ${index+1} is missing or over 5 MB`);
  const selected = String(live.attachments?.[index] ?? '').split(/[\\/]/).pop();
  if (selected !== path.basename(file.path)) errors.push(`Attachment ${index+1} differs from the expected file`);
});
for (const group of ['actual','spec','highlight','fixture']) {
  if (group === 'fixture' && expected.requiresFixture === false) continue;
  if (!files.some((f:{group:string})=>f.group===group)) errors.push(`Missing ${group} evidence`);
}
if ((live.attachments ?? []).length !== files.length) errors.push('Live attachment count differs from the manifest');
const result = {result:errors.length?'fail':'pass', errors, validatedAt:new Date().toISOString()};
console.log(JSON.stringify(result,null,2));
if (errors.length) process.exitCode = 1;
