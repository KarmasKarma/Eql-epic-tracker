/* Louie's Pub — Spells page (rebuilt Dec 21, 2026 after deep dive).
   Zones contain ONLY confirmed EQL drops (player-observed sightings).
   Vendor = confirmed EQL vendor / EQL Wiki Vendor tag. M7 = Cabilis
   turn-in rewards. Unknown = EQL source not documented yet, shown in
   its own list with the classic EQ source for reference — never in a
   zone. Spell name links to its EQL Wiki page; hover (or tap ⓘ) shows
   what the spell does. Drop/bought info stays primary.
   Progress in localStorage; inventory import ticks held scrolls. */
const SPELLS_LS='eql-spells-v1';
const SPELLS_AUTO_LS='eql-spells-auto-v1';
let spellsDone={}; try{spellsDone=JSON.parse(localStorage.getItem(SPELLS_LS)||'{}')}catch(e){spellsDone={}}
let spellsAuto={inv:{}};
try{const a=JSON.parse(localStorage.getItem(SPELLS_AUTO_LS)||'null');if(a&&a.inv)spellsAuto=a}catch(e){}
function saveSpellsAuto(){try{localStorage.setItem(SPELLS_AUTO_LS,JSON.stringify(spellsAuto))}catch(e){}}
let spellsOpen={};
function setSpellOpen(id,open){spellsOpen[id]=!!open;if(open)renderSpellList(id)}
let selectedSpellId='';
function saveSpells(){try{localStorage.setItem(SPELLS_LS,JSON.stringify(spellsDone))}catch(e){}}
function escS(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function copyWayS(el){
 const t=el.getAttribute('data-way');if(!t)return;
 const done=()=>{const o=el.textContent;el.textContent='Copied '+t;setTimeout(()=>{el.textContent=o},1400)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done).catch(()=>{});
}
function wayBtnS(coords){
 return '<button type="button" class="saychip waychip" data-way="/way '+coords+'" onclick="copyWayS(this);event.preventDefault();event.stopPropagation()" title="Copy /way '+coords+' — paste in game with Ctrl+V">/way '+coords+'</button>';
}
const CAT_LABEL={
 drop:'confirmed EQL drop',
 vendor:'vendor',
 m7:'Magnificent Seven reward (Cabilis turn-in, does not drop)',
 unknown:'EQL: unknown'
};
function spellNameHtml(s){
 const tip=s.desc?'<span class="spell-tip">'+escS(s.desc)+'</span>':'';
 const name=s.wiki
  ?'<a class="spell-name" href="'+escS(s.wiki)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="'+escS(s.desc||'')+'"><strong>'+escS(s.n)+'</strong>'+tip+'</a>'
  :'<strong>'+escS(s.n)+'</strong>';
 const info=s.desc?'<button type="button" class="spell-info" aria-label="What '+escS(s.n)+' does" onclick="event.preventDefault();event.stopPropagation();toggleSpellTip(this)">ⓘ</button>':'';
 return name+info;
}
function toggleSpellTip(btn){
 const a=btn.parentElement.querySelector('.spell-name');
 if(a)a.classList.toggle('tip-open');
}
function spellSource(s){
 const k1=normGameName(s.n),k2=normGameName('Spell: '+s.n);
 for(const c in spellsAuto.inv)if(spellsAuto.inv[c][k1]||spellsAuto.inv[c][k2])return'inventory';
 if(spellsDone[s.id])return'manual';
 return null;
}
function toggleSpell(id,checked){
 spellsDone[id]=!!checked;
 if(!checked)delete spellsDone[id];
 saveSpells();renderSpells();
}
function resetSpells(){
 if(typeof confirm==='function'&&!confirm('Reset all Spells progress, including imported inventory?'))return;
 spellsDone={};spellsAuto={inv:{}};
 saveSpells();saveSpellsAuto();renderSpells();
}
function vendorText(v){
 return escS(v.npc||'vendor')+(v.zone?' in '+escS(v.zone):'')
  +(v.price?' — observed price '+escS(v.price):'')+(v.loc?' '+wayBtnS(v.loc):'');
}
function sourceLine(s){
 const also=s.alsoVendor?'<br><strong>Also sold by:</strong> '+vendorText(s.alsoVendor):'';
 if(s.cat==='drop')return '<strong>Drops in EQL:</strong> '+s.drops.map(d=>escS(d.zone)+' — '+escS(d.dropper)).join(' · ')+also;
 if(s.cat==='vendor')return '<strong>Sold by:</strong> '+vendorText(s.vendor||{});
 if(s.cat==='m7'){
  const m=SPELLS.m7.classes[s.cls];
  return '<strong>Turn-in reward:</strong> '+(m?escS(m.npc):'Magnificent Seven')+' in Cabilis '+wayBtnS('-150, 310')+also;
 }
 return '<strong>EQL: unknown</strong> — no documented Legends source yet.<br>'+escS(s.classic||'')
  +(s.era&&s.era!=='Kunark'?' <span class="badge">classic era: '+escS(s.era)+'</span>':'');
}
function spellRow(s){
 const src=spellSource(s),done=!!src;
 const srcTag=src==='inventory'?' <span class="badge">scroll in inventory</span>'
  :src==='manual'?' <span class="badge">manual</span>':'';
 return '<label class="arte-kill'+(done?' done':'')+'">'
  +'<input type="checkbox" '+(done?'checked ':'')+'onchange="toggleSpell(\''+s.id+'\',this.checked)">'
  +'<span class="arte-kill-main">'+spellNameHtml(s)
  +' <span class="badge kunark">'+escS(s.cls)+' '+s.lvl+'</span>'
  +' <span class="arte-zone">'+escS(CAT_LABEL[s.cat]||s.cat)+'</span>'+srcTag
  +'<small>'+sourceLine(s)+'</small>'
  +(s.notes?'<small>'+escS(s.notes)+'</small>':'')
  +'</span></label>';
}
function spellDetailHtml(s){
 if(!s)return '<p class="sub">Pick a spell above to see where it drops or who sells it.</p>';
 let h='<div class="banner">'+spellNameHtml(s)
  +' <span class="badge kunark">'+escS(s.cls)+' level '+s.lvl+'</span>'
  +' <span class="badge">'+escS(CAT_LABEL[s.cat]||s.cat)+'</span>'
  +'<br>'+sourceLine(s);
 if(s.cat==='m7'){
  const m=SPELLS.m7.classes[s.cls];
  if(m)h+='<br>Turn in one of: '+m.turn_ins.map(escS).join(', ')+' — reward is random.';
 }
 if(s.desc)h+='<br><span class="arte-loc">What it does: '+escS(s.desc)+'</span>';
 return h+'</div><div class="arte-kills">'+spellRow(s)+'</div>';
}
function selectSpell(id){
 selectedSpellId=id||'';
 const s=SPELLS.spells.find(x=>x.id===selectedSpellId);
 const el=document.getElementById('spellDetail');
 if(el)el.innerHTML=spellDetailHtml(s);
}
/* Lists: confirmed-drop zones, vendor, unknown. Only cat=drop spells
   appear in zones, and only in zones with a documented EQL sighting. */
function zoneSpells(zone){
 return SPELLS.spells.filter(s=>s.cat==='drop'&&s.drops.some(d=>d.zone===zone));
}
function listSpells(id){
 if(id==='vendor')return SPELLS.spells.filter(s=>s.cat==='vendor');
 if(id==='unknown')return SPELLS.spells.filter(s=>s.cat==='unknown');
 return zoneSpells(id);
}
function listId(id){return 'spellList-'+id.replace(/[^A-Za-z0-9]+/g,'-')}
function renderSpellList(id){
 const el=document.getElementById(listId(id));
 if(el&&!el.innerHTML){
  const list=[...listSpells(id)].sort((a,b)=>a.lvl-b.lvl||a.n.localeCompare(b.n));
  el.innerHTML='<div class="arte-kills">'+list.map(spellRow).join('')+'</div>';
 }
}
function collapsibleHtml(id,title,sub){
 const list=listSpells(id);
 const got=list.filter(s=>spellSource(s)).length;
 const pct=list.length?Math.round(got/list.length*100):0;
 return '<details class="card arte-card spell-zone" data-list="'+escS(id)+'"'
  +(spellsOpen[id]?' open':'')
  +' ontoggle="setSpellOpen(\''+id.replace(/'/g,"\\'")+'\',this.open)" aria-label="'+escS(title)+'">'
  +'<summary><h3>'+escS(title)
  +' <span class="reward">'+got+' / '+list.length+' spells</span></h3>'
  +'<div class="bar"><i style="width:'+pct+'%"></i></div></summary>'
  +(sub?'<p class="sub">'+sub+'</p>':'')
  +'<div id="'+listId(id)+'"></div></details>';
}
function renderSpells(){
 const total=SPELLS.spells.length;
 const got=SPELLS.spells.filter(s=>spellSource(s)).length;
 const byCat={};SPELLS.spells.forEach(s=>byCat[s.cat]=(byCat[s.cat]||0)+1);
 const ov=document.getElementById('spellsOverall');
 if(ov)ov.innerHTML='<div class="stat"><b>'+got+' / '+total+'</b><span>Spells ticked</span></div>'
  +'<div class="stat"><b>'+(byCat.drop||0)+'</b><span>Confirmed EQL drops</span></div>'
  +'<div class="stat"><b>'+(byCat.vendor||0)+'</b><span>Vendor</span></div>'
  +'<div class="stat"><b>'+(byCat.unknown||0)+'</b><span>EQL unknown</span></div>';
 const pick=document.getElementById('spellPick');
 if(pick&&!pick.innerHTML){
  const sorted=[...SPELLS.spells].sort((a,b)=>a.n.localeCompare(b.n)||a.cls.localeCompare(b.cls));
  pick.innerHTML='<option value="">Pick one spell…</option>'
   +sorted.map(s=>'<option value="'+s.id+'">'+escS(s.n)+' — '+escS(s.cls)+' '+s.lvl+'</option>').join('');
 }
 if(pick&&selectedSpellId)pick.value=selectedSpellId;
 const det=document.getElementById('spellDetail');
 if(det)det.innerHTML=spellDetailHtml(SPELLS.spells.find(x=>x.id===selectedSpellId));
 const zw=document.getElementById('spellZones');
 if(zw){
  zw.innerHTML=SPELLS.zones.map(z=>collapsibleHtml(z.zone,z.zone,
   'Confirmed Legends sightings only (player-observed, Dec 2026). A spell missing here may still drop — it just is not documented yet.')).join('');
 }
 const vw=document.getElementById('spellVendor');
 if(vw){
  vw.innerHTML=collapsibleHtml('vendor','Sold by vendors','Confirmed Legends vendors, plus EQL Wiki vendor-tagged spells whose NPC is not documented yet.')
   +SPELLS.vendorNpcs.map(v=>'<div class="banner"><strong>'+escS(v.npc)+'</strong> — '+escS(v.zone)+(v.loc?' '+wayBtnS(v.loc):'')
     +'<br>'+escS(v.sells)+'</div>').join('');
 }
 const uw=document.getElementById('spellUnknown');
 if(uw){
  uw.innerHTML=collapsibleHtml('unknown','Unknown in EQL — classic source shown',
   'No documented Legends source yet, so these are NOT in any zone list. Each row shows where the spell came from in classic EQ for reference. If you loot or buy one in Legends, tell us where and it moves to confirmed.');
 }
 for(const id in spellsOpen)if(spellsOpen[id])renderSpellList(id);
 const m7=document.getElementById('spellM7');
 if(m7&&!m7.innerHTML){
  m7.innerHTML=Object.keys(SPELLS.m7.classes).map(cls=>{
   const m=SPELLS.m7.classes[cls];
   return '<div class="banner"><strong>'+escS(cls)+'</strong> — '+escS(m.npc)+' in Cabilis '+wayBtnS('-150, 310')
    +'<br>Turn in: '+m.turn_ins.map(escS).join(', ')
    +'<br>Get back (random): '+m.rewards.map(escS).join(', ')+'</div>';
  }).join('');
 }
}
/* Inventory auto-check: held scrolls tick their spell. */
function importSpellsText(text,filename,append){
 const msg=document.getElementById('spellsImportMsg');
 const kind=detectGameFile(text,filename);
 let out='';
 if(kind==='inventory'){
  const{counts,lines}=parseInventoryCounts(text);
  const who=gameFileCharacter(filename)||'this character';
  if(Object.keys(counts).length)spellsAuto.inv[who]=counts;
  saveSpellsAuto();renderSpells();
  const held=SPELLS.spells.filter(s=>spellSource(s)==='inventory').length;
  out=Object.keys(counts).length
   ?('✅ Inventory imported for '+who+': '+held+' spell scroll(s) held and ticked. Re-importing the same character replaces only their snapshot.')
   :('⚠️ No items read from that file ('+lines+' line(s)). Check it is an EQL /outputfile inventory file.');
 }else{
  out='⚠️ Import the file from /outputfile inventory — held spell scrolls tick themselves.';
 }
 if(msg)msg.textContent=(append&&msg.textContent&&!/^Reading/.test(msg.textContent)?msg.textContent+'\n':'')+out;
 return out;
}
function importSpellsPaste(){
 const t=document.getElementById('spellsImportPaste');
 if(t&&t.value.trim())importSpellsText(t.value,'');
}
renderSpells();
(function(){
 const drop=document.getElementById('spellsDrop');
 const input=document.getElementById('spellsImportFile');
 const take=files=>{const m=document.getElementById('spellsImportMsg');if(m){m.textContent='Reading '+files.length+' file(s)…';m.dataset.reading='1'}[...files].forEach(f=>readGameFile(f,(text,name)=>importSpellsText(text,name,true)))};
 if(drop){
  drop.addEventListener('dragover',e=>{e.preventDefault();drop.style.borderColor='var(--gold)'});
  drop.addEventListener('dragleave',()=>drop.style.borderColor='');
  drop.addEventListener('drop',e=>{e.preventDefault();drop.style.borderColor='';take(e.dataTransfer.files)});
 }
 if(input)input.addEventListener('change',e=>{take(e.target.files);input.value=''});
})();
