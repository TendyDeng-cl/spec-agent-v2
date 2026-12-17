import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {specFiles,specSetHash} from '../../../../../../scripts/lib/library.ts'
const root=join(import.meta.dirname,'../../../specs/2026-12-17')
const ex=join(root,'extracted')
const save=(name:string,data:unknown)=>writeFileSync(join(ex,name),typeof data==='string'?data:JSON.stringify(data,null,2)+'\n')
type NodeRow=[string,string,string,string,string[],number[],string]
const files:Record<string,object>={},figma:Record<string,string>={},frames:object[]=[],notes:string[]=[],dates:string[]=[]
const pm=new Set<string>()
const raw:string[]=[]
for(const role of ['pm','design']){
 const doc=JSON.parse(readFileSync(join(ex,role+'-nodes.json'),'utf8'))
 const nodes=doc.nodes as NodeRow[],index=new Map(nodes.map(x=>[x[0],x]))
 const page=role==='pm'?'12399:124100':'0:1'
 const url='https://www.figma.com/design/'+doc.key+'/'+(role==='pm'?'-MyEdit--AI-Mini-Drama':'Mini-Drama')+'?node-id='
 files[role]={fileKey:doc.key,page,version:doc.version,lastModified:doc.modified}
 figma[role]=url+page.replace(':','-')
 const text:string[]=[]
 for(const [id,name,type,cap,parents,box,value] of nodes){
  const board=index.get(parents[1]??id)
  if(!board||/agent-ignore|Engine Request|100-AI QA Report|Spec Update DONE/i.test(board[1]))continue
  if(role==='pm')pm.add(id)
  if(type==='SECTION')text.push('\n## '+id+' '+name)
  const content=type==='TEXT'?value:name
  const source=role+' / '+board[1]+' / '+id
  if(type==='TEXT'){
   text.push(id+' '+value)
   if(parents.some(n=>index.get(n)?.[1].includes('說明')))notes.push('## '+source+'\n\n'+value)
  }
  if(!/(?:Reference images \(\d+\/\d+\)|Stage \d+\/\d+ project display)/i.test(content)&&/^(?:\d{4}[_ -](?!\d{4})|\(?\d{1,2}\/\d{1,2}\b)|(?:^|[^\d])(?:0?[1-9]|1[012])\/(?:0?[1-9]|[12]\d|3[01])(?!\d)/.test(content)&&!/^20\d\d[-_]\d{4}/.test(content)){
   const key=role+'-'+(dates.length+1)
   dates.push('## '+key+'\n\n'+source+'\n\n'+content)
   frames.push({role,node:id,label:content.split('\n')[0].slice(0,165),in_pdf:false,read:'dated-board-notes.md / '+key+' / '+source,board:board[0],url:url+(id.startsWith('I')?id.slice(1).split(';')[0]:id).replace(':','-')})
  }
  if(['VECTOR','LINE','CONNECTOR'].includes(type)&&(/ARROW|TRIANGLE/.test(cap)||type==='CONNECTOR'||name.includes('-->')))throw Error('Review new connector '+id)
 }
 const file=join(root,role+'-web.md')
 writeFileSync(file,'# '+role+' — '+doc.modified+'\n'+figma[role]+'\n'+text.join('\n')+'\n')
 raw.push(file)
}
assert(frames.length&&notes.length)
save('figma-frames.json',{files,method:'Figma-only web set. No PDF. Read visible page text, named updates and nested notes through depth 7. Historical mock values yield to dated PM decisions.',frames})
save('dated-board-notes.md',dates.join('\n\n'))
save('figma-note-boxes.md',notes.join('\n\n'))
// The web boards label flows through section names and note instances rather than drawn connectors.
const edges=[
 ['12405:53918','Video Tools → Landing','Open the Mini Drama room','201'],
 ['12410:10414','Template detail → Landing','Apply the selected template and settings','202'],
 ['12437:25692','Send → Story Outline','Show the generated Title and Outline','023'],
 ['12487:131672','Outline → Previous confirmation','Ask before returning immediately after generation','206'],
 ['12487:131672','Confirmation → Cancel','Stay on Outline','206'],
 ['12487:131672','Confirmation → Continue','Restore the Landing prompt and settings','206'],
 ['12437:106384','Outline → Characters & Scenes','Load role and scene assignment','207'],
 ['12601:285930','Characters & Scenes → Storyboard','Start generation with eligible assignments','074'],
 ['12640:18066','Storyboard → Video confirmation','Show the current estimate','222'],
 ['12713:68417','Video confirmation → Cancel','Stay on Storyboard without generation','222'],
 ['12640:18066','Video confirmation → Video Production','Start the video job','222'],
 ['12664:18368','Video Production → Storyboard','Keep generated videos and settings on Previous','223'],
 ['12665:37740','Storyboard → Video Production via Next','Restore the same timeline and videos','223'],
 ['12827:30994','Storyboard → child Video Production','Open a new project in a new tab','223'],
 ['12718:73103','Storyboard → Characters & Scenes','Keep the storyboard and assignments','227'],
 ['12718:82471','Characters & Scenes → locked Outline','Return to the retained Outline after Storyboard','227'],
 ['15793:13138','Characters & Scenes → editable Outline','Before Storyboard return directly without confirmation','227'],
 ['14905:11525','Unchanged Outline → Characters & Scenes','Keep previous selections','227'],
 ['14905:11525','Changed Outline → Characters & Scenes','Reset assignments without deleting owned assets','227'],
 ['12437:78010','Video Production → Video Editor','Open separate clips and editable subtitles in a new tab','226'],
 ['12484:6196','My Projects → last generated stage','Restore saved state for each generated stage','230']
]
const arrows=edges.map(([node,edge,expected,tc],i)=>{
 assert(pm.has(node),node)
 const key=node.replace(':','-')
 return {arrow:key+'-'+(i+1),node:key,edge,expected,tc:'TC-'+tc,url:figma.pm.replace('12399-124100',key)}
})
save('arrows.json',{method:'Web flow transitions read from PM boards and note instances. Distinct confirmation and return paths are separate. No standalone connector heads in the captured Design or PM layers.',arrows,nonFlow:[{node:'394:213458',reason:'8 × 14 Storyboard UI glyph'},{node:'12960:198043',reason:'Example subtitle in preview artwork'},{node:'12960:198061',reason:'Example dialogue in preview artwork'}]})
const meta=specFiles(raw)
save('../spec-set.json',{feature:'myedit/ai-mini-drama',folder:'2026-12-17',received_at:'2026-12-17',spec_set_sha256:specSetHash(meta),files:meta,source_priority:['pm','design'],figma,figma_only:true,note:'2026-11-30 baseline plus dated web revisions. Inactive planning, engine requests and QA report boards excluded.'})
console.log(frames.length,'dated nodes,',notes.length,'note texts,',arrows.length,'flow transitions')

