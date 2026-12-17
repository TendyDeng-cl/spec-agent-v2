// Preserve quoted UI labels and explicit references when expanding compound actions.
const cap=(s:string)=>s.replace(/^[a-z]/,x=>x.toUpperCase())
export function splitSteps(text:string):string[]{
 const saved:string[]=[]
 const safe=text.replace(/「[^」]*」|"[^"]*"|\([^()]*\)|\b(?:e\.g|i\.e|etc)\./g,x=>'§'+(saved.push(x)-1)+'§')
 return safe.replace('open Preset Characters and Create Character','open Preset Characters; Open Create Character')
  .replace('Open the same scene, add a different unsynchronized manual text draft, click X and choose Discard','Open the same scene; Add a different unsynchronized manual text draft; Click X; Choose Discard')
  .replace('select the failed version and submit its Retry','select the failed version; Submit its Retry')
  .replace(/ and click (Generate Storyboard|Generate Video In New Project)/,'; Click $1')
  .replace('Open completed Video Production and choose Regenerate All Videos','Open completed Video Production; Choose Regenerate All Videos')
  .replace(', leave, then reopen', '; Leave; Reopen')
  .split(/,\s+then\s+|;\s+|(?<=[.!?])\s+(?=[A-Z§])/)
  .map((s,i)=>s.replace(/^Then /,'').trim())
  .filter(Boolean)
  .map((s,i)=>cap(s).replace(/§(\d+)§/g,(_,n)=>saved[+n]))
}
export function checks(text:string):string[]{
 const prefix=text.match(/^(?:\[TC-\d+\] )?(?:Steps? [\d–-]+: )?/)![0]
 const body=text.slice(prefix.length)
 const parts=body.split(/; |\. (?=At 2000 )/)
 return parts.map(x=>prefix+x)
}
export function manualSteps(row:Record<string,string>){
 const numbered=(xs:string[])=>xs.length===1?xs[0]:xs.map((s,i)=>(i+1)+'. '+s).join('\n')
 const original=row.Action.split('\n')
 const actions:string[]=[],ranges=new Map<number,[number,number]>()
 original.forEach((line,i)=>{
  const start=actions.length+1
  const parts=splitSteps(line.replace(/^\d+[.)] /,''))
  actions.push(...parts)
  ranges.set(i+1,[start,actions.length])
 })
 const map=(s:string)=>s.replace(/\b([Ss])teps? (\d+)(?:[–-](\d+))?/g,(full,letter,a,b)=>{
  const start=ranges.get(+a)?.[0],end=ranges.get(+(b||a))?.[1]
  if(!start||!end)return full
  return letter+'tep'+(start===end?' '+start:'s '+start+'–'+end)
 })
 if(actions.length!==original.length){
  row.Action=numbered(actions.map(map))
  row['Expected Result']=row['Expected Result'].split('\n').map(map).join('\n')
 }
 const conditions=row.Precondition.split('\n')
 const pieces=conditions.flatMap(x=>splitSteps(x.replace(/^\d+[.)] /,'')))
 if(pieces.length>conditions.length)row.Precondition=numbered(pieces)
 return Object.fromEntries(ranges)
}

