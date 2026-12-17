(() => {
  const initial = JSON.parse(document.getElementById('review-data').textContent);
  const clone = x => JSON.parse(JSON.stringify(x));
  const key = 'ebug-review:' + initial.cases.map(c => c.caseId).join('|');
  const editors = new Map();
  const notice = text => { document.getElementById('notice').textContent = text; };
  const bytes = url => Uint8Array.from(atob(url.split(',')[1]), c => c.charCodeAt(0));
  const enc = new TextEncoder();
  const download = (name, value, mime) => {
    const url = URL.createObjectURL(new Blob([value], {type: mime || 'application/octet-stream'}));
    const a = document.createElement('a'); a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  function crc(data) {
    let n = 0xffffffff;
    for (const b of data) { n ^= b; for (let i = 0; i < 8; i++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0); }
    return (n ^ 0xffffffff) >>> 0;
  }
  function zip(files) {
    const parts = [], central = []; let offset = 0, total = 0;
    for (const file of files) {
      const name = enc.encode(file.name), data = file.data, sum = crc(data);
      const h = new Uint8Array(30), v = new DataView(h.buffer);
      v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);
      v.setUint32(14,sum,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);
      parts.push(h,name,data);
      const c = new Uint8Array(46), w = new DataView(c.buffer);
      w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(8,0x800,true);
      w.setUint32(16,sum,true);w.setUint32(20,data.length,true);w.setUint32(24,data.length,true);w.setUint16(28,name.length,true);w.setUint32(42,offset,true);
      central.push(c,name);total += c.length+name.length;offset += h.length+name.length+data.length;
    }
    const end = new Uint8Array(22), v = new DataView(end.buffer);
    v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,total,true);v.setUint32(16,offset,true);
    return new Blob([...parts,...central,end],{type:'application/zip'});
  }
  function paint(e, output = false) {
    const c = output ? document.createElement('canvas') : e.canvas;
    c.width = e.image.naturalWidth || 800; c.height = e.image.naturalHeight || 280;
    const ctx = c.getContext('2d'); ctx.fillStyle='#f6f8fa';ctx.fillRect(0,0,c.width,c.height);
    if(e.image.naturalWidth)ctx.drawImage(e.image,0,0);
    else {ctx.fillStyle='#656d76';ctx.font='22px sans-serif';ctx.fillText('Choose the affected UI screenshot',30,80);}
    const scale = Math.max(1,c.width/1000);
    e.annotations.forEach((a,i)=>{ctx.strokeStyle=output||i!==e.selected?'#d1242f':'#0969da';ctx.lineWidth=4*scale;ctx.strokeRect(a.x,a.y,a.width,a.height);ctx.font=(18*scale)+'px sans-serif';const w=ctx.measureText(a.label).width+12*scale;ctx.fillStyle='#fff8c5';const y=Math.max(0,a.y-27*scale);ctx.fillRect(a.x,y,w,27*scale);ctx.fillStyle='#1f2328';ctx.fillText(a.label,a.x+6*scale,y+20*scale);});
    return c;
  }
  function selection(e) {
    const select = e.card.querySelector('[data-select]');select.replaceChildren();
    e.annotations.forEach((a,i)=>{const o=document.createElement('option');o.value=i;o.textContent=(i+1)+'. '+a.label;select.append(o);});
    e.selected=Math.min(e.selected,Math.max(0,e.annotations.length-1));select.value=e.selected;
    for(const input of e.card.querySelectorAll('[data-annotation]'))input.value=e.annotations[e.selected]?.[input.dataset.annotation]??'';
    paint(e);
  }
  function attachmentList(e) {
    const list=e.card.querySelector('[data-attachments]');list.replaceChildren();
    e.attachments.forEach((a,i)=>{const row=document.createElement('div');row.className='attachment';const check=document.createElement('input');check.type='checkbox';check.checked=a.upload;check.onchange=()=>a.upload=check.checked;const text=document.createElement('span');text.textContent=a.group+' · '+a.filename;row.append(check,text);for(const [label,delta] of [['↑',-1],['↓',1]]){const b=document.createElement('button');b.textContent=label;b.disabled=i+delta<0||i+delta>=e.attachments.length;b.onclick=()=>{[e.attachments[i],e.attachments[i+delta]]=[e.attachments[i+delta],e.attachments[i]];attachmentList(e);};row.append(b);}list.append(row);});
  }
  function load(e, row) {
    e.row=clone(row);e.attachments=clone(row.attachments||[]);e.annotations=clone(row.annotations||[]);e.selected=0;e.drag=null;
    e.card.querySelector('[data-include]').checked=!(initial.deletedCaseIds||[]).includes(row.caseId);
    for(const f of e.card.querySelectorAll('[data-field]'))f.value=row[f.dataset.field]??'';
    for(const f of e.card.querySelectorAll('[data-target]')){
      const value=row.target?.[f.dataset.target]??'';
      if(f.tagName==='SELECT'&&!Array.from(f.options).some(o=>o.value===value)){const o=new Option(value,value);f.add(o);}
      f.value=value;
    }
    const actual=e.attachments.find(a=>a.group==='actual'&&a.dataUrl.startsWith('data:image/'));
    e.actualName=actual?.filename;e.image=new Image();e.image.onload=()=>selection(e);e.image.src=actual?.dataUrl||'';
    attachmentList(e);selection(e);
  }
  for(const card of document.querySelectorAll('.card')) {
    const e={card,canvas:card.querySelector('canvas'),annotations:[],selected:0,draw:false};editors.set(card.dataset.id,e);
    load(e,initial.cases.find(r=>r.caseId===card.dataset.id));
    card.querySelector('[data-select]').onchange=ev=>{e.selected=Number(ev.target.value);selection(e);};
    for(const f of card.querySelectorAll('[data-annotation]'))f.oninput=()=>{const a=e.annotations[e.selected];if(!a)return;const k=f.dataset.annotation;a[k]=k==='label'?f.value:Number(f.value);selection(e);};
    card.querySelector('[data-add]').onclick=()=>{if(!e.image.naturalWidth)return notice('Choose an actual screenshot first.');const s=Math.min(e.image.naturalWidth,e.image.naturalHeight)*.2;e.annotations.push({x:20,y:20,width:s,height:s,label:'ISSUE'});e.selected=e.annotations.length-1;selection(e);};
    card.querySelector('[data-draw]').onclick=ev=>{e.draw=!e.draw;ev.target.textContent=e.draw?'Drag to draw':'Draw highlight';};
    card.querySelector('[data-delete]').onclick=()=>{e.annotations.splice(e.selected,1);selection(e);};
    card.querySelector('[data-reset]').onclick=()=>load(e,initial.cases.find(r=>r.caseId===card.dataset.id));
    card.querySelector('[data-replace]').onchange=ev=>{const file=ev.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{let a=e.attachments.find(a=>a.filename===e.actualName);if(!a){a={group:'actual',upload:false};e.attachments.unshift(a);}a.filename='Actual_'+e.row.caseId+'_'+file.name.replace(/[^A-Za-z0-9._-]/g,'_');a.dataUrl=reader.result;delete a.sha256;e.actualName=a.filename;e.image.src=a.dataUrl;e.annotations=[];attachmentList(e);};reader.readAsDataURL(file);};
    const point=ev=>{const r=e.canvas.getBoundingClientRect();return {x:Math.max(0,Math.min(e.canvas.width,(ev.clientX-r.left)*e.canvas.width/r.width)),y:Math.max(0,Math.min(e.canvas.height,(ev.clientY-r.top)*e.canvas.height/r.height))};};
    e.canvas.onpointerdown=ev=>{if(!e.image.naturalWidth)return;const p=point(ev);e.canvas.setPointerCapture(ev.pointerId);if(e.draw){e.annotations.push({x:p.x,y:p.y,width:1,height:1,label:'ISSUE'});e.selected=e.annotations.length-1;e.drag={mode:'draw',start:p};}else{const i=e.annotations.findLastIndex(a=>p.x>=a.x&&p.y>=a.y&&p.x<=a.x+a.width&&p.y<=a.y+a.height);if(i<0)return;e.selected=i;const a=e.annotations[i];e.drag={mode:Math.abs(p.x-a.x-a.width)<20&&Math.abs(p.y-a.y-a.height)<20?'resize':'move',start:p,base:clone(a)};}selection(e);};
    e.canvas.onpointermove=ev=>{if(!e.drag)return;const p=point(ev),a=e.annotations[e.selected],d=e.drag;if(d.mode==='draw'){a.x=Math.min(p.x,d.start.x);a.y=Math.min(p.y,d.start.y);a.width=Math.abs(p.x-d.start.x);a.height=Math.abs(p.y-d.start.y);}else if(d.mode==='resize'){a.width=Math.max(1,p.x-a.x);a.height=Math.max(1,p.y-a.y);}else{a.x=Math.max(0,Math.min(e.canvas.width-a.width,d.base.x+p.x-d.start.x));a.y=Math.max(0,Math.min(e.canvas.height-a.height,d.base.y+p.y-d.start.y));}selection(e);};
    e.canvas.onpointerup=()=>{e.drag=null;e.draw=false;card.querySelector('[data-draw]').textContent='Draw highlight';};
  }
  function state() {
    const out={...clone(initial),schemaVersion:'ebug-review/v1',cases:[],deletedCaseIds:[]};
    for(const e of editors.values()){
      if(!e.card.querySelector('[data-include]').checked){out.deletedCaseIds.push(e.row.caseId);continue;}
      const r=clone(e.row);for(const f of e.card.querySelectorAll('[data-field]'))r[f.dataset.field]=f.value;
      r.target??={};for(const f of e.card.querySelectorAll('[data-target]'))r.target[f.dataset.target]=f.value;
      r.attachments=clone(e.attachments);r.annotations=clone(e.annotations);
      if(e.image.naturalWidth&&e.annotations.length){const name='Highlight_'+r.caseId+'_reviewed.png';let a=r.attachments.find(a=>a.group==='highlight');if(!a){a={group:'highlight',filename:name,upload:true};r.attachments.unshift(a);}a.filename=name;a.dataUrl=paint(e,true).toDataURL('image/png');delete a.sha256;}
      out.cases.push(r);
    }return out;
  }
  const markdown = rows => rows.map(r=>'## '+r.caseId+'\n\nShort Description:\n'+r.shortDescription+'\n\nDescription/Suggestion:\n'+r.description+'\n').join('\n');
  function restore(data){for(const r of data.cases||[]){const e=editors.get(r.caseId);if(e)load(e,r);}for(const e of editors.values())e.card.querySelector('[data-include]').checked=!(data.deletedCaseIds||[]).includes(e.row.caseId);}
  document.getElementById('save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(state()));notice('Saved in this browser. Export the ZIP for handoff.');}catch(err){notice('Browser storage unavailable or full. Use ZIP or saved HTML: '+err.message);}};
  document.getElementById('restore').onclick=()=>{try{const s=localStorage.getItem(key);if(s){restore(JSON.parse(s));notice('Saved edits restored.');}else notice('No saved edits found.');}catch(err){notice(err.message);}};
  document.getElementById('json').onclick=()=>download('reviewed.json',JSON.stringify(state(),null,2),'application/json');
  document.getElementById('md').onclick=()=>download('reviewed.md',markdown(state().cases),'text/markdown');
  document.getElementById('zip').onclick=()=>{
    const data=state(),files=[];
    for(const r of data.cases){for(const a of r.attachments){const name='cases/'+r.caseId+'/'+a.group+'/'+a.filename;files.push({name,data:bytes(a.dataUrl)});a.path=name;}files.push({name:'cases/'+r.caseId+'/annotations.json',data:enc.encode(JSON.stringify(r.annotations,null,2))});files.push({name:'cases/'+r.caseId+'/ebug-draft.md',data:enc.encode(markdown([r]))});}
    for(const r of initial.cases)for(const a of r.attachments||[])files.push({name:'originals/'+r.caseId+'/'+a.filename,data:bytes(a.dataUrl)});
    files.push({name:'reviewed.json',data:enc.encode(JSON.stringify(data,null,2))},{name:'reviewed.md',data:enc.encode(markdown(data.cases))});
    const blob=zip(files);const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='filing-bundle.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);notice('Bundle exported with exact fields, revised screenshots and originals.');
  };
  document.getElementById('html').onclick=()=>{
    const data=state();const doc=document.documentElement.cloneNode(true);
    // Preserve excluded cards too so the saved report can restore their inclusion.
    data.cases=[...data.cases,...initial.cases.filter(r=>data.deletedCaseIds.includes(r.caseId))];
    doc.querySelector('#review-data').textContent=JSON.stringify(data).replaceAll('<','\\u003c');
    download('reviewed-report.html','<!doctype html>\n'+doc.outerHTML,'text/html');
  };
})();
