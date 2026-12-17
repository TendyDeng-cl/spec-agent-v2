import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('user-requested Notes and fixture-free journeys are opt-in, preserving legacy defaults', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'ebug-form-contract-'));
  try {
    const attachments = ['actual', 'spec', 'highlight'].map(group => {
      const file = path.join(temp, `${group}.txt`);
      fs.writeFileSync(file, group);
      return { group, path: file };
    });
    const expected = {product:'MyEdit', productId:'274', templateId:'23364', version:'5.10.0', buildNo:'10140022', parentTR:'TR260918-069', featureName:'Tool', bugBelong:'RD', attachments};
    const live = {...expected, bugSource:'QA', severity:'Must Fix', priority:'N/A', previousBuild:'Unknown', reproduceOut:2, reproduceTimes:2, shortDescription:'MyEdit 5.10.0 - [AIAgent]Tool: UI differs', description:'Repro Steps:\n1. Open the tool.\n\nResult:\nUI differs. (ref to attachment)\n\nExpect Result:\nUI should match.\n\nNote:\nRaised by 10/14 UI Review meeting\nwait for new design', createButtonPresent:true, bugCodePresent:false, attachments:attachments.map(a=>path.basename(a.path))};
    const run = (policy: Record<string,unknown>) => {
      const configFile = path.join(temp, 'snapshot.json');
      fs.writeFileSync(configFile, JSON.stringify({expected:{...expected,...policy},live}));
      const result = spawnSync(process.execPath, ['.codex/skills/create-ebug/scripts/validate-ebug-form-contract.ts',configFile], {encoding:'utf8'});
      assert.equal(result.stderr, '');
      return JSON.parse(result.stdout) as {result:string;errors:string[]};
    };
    assert.equal(run({allowNote:true,requiresFixture:false}).result, 'pass');
    for (const priority of ['Must Fix', 'Better Fix']) {
      live.priority = priority;
      assert.deepEqual(run({allowNote:true,requiresFixture:false}).errors, [`priority: expected N/A, observed ${priority}`]);
      assert.equal(run({allowNote:true,requiresFixture:false,priorityBefore:priority}).result, 'pass');
      assert.equal(run({allowNote:true,requiresFixture:false,priorityBefore:'N/A',priorityOverride:priority}).result, 'pass');
    }
    live.priority = 'N/A';
    assert.deepEqual(run({allowNote:true,requiresFixture:false,priorityOverride:'Better Fix'}).errors, ['priority: expected Better Fix, observed N/A']);
    live.priority = 'N/A';
    assert.deepEqual(run({}).errors, ['Description must contain ordered Repro Steps, one-sentence Result, and Expect Result','Missing fixture evidence']);
    assert.deepEqual(run({allowNote:true}).errors, ['Missing fixture evidence']);
    assert.equal(live.description.includes('Raised by 10/14 UI Review meeting'), true);

    // Runner findings use [AIAgent], AI exploratory [AIFound], QA manual testing [Manual]; never two.
    for (const tag of ['[AIFound]', '[Manual]']) {
      live.shortDescription = `MyEdit 5.10.0 - ${tag}Tool: UI differs`;
      assert.equal(run({allowNote:true,requiresFixture:false}).result, 'pass');
    }
    for (const tags of ['[AIFound][AIAgent]', '[Manual][AIAgent]']) {
      live.shortDescription = `MyEdit 5.10.0 - ${tags}Tool: UI differs`;
      assert.deepEqual(run({allowNote:true,requiresFixture:false}).errors, ['Short Description must use exactly one source tag: [AIAgent], [AIFound] or [Manual]']);
    }
    live.shortDescription = 'MyEdit 5.10.0 - [Agent Filed]Tool: UI differs';
    assert.deepEqual(run({allowNote:true,requiresFixture:false}).errors, ['Short Description violates the required title format']);
    live.shortDescription = 'MyEdit 5.10.0 - [AIAgent]Tool: UI differs';

    // Side Effect reports require the user-defined previous-build/production pair,
    // even without the generic allowNote opt-in; unrelated Note text is retained.
    live.shortDescription = 'MyEdit 5.10.0 - [AIAgent][Side Effect]Tool: UI differs';
    live.previousBuild = 'No';
    const body = live.description.split('\n\nNote:\n')[0];
    live.description = `${body}\n\nNote:\nProduction: [OK]\nUser-confirmed production comparison`;
    assert.equal(run({requiresFixture:false}).result, 'pass');
    for (const previousBuild of ['Yes', 'Unknown']) {
      live.previousBuild = previousBuild;
      assert.deepEqual(run({requiresFixture:false}).errors, [`previousBuild: expected No, observed ${previousBuild}`]);
    }
    live.description = `${body}\n\nNote:\nProduction: [NG]`;
    live.previousBuild = 'Yes';
    assert.equal(run({requiresFixture:false}).result, 'pass');
    for (const previousBuild of ['No', 'Unknown']) {
      live.previousBuild = previousBuild;
      assert.deepEqual(run({requiresFixture:false}).errors, [`previousBuild: expected Yes, observed ${previousBuild}`]);
    }
    live.previousBuild = 'No';
    for (const invalid of [body, `${body}\n\nNote:\nProduction: [OK]\nProduction: [NG]`, `${body}\n\nNote:\nProduction: [OK]\nProduction: [OK]`]) {
      live.description = invalid;
      assert.deepEqual(run({requiresFixture:false}).errors, ['Side Effect Note must contain exactly one Production: [OK] or Production: [NG] line']);
    }
    // A production line in Result is not the required Note.
    live.description = body.replace('UI differs. (ref to attachment)', 'Production: [OK] (ref to attachment)');
    assert.deepEqual(run({requiresFixture:false}).errors, ['Side Effect Note must contain exactly one Production: [OK] or Production: [NG] line']);
  } finally {
    const relative = path.relative(path.resolve(os.tmpdir()), path.resolve(temp));
    assert.ok(relative.startsWith('ebug-form-contract-') && !relative.includes(path.sep));
    fs.rmSync(temp,{recursive:true,force:true});
  }
});
