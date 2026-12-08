/* EQL Cabilis Class Quests — tracker logic: tabs (By Quest / By Zone / Quest Steps),
   search, class chips, progress in localStorage.
   Reads the CABILIS global from js/cabilis-data.js. No modes, no Forge — this
   page is a plain checklist like the main tracker, for the six Cabilis
   "pseudo-Epic" quest lines. */
const LS='eql-cabilis-progress-v1';
let have={}; try{have=JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){have={}}
let view=location.hash==='#zones'?'zone':'quest', selZone='', selClasses=new Set();
const QUESTS=CABILIS.quests;
const ITEMS=CABILIS.items;
const questOf={}; QUESTS.forEach(q=>questOf[q.class]=q);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function save(){localStorage.setItem(LS,JSON.stringify(have))}
function getHave(it){return Math.min(it.need,Math.max(0,have[it.id]||0))}
function setHave(id,need,v){have[id]=Math.max(0,Math.min(need,v));if(!have[id])delete have[id];save();render()}
function toggleItem(id,need){const it=ITEMS.find(x=>x.id===id);setHave(id,need,getHave(it)>=need?0:need)}
function questProgress(cls){const rows=ITEMS.filter(i=>i.class===cls);if(!rows.length)return null;const got=rows.reduce((a,i)=>a+getHave(i),0),need=rows.reduce((a,i)=>a+i.need,0);return{got,need,pct:need?Math.round(got/need*100):0,rows:rows.length}}
function itemRow(it,showClass){
 const hv=getHave(it),done=hv>=it.need;
 const ctl=it.need>1?`<span class="stepper"><button onclick="setHave(${it.id},${it.need},${hv-1})">−</button><b>${hv}/${it.need}</b><button onclick="setHave(${it.id},${it.need},${hv+1})">+</button></span>`:`<input type="checkbox" class="check" ${done?'checked':''} onchange="toggleItem(${it.id},${it.need})">`;
 const era=it.era||'kunark';
 return `<tr class="${done?'done':''}"><td>${ctl}</td><td class="iname"><b>${esc(it.item)}</b>${showClass?`<br><span class="badge">${esc(it.class)} — ${esc(questOf[it.class]?questOf[it.class].className:'')}</span>`:''}${it.use?`<br><small style="color:var(--muted)">${esc(it.use)}</small>`:''}</td><td>${it.zone==='Various'?'Various zones':esc(it.zone)+(era&&era!=='various'?`<br><span class="badge ${era}">${era==='kunark'?'Kunark':'Classic'}</span>`:'')}</td><td>${esc(it.npc||'')}</td><td>${esc(it.method||'')}${it.waypoint?`<br><small>${esc(it.waypoint)}</small>`:''}</td><td>${esc(it.evidence||'')}${it.source?`<br><a href="${esc(it.source)}" target="_blank" rel="noopener">source</a>`:''}</td></tr>`}
const THEAD=`<div class="tablewrap"><table><thead><tr><th>Have</th><th>Item</th><th>Zone</th><th>Source / NPC</th><th>Method</th><th>Evidence — how we know</th></tr></thead><tbody>`;
function render(){
 pubRenderCards(QUESTS, e=>questProgress(e.class), selClasses, view);
 ['Quest','Zone','Steps'].forEach(t=>document.getElementById('tab'+t).classList.toggle('active',view===t.toLowerCase()));
 document.getElementById('viewQuest').style.display=view==='quest'?'':'none';
 document.getElementById('viewZone').style.display=view==='zone'?'':'none';
 document.getElementById('viewSteps').style.display=view==='steps'?'':'none';
 const q=(document.getElementById('search').value||'').toLowerCase().trim();
 // stats
 const uniq=new Set(ITEMS.map(i=>i.item.toLowerCase())).size;
 const zones=new Set(ITEMS.map(i=>i.zone)).size;
 let completed=0,near=0,gotAll=0,needAll=0;
 QUESTS.forEach(e=>{const p=questProgress(e.class);if(!p)return;gotAll+=p.got;needAll+=p.need;if(p.pct===100)completed++;else if(p.pct>=75)near++});
 document.getElementById('stats').innerHTML=
  `<div class="stat"><b>6</b><span>Class quests</span></div><div class="stat"><b>${ITEMS.length}</b><span>Item rows</span></div><div class="stat"><b>${uniq}</b><span>Unique items</span></div><div class="stat"><b>${zones}</b><span>Zones</span></div><div class="stat"><b>${needAll?Math.round(gotAll/needAll*100):0}%</b><span>Overall — ${gotAll}/${needAll} pieces</span></div><div class="stat"><b>${near}</b><span>Near completion (75%+)</span></div><div class="stat"><b>${completed}</b><span>Quests completed</span></div>`;
 // chips
 document.getElementById('chips').innerHTML=QUESTS.map(e=>`<button class="chip ${selClasses.has(e.class)?'active':''}" onclick="toggleClass('${e.class}')">${e.class} — ${esc(e.className)}</button>`).join('');
 renderQuests(q); renderZones(q); renderSteps(q);
}
function toggleClass(c){pubAllItems=true;selClasses.has(c)?selClasses.delete(c):selClasses.add(c);render()}
function matches(it,q){if(!q)return true;const e=questOf[it.class]||{};return [it.item,it.zone,it.npc,it.class,e.className,e.reward].join(' ').toLowerCase().includes(q)}
function renderQuests(q){
 if(!pubAllItems&&!q&&!selClasses.size){document.getElementById('viewQuest').innerHTML='<div class="pub-empty">Choose a quest above to open its checklist. <button onclick="pubAllItems=true;render()">Show all checklists</button></div>';return;}
 let html='';
 QUESTS.forEach(e=>{
  if(selClasses.size&&!selClasses.has(e.class))return;
  const rows=ITEMS.filter(i=>i.class===e.class&&matches(i,q));
  if((q||selClasses.size)&&!rows.length)return;
  const p=questProgress(e.class);
  html+=`<div class="card"><h3>${esc(e.className)} <span style="color:var(--muted)">(${e.class})</span> — <span class="reward">${esc(e.reward)}</span></h3>
  <div class="sub">${p?p.got+' of '+p.need+' collected · '+p.rows+' items':''}${e.startZone?` · Starts: ${esc(e.startZone)} — ${esc(e.questGiver||'')}`:''} ${e.guide?`· <a href="${esc(e.guide)}" target="_blank" rel="noopener">quest guide</a>`:''}</div>
  <div class="bar"><i style="width:${p?p.pct:0}%"></i></div>${THEAD}${rows.map(it=>itemRow(it,false)).join('')}</tbody></table></div></div>`});
 document.getElementById('viewQuest').innerHTML=html||'<p class="sub">No items match that search/filter.</p>'}
