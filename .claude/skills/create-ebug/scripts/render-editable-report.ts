import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error('Usage: render-editable-report.ts review.json report.html');
const model = JSON.parse(fs.readFileSync(input,'utf8'));
if(model.schemaVersion!=='ebug-review/v1'||!Array.isArray(model.cases))throw new Error('Expected ebug-review/v1 with cases array');
const ids=new Set<string>();
const root=path.dirname(path.resolve(input));
const mime:Record<string,string>={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.svg':'image/svg+xml','.txt':'text/plain','.mp4':'video/mp4','.pdf':'application/pdf'};
for(const row of model.cases){
  if(!/^[A-Za-z0-9_-]+$/.test(row.caseId)||ids.has(row.caseId))throw new Error('Invalid or duplicate caseId');
  ids.add(row.caseId);row.target??={};row.annotations??=[];row.attachments??=[];
  const names=new Set<string>();
  for(const attachment of row.attachments){
    if(!/^[A-Za-z0-9_-]+$/.test(attachment.group))throw new Error('Invalid attachment group');
    attachment.filename??=path.basename(attachment.path||'');
    if(!attachment.filename||/[\\/]/.test(attachment.filename)||attachment.filename==='..'||names.has(attachment.filename))throw new Error('Invalid or duplicate attachment filename');
    names.add(attachment.filename);
    if(!attachment.dataUrl){const bytes=fs.readFileSync(path.resolve(root,attachment.path));attachment.dataUrl='data:'+(mime[path.extname(attachment.filename).toLowerCase()]||'application/octet-stream')+';base64,'+bytes.toString('base64');attachment.sha256=crypto.createHash('sha256').update(bytes).digest('hex');}
    attachment.upload??=true;
  }
}
const esc=(v:unknown)=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const textField=(name:string,label:string,value:unknown)=>`<label>${label}<textarea data-field="${name}">${esc(value)}</textarea></label>`;
const cards=model.cases.map((r:any)=>`<article class="card" data-id="${esc(r.caseId)}"><div class="card-head"><h2>${esc(r.caseId)}</h2><label><input type="checkbox" data-include checked> Include in filing</label></div><p class="source">${esc(r.sourceText)}</p><p>${esc(r.status||'draft')}</p>${textField('shortDescription','Short Description',r.shortDescription)}${textField('description','Description / Suggestion — exact filing text',r.description)}<div class="fields">${Object.entries({...{product:'',productId:'',project:'',templateId:'',version:'',buildNo:'',parentTR:'',owner:'',tags:'',severity:'Must Fix'},...r.target}).map(([key,val])=>`<label>${esc(key)}${key==='severity'?`<select data-target="${key}">${[...new Set(['Fix Now','Must Fix','Better Fix','No matter','N/A',String(val)])].map(v=>`<option${v===val?' selected':''}>${esc(v)}</option>`).join('')}</select>`:`<input data-target="${esc(key)}" value="${esc(val)}">`}</label>`).join('')}</div><h3>Screenshot & highlights</h3><input type="file" accept="image/*" data-replace><div class="canvas-wrap"><canvas></canvas></div><div class="actions"><button data-add>Add highlight</button><button data-draw>Draw highlight</button><button data-delete>Delete highlight</button><button data-reset>Reset screenshot</button></div><div class="fields annotations"><label>Selected highlight<select data-select></select></label>${['label','x','y','width','height'].map(k=>`<label>${k}<input data-annotation="${k}" ${k==='label'?'':'type="number"'}></label>`).join('')}</div><h3>Attachments in filing order</h3><div data-attachments></div><p class="muted">Originals remain in the bundle. Select upload files and reorder them here.</p></article>`).join('');
const encoded=JSON.stringify(model).replaceAll('<','\\u003c');
const client=fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)),'../assets/review-client.js'),'utf8');
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(model.title||'eBug review')}</title><style>body{margin:0;background:#f6f8fa;color:#1f2328;font:14px/1.5 system-ui}main{max-width:1150px;margin:auto;padding:24px}header,.card{background:white;border:1px solid #d0d7de;border-radius:8px;padding:22px;margin:16px 0}.toolbar,.actions,.card-head{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.card-head{justify-content:space-between}button{border:1px solid #d0d7de;border-radius:6px;background:#f6f8fa;padding:8px 12px;cursor:pointer}button:hover{background:#eaeef2}label{display:block;margin:8px 0}textarea,input:not([type=checkbox]),select{box-sizing:border-box;width:100%;padding:8px;border:1px solid #afb8c1;border-radius:5px;font:inherit}textarea{min-height:75px}textarea[data-field=description]{min-height:230px;white-space:pre-wrap}.fields{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.canvas-wrap{background:#f6f8fa;margin:14px 0}canvas{display:block;width:100%;touch-action:none}input[type=file]{max-width:500px}.source{white-space:pre-wrap;border-left:3px solid #0969da;padding:10px;background:#ddf4ff}.muted{color:#656d76}.attachment{display:flex;gap:8px;align-items:center;padding:8px;border-bottom:1px solid #d8dee4}.attachment span{flex:1}#notice{color:#0969da}@media(max-width:700px){.fields{grid-template-columns:1fr 1fr}main{padding:10px}}</style><main><header><h1>${esc(model.title||'eBug review')}</h1><p>Review local drafts, edit fields and screenshots, then return the filing bundle. No remote records are created by this report.</p><div class="toolbar">${[['save','Save in browser'],['restore','Restore saved'],['json','Download revised JSON'],['md','Download Markdown'],['zip','Download filing bundle (ZIP)'],['html','Save edited HTML']].map(([id,t])=>`<button id="${id}">${t}</button>`).join('')}</div><p id="notice" role="status"></p></header>${cards}</main><script id="review-data" type="application/json">${encoded}</script><script>${client}</script></html>`;
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,html);
console.log(JSON.stringify({output:path.resolve(output),cases:ids.size,bytes:Buffer.byteLength(html)}));
