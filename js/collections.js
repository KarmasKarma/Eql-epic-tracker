/* Louie's Pub — Collections page, Rulers of Kunark book (Dec 20, 2026).
   Data in js/collections-data.js: client achievement tables (eqldb),
   EQL Wiki item/mob pages; rows with src:'classic' are classic-era
   sourced and flagged in the UI. Waypoints are wiki locs (y, x order).
   Progress in localStorage under its own key. */
const COLLECTIONS_LS='eql-collections-v1';
let collectionsDone={}; try{collectionsDone=JSON.parse(localStorage.getItem(COLLECTIONS_LS)||'{}')}catch(e){collectionsDone={}}
/* Which set checklists are expanded. Session-only (not saved): every set
   starts collapsed on page load, matching the who-drops-what preference.
   Tracked so re-rendering after a tick doesn't slam an open set shut. */
let collectionsOpen={};
function setCollectionOpen(id,open){collectionsOpen[id]=!!open}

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

function pageProgress(page){
 const got=page.items.filter((it,i)=>collectionsDone[page.id+'-'+(i+1)]).length;
 return{got,need:page.items.length,pct:page.items.length?Math.round(got/page.items.length*100):0};
}
function toggleCollectionItem(pageId,n,checked){
 collectionsDone[pageId+'-'+n]=!!checked;
 if(!checked)delete collectionsDone[pageId+'-'+n];
 saveCollections();renderCollections();
}
function resetCollections(){
 if(typeof confirm==='function'&&!confirm('Reset all Collections progress?'))return;
 collectionsDone={};saveCollections();renderCollections();
}

function srcBadge(it){
 if(it.src==='classic')return ' <span class="badge">classic-sourced, verify in game</span>';
 if(it.src==='unknown')return ' <span class="badge">dropper not documented yet</span>';
 return '';
}
function itemRow(page,it,i){
 const key=page.id+'-'+(i+1),done=!!collectionsDone[key];
 const drop=it.from?esc(it.from):'dropper not documented yet';
 return '<label class="arte-kill'+(done?' done':'')+'">'
  +'<input type="checkbox" '+(done?'checked ':'')+'onchange="toggleCollectionItem(\''+page.id+'\','+(i+1)+',this.checked)">'
  +'<span class="arte-kill-main"><strong>'+esc(it.n)+'</strong>'
  +(it.slot?' <span class="badge kunark">'+esc(it.slot)+'</span>':'')
  +' <span class="arte-zone">'+drop+'</span>'
  +(it.zone?' <span class="arte-loc">'+esc(it.zone)+'</span>':'')
  +(it.loc?' <span class="arte-loc">'+wayBtn(it.loc)+'</span>':'')
  +srcBadge(it)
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
