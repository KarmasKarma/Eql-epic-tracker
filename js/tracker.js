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
function itemRow(it,showClass,hl){
 const hv=getHave(it),done=hv>=it.need;
 const ctl=it.need>1?`<span class="stepper"><button onclick="setHave(${it.id},${it.need},${hv-1})">−</button><b>${hv}/${it.need}</b><button onclick="setHave(${it.id},${it.need},${hv+1})">+</button></span>`:`<input type="checkbox" class="check" ${done?'checked':''} onchange="toggleItem(${it.id},${it.need})">`;
 return `<tr class="${done?'done':''}${hl?' curstep':''}"><td>${ctl}</td><td class="iname"><b>${esc(it.item)}</b>${showClass?`<br><span class="badge">${esc(it.class)} — ${esc(epicOf[it.class]?epicOf[it.class].className:'')}</span>`:''}${it.use?`<br><small style="color:var(--muted)">${esc(it.use)}</small>`:''}</td><td>${it.zone==='Various'?'Various zones':esc(it.zone)+(it.era==='various'?'':`<br><span class="badge ${it.era}">${it.era==='kunark'?'Kunark':'Classic'}</span>`)}</td><td>${esc(it.npc||'')}</td><td>${esc(it.method||'')}${it.waypoint?`<br><small>${esc(it.waypoint)}</small>`:''}</td><td>${esc(it.evidence||'')}${it.source?`<br><a href="${esc(it.source)}" target="_blank" rel="noopener">source</a>`:''}</td></tr>`}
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
 document.getElementById('chips').style.display=view==='progress'?'none':'';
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
function toggleStep(cls,num){const k=cls+'-'+num;if(stepsDone[k])delete stepsDone[k];else stepsDone[k]=1;progJumpMsg='';save();render()}

/* ===== Progress tab redesign (Dec 6): dropdown class picker, epic header +
   upgrade slider, per-step "sets" counter, item-jump by prerequisite chain.
   Sets count comes from the imported inventory (forge.invMap); if no inventory
   was ever imported, checklist ticks are the fallback. There is NO log
   feature on this tracker — inventory only, by Billy's call. ===== */
