/* EQL Epic 1.0 Tracker — tracker logic: tabs (By Epic / By Zone / Quest Steps / Progress),
   Pre-Kunark / Classic+Kunark modes, inventory import, progress in localStorage.
   Reads the DATA global from js/data.js. The Forge lives in js/forge.js. */
const LS='eql-epic-progress-v1';
let have={}; try{have=JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){have={}}
const LS_STEPS='eql-epic-steps-v1';
let stepsDone={}; try{stepsDone=JSON.parse(localStorage.getItem(LS_STEPS)||'{}')}catch(e){stepsDone={}}
let mode=localStorage.getItem('eql-epic-mode')||'both';
let view='epic', selZone='', selClasses=new Set();
const EPICS=DATA.epics.filter(e=>e.class && e.class!=='Class');
const ITEMS=DATA.items, INCLUDED=ITEMS.filter(i=>!i.excluded), EXCLUDED=ITEMS.filter(i=>i.excluded);
const epicOf={}; EPICS.forEach(e=>epicOf[e.class]=e);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function save(){localStorage.setItem(LS,JSON.stringify(have));localStorage.setItem(LS_STEPS,JSON.stringify(stepsDone));localStorage.setItem('eql-epic-mode',mode)}
function modeItems(){const eras=mode==='pre'?['classic','various']:['classic','various','kunark'];return INCLUDED.filter(i=>eras.includes(i.era))}
function getHave(it){return Math.min(it.need,Math.max(0,have[it.id]||0))}
function setHave(id,need,v){have[id]=Math.max(0,Math.min(need,v));if(!have[id])delete have[id];save();render()}
function toggleItem(id,need){const it=ITEMS.find(x=>x.id===id);setHave(id,need,getHave(it)>=need?0:need)}
function itemRow(it,showClass){
 const hv=getHave(it),done=hv>=it.need;
 const ctl=it.need>1?`<span class="stepper"><button onclick="setHave(${it.id},${it.need},${hv-1})">−</button><b>${hv}/${it.need}</b><button onclick="setHave(${it.id},${it.need},${hv+1})">+</button></span>`:`<input type="checkbox" class="check" ${done?'checked':''} onchange="toggleItem(${it.id},${it.need})">`;
 return `<tr class="${done?'done':''}"><td>${ctl}</td><td class="iname"><b>${esc(it.item)}</b>${showClass?`<br><span class="badge">${esc(it.class)} — ${esc(epicOf[it.class]?epicOf[it.class].className:'')}</span>`:''}${it.use?`<br><small style="color:var(--muted)">${esc(it.use)}</small>`:''}</td><td>${it.zone==='Various'?'Various zones':esc(it.zone)+(it.era==='various'?'':`<br><span class="badge ${it.era}">${it.era==='kunark'?'Kunark':'Classic'}</span>`)}</td><td>${esc(it.npc||'')}</td><td>${esc(it.method||'')}${it.waypoint?`<br><small>${esc(it.waypoint)}</small>`:''}</td><td>${esc(it.evidence||'')}${it.source?`<br><a href="${esc(it.source)}" target="_blank" rel="noopener">source</a>`:''}</td></tr>`}
