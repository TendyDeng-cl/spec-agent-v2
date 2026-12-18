import {scope} from './scope.ts'
import {checks,manualSteps,splitSteps} from './layout.ts'
import {manualRevision,requirements,extra,topics,link} from './revision.ts'
const updated=new Map<string,string>()
const oldRetest=new Map<string,string>()
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {readRecords,writeRecords} from '../../../../../../scripts/lib/csv.ts'
const here=import.meta.dirname
const read=(p:string)=>readFileSync(p,'utf8').replaceAll('\r\n','\n').replace(/^\uFEFF/,'')

const base=join(here,'../20261130-112252')
const original=readRecords(read(join(base,'draft.csv')))
type Claim={id:string,text:string}
type Step={id:string,goal:string,actions:string[],observe_claims:string[]}
type LocalCase={ID:string,id:string,priority:number,url:string,setup:string,mobile?:{device:string,orientation:string},journey:Step[],claims:Claim[]}
const input=JSON.parse(read(join(here,'casebook-source.json'))) as {manual:LocalCase[],full:LocalCase[],retest:LocalCase[],baseline:Record<string,string>[]}
const contracts=input.baseline.map(r=>({id:r.Claim,status:r.Status,text:r.SourceText,reason:r.Reason,caseID:r.Original,refs:r.Requirements}))
for(const r of input.baseline)if(r.SourceRetestText)oldRetest.set(r.Claim,r.SourceRetestText)
const manualClaims=new Set(input.manual.flatMap(d=>d.claims.map(c=>c.id)))
const human=contracts.filter(c=>c.status==='human_testable'&&!manualClaims.has(c.id))
const coverage:Record<string,string>[]=[]
const manualRows=original.filter(r=>human.some(c=>c.caseID===r.ID))
const byClaim=new Map<string,string>()
const repeat=new Map<string,string>()
const manualDir='20261217-100003'
// Break only between sentences, preserving UI strings, punctuation and ordering.
function sentences(text:string){
 const quotes:string[]=[]
 return text.replace(/「[^」]*」|"[^"]*"|\([^()]*\)/g,x=>'§'+(quotes.push(x)-1)+'§')
  .split(/(?<=[.!?])\s+(?=[A-Z§])|(?<=;)\s+(?=[A-Z])/)
  .map(x=>x.replace(/§(\d+)§/g,(_,i)=>quotes[+i]))
}
const retestText=new Map<string,string>()
const numbered=(xs:string[])=>xs.map((x,i)=>(i+1)+'. '+x).join('\n')
const routed=new Map<string,string[]>()
const dated=JSON.parse(read(join(here,'../../../specs/2026-12-17/spec-set.json')))
for(const mode of ['full','retest','manual']){
 const retest=mode==='retest', manual=mode==='manual'
 const draft=manual?manualDir:retest?'20261217-100002':'20261217-100001'
 const dir=join(here,'..',draft)
 mkdirSync(dir,{recursive:true})
 const save=(name:string,data:string)=>writeFileSync(join(dir,name),data)
 const json=(name:string,data:unknown)=>save(name,JSON.stringify(data,null,2)+'\n')
 const links=new Map<string,string>(), trace:unknown[]=[], all:string[]=[]
 const req:string[]=manual?['## Manual only','Manual cases only. Human execution only.']:['','## Imported journey checks','Source: Casebook myedit-ai-mini-drama '+(retest?'S1 retest':'main suite')+'. Use the current draft rows and their linked checks, including any supplemental section.']
 const rows:Record<string,string>[]=manual?manualRows.map(r=>{
  const cs=human.filter(c=>c.caseID===r.ID)
  assert.deepEqual(cs.map(c=>c.text),r['Expected Result'].split('\n').map(x=>'['+r.ID+'] '+x))
  links.set(r.ID,r.ID)
  for(const c of cs){all.push(c.id);byClaim.set(c.id,r.ID)}
  
  const current={...r}
  manualRevision(current)
  current['Change Reason']=current['Change Reason'].replace(' during Runner suite review','')
  const mapping=manualSteps(current)
  const lines=current['Expected Result'].split('\n').map(line=>checks(line).join('\n'))
  current['Expected Result']=lines.join('\n')
  cs.forEach((c,i)=>updated.set(c.id,'['+r.ID+'] '+lines[i]))
  trace.push({ID:r.ID,mapping,claims:cs.map((c,i)=>({id:c.id,text:updated.get(c.id)})),additional:lines.slice(cs.length)})
  return {...current,Notes:['MANUAL ONLY. Use the web fixtures and the named account state.',cs[0].reason,current.Notes].filter(Boolean).join('\n')}
 }):[]
 const journeys=manual?input.manual:retest?input.retest:input.full
 for(const d of journeys){
  const {ID,priority:p}=d
  const ref='R-'+(Number(ID.slice(3))+100)
  const claims:Claim[]=d.claims, steps:Step[]=d.journey
  assert.deepEqual(new Set(steps.flatMap(j=>j.observe_claims)),new Set(claims.map(c=>c.id)))
  all.push(...claims.map(c=>c.id))
  const ids=[...new Set(claims.map(c=>'TC-'+c.id.match(/TC(\d+)/)![1]))]
  const linked=original.filter(r=>ids.includes(r.ID))
  for(const id of ids) links.set(id,ID)
  if(!retest) for(const c of claims)updated.set(c.id,c.text)
  if(retest) for(const c of claims)retestText.set(c.id,c.text)
  for(const c of claims)(retest?repeat:byClaim).set(c.id,ID)
  const section=linked[0]?.Section??'Storyboard partial failure and reopen'
  const refs=[...new Set(linked.flatMap(r=>r['Spec Ref'].match(/R-\d+/g)??[]))]
  const pre:string[]=d.setup.split(/\r?\n/).slice(d.setup.startsWith('Source:')?1:0).map((x:string)=>x.trim()).filter(Boolean)
  pre.unshift('Start URL: '+d.url)
  if(ID==='TC-235')for(let i=0;i<pre.length;i++)pre[i]=pre[i].replace('shared roster, then a verified authorized backup if needed.','shared roster. Use a verified authorized backup if needed.')
  if(d.mobile)pre.push('Phone comparison: '+d.mobile.device+' '+d.mobile.orientation)
  const actions:string[]=[]
  const checkpoints=new Map<string,string>()
  for(const j of steps){
   const start=actions.length+1
   for(const a of j.actions.flatMap(sentences).flatMap(splitSteps))actions.push('['+j.id+'] '+a)
   checkpoints.set(j.id,j.id+' A'+start+(start===actions.length?'':'–A'+actions.length))
  }
  const expected=claims.flatMap(c=>checks(c.text).map(part=>'['+steps.filter(j=>j.observe_claims.includes(c.id)).map(j=>checkpoints.get(j.id)).join(', ')+'] ['+c.id+'] '+part))
  req.push('- '+ref+' [Casebook: '+d.id+'] Journey checks for '+section+'.\n  '+claims.map(c=>c.text).join(' '))
  trace.push(d)
  rows.push({ID,Section:section,Precondition:numbered(pre.flatMap(sentences).flatMap(x=>x.split(/; +/))),Action:numbered(actions),'Expected Result':expected.join('\n'),Priority:'P'+p,'Spec Ref':[ref,...refs].join(', '),Notes:[...(manual?['MANUAL ONLY. Human execution only.']:[]),d.id+' (S'+p+'). Follow the listed order. A = action line, J = original checkpoint. Collect evidence across all listed checkpoints. Step numbers inside quotes or original TC text are local, never global.',...steps.map(j=>checkpoints.get(j.id)+' — '+j.goal),...d.setup.split('\n').filter((x:string)=>x.startsWith('Source:'))].join('\n'),Change:'new','Change Reason':'Import '+(retest?'S1 retest':'main suite')+' from Casebook'})
 }
 assert.equal(new Set(all).size,all.length)
 if(manual)assert.deepEqual(new Set(all),new Set(contracts.filter(c=>c.status==='human_testable').map(c=>c.id)))
 if(!retest&&!manual){
  assert.deepEqual(new Set(all),new Set(contracts.filter(c=>c.status==='testable').map(c=>c.id)))
  json('excluded-claims.json',contracts.filter(c=>c.status==='not_testable'))
 }
 const additions=manual||retest?[]:extra
 if(additions.length){
  req.push('## Additional PM and Design checks')
  for(const [i,topic] of topics.entries()){
   const group=additions.filter(r=>r['Spec Ref']==='R-'+(401+i))
   if(group.length)req.push('- R-'+(401+i)+' [Review '+link(i+1)+'] '+topic,...group.map(r=>'  '+r.ID+' '+r['Expected Result'].replaceAll('\n',' ')))
  }

  for(const r of additions)trace.push({ID:r.ID,source:r.Notes,requirements:r['Spec Ref'],expected:r['Expected Result'].split('\n')})
 }
 for(const r of rows)if(['TC-202','TC-203','TC-204','TC-207','TC-218','TC-226',...(retest?['TC-224','TC-227']:[]),'TC-023','TC-100','TC-124'].includes(r.ID))r['Change Reason']='2026-12-17 PM revision'
 rows.push(...additions)
 const spec=JSON.parse(read(join(base,'spec.json')))
 json('spec.json',{...spec,spec_folder:'specs/2026-12-17',spec_files:dated.files,spec_set_sha256:dated.spec_set_sha256,draft,created_at:existsSync(join(dir,'spec.json'))?JSON.parse(read(join(dir,'spec.json'))).created_at:new Date().toISOString(),title:'AI Mini Drama — '+(manual?'Manual only':retest?'S1 retest':'Casebook')})
 json('source-map.json',trace)
 if(manual){
  json('phases.json',{needs:Object.fromEntries(rows.map(r=>[r.ID,['manual-user']])),unavailable:{'manual-user':'Human execution only.'}})
 }
 const inherited=requirements(read(join(base,'requirements.md'))).replace('revise Runner S1','revise S1').replace(/^\|.*$/gm,line=>line.replace(/TC-\d+/g,id=>links.get(id)??('outside subset ('+id.slice(3)+')')))
 req.unshift('# Import scope\nSee [companion coverage](companion-coverage.csv) for every rule assigned elsewhere and [feature-wide context](feature-catalog.md) for cross-suite decisions. Numbers outside this suite are source row IDs. The original snapshot is supplemented by MyEdit PM decisions through 2026-12-17. Dated PM rules supersede older mock data. Coverage is a mapping only.\n',inherited)
 save('independent-check.md',read(join(dir,'independent-review.md')))
 save('knowledge.md',read(join(base,'knowledge.md')))
 save('feature-catalog.md','# Cross-suite baseline (original case numbers)\n\n'+requirements(read(join(base,'requirements.md'))))
 const {result,index}=scope(inherited,rows,mode)
 const observations=result.replace(/^- Q-(4|7|8) .*$/gm,(line,id)=>{
  const owner=({4:'TC-214',7:'TC-235',8:'TC-228'} as Record<string,string>)[id]
  const context=({4:'Scene tags require the Create Scene flow',7:'The threshold requires a nearly full account',8:'Project reopening requires a saved project on the source device'} as Record<string,string>)[id]
  return line.replace(/ \(TC-\d+\)\.$/,'')+(mode==='full'?' ('+owner+').':' No row: '+context+', covered by main '+owner+' outside this subset.')
 })
 routed.set(dir,index)
 req[1]=observations+(!manual&&!retest?'\n\n### Q-48\nIf extra images were created before scene-limit rejection, separate their ledger entries pending PM clarification. No video charge is expected. See TC-305.\n':'')
 save('requirements.md',req.join('\n')+'\n')
 const csv=writeRecords(Object.keys(original[0]),rows)
 save('draft.csv',csv)
 assert.deepEqual(readRecords(read(join(dir,'draft.csv'))),rows)
 console.log(draft,rows.length,'rows, original claims:',all.length)
}