function renderZones(q){
 const byZone={}; ITEMS.forEach(i=>{(byZone[i.zone]=byZone[i.zone]||[]).push(i)});
 const names=Object.keys(byZone).sort((a,b)=>a.localeCompare(b));
 if(!selZone||!byZone[selZone])selZone=names[0]||'';
 let html='<p class="sub">Pick a zone — this is your keep-list for that zone. If it drops here and it is on this list, keep it.</p><div class="zonelist">';
 names.forEach(z=>{const rows=byZone[z];const got=rows.filter(i=>getHave(i)>=i.need).length;const era=rows[0].era||'kunark';
  html+=`<button class="${z===selZone?'active':''}" onclick="selZone='${esc(z).replace(/'/g,"\\'")}';render()">${z==='Various'?'Various zones':esc(z)} <span class="badge ${era}">${era==='kunark'?'Kunark':era==='various'?'Multiple zones':'Classic'}</span> ${got}/${rows.length}</button>`});
 html+='</div>';
 if(selZone){const rows=byZone[selZone].filter(i=>matches(i,q)&&( !selClasses.size||selClasses.has(i.class)));
  html+=`<div class="card"><h3>${esc(selZone)} — keep list</h3>${THEAD}${rows.map(it=>itemRow(it,true)).join('')}</tbody></table></div></div>`}
 document.getElementById('viewZone').innerHTML=html}
function renderSteps(q){
 let html='<p class="sub">Per-class quest steps from the linked guides. Steps are <strong>partial / unverified</strong> — several classes only have summary steps, so always check the linked guide. Anything the guides do not cover is marked as a gap, not guessed.</p>';
 QUESTS.forEach(e=>{if(selClasses.size&&!selClasses.has(e.class))return;const steps=(CABILIS.steps||[]).filter(s=>s.class===e.class);if(!steps.length)return;
  html+=`<details class="stepbox"><summary>${esc(e.className)} (${e.class}) — ${esc(e.reward)} · ${steps.length} step(s)</summary><div class="tablewrap"><table><thead><tr><th>#</th><th>Action</th><th>Hand in</th><th>NPC</th><th>Receive</th><th>Caution</th></tr></thead><tbody>${steps.map(s=>`<tr><td>${s.step}</td><td>${esc(s.action)}</td><td>${esc(s.handIn)}</td><td>${esc(s.npc)}</td><td>${esc(s.receive)}</td><td>${esc(s.caution||'')}${s.source?` <a href="${esc(s.source)}" target="_blank" rel="noopener">source</a>`:''}</td></tr>`).join('')}</tbody></table></div></details>`});
 document.getElementById('viewSteps').innerHTML=html}
function exportProgress(){const blob=new Blob([JSON.stringify({app:'eql-cabilis-tracker',version:1,exported:new Date().toISOString(),have},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='eql-cabilis-progress.json';a.click();URL.revokeObjectURL(a.href)}
function importProgress(input){const f=input.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);const h=d.have||d;have={};Object.keys(h).forEach(k=>{const v=parseInt(h[k],10);if(v>0)have[k]=v});save();render();alert('Progress imported.')}catch(e){alert('That file did not look like tracker progress JSON.')}};r.readAsText(f);input.value=''}
function resetProgress(){if(confirm('Reset ALL Cabilis quest progress? This cannot be undone.')){have={};save();render()}}


function setView(v){view=v;pubAllItems=true;render();}
function clearFilters(){pubAllItems=true;selClasses.clear();document.getElementById('search').value='';render()}
render();

window.addEventListener("hashchange",()=>{if(location.hash==="#zones"){view="zone";render();document.querySelector(".findbar").scrollIntoView({block:"start"});}});