const THEAD=`<div class="tablewrap"><table><thead><tr><th>Have</th><th>Item</th><th>Zone</th><th>Source / NPC</th><th>Method</th><th>Evidence — how we know</th></tr></thead><tbody>`;
function render(){
 document.getElementById('modePre').classList.toggle('active',mode==='pre');
 document.getElementById('modeBoth').classList.toggle('active',mode==='both');
 ['Epic','Zone','Steps','Progress'].forEach(t=>document.getElementById('tab'+t).classList.toggle('active',view===t.toLowerCase()));
 document.getElementById('tabForge').classList.toggle('active',view==='forge');
 document.getElementById('viewEpic').style.display=view==='epic'?'':'none';
 document.getElementById('viewZone').style.display=view==='zone'?'':'none';
 document.getElementById('viewSteps').style.display=view==='steps'?'':'none';
 document.getElementById('viewProgress').style.display=view==='progress'?'':'none';
 document.getElementById('viewForge').style.display=view==='forge'?'':'none';
 const items=modeItems(), q=(document.getElementById('search').value||'').toLowerCase().trim();
 // stats
 const uniq=new Set(items.map(i=>i.item.toLowerCase())).size;
 const zones=new Set(items.map(i=>i.zone)).size;
 let completed=0,near=0,gotAll=0,needAll=0;
 EPICS.forEach(e=>{const p=epicProgress(e.class,items);if(!p)return;gotAll+=p.got;needAll+=p.need;if(p.pct===100)completed++;else if(p.pct>=75)near++});
 document.getElementById('stats').innerHTML=
  `<div class="stat"><b>16</b><span>Epics</span></div><div class="stat"><b>${items.length}</b><span>Item rows in this mode</span></div><div class="stat"><b>${uniq}</b><span>Unique items (this mode)</span></div><div class="stat"><b>${zones}</b><span>Zones (this mode)</span></div><div class="stat"><b>${needAll?Math.round(gotAll/needAll*100):0}%</b><span>Overall — ${gotAll}/${needAll} pieces</span></div><div class="stat"><b>${near}</b><span>Near completion (75%+)</span></div><div class="stat"><b>${completed}</b><span>Epics completed</span></div>`;
 // chips
 document.getElementById('chips').innerHTML=EPICS.map(e=>`<button class="chip ${selClasses.has(e.class)?'active':''}" onclick="toggleClass('${e.class}')">${e.class} — ${esc(e.className)}</button>`).join('');
 renderEpics(items,q); renderZones(items,q); renderSteps(q); renderProgress(q); renderLuclin();
 if(typeof renderForge==='function')renderForge();
}
function toggleClass(c){selClasses.has(c)?selClasses.delete(c):selClasses.add(c);render()}
function matches(it,q){if(!q)return true;const e=epicOf[it.class]||{};return [it.item,it.zone,it.npc,it.class,e.className,e.reward].join(' ').toLowerCase().includes(q)}
function renderEpics(items,q){
 let html='';
 EPICS.forEach(e=>{
  if(selClasses.size&&!selClasses.has(e.class))return;
  const rows=items.filter(i=>i.class===e.class&&matches(i,q));
  if((q||selClasses.size)&&!rows.length)return;
  const p=epicProgress(e.class,items);
  html+=`<div class="card"><h3>${esc(e.className)} <span style="color:var(--muted)">(${e.class})</span> — <span class="reward">${esc(e.reward)}</span></h3>
  <div class="sub">${p?p.got+' of '+p.need+' pieces collected · '+p.rows+' item rows':''} ${e.guide?`· <a href="${esc(e.guide)}" target="_blank" rel="noopener">quest guide</a>`:''}</div>
  <div class="bar"><i style="width:${p?p.pct:0}%"></i></div>${THEAD}${rows.map(it=>itemRow(it,false)).join('')}</tbody></table></div></div>`});
 document.getElementById('viewEpic').innerHTML=html||'<p class="sub">No items match that search/filter.</p>'}
function renderZones(items,q){
 const byZone={}; items.forEach(i=>{(byZone[i.zone]=byZone[i.zone]||[]).push(i)});
 const names=Object.keys(byZone).sort((a,b)=>a.localeCompare(b));
 if(!selZone||!byZone[selZone])selZone=names[0]||'';
 const zinfo={}; (DATA.zones||[]).forEach(z=>zinfo[z.zone]=z.era);
 let html='<p class="sub">Pick a zone — this is your keep-list for that zone. If it drops here and it is on this list, keep it.</p><div class="zonelist">';
 names.forEach(z=>{const rows=byZone[z];const got=rows.filter(i=>getHave(i)>=i.need).length;const era=zinfo[z]||rows[0].era;
  html+=`<button class="${z===selZone?'active':''}" onclick="selZone='${esc(z).replace(/'/g,"\\'")}';render()">${z==='Various'?'Various zones':esc(z)} <span class="badge ${era}">${era==='kunark'?'Kunark':era==='various'?'Multiple zones':'Classic'}</span> ${got}/${rows.length}</button>`});
 html+='</div>';
 if(selZone){const rows=byZone[selZone].filter(i=>matches(i,q)&&( !selClasses.size||selClasses.has(i.class)));
  html+=`<div class="card"><h3>${selZone==='Various'?'Various zones':esc(selZone)} — keep list</h3>${THEAD}${rows.map(it=>itemRow(it,true)).join('')}</tbody></table></div></div>`}
 document.getElementById('viewZone').innerHTML=html}
function renderSteps(q){
 let html='<p class="sub">Full quest step sequences from the EQL wiki walkthroughs. Beastlord steps come from live-EQ sources and are marked EQL-unverified. Always check the linked guide if a step doesn\'t match in game.</p>';
 EPICS.forEach(e=>{if(selClasses.size&&!selClasses.has(e.class))return;const steps=(DATA.steps||[]).filter(s=>s.class===e.class);if(!steps.length)return;
  html+=`<details class="stepbox"><summary>${esc(e.className)} (${e.class}) — ${esc(e.reward)} · ${steps.length} step(s)</summary><div class="tablewrap"><table><thead><tr><th>#</th><th>Action</th><th>Hand in</th><th>NPC</th><th>Receive</th><th>Caution</th></tr></thead><tbody>${steps.map(s=>`<tr><td>${s.step}</td><td>${esc(s.action)}</td><td>${esc(s.handIn)}</td><td>${esc(s.npc)}</td><td>${esc(s.receive)}</td><td>${esc(s.caution||'')}${s.source?` <a href="${esc(s.source)}" target="_blank" rel="noopener">source</a>`:''}</td></tr>`).join('')}</tbody></table></div></details>`});
 document.getElementById('viewSteps').innerHTML=html}
