import {join} from 'node:path'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
type Row=Record<string,string>
const ex=join(import.meta.dirname,'../../../specs/2026-12-17/extracted')
const flows=JSON.parse(readFileSync(join(ex,'arrows.json'),'utf8')).arrows as {tc:string,node:string,arrow:string,url:string,edge:string,expected:string}[]
// References below are to current web rows, never old source IDs.
const exits=[
 ['Stage','Logo','Top menu','Refresh / close tab','Previous or popup exit'],
 ['Unsent Landing','312','312','312','203: cancel replace'],
 ['Creating Outline','028: cancel / leave 311','311','311','n/a: no popup'],
 ['Editable Outline','310: unsaved','310: unsaved','310: unsaved','206: cancel / continue'],
 ['Calculating characters and scenes','208: leave and reopen 311','311','311','n/a: loading'],
 ['Assignments before Storyboard','gap','gap','gap','227: direct return'],
 ['Character or scene creation','311','311','311','061: background character'],
 ['Creating Storyboard','076: cancel 311: leave','311','311','n/a: loading'],
 ['Storyboard saved','gap','gap','230: reopen only','227: review assignments'],
 ['Storyboard edit draft','310','310','310','218: cancel / discard'],
 ['Photo, video or AI update','311','311','311','218 224: disabled during generation'],
 ['Batch storyboard regeneration','103: leave and reopen','311','311','n/a: job in progress'],
 ['Video generation','222: leave and reopen 311','311','311','n/a: generating'],
 ['Video Production saved','gap','gap','230: reopen only','223: Previous / Next'],
 ['Video edit draft','310','310','310','224: cancel / X'],
 ['Batch video regeneration','127: confirmation 311: leave','311','311','n/a: job in progress'],
 ['Storyboard Retry','311','311','311','n/a: running'],
 ['Video Production Retry','311','311','311','n/a: job in progress'],
 ['Partial Storyboard failure','gap','gap','241: reload / reopen','gap'],
 ['Autosave in progress','228: leave to Home','228: cancel','gap','n/a: cloud state'],
 ['Export in progress','312','312','312','n/a: download']
]
const errors=[
 ['Job','Invalid input or moderation','Service failure or partial output','Storage or balance','Recovery or charge check'],
 ['Send / Outline','025 026','027','232','027: prompt retained 232: no debit'],
 ['Continue / duration adjustment','206 208','208','166','208: original Outline'],
 ['Create Character','212: file 062: celebrity 063: moderation (4002)','063: failure card','233','062: no charge 063: refund'],
 ['Create Scene','069: mixed uploads 071: celebrity control','072','gap','072: refund'],
 ['Generate Storyboard','073: required roles','n/a: initial server failure excluded by REQ-004','166 238','075: surcharge cancel 238: no debit'],
 ['Story Preview','n/a: playback','217 241: partial state','n/a: playback','241: reload persisted scene'],
 ['Edit with AI','093 094 095','096','gap','096: fields and ledger'],
 ['Regenerate photo','gap','098','gap','098: refund 108: cancel'],
 ['Regenerate Storyboard','gap','102: partial','gap','102: refund 164: cancel'],
 ['Generate Video','301: model limit','n/a: server failure excluded by REQ-004','145','301: no debit 305: separate image fees'],
 ['New project video','302: model limit','gap','166','302: no debit'],
 ['Regenerate clip','303: model limit','gap','gap','303: no debit 164: cancel'],
 ['Regenerate All Videos','304: model limit','126: partial','166','126: refund / retry 164: cancel'],
 ['Save project','n/a: automatic','229: failed save icon','229','gap'],
 ['Export / Editor','n/a: completed result','gap','146','146: export available / Editor blocked']
]
const clean=(s:string)=>s.replaceAll('TC-','')
export function scope(text:string,rows:Row[],mode:string){
 const used=new Set(rows.flatMap(r=>r['Spec Ref'].match(/R-\d+/g)??[]))
 const ids=new Set(rows.map(r=>r.ID))
 const retest=mode==='retest'
 const cell=(s:string)=>{
  if(s==='gap')return 'n/a (coverage gap: no dedicated assertion)'
  if(s.startsWith('n/a:'))return s
  const hits=s.match(/\b\d{3}\b/g)??[]
  if(!hits.length)return s
  const active=hits.filter(k=>ids.has('TC-'+k))
  if(!active.length)return 'Other suite: '+s.replace(/\b(\d{3})\b/g,(_,k)=>(+k<200?'manual ':'main ')+k)
  return s.replace(/\b(\d{3})\b/g,(_,k)=>active.includes(k)?'TC-'+k:(+k<200?'manual ':'main ')+k)
 }
 const grid=(name:string,items:string[][])=>['### '+name,'','| '+items[0].join(' | ')+' |','|'+items[0].map(()=>'---|').join(''),...items.slice(1).map(r=>'| '+[r[0],...r.slice(1).map(cell)].join(' | ')+' |')].join('\n')
 const index:string[]=[]
 // Keep the complete feature catalog separately. Render the request ledger
 // against the current suite and keep the original cross-suite notes intact there.
 const cross=new Set([...text.matchAll(/^- (R-\d+)\b.*$/gm)].filter(m=>!used.has(m[1])&&!m[0].includes('NOT TESTABLE')).map(m=>m[1]))
 const local=text.split('\n').filter(line=>{
  if(line.startsWith('| R-')&&cross.has(line.split('|')[1].trim()))return false
  const id=line.match(/^- (R-\d+)\b/)?.[1]
  if(!id||used.has(id)||line.includes('NOT TESTABLE'))return true
  index.push(line)
  return false
 }).map(line=>{
  if(line.startsWith('| ')&&!line.startsWith('| REQ-')){
   line=line.split('|').map(col=>{
    const dedup=[...new Set(col.trim().split(', '))]
    if(!col.includes('outside subset')&&!/^TC-\d+/.test(col.trim()))return col
    const current=dedup.filter(x=>!x.startsWith('outside subset'))
    const other=dedup.filter(x=>x.startsWith('outside subset')).map(x=>x.match(/\d+/)?.[0]).join(', ')
    if(!current.length)return ' n/a (companion source rows '+other+') '
    return ' '+current.join(', ')+(other?' (companion source rows '+other+')':'')+' '
   }).join('|')
  }
  if(![...line.matchAll(/\bR-\d+\b/g)].some(m=>cross.has(m[0])))return line
  if(line.startsWith('| REQ-')){
   const fields=line.split('|')
   const here=fields[2].split(', ').map(x=>x.trim()).filter(x=>used.has(x))
   fields[2]=' '+(here.join(', ')||'See companion coverage')+' '
   return fields.join('|')
  }
  if(line.startsWith('- R-'))throw Error('Review mixed requirements: '+line)
  return line.replace(/\bR-\d+\b/g,key=>cross.has(key)?'[companion entry '+([...cross].indexOf(key)+1)+'](companion-coverage.csv)':key)
 }).join('\n').replace(/^## [^\n]*\n+(?=## )/gm,'')
 const edgeLines:string[]=[],routed:string[]=[]
 for(const [i,f] of flows.entries()){
  const label='[DS: flow arrow '+f.arrow+' '+f.url+'] '+f.edge+'. '+f.expected+'.'
  const owner=+clean(f.tc)<200?'manual':'main'
  if(!ids.has(f.tc)||retest&&f.node==='12718-82471'){
   index.push('- R-'+(501+i)+' '+label)
   routed.push(label+' See '+owner+' '+f.tc+'.')
   continue
  }
  const ref='R-'+(501+i)
  edgeLines.push('- '+ref+' '+label+' Walked by: '+f.tc+'.')
  const row=rows.find(r=>r.ID===f.tc)!
  row['Spec Ref']+=', '+ref
 }
 assert.equal(edgeLines.length+routed.length,flows.length)
 const result=[local,'## Navigation covered here',...edgeLines,'## Navigation assigned to other suites','Use the companion table for these transitions. They are not credited to this suite.',...routed,
 '## Web evidence matrix','Only TC-prefixed entries are local assertions. Other suite references identify the owner. A coverage gap means the table has no separate assertion and is not evidence of a pass. Web behavior is grouped by specified failure type rather than assuming mobile error codes.',
 grid('Exit × stage',exits),grid('Error classes',errors)].join('\n\n')
 return {result,index}
}