const target=join(here,'coverage.csv')
for(const c of contracts){
 const tc=byClaim.get(c.id)??''
 assert.equal(Boolean(tc),c.status!=='not_testable')
 const rt=repeat.get(c.id)??''
 coverage.push({Claim:c.id,Status:c.status,Full:c.status==='testable'?tc:'',Manual:c.status==='human_testable'?tc:'',Retest:rt,RetestText:retestText.get(c.id)??'',Original:c.caseID,Requirements:c.refs,Text:updated.get(c.id)??c.text,SourceText:c.text,SourceRetestText:oldRetest.get(c.id)??'',Reason:c.reason??''})
}
for(const [folder,col] of [[here,'Full'],[join(here,'../'+manualDir),'Manual']] as const){
 for(const r of readRecords(read(join(folder,'draft.csv')))){
  if(col==='Manual'&&input.manual.some(d=>d.ID===r.ID))continue
  const start=col==='Full'?0:human.filter(c=>c.caseID===r.ID).length
  if(col==='Full'&&!extra.some(e=>e.ID===r.ID))continue
  const checksForRow=col==='Full'?r['Expected Result'].split('\n'):human.filter(c=>c.caseID===r.ID).map(c=>updated.get(c.id)!).concat((JSON.parse(read(join(folder,'source-map.json'))) as {ID:string,additional:string[]}[]).find(t=>t.ID===r.ID)!.additional)
  for(const [i,text] of checksForRow.entries()){
   if(i<start)continue
   const row:Record<string,string>=Object.fromEntries(Object.keys(coverage[0]).map(k=>[k,'']))
   coverage.push({...row,Claim:'PM-'+r.ID+'-E'+(i+1),Status:col==='Full'?'testable':'human_testable',[col]:r.ID,Text:text,Requirements:r['Spec Ref'],Reason:'2026-12-17 review'})
  }
 }
}
const groups=topics.map((Topic,i)=>({Group:'G'+(i+1),Topic,Rows:[...extra.filter(r=>r['Spec Ref']==='R-'+(401+i)).map(r=>r.ID),...({2:['TC-204'],3:['Manual TC-023','Manual TC-024'],5:['Full TC-226','Retest TC-226'],11:['Manual TC-100','Manual TC-124']} as Record<number,string[]>)[i+1]??[]].join(', '),Source:link(i+1),AlsoSee:({10:link(10).replace('14937-11355','12601-285921'),11:link(11).replace('12758-82997','12640-18059'),14:link(14).replace('64-1805','64-1806')+' '+link(14).replace('64-1805','64-1993'),15:link(15).replace('1078-274379','1096-264699')+' '+link(15).replace('1078-274379','1096-264700')} as Record<number,string>)[i+1]??''}))
assert.deepEqual(groups.filter(g=>!g.Rows).map(g=>g.Group),['G8','G12'])
groups[11].Rows="Excluded: TC-323 removed by QA, no mismatched storyboard fixture"
groups[7].Rows="Excluded: native two-line cues unavailable on Demo"
writeFileSync(join(here,'review-coverage.csv'),writeRecords(Object.keys(groups[0]),groups))
writeFileSync(target,writeRecords(Object.keys(coverage[0]),coverage))