function stepKey(s){return s.class+'-'+s.step}
function toggleStep(cls,num){const k=cls+'-'+num;if(stepsDone[k])delete stepsDone[k];else stepsDone[k]=1;save();render()}
function renderProgress(q){
 const ql=(q||'').toLowerCase();
 let total=0,done=0,epicsDone=0,epicsStarted=0;
 EPICS.forEach(e=>{const steps=(DATA.steps||[]).filter(s=>s.class===e.class);if(!steps.length)return;const d=steps.filter(s=>stepsDone[stepKey(s)]).length;total+=steps.length;done+=d;if(d===steps.length)epicsDone++;else if(d>0)epicsStarted++});
 let html=`<p class="sub">Tick off each step as your character completes it. The first unchecked step is <strong>where you are</strong> in that epic. Progress is saved in this browser.</p>`;
 html+=`<div class="stats"><div class="stat"><b>${done}/${total}</b><span>Quest steps done</span></div><div class="stat"><b>${epicsDone}</b><span>Epics complete</span></div><div class="stat"><b>${epicsStarted}</b><span>Epics started</span></div></div>`;
 const modeList=modeItems();
 EPICS.forEach(e=>{
  if(selClasses.size&&!selClasses.has(e.class))return;
  const all=(DATA.steps||[]).filter(s=>s.class===e.class).slice().sort((a,b)=>a.step-b.step);
  if(!all.length)return;
  let steps=all;
  if(ql)steps=all.filter(s=>[s.action,s.handIn,s.npc,s.receive,e.className,e.reward].join(' ').toLowerCase().includes(ql));
  if(ql&&!steps.length)return;
  const d=all.filter(s=>stepsDone[stepKey(s)]).length;
  const pct=all.length?Math.round(d/all.length*100):0;
  const cur=all.find(s=>!stepsDone[stepKey(s)]);
  const p=epicProgress(e.class,modeList);
  html+=`<div class="card"><h3>${esc(e.className)} <span style="color:var(--muted)">(${e.class})</span> — <span class="reward">${esc(e.reward)}</span></h3>
  <div class="sub">${cur?`Step ${cur.step} of ${all.length}`:'All steps done'} · ${d} of ${all.length} steps done${p?` · Items: ${p.got} of ${p.need} pieces`:''} ${e.guide?`· <a href="${esc(e.guide)}" target="_blank" rel="noopener">quest guide</a>`:''}</div>
  <div class="bar"><i style="width:${pct}%"></i></div>
  ${cur?`<p class="sub" style="color:var(--cyan)">📍 You are here — Step ${cur.step}: ${esc(cur.action)}${cur.handIn?` — ${esc(cur.handIn)}`:''}${cur.npc?` → ${esc(cur.npc)}`:''}</p>`:`<p class="sub" style="color:var(--cyan)">✅ Epic complete — every step ticked off.</p>`}
  <div class="tablewrap"><table><thead><tr><th>Done</th><th>#</th><th>Action</th><th>Hand in / do</th><th>NPC</th><th>Receive</th><th>Note</th></tr></thead><tbody>${steps.map(s=>{const k=stepKey(s),isDone=!!stepsDone[k],isCur=!!cur&&s.step===cur.step;return `<tr class="${isCur?'curstep':''}"><td><input type="checkbox" class="check" ${isDone?'checked':''} onchange="toggleStep('${s.class}',${s.step})"></td><td>${s.step}</td><td>${esc(s.action)}</td><td>${esc(s.handIn||'')}</td><td>${esc(s.npc||'')}</td><td>${esc(s.receive||'')}</td><td>${esc(s.caution||'')}${s.source?` <a href="${esc(s.source)}" target="_blank" rel="noopener">source</a>`:''}</td></tr>`}).join('')}</tbody></table></div></div>`});
 document.getElementById('viewProgress').innerHTML=html}
function renderLuclin(){
 document.getElementById('luclin').innerHTML=`<div class="card">${THEAD.replace('Evidence','Why left out')}${EXCLUDED.map(it=>`<tr><td>—</td><td><b>${esc(it.item)}</b><br><span class="badge">${esc(it.class)}</span></td><td>${esc(it.zone)}</td><td>${esc(it.npc||'')}</td><td>${esc(it.method||'')}</td><td>${esc(it.excluded||'Luclin')}</td></tr>`).join('')}</tbody></table></div></div>`}
