/* Louie's Pub — Collections page, Rulers of Kunark book (Dec 20, 2026).
   Data in js/collections-data.js: client achievement tables (eqldb),
   EQL Wiki item/mob pages; rows with src:'classic' are classic-era
   sourced and flagged in the UI. Waypoints are wiki locs (y, x order).
   Progress in localStorage under its own key. */
const COLLECTIONS_LS='eql-collections-v1';
/* Manual ticks live in eql-collections-v1 (unchanged). Auto-check layers
   from /outputfile imports live separately so re-imports can never erase
   manual ticks, and achievements latch add-only (Dec 20, 2026):
   {ach:{pageId:1}, inv:{character:{normName:qty}}} */
const COLLECTIONS_AUTO_LS='eql-collections-auto-v1';
let collectionsDone={}; try{collectionsDone=JSON.parse(localStorage.getItem(COLLECTIONS_LS)||'{}')}catch(e){collectionsDone={}}
let collectionsAuto={ach:{},inv:{}};
try{const a=JSON.parse(localStorage.getItem(COLLECTIONS_AUTO_LS)||'null');if(a&&a.ach&&a.inv)collectionsAuto=a}catch(e){}
function saveCollectionsAuto(){try{localStorage.setItem(COLLECTIONS_AUTO_LS,JSON.stringify(collectionsAuto))}catch(e){}}
/* Which set checklists are expanded. Session-only (not saved): every set
   starts collapsed on page load, matching the who-drops-what preference.
   Tracked so re-rendering after a tick doesn't slam an open set shut. */
let collectionsOpen={};
function setCollectionOpen(id,open){collectionsOpen[id]=!!open}
/* View toggle (Dec 20, 2026): 'set' = chapters/pages as before,
   'zone' = every piece grouped by drop zone. Both views render from
   the same state layers, so a tick in one shows in the other. */
let collectionsView='set';
function setCollectionsView(v){collectionsView=v==='zone'?'zone':'set';renderCollections()}