const pnorm=s=>String(s||'').trim().replace(/\s+\+\d+\s*$/,'').replace(/\s+x\d+$/i,'').trim().toLowerCase();
let progClass=localStorage.getItem('eql-epic-progclass')||'BRD';
let progSlider={};
let progJumpMsg='';
function setProgClass(c){progClass=c;progJumpMsg='';try{localStorage.setItem('eql-epic-progclass',c)}catch(e){}render()}
function setProgLevel(cls,v){progSlider[cls]=parseInt(v,10)||0;const lab=document.getElementById('epicLvlLab'),st=document.getElementById('epicLvlStats');if(lab)lab.textContent=progSlider[cls]===0?'Regular':'+'+progSlider[cls];if(st)st.innerHTML=epicLevelStats(cls,progSlider[cls])}
const WORDNUM={two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
function parseHandIn(h){
 if(!h)return[];
 const out=[];
 String(h).split(/\+|,/).map(p=>p.trim()).filter(Boolean).forEach(p=>{
  let qty=1,name=p,m;
  if(m=name.match(/^(.*?)\s*[x×]\s*(\d+)\s*$/i)){name=m[1];qty=parseInt(m[2],10)||1}
  else if(m=name.match(/^(\d+)\s*[x×]\s+(.*)$/i)){qty=parseInt(m[1],10)||1;name=m[2]}
  else if(m=name.match(/^(two|three|four|five|six|seven|eight|nine|ten)\s+(.*)$/i)){qty=WORDNUM[m[1].toLowerCase()];name=m[2]}
  out.push({name:name.trim(),qty});
 });
 return out;
}
function isNonItem(name){
 const n=String(name||'').toLowerCase().trim();
 if(!n)return true;
 if(n==='hail'||n.startsWith("say ")||n.startsWith("say '"))return true;
 if(/platinum|\bpp\b|^pp$/.test(n))return true;
 if(/pickpocket/.test(n))return true;
 if(/spawns?$/.test(n))return true;
 return false;
}
let progIdx=null;
function buildProgIdx(){
 if(progIdx)return progIdx;
 const recv={},rows={},use={};
 (DATA.steps||[]).forEach(s=>{
  const r=pnorm(s.receive||'');
  if(r&&!/spawns?$|faction|teleport|experience|spawns and attacks/i.test(r)){
   (recv[s.class+'|'+r]=recv[s.class+'|'+r]||[]).push(s.step);
  }
 });
 INCLUDED.forEach(i=>{rows[i.class+'|'+pnorm(i.item)]=i});
 (DATA.steps||[]).forEach(s=>{
  parseHandIn(s.handIn||'').forEach(p=>{
   if(isNonItem(p.name))return;
   const k=s.class+'|'+pnorm(p.name);
   use[k]=(use[k]||0)+1;
  });
 });
 progIdx={recv,rows,use};
 return progIdx;
}
function resolveReq(cls,part){
 if(isNonItem(part.name))return{status:'skip'};
 const idx=buildProgIdx();
 const n=pnorm(part.name);
 let row=idx.rows[cls+'|'+n],prod=idx.recv[cls+'|'+n];
 if(!row&&!prod){
  const sing=n.replace(/s$/,'');
  row=idx.rows[cls+'|'+sing];prod=idx.recv[cls+'|'+sing];
  if(!row&&!prod)return{status:'unknown',name:part.name};
 }
 let qty=part.qty;
 if(qty<=1&&row&&(idx.use[cls+'|'+pnorm(part.name)]||0)===1&&row.need>1)qty=row.need;
 return{status:'item',name:part.name,qty};
}
function invCount(name){
 const k=pnorm(name);
 const hasInv=typeof forge!=='undefined'&&forge.invMap&&Object.keys(forge.invMap).length>0;
 if(hasInv)return (forge.invMap[k]?forge.invMap[k].count:0)||0;
 let sum=0,found=false;
 INCLUDED.forEach(i=>{if(pnorm(i.item)===k){found=true;sum+=getHave(i)}});
 return found?sum:null;
}
/* How many times can you do this step right now, with what you have?
   null = no items needed (kill/talk) or can't tell from your inventory. */
function stepSets(s){
 const parts=parseHandIn(s.handIn||'');
 if(!parts.length)return null;
 const reqs=parts.map(p=>resolveReq(s.class,p));
 const items=reqs.filter(r=>r.status==='item');
 if(!items.length)return null;
 if(reqs.some(r=>r.status==='unknown'))return null;
 let m=Infinity;
 for(const r of items){
  const c=invCount(r.name);
  if(c===null)return null;
  m=Math.min(m,Math.floor(c/r.qty));
 }
 return m===Infinity?null:m;
}
/* Steps genuinely required to get the item produced by stepNum: the step
   itself, plus (recursively) the latest earlier step that produces each
   hand-in item, and the latest earlier step that SPAWNS the step's NPC
   (its receive/caution says the NPC spawns). Steps listed before it that
   aren't required are NOT included. */
function prereqSteps(cls,stepNum){
 const idx=buildProgIdx();
 const byNum={};(DATA.steps||[]).forEach(s=>{if(s.class===cls)byNum[s.step]=s});
 const seen=new Set();
 (function walk(n){
  if(seen.has(n))return;const s=byNum[n];if(!s)return;
  seen.add(n);
  parseHandIn(s.handIn||'').forEach(p=>{
   if(isNonItem(p.name))return;
   const prod=idx.recv[cls+'|'+pnorm(p.name)]||[];
   const prev=prod.filter(x=>x<n).pop();
   if(prev)walk(prev);
  });
  // NPC spawn link: who spawns the mob/NPC this step acts on?
  const npc=pnorm(s.npc||'');
  if(npc){
   let spawner=0;
   (DATA.steps||[]).forEach(t=>{
    if(t.class!==cls||t.step>=n)return;
    const txt=pnorm((t.receive||'')+' '+(t.caution||''));
    if(txt.includes('spawn')&&txt.includes(npc))spawner=t.step;
   });
   if(spawner)walk(spawner);
  }
 })(stepNum);
 return[...seen].sort((a,b)=>a-b);
}
function jumpItems(cls){
 const out=[],seen=new Set();
 (DATA.steps||[]).filter(s=>s.class===cls).sort((a,b)=>a.step-b.step).forEach(s=>{
  const r=String(s.receive||'').trim().replace(/\s+x\d+$/i,'');
  if(!r||seen.has(pnorm(r)))return;
  if(/spawns?$|faction|teleport|experience|spawns and attacks/i.test(r))return;
  seen.add(pnorm(r));out.push({name:r,step:s.step});
 });
 return out;
}
function jumpFromSelect(){
 const sel=document.getElementById('jumpSel');if(!sel||!sel.value)return;
 const name=sel.value;
 const steps=(DATA.steps||[]).filter(s=>s.class===progClass);
 const producers=steps.filter(s=>pnorm(s.receive||'')===pnorm(name)).map(s=>s.step);
 if(!producers.length){progJumpMsg='Could not find that item in this epic.';render();return}
 const chain=prereqSteps(progClass,producers[0]);
 let n=0;chain.forEach(num=>{const k=progClass+'-'+num;if(!stepsDone[k]){stepsDone[k]=1;n++}});
 save();
 progJumpMsg=`✅ Checked off ${n} step(s) that lead to <b>${esc(name)}</b> (steps ${chain.join(', ')}). Steps not needed for it were left alone.`;
 render();
}
/* Epic header: picture + effect/use + upgrade-level slider.
   Levels come from DATA.epicInfo (base stats + formula-derived +1..+10).
   Missing data renders a plain note, never invented stats. */
function epicLevelStats(cls,lvl){
 const info=(DATA.epicInfo||{})[cls];
 if(!info||!info.rewards||!info.rewards.length)return'<span style="color:var(--muted)">Epic stats not loaded yet.</span>';
 return info.rewards.map(r=>{
  const lv=(r.levels&&r.levels[lvl]!=null)?r.levels[lvl]:null;
  const txt=lv!=null?lv:(r.base||'Stats not published yet.');
  return `<div style="margin-bottom:6px"><b>${esc(r.name)}</b>${lvl?' — +'+lvl:''}<br><span style="color:var(--muted)">${esc(txt)}</span></div>`;
 }).join('');
}
function epicHeaderHtml(e){
 const info=(DATA.epicInfo||{})[e.class];
 const lvl=progSlider[e.class]||0;
 const hasLevels=info&&info.rewards&&info.rewards.some(r=>r.levels&&r.levels.length>1);
 const imgs=(info&&info.rewards?info.rewards:[]).map(r=>r.img?`<img src="${r.img}" alt="${esc(r.name)}" style="width:48px;height:48px;image-rendering:pixelated;border:1px solid var(--line);border-radius:8px;background:var(--card2)">`:`<span style="display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;font-size:26px;border:1px solid var(--line);border-radius:8px;background:var(--card2)">⚔️</span>`).join(' ');
 const uses=(info&&info.rewards?info.rewards:[]).map(r=>r.use?`<div style="margin-top:4px"><b>${esc(r.name)}:</b> ${esc(r.use)}</div>`:'').join('');
 const note=(info&&info.note)?`<p class="sub" style="margin:6px 0 0;color:var(--gold)">${esc(info.note)}</p>`:'';
 return `<div class="epichead"><div style="display:flex;gap:12px;align-items:flex-start">${imgs}<div style="flex:1"><h4 style="margin:0 0 4px">Your epic — ${esc(e.reward)}</h4>${uses||`<p class="sub" style="margin:0">Effect not published yet for this epic.</p>`}<div style="margin-top:8px"><label for="epicSlider"><strong>Upgrade preview:</strong> <span id="epicLvlLab">${lvl===0?'Regular':'+'+lvl}</span></label><br><input id="epicSlider" type="range" min="0" max="10" step="1" value="${lvl}" ${hasLevels?'':'disabled'} oninput="setProgLevel('${e.class}',this.value)" style="width:100%;max-width:320px;accent-color:var(--violet)"><div id="epicLvlStats" style="margin-top:4px">${epicLevelStats(e.class,lvl)}</div>${note}${hasLevels?`<p class="sub" style="margin:4px 0 0">Upgrade stats calculated from the EQL Item Upgrade System formula (+10% stats per tier, +5% weapon damage per tier, delay never changes). Check a real upgraded epic in game — per-item +levels are not published.</p>`:`<p class="sub" style="margin:4px 0 0">Upgrade (+1…+10) stats are not published for this epic yet — regular stats shown.</p>`}</div></div></div></div>`;
}
function renderProgress(q){
 const ql=(q||'').toLowerCase();
 const modeList=modeItems();
 let totalSteps=0,doneSteps=0,totalPieces=0,gotPieces=0,epicsDone=0,epicsStarted=0;
 EPICS.forEach(e=>{
  const steps=(DATA.steps||[]).filter(s=>s.class===e.class);
  const items=modeList.filter(i=>i.class===e.class);
  const d=steps.filter(s=>stepsDone[stepKey(s)]).length;
  const g=items.reduce((a,i)=>a+getHave(i),0), n=items.reduce((a,i)=>a+i.need,0);
  totalSteps+=steps.length;doneSteps+=d;totalPieces+=n;gotPieces+=g;
  if(steps.length&&d===steps.length)epicsDone++;else if(d>0||g>0)epicsStarted++});
 let html=`<p class="sub">Pick your class below — the whole page swaps to that epic's playbook: <strong>gather the items first</strong>, then the <strong>side quests</strong>, then the <strong>main quest</strong>. The <strong>Sets</strong> column on each step says how many times you can do that step with what you have right now (from your imported inventory, or your checklist ticks if you never imported one). The first unchecked row is where you are. Progress is saved in this browser.</p>`;
 html+=`<div class="stats"><div class="stat"><b>${gotPieces}/${totalPieces}</b><span>Items gathered</span></div><div class="stat"><b>${doneSteps}/${totalSteps}</b><span>Quest steps done</span></div><div class="stat"><b>${epicsDone}</b><span>Epics complete</span></div><div class="stat"><b>${epicsStarted}</b><span>Epics started</span></div></div>`;
 html+=`<div class="progpick"><label for="progClassSel"><strong>Class:</strong></label> <select id="progClassSel" onchange="setProgClass(this.value)">${EPICS.map(x=>`<option value="${x.class}" ${x.class===progClass?'selected':''}>${esc(x.className)} (${x.class}) — ${esc(x.reward)}</option>`).join('')}</select></div>`;
 [epicOf[progClass]||EPICS[0]].forEach(e=>{
  const all=(DATA.steps||[]).filter(s=>s.class===e.class).slice().sort((a,b)=>a.step-b.step);
  if(!all.length)return;
  const allItems=modeList.filter(i=>i.class===e.class);
  let items=allItems.slice().sort((a,b)=>a.zone.localeCompare(b.zone)||a.item.localeCompare(b.item));
  let steps=all;
  if(ql){
   items=items.filter(i=>matches(i,ql));
   steps=all.filter(s=>[s.action,s.handIn,s.npc,s.receive,e.className,e.reward].join(' ').toLowerCase().includes(ql));
   if(!items.length&&!steps.length)return;
  }
  const d=all.filter(s=>stepsDone[stepKey(s)]).length;
  const gAll=allItems.reduce((a,i)=>a+getHave(i),0), nAll=allItems.reduce((a,i)=>a+i.need,0);
  const pct=(nAll+all.length)?Math.round((gAll+d)/(nAll+all.length)*100):0;
  const curItem=items.find(i=>getHave(i)<i.need);
  const cur=all.find(s=>!stepsDone[stepKey(s)]);
  const curPhase=cur?(cur.phase||'main'):null;
  html+=`<div class="card"><h3>${esc(e.className)} <span style="color:var(--muted)">(${e.class})</span> — <span class="reward">${esc(e.reward)}</span></h3>
  <div class="sub">${cur?`Step ${cur.step} of ${all.length}`:'All steps done'} · ${gAll} of ${nAll} pieces gathered${e.guide?` · <a href="${esc(e.guide)}" target="_blank" rel="noopener">quest guide</a>`:''}</div>
  <div class="bar"><i style="width:${pct}%"></i></div>
  ${curItem?`<p class="sub" style="color:var(--cyan)">📍 You are here — Gather: <b>${esc(curItem.item)}</b> — ${esc(curItem.zone)}${curItem.npc?` (${esc(curItem.npc)})`:''}</p>`:cur?`<p class="sub" style="color:var(--cyan)">📍 You are here — Step ${cur.step} (${curPhase==='side'?'Side quest':'Main quest'}): ${esc(cur.action)}${cur.handIn?` — ${esc(cur.handIn)}`:''}${cur.npc?` → ${esc(cur.npc)}`:''}</p>`:`<p class="sub" style="color:var(--cyan)">✅ Epic complete — every item gathered and every step ticked off.</p>`}`;
  html+=epicHeaderHtml(e);
  const jumps=jumpItems(e.class);
  html+=`<div class="jumpbox"><strong>Where am I?</strong> <span class="sub">Already have an item? Pick it — only the steps it honestly took to get it get checked off.</span><br><select id="jumpSel">${jumps.map(j=>`<option value="${esc(j.name)}">${esc(j.name)} (step ${j.step})</option>`).join('')}</select> <button onclick="jumpFromSelect()">I have this — check off what it took</button>${progJumpMsg?`<p style="color:var(--cyan);margin:6px 0 0">${progJumpMsg}</p>`:''}</div>`;
  if(items.length){
   html+=`<h4 style="margin:14px 0 6px">1 · Gather first — collect these items from these zones</h4>${THEAD}${items.map(it=>itemRow(it,false,curItem===it)).join('')}</tbody></table></div>`;
  }
  let runs=[];steps.forEach(s=>{const ph=s.phase||'main';const last=runs[runs.length-1];if(last&&last.phase===ph)last.steps.push(s);else runs.push({phase:ph,steps:[s]})});
  runs.forEach((run,ri)=>{
   const label=run.phase==='side'?(ri===0?'🗺️ Side quest — do these first':'🗺️ Side quest'):'⚔️ Main quest';
   html+=`<h4 style="margin:14px 0 6px">${label}</h4><div class="tablewrap"><table><thead><tr><th>Done</th><th>#</th><th>Action</th><th>Hand in / do</th><th>NPC</th><th>Receive</th><th title="How many times you can do this step with what you have right now. — means no items are needed, or your inventory doesn't say.">Sets</th><th>Note</th></tr></thead><tbody>${run.steps.map(s=>{const k=stepKey(s),isDone=!!stepsDone[k],isCur=!!cur&&s.step===cur.step,sets=stepSets(s);return `<tr class="${isCur?'curstep':''}"><td><input type="checkbox" class="check" ${isDone?'checked':''} onchange="toggleStep('${s.class}',${s.step})"></td><td>${s.step}</td><td>${esc(s.action)}</td><td>${esc(s.handIn||'')}</td><td>${esc(s.npc||'')}</td><td>${esc(s.receive||'')}</td><td class="sets" title="${sets===null?'No items needed for this step, or your inventory does not say.':'You can do this step '+sets+' time(s) with what you have right now.'}">${sets===null?'—':sets}</td><td>${esc(s.caution||'')}${s.source?` <a href="${esc(s.source)}" target="_blank" rel="noopener">source</a>`:''}</td></tr>`}).join('')}</tbody></table></div>`});
  html+=`</div>`});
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
 /* A re-imported inventory is the full truth: clear every previous item
    count and the old inventory snapshot first, so items missing from the
    new file stop counting (and stop inflating the Sets column). Learned
    item IDs are facts, not counts, so they are kept. Step ticks are quest
    progress, not inventory, so they are left alone. */
 if(Object.keys(counts).length){have={};forge.invMap={}}
 Object.keys(ids||{}).forEach(k=>{forge.invMap[k]={id:ids[k].id,name:ids[k].name,count:counts[k]||1};learnId(ids[k].name,ids[k].id,(forge.idMap[k]||{}).icon,'inventory')});
 if(Object.keys(ids||{}).length)forgeSave();
 Object.keys(counts).forEach(k=>{const matchesRows=INCLUDED.filter(i=>normName(i.item)===k);if(matchesRows.length)distinct++;
  matchesRows.forEach(it=>{const v=Math.min(it.need,counts[k]);if(v>(have[it.id]||0)){have[it.id]=v;rows++}})});
 save();render();
 document.getElementById('invMsg').textContent=distinct?`✅ Inventory imported: previous counts cleared — this file is now the full record. ${distinct} item name(s) matched, ${rows} checklist row(s) set. Items not in this file were cleared. Note: if the same item is needed by two epics, your count was applied to each.`:`⚠️ No items matched. Read ${lines} line(s) — check this is an EQL /outputfile inventory file. Nothing was cleared.`}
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