function parseInventory(text){
 const counts={}; const ids={}; let lines=0;
 text.split(/\r?\n/).forEach(line=>{if(!line.trim())return;lines++;
  const parts=line.split('\t');
  let name='',qty=1,gid=0;
  if(parts.length>=4&&parts[1]){name=parts[1].trim();gid=parseInt(parts[2],10)||0;qty=parseInt(parts[3],10)||1}
  else if(parts.length>=2&&parts[1]){name=parts[1].trim()}
  else{const m=line.trim().match(/^(.*?)(?:\s+x\s*(\d+))?$/i);name=m[1].trim();qty=m[2]?parseInt(m[2],10):1}
  if(!name||name.toLowerCase()==='name')return;
  const k=normName(name); counts[k]=(counts[k]||0)+qty;
  if(gid>0)ids[k]={id:gid,name:name.trim().replace(/\s+\+\d+\s*$/,'').trim()}});
 return{counts,lines,ids}}
function applyInventory(text){
 const{counts,lines,ids}=parseInventory(text); let rows=0,distinct=0;
 Object.keys(ids||{}).forEach(k=>{forge.invMap[k]={id:ids[k].id,name:ids[k].name,count:counts[k]||1};learnId(ids[k].name,ids[k].id,(forge.idMap[k]||{}).icon,'inventory')});
 if(Object.keys(ids||{}).length)forgeSave();
 Object.keys(counts).forEach(k=>{const matchesRows=INCLUDED.filter(i=>normName(i.item)===k);if(matchesRows.length)distinct++;
  matchesRows.forEach(it=>{const v=Math.min(it.need,counts[k]);if(v>(have[it.id]||0)){have[it.id]=v;rows++}})});
 save();render();
 document.getElementById('invMsg').textContent=distinct?`✅ Inventory imported: ${distinct} item name(s) matched, ${rows} checklist row(s) updated. Note: if the same item is needed by two epics, your count was applied to each.`:`⚠️ No items matched. Read ${lines} line(s) — check this is an EQL /outputfile inventory file.`}
function importPaste(){const t=document.getElementById('invPaste').value;if(t.trim())applyInventory(t)}
const drop=document.getElementById('drop');
drop.addEventListener('dragover',e=>{e.preventDefault();drop.style.borderColor='var(--gold)'});
drop.addEventListener('dragleave',()=>drop.style.borderColor='');
drop.addEventListener('drop',e=>{e.preventDefault();drop.style.borderColor='';const f=e.dataTransfer.files[0];if(f)readInvFile(f)});
document.getElementById('invFile').addEventListener('change',e=>{if(e.target.files[0])readInvFile(e.target.files[0])});
function readInvFile(f){const m=String(f.name||'').match(/^(.+?)_(.+)-Inventory\.txt$/i);if(m){if(!forge.char)forge.char=m[1];if(!forge.city)forge.city=m[2];forgeSave()}
 const r=new FileReader();r.onload=()=>{applyInventory(String(r.result||''));const fm=document.getElementById('forgeInvMsg');if(fm)fm.textContent='✅ Inventory loaded — IDs and counts shared with the Forge.';syncForgeInputs()};r.readAsText(f)}
function exportProgress(){const blob=new Blob([JSON.stringify({app:'eql-epic-tracker',version:1,exported:new Date().toISOString(),have,steps:stepsDone},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='eql-epic-progress.json';a.click();URL.revokeObjectURL(a.href)}
function importProgress(input){const f=input.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);const h=d.have||d;have={};Object.keys(h).forEach(k=>{const v=parseInt(h[k],10);if(v>0)have[k]=v});if(d.steps){stepsDone={};Object.keys(d.steps).forEach(k=>{if(d.steps[k])stepsDone[k]=1})}save();render();alert('Progress imported.')}catch(e){alert('That file did not look like tracker progress JSON.')}};r.readAsText(f);input.value=''}
function resetProgress(){if(confirm('Reset ALL epic progress? This cannot be undone.')){have={};stepsDone={};save();render()}}


function setMode(m){mode=m;save();render()}
function setView(v){view=v;render()}
function clearFilters(){selClasses.clear();document.getElementById('search').value='';render()}
function epicProgress(cls,items){const rows=items.filter(i=>i.class===cls);if(!rows.length)return null;const got=rows.reduce((a,i)=>a+getHave(i),0),need=rows.reduce((a,i)=>a+i.need,0);return{got,need,pct:need?Math.round(got/need*100):0,rows:rows.length}}