// Click-to-copy waypoint: copies "/way y, x" ready to paste in game (Ctrl+V).
function copyWay(el){
 const t=el.getAttribute('data-way');if(!t)return;
 const done=()=>{const o=el.textContent;el.textContent='Copied '+t;setTimeout(()=>{el.textContent=o},1400)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done).catch(()=>{});
}
function wayBtn(coords){
 return '<button type="button" class="saychip waychip" data-way="/way '+coords+'" onclick="copyWay(this);event.preventDefault();event.stopPropagation()" title="Copy /way '+coords+' — paste in game with Ctrl+V">/way '+coords+'</button>';
}
function saveCollections(){try{localStorage.setItem(COLLECTIONS_LS,JSON.stringify(collectionsDone))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* Which layer ticks this piece: 'achievement' (page complete in game,
   latched), 'inventory' (held by an imported character), 'manual', or
   null. Inventory qty is summed across imported characters; a name
   appearing twice on one page (BST Claw of the Savage Spirit) needs
   qty 2 to tick both slots, qty 1 ticks the first. One copy can tick
   the same item on several pages — counts are not consumed. */
function collectionItemSource(page,it,i){
 if(collectionsAuto.ach[page.id])return'achievement';
 const k=normGameName(it.n);
 let qty=0;for(const c in collectionsAuto.inv)qty+=collectionsAuto.inv[c][k]||0;
 if(qty>0){
  const slotIndex=page.items.slice(0,i+1).filter(x=>normGameName(x.n)===k).length;
  if(qty>=slotIndex)return'inventory';
 }
 if(collectionsDone[page.id+'-'+(i+1)])return'manual';
 return null;
}
function pageProgress(page){
 const got=page.items.filter((it,i)=>collectionItemSource(page,it,i)).length;
 return{got,need:page.items.length,pct:page.items.length?Math.round(got/page.items.length*100):0};
}
function toggleCollectionItem(pageId,n,checked){
 collectionsDone[pageId+'-'+n]=!!checked;
 if(!checked)delete collectionsDone[pageId+'-'+n];
 saveCollections();renderCollections();
(function(){
 const drop=document.getElementById('collectionsDrop');
 const input=document.getElementById('collectionsImportFile');
 const take=files=>{[...files].forEach(f=>readGameFile(f,(text,name)=>importCollectionsText(text,name)))};
 if(drop){
  drop.addEventListener('dragover',e=>{e.preventDefault();drop.style.borderColor='var(--gold)'});
  drop.addEventListener('dragleave',()=>drop.style.borderColor='');
  drop.addEventListener('drop',e=>{e.preventDefault();drop.style.borderColor='';take(e.dataTransfer.files)});
 }
 if(input)input.addEventListener('change',e=>{take(e.target.files);input.value=''});
})();
}
function resetCollections(){
 if(typeof confirm==='function'&&!confirm('Reset all Collections progress, including imported achievements/inventory?'))return;
 collectionsDone={};collectionsAuto={ach:{},inv:{}};
 saveCollections();saveCollectionsAuto();renderCollections();
}

/* --- /outputfile import (achievements + inventory auto-check) --- */
function collectionsAchNames(){
 // normalized achievement name -> [pageIds it completes]
 const map={};
 const add=(name,ids)=>{(map[normGameName(name)]=map[normGameName(name)]||[]).push(...ids)};
 for(const ch of COLLECTIONS.chapters){
  for(const page of ch.pages)add('Collections: '+page.name,[page.id]);
  add('Collections: '+ch.name,ch.pages.map(p=>p.id));
 }
 add('Collections: Rulers of Kunark',COLLECTIONS.chapters.flatMap(c=>c.pages.map(p=>p.id)));
 return map;
}
function applyCollectionsAchievements(text){
 const{complete,lines,noStates}=parseAchievements(text);
 const map=collectionsAchNames();let pages=0,newly=0;
 for(const name in map)if(complete.has(name)){
  pages++;
  for(const id of map[name])if(!collectionsAuto.ach[id]){collectionsAuto.ach[id]=1;newly++}
 }
 saveCollectionsAuto();renderCollections();
 return{pages,newly,lines,noStates};
}
function applyCollectionsInventory(text,filename){
 const{counts,lines}=parseInventoryCounts(text);
 const who=gameFileCharacter(filename)||'this character';
 const before=COLLECTIONS.chapters.flatMap(c=>c.pages)
  .reduce((s,p)=>s+p.items.filter((it,i)=>collectionItemSource(p,it,i)).length,0);
 if(Object.keys(counts).length)collectionsAuto.inv[who]=counts;
 saveCollectionsAuto();renderCollections();
 const after=COLLECTIONS.chapters.flatMap(c=>c.pages)
  .reduce((s,p)=>s+p.items.filter((it,i)=>collectionItemSource(p,it,i)).length,0);
 let held=0;
 for(const ch of COLLECTIONS.chapters)for(const p of ch.pages)
  p.items.forEach((it,i)=>{if(collectionItemSource(p,it,i)==='inventory')held++});
 return{who,held,newly:Math.max(0,after-before),lines,empty:!Object.keys(counts).length};
}
function importCollectionsText(text,filename){
 const kind=detectGameFile(text,filename);
 const msg=document.getElementById('collectionsImportMsg');
 let out='';
 if(kind==='achievements'){
  const r=applyCollectionsAchievements(text);
  out=r.pages?('✅ Achievements imported: '+r.pages+' Collections achievement(s) complete, '+r.newly+' page(s) newly ticked. Achievement ticks are permanent here — giving a piece away will not un-tick it.')
   :('⚠️ No completed Collections achievements found in '+r.lines+' line(s). In game run /outputfile achievements (no filter) and import that file.');
  if(r.noStates&&r.pages)out+=' Note: this file had no Complete/Open markers, so listed names were taken as complete — format not yet verified against a real file.';
 }else if(kind==='inventory'){
  const r=applyCollectionsInventory(text,filename);
  out=r.empty?('⚠️ No items read from that file ('+r.lines+' line(s)). Check it is an EQL /outputfile inventory file.')
   :('✅ Inventory imported for '+r.who+': '+r.held+' collection piece(s) held, '+r.newly+' newly ticked. Re-importing the same character replaces only their snapshot.');
 }else{
  out='⚠️ Could not tell what that file is. Import the file from /outputfile achievements or /outputfile inventory.';
 }
 if(msg)msg.textContent=out;
 return out;
}
function importCollectionsPaste(){
 const t=document.getElementById('collectionsImportPaste');
 if(t&&t.value.trim())importCollectionsText(t.value,'');
}

function srcBadge(it){
 if(it.src==='classic')return ' <span class="badge">classic-sourced, verify in game</span>';
 if(it.src==='unknown')return ' <span class="badge">dropper not documented yet</span>';
 return '';
}
function itemRow(page,it,i,showSet){
 const src=collectionItemSource(page,it,i),done=!!src;
 const srcTag=src==='achievement'?' <span class="badge">achievement ✓</span>'
  :src==='inventory'?' <span class="badge">in inventory</span>'
  :src==='manual'?' <span class="badge">manual</span>':'';
 const drop=it.from?esc(it.from):'dropper not documented yet';
 return '<label class="arte-kill'+(done?' done':'')+'">'
  +'<input type="checkbox" '+(done?'checked ':'')+'onchange="toggleCollectionItem(\''+page.id+'\','+(i+1)+',this.checked)">'
  +'<span class="arte-kill-main"><strong>'+esc(it.n)+'</strong>'
  +(showSet?' <span class="badge">'+esc(page.name)+'</span>':'')
  +(it.slot?' <span class="badge kunark">'+esc(it.slot)+'</span>':'')
  +' <span class="arte-zone">'+drop+'</span>'
  +(it.zone?' <span class="arte-loc">'+esc(it.zone)+'</span>':'')
  +(it.loc?' <span class="arte-loc">'+wayBtn(it.loc)+'</span>':'')
  +srcBadge(it)+srcTag
  +(it.note?'<small>'+esc(it.note)+'</small>':'')
  +'</span></label>';
}

/* Who-drops-what: group armor pieces by dropper mob. Epic weapons are
   quest rewards, so that chapter gets a pointer instead of drop rows. */
function dropsHtml(){
 const byMob={};
 for(const ch of COLLECTIONS.chapters){
  if(ch.id==='epics')continue;
  for(const page of ch.pages)for(const it of page.items){
   const mob=it.from||'Not documented yet';
   (byMob[mob]=byMob[mob]||{zone:it.zone||'',loc:it.loc||'',classic:it.src==='classic',pieces:[]})
    .pieces.push({page:page.name,n:it.n,slot:it.slot});
  }
 }
 const order=['Trakanon','Venril Sathir'];
 const mobs=Object.keys(byMob).sort((a,b)=>{
  const ia=order.indexOf(a),ib=order.indexOf(b);
  if(ia>=0||ib>=0)return (ia<0?99:ia)-(ib<0?99:ib);
  return byMob[b].pieces.length-byMob[a].pieces.length||a.localeCompare(b);
 });
 return mobs.map(mob=>{
  const m=byMob[mob];
  return '<div class="banner"><strong>'+esc(mob)+'</strong>'
   +(m.zone?' — '+esc(m.zone):'')
   +(m.loc?' '+wayBtn(m.loc):'')
   +(m.classic?' <span class="badge">classic-sourced, verify in game</span>':'')
   +'<br>'+m.pieces.map(p=>esc(p.n)+' <span class="arte-loc">('+esc(p.page)+(p.slot?', '+esc(p.slot):'')+')</span>').join(' · ')
   +'</div>';
 }).join('')
 +'<div class="banner"><strong>Class Epic Weapons</strong> — quest rewards, not drops. Full walkthroughs, drops and the least-travel route are on the <a href="index.html">Epics page</a>.</div>';
}

/* By-zone view: every piece grouped by drop zone, biggest zone first
   (Sebilis, Karnor's, Hate, Fear, then the one-offs), epic quest
   rewards last since they aren't drops. Zones collapse like sets. */
function collectionsZoneGroups(){
 const byZone={};
 for(const ch of COLLECTIONS.chapters)for(const page of ch.pages)
  page.items.forEach((it,i)=>{
   const zone=it.zone||'Epic quest reward';
   (byZone[zone]=byZone[zone]||[]).push({page,it,i});
  });
 return Object.keys(byZone).sort((a,b)=>{
  if(a==='Epic quest reward')return 1;
  if(b==='Epic quest reward')return -1;
  return byZone[b].length-byZone[a].length||a.localeCompare(b);
 }).map(zone=>({zone,rows:byZone[zone]}));
}
function zonesHtml(){
 return '<h2 style="margin-top:30px">Collections by zone</h2>'
  +'<p class="sub">Every piece grouped by where it drops — farm one zone, tick pieces off every set at once. Same ticks as the by-set view.</p>'
  +collectionsZoneGroups().map(g=>{
   const got=g.rows.filter(r=>collectionItemSource(r.page,r.it,r.i)).length;
   const need=g.rows.length,pct=need?Math.round(got/need*100):0;
   const key='zone:'+g.zone;
   return '<details class="card arte-card collection-zone" data-zone="'+esc(g.zone)+'"'
    +(collectionsOpen[key]?' open':'')
    +' ontoggle="setCollectionOpen(\''+key.replace(/'/g,"\\'")+'\',this.open)" aria-label="'+esc(g.zone)+'">'
    +'<summary><h3>'+esc(g.zone)
    +' <span class="reward">'+got+' / '+need+' pieces'+(got===need?' — zone complete ✓':'')+'</span></h3>'
    +'<div class="bar"><i style="width:'+pct+'%"></i></div></summary>'
    +'<div class="arte-kills">'+g.rows.map(r=>itemRow(r.page,r.it,r.i,true)).join('')+'</div></details>';
  }).join('');
}

function renderCollections(){
 const chapters=COLLECTIONS.chapters;
 const allPages=chapters.flatMap(c=>c.pages);
 const total=allPages.reduce((s,p)=>s+p.items.length,0);
 const got=allPages.reduce((s,p)=>s+pageProgress(p).got,0);
 const pagesDone=allPages.filter(p=>pageProgress(p).got===p.items.length).length;
 const ov=document.getElementById('collectionsOverall');
 if(ov)ov.innerHTML='<div class="stat"><b>'+got+' / '+total+'</b><span>Kunark pieces</span></div>'
  +'<div class="stat"><b>'+pagesDone+' / '+allPages.length+'</b><span>Pages complete</span></div>'
  +chapters.map(c=>{
    const cg=c.pages.reduce((s,p)=>s+pageProgress(p).got,0);
    const cn=c.pages.reduce((s,p)=>s+p.items.length,0);
    return '<div class="stat"><b>'+cg+' / '+cn+'</b><span>'+esc(c.name)+'</span></div>';
   }).join('');

 const drops=document.getElementById('collectionsDrops');
 if(drops)drops.innerHTML=dropsHtml();

 const zones=document.getElementById('collectionsZones');
 if(zones){zones.innerHTML=zonesHtml();zones.style.display=collectionsView==='zone'?'':'none'}
 const chaptersEl=document.getElementById('collectionsChapters');
 if(chaptersEl)chaptersEl.style.display=collectionsView==='zone'?'none':'';
 const btnSet=document.getElementById('collectionsViewSet');
 const btnZone=document.getElementById('collectionsViewZone');
 if(btnSet)btnSet.className=collectionsView==='set'?'active':'';
 if(btnZone)btnZone.className=collectionsView==='zone'?'active':'';

 const wrap=document.getElementById('collectionsChapters');
 if(wrap)wrap.innerHTML=chapters.map(ch=>{
  const cg=ch.pages.reduce((s,p)=>s+pageProgress(p).got,0);
  const cn=ch.pages.reduce((s,p)=>s+p.items.length,0);
  return '<h2 style="margin-top:30px">'+esc(ch.name)+' <span class="reward">'+cg+' / '+cn+' pieces · '+ch.points+' pts</span></h2>'
   +(ch.note?'<p class="sub">'+ch.note+'</p>':'')
   +ch.pages.map(page=>{
     const p=pageProgress(page);
     return '<details class="card arte-card collection-set" data-set="'+page.id+'"'
      +(collectionsOpen[page.id]?' open':'')
      +' ontoggle="setCollectionOpen(\''+page.id+'\',this.open)" aria-label="'+esc(page.name)+'">'
      +'<summary><h3>'+esc(page.name)+(page.cls?' <span class="badge kunark">'+esc(page.cls)+'</span>':'')
      +' <span class="reward">'+p.got+' / '+p.need+' pieces'+(p.got===p.need?' — page complete ✓':'')+'</span></h3>'
      +'<div class="bar"><i style="width:'+p.pct+'%"></i></div></summary>'
      +(page.note?'<p class="sub">'+page.note+'</p>':'')
      +'<div class="arte-kills">'+page.items.map((it,i)=>itemRow(page,it,i)).join('')+'</div></details>';
    }).join('');
 }).join('');
}
renderCollections();
(function(){
 const drop=document.getElementById('collectionsDrop');
 const input=document.getElementById('collectionsImportFile');
 const take=files=>{[...files].forEach(f=>readGameFile(f,(text,name)=>importCollectionsText(text,name)))};
 if(drop){
  drop.addEventListener('dragover',e=>{e.preventDefault();drop.style.borderColor='var(--gold)'});
  drop.addEventListener('dragleave',()=>drop.style.borderColor='');
  drop.addEventListener('drop',e=>{e.preventDefault();drop.style.borderColor='';take(e.dataTransfer.files)});
 }
 if(input)input.addEventListener('change',e=>{take(e.target.files);input.value=''});
})();