const fullRefs=new Set<string>(), manualRefs=new Set<string>(), retestRefs=new Set<string>()
for(const [folder,refs] of [[here,fullRefs],[join(here,'../'+manualDir),manualRefs],[join(here,'../20261217-100002'),retestRefs]] as const){
 for(const r of readRecords(read(join(folder,'draft.csv'))))for(const id of r['Spec Ref'].match(/R-\d+/g)??[])refs.add(id)
}
const refs=[...new Set(original.flatMap(r=>r['Spec Ref'].match(/R-\d+/g)??[]))]
const non=contracts.filter(c=>c.status==='not_testable')
const reqRows=[...new Set([...refs,...fullRefs,...manualRefs,...non.flatMap(c=>c.refs.match(/R-\d+/g)??[])])].sort().map(Requirement=>({
 Requirement,Full:fullRefs.has(Requirement)?'included':'',Manual:manualRefs.has(Requirement)?'included':'',
 Retest:retestRefs.has(Requirement)?'included':'',Exclusion:non.find(c=>c.refs.split(', ').includes(Requirement))?.reason??''
}))
writeFileSync(join(here,'requirements-coverage.csv'),writeRecords(Object.keys(reqRows[0]),reqRows))


const owners=new Map<string,string[]>()
for(const [folder,name] of [[here,'main'],[join(here,'../'+manualDir),'manual'],[join(here,'../20261217-100002'),'retest']]){
 for(const row of readRecords(read(join(folder,'draft.csv'))))for(const ref of row['Spec Ref'].match(/R-\d+/g)??[]){
  owners.set(ref,[...owners.get(ref)??[],name+' '+row.ID])
 }
}
const definitions=new Map<string,string>()
for(const [folder] of routed)for(const m of read(join(folder,'requirements.md')).matchAll(/^- (R-\d+)\b.*$/gm))definitions.set(m[1],m[0])
for(const [folder,lines] of routed){
 const known=new Set(lines.map(line=>line.split(' ')[1]))
 const local=new Set(readRecords(read(join(folder,'draft.csv'))).flatMap(row=>row['Spec Ref'].match(/R-\d+/g)??[]))
 for(const ref of owners.keys())if(!known.has(ref)&&!local.has(ref)){
  const definition=definitions.get(ref)
  assert(definition,'Missing rule '+ref)
  lines.push(definition)
 }
 const handoff=lines.map(line=>{
  const ref=line.split(' ')[1]
  const target=owners.get(ref)??(ref==='R-053' && non.some(c=>c.refs===ref && c.reason.startsWith('Removed by QA scope')) ? ['Excluded: controlled Continue failure unavailable on Demo'] : undefined)
  assert(target?.length,'Missing coverage for '+ref)
  return {Requirement:ref,Owners:target.join(', '),Rule:line.slice(8)}
 })
 writeFileSync(join(folder,'companion-coverage.csv'),writeRecords(['Requirement','Owners','Rule'],handoff))
}
