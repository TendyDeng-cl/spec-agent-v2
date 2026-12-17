import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('Side Effect maps one production Note to previous build while Priority (RD) stays with RD', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'ebug-side-effect-'));
  try {
    const attachments = ['actual', 'spec', 'highlight', 'fixture'].map(group => {
      const file = path.join(temp, `${group}.txt`);
      fs.writeFileSync(file, group);
      return {group, path:file};
    });
    const expected = {product:'MyEdit',productId:'274',templateId:'23364',version:'5.10.0',buildNo:'10162257',parentTR:'TR260918-069',featureName:'Tool',bugBelong:'RD',attachments};
    const body = 'Repro Steps:\n1. Open the tool.\n\nResult:\nPlayback continues. (ref to attachment)\n\nExpect Result:\nPlayback should stop.';
    const live = {...expected,bugSource:'QA',severity:'Must Fix',priority:'N/A',previousBuild:'Unknown',reproduceOut:2,reproduceTimes:2,shortDescription:'MyEdit 5.10.0 - [AIAgent]Tool: Playback continues',description:body,createButtonPresent:true,bugCodePresent:false,attachments:attachments.map(a=>path.basename(a.path))};
    const run = (policy: Record<string,unknown> = {}) => {
      const file = path.join(temp,'snapshot.json');
      fs.writeFileSync(file,JSON.stringify({expected:{...expected,...policy},live}));
      const result=spawnSync(process.execPath,['.codex/skills/create-ebug/scripts/validate-ebug-form-contract.ts',file],{encoding:'utf8'});
      assert.equal(result.stderr,'');
      return JSON.parse(result.stdout) as {result:string;errors:string[]};
    };
    // Ordinary bugs keep previous build Unknown and leave a new Priority (RD) at N/A.
    assert.equal(run().result,'pass');
    live.priority='Must Fix';
    assert.deepEqual(run().errors,['priority: expected N/A, observed Must Fix']);
    // An existing Priority (RD) captured as priorityBefore is preserved, not overwritten.
    assert.equal(run({priorityBefore:'Must Fix'}).result,'pass');
    live.priority='N/A';
    assert.deepEqual(run({priorityBefore:'Must Fix'}).errors,['priority: expected Must Fix, observed N/A']);

    // Demo fails while Production is unaffected: previous build No with Production: [OK].
    live.shortDescription='MyEdit 5.10.0 - [AIAgent][Side Effect]Tool: Playback continues';
    live.previousBuild='No';
    live.description=`${body}\n\nNote:\nProduction: [OK]\nExisting note retained`;
    assert.equal(run().result,'pass');
    for (const previousBuild of ['Yes','Unknown']) {
      live.previousBuild=previousBuild;
      assert.deepEqual(run().errors,[`previousBuild: expected No, observed ${previousBuild}`]);
    }
    // The same issue on Production: previous build Yes with Production: [NG].
    live.description=`${body}\n\nNote:\nProduction: [NG]`;
    live.previousBuild='Yes';
    assert.equal(run().result,'pass');
    live.previousBuild='No';
    assert.deepEqual(run().errors,['previousBuild: expected Yes, observed No']);
    for (const invalid of [body,`${body}\n\nNote:\nProduction: [OK]\nProduction: [NG]`,`${body}\n\nNote:\nProduction: [OK]\nProduction: [OK]`]) {
      live.description=invalid;
      assert.deepEqual(run().errors,['Side Effect Note must contain exactly one Production: [OK] or Production: [NG] line']);
    }
    live.description=body.replace('Playback continues. (ref to attachment)','Production: [OK] (ref to attachment)');
    assert.deepEqual(run().errors,['Side Effect Note must contain exactly one Production: [OK] or Production: [NG] line']);
  } finally {
    fs.rmSync(temp,{recursive:true,force:true});
  }
});
