import {checks} from './layout.ts'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

import assert from 'node:assert/strict'
import {readRecords} from '../../../../../../scripts/lib/csv.ts'
const dir=import.meta.dirname
const read=(f:string)=>readFileSync(join(dir,f),'utf8').replaceAll('\r\n','\n')
const load=(f:string)=>JSON.parse(read(f))
const csv=(f:string)=>readRecords(read(f))
const c=csv('coverage.csv'), groups=csv('review-coverage.csv')
const unique=(ids:string[])=>assert.equal(ids.length,new Set(ids).size)
unique(c.map(r=>r.Claim))
const source=c.filter(r=>r.SourceText)
assert.equal(source.length,550)
assert.equal(source.filter(r=>r.Retest).length,68)
assert.equal(source.filter(r=>r.Manual).length,180)
assert.equal(source.filter(r=>r.Full).length,351)
assert.equal(c.filter(r=>r.Status==='not_testable'&&!r.Full&&!r.Retest&&!r.Manual&&r.Reason).length,19)
const input=load('casebook-source.json')
assert.deepEqual(source.map(r=>r.Claim+r.Status).sort(),input.baseline.map((r:Record<string,string>)=>r.Claim+r.Status).sort())
const suites:Record<string,Record<string,string>>={}
for(const [scope,folder] of [['Full',''],['Retest','../20261217-100002/'],['Manual','../20261217-100003/']]){
 const rows=csv(folder+'draft.csv'),trace=load(folder+'source-map.json')
 unique(rows.map(r=>r.ID))
 assert.deepEqual(trace.map((t:{ID:string})=>t.ID),rows.map(r=>r.ID))
 const expected=c.filter(x=>x[scope])
 const count=(v:Record<string,string>)=>checks(scope==='Retest'?v.RetestText:v.Text).flatMap(x=>x.split('\n')).length
 assert.equal(rows.reduce((n,r)=>n+r['Expected Result'].split('\n').length,0),expected.reduce((n,v)=>n+count(v),0))
 for(const r of rows){
  const vals=expected.filter(x=>x[scope]===r.ID)
  const lines=r['Expected Result'].split('\n'),acts=r.Action.split('\n')
  assert.equal(vals.reduce((n,v)=>n+count(v),0),lines.length,r.ID)
  const t=trace[rows.indexOf(r)]
  for(const v of vals){
   const text=scope==='Retest'?v.RetestText:v.Text
   if(t.journey){
    const labels:string[]=[]
    for(const j of t.journey){
     if(!j.observe_claims.includes(v.Claim))continue
     const ns=acts.flatMap((a,i)=>a.startsWith((i+1)+'. ['+j.id+'] ')?[i+1]:[])
     assert(ns.length)
     const label=j.id+' A'+ns[0]+(ns.length>1?'–A'+ns.at(-1):'')
     assert(r.Notes.includes(label+' — '+j.goal))
     labels.push(label)
    }
    assert(labels.length&&checks(text).every(part=>lines.includes('['+labels.join(', ')+'] ['+v.Claim+'] '+part)),v.Claim)
   }else assert(text.replace(/^\[TC-\d+\] /,'').split('\n').every(part=>lines.includes(part)),v.Claim)
  }
  if(t.journey){
   const original=input[scope.toLowerCase()].find((d:{ID:string})=>d.ID===r.ID)
   assert.deepEqual(t,original)
   assert(r.Precondition.includes(t.url))
   for(const v of vals){
    const k=scope==='Full'?'SourceText':'SourceRetestText'
    assert.equal(v[k],input.baseline.find((x:{Claim:string})=>x.Claim===v.Claim)[k])
   }
  }
  if(scope==='Manual')assert(load(folder+'phases.json').needs[r.ID].includes('manual-user'))
  suites[scope+' '+r.ID]=r
 }
 const stale=/P1–P5|suite preflight|parallel_worker|Ego Lite|Contract Runner|preflight\.md|2\.0 (Mini|Fast)|5 or fewer|prior video, Summary|the block comes only on Continue|unsuppressed Back to Outline|after dismissing its dialog|named today's date|each of the four models|Tick 「Don't show again」 and click Back to Outline/i
 for(const f of ['draft.csv','requirements.md','source-map.json'])assert.doesNotMatch(read(folder+f),stale)
 console.log(scope,rows.length,expected.length)
}
assert(!suites['Full TC-208']&&!suites['Retest TC-208'])
assert.match(suites['Manual TC-208'].Notes,/MANUAL ONLY/)
assert.equal(source.filter(v=>v.Manual==='TC-208').length,8)
assert.deepEqual(groups.map(r=>r.Group),Array.from({length:15},(_,i)=>'G'+(i+1)))
assert.deepEqual(source.filter(r=>r.Reason.startsWith('Removed by QA scope')).map(r=>r.Original).sort(),['TC-045','TC-045','TC-158','TC-158','TC-176','TC-176'])
for(const g of groups){
 if(g.Group==='G12'){assert.equal(g.Rows,'Excluded: TC-323 removed by QA, no mismatched storyboard fixture');continue}
 if(g.Group==='G8'){assert.equal(g.Rows,'Excluded: native two-line cues unavailable on Demo');continue}
 for(const id of g.Rows.split(', ')){
  const r=suites[id.startsWith('TC-')?'Full '+id:id]
  assert(r&&r.Precondition&&r.Action&&r['Expected Result']&&r['Spec Ref'],g.Group+' '+id)
 }
}
const extra=Array.from({length:29},(_,i)=>'TC-'+(301+i)).filter(id=>!['TC-309','TC-323','TC-315','TC-316','TC-318','TC-319'].includes(id))
assert.deepEqual(extra,csv('draft.csv').slice(31).map(r=>r.ID))
for(const id of extra)assert(groups.some(r=>r.Rows.includes(id)))
for(const [key,pattern] of Object.entries({
 'Manual TC-023':/before Outline generation completes.*YYYYMMDD[\s\S]*top bar and My Projects show the generated Title/,
 'Manual TC-100':/outer Regenerate Storyboard button shows no credit/,
 'Manual TC-124':/outer Regenerate All Videos button shows no credit/,
 'Full TC-202':/different enabled model/,'Full TC-203':/recorded pre-Apply selection/,
 'Full TC-204':/Seedance 2\.5 Flash, Seedance 2\.5, Seedance 2\.0/,
 'Full TC-206':/4000\/4000/,'Full TC-207':/silent sixth person does not block/,
 'Full TC-226':/new browser tab/,'Retest TC-226':/new browser tab/,
 'Retest TC-224':/X retains the completed clip 4/,'Retest TC-227':/No outline-editing hint/
}))assert.match(Object.values(suites[key]).join('\n'),pattern,key)
console.log('Verified original and revised coverage, checkpoints, web fixtures and 13 active groups and the explicit G8 and G12 exclusions.')

