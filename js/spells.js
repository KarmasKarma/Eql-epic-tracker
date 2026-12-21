/* Louie's Pub — Spells page (Dec 20, 2026): Kunark level 51-60 spells
   by drop zone, with a pick-one-spell dropdown. Data in
   js/spells-data.js. Drop zones are the classic Kunark pattern (Daybreak
   confirms only that 51-60 scrolls drop throughout Kunark); rows whose
   per-spell source is unconfirmed say so. Progress in localStorage
   under its own key; inventory import ticks held scrolls. */
const SPELLS_LS='eql-spells-v1';
const SPELLS_AUTO_LS='eql-spells-auto-v1';
let spellsDone={}; try{spellsDone=JSON.parse(localStorage.getItem(SPELLS_LS)||'{}')}catch(e){spellsDone={}}
let spellsAuto={inv:{}};
try{const a=JSON.parse(localStorage.getItem(SPELLS_AUTO_LS)||'null');if(a&&a.inv)spellsAuto=a}catch(e){}
function saveSpellsAuto(){try{localStorage.setItem(SPELLS_AUTO_LS,JSON.stringify(spellsAuto))}catch(e){}}
let spellsOpen={};
function setSpellZoneOpen(id,open){spellsOpen[id]=!!open;if(open)renderSpellZone(id)}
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
const METHOD_LABEL={
 dropped_scroll:'dropped scroll',
 vendor:'vendor',
 magnificent_seven_reward:'Magnificent Seven reward (Cabilis turn-in, does not drop)',
 unknown_drop_or_vendor:'source unconfirmed — drop or vendor, verify in game'
};
function spellZones(s){
 if(s.method==='vendor'||s.method==='magnificent_seven_reward')return[];
 return SPELLS.zones.filter(z=>s.lvl>=z.min&&s.lvl<=z.max);
}
function zoneSpells(z){
 return SPELLS.spells.filter(s=>s.method!=='vendor'&&s.method!=='magnificent_seven_reward'&&s.lvl>=z.min&&s.lvl<=z.max);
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
function spellRow(s,showZones){
 const src=spellSource(s),done=!!src;
 const srcTag=src==='inventory'?' <span class="badge">scroll in inventory</span>'
  :src==='manual'?' <span class="badge">manual</span>':'';
 const zones=spellZones(s);
 return '<label class="arte-kill'+(done?' done':'')+'">'
  +'<input type="checkbox" '+(done?'checked ':'')+'onchange="toggleSpell(\''+s.id+'\',this.checked)">'
  +'<span class="arte-kill-main"><strong>'+escS(s.n)+'</strong>'
  +' <span class="badge kunark">'+escS(s.cls)+' '+s.lvl+'</span>'
  +' <span class="arte-zone">'+escS(METHOD_LABEL[s.method]||s.method)+'</span>'
  +(s.method==='unknown_drop_or_vendor'?' <span class="badge">classic pattern, verify in game</span>':'')
  +srcTag
  +(showZones&&zones.length?'<small>Drops (classic pattern): '+zones.map(z=>escS(z.zone)).join(' · ')+'</small>':'')
  +(s.notes?'<small>'+escS(s.notes)+'</small>':'')
  +'</span></label>';
}
function spellDetailHtml(s){
 if(!s)return '<p class="sub">Pick a spell above to see where it drops.</p>';
 const zones=spellZones(s);
 let h='<div class="banner"><strong>'+escS(s.n)+'</strong>'
  +' <span class="badge kunark">'+escS(s.cls)+' level '+s.lvl+'</span>'
  +' <span class="badge">'+escS(METHOD_LABEL[s.method]||s.method)+'</span>'
  +(s.detail?'<br>'+escS(s.detail):'')
  +(s.notes?'<br>'+escS(s.notes):'');
 if(s.method==='magnificent_seven_reward'){
  const m=SPELLS.m7.classes[s.cls];
  h+='<br>Turn in common dropped spells to <strong>'+escS(m?m.npc:'the Magnificent Seven')+'</strong> in Cabilis '+wayBtnS('-150, 310')
   +(m?'<br>Turn-ins: '+m.turn_ins.map(escS).join(', '):'');
 }else if(zones.length){
  h+='<br><strong>Where it drops (classic Kunark pattern, verify in game):</strong>'
   +zones.map(z=>'<br>• <strong>'+escS(z.zone)+'</strong> — '+escS(z.tier)
     +(z.loc?' '+wayBtnS(z.loc)+(z.locName?' <span class="arte-loc">'+escS(z.locName)+'</span>':''):'')
     +'<br><span class="arte-loc">'+escS(z.droppers)+'</span>').join('');
 }else if(s.method==='vendor'){
  h+='<br>Sold by a vendor per the EQL Wiki — no drop zone needed.';
 }
 return h+'</div><div class="arte-kills">'+spellRow(s,false)+'</div>';
}
function selectSpell(id){
 selectedSpellId=id||'';
 const s=SPELLS.spells.find(x=>x.id===selectedSpellId);
 const el=document.getElementById('spellDetail');
 if(el)el.innerHTML=spellDetailHtml(s);
}
function renderSpellZone(zoneName){
 const z=SPELLS.zones.find(x=>x.zone===zoneName);if(!z)return;
 const el=document.getElementById('spellZone-'+zoneName.replace(/[^A-Za-z0-9]+/g,'-'));
 if(el&&!el.innerHTML)el.innerHTML='<div class="arte-kills">'+zoneSpells(z).map(s=>spellRow(s,false)).join('')+'</div>';
}
function zonesHtmlS(){
 return SPELLS.zones.map(z=>{
  const list=zoneSpells(z);
  const got=list.filter(s=>spellSource(s)).length;
  const pct=list.length?Math.round(got/list.length*100):0;
  const zid='spellZone-'+z.zone.replace(/[^A-Za-z0-9]+/g,'-');
  return '<details class="card arte-card spell-zone" data-zone="'+escS(z.zone)+'"'
   +(spellsOpen[z.zone]?' open':'')
   +' ontoggle="setSpellZoneOpen(\''+z.zone.replace(/'/g,"\\'")+'\',this.open)" aria-label="'+escS(z.zone)+'">'
   +'<summary><h3>'+escS(z.zone)
   +' <span class="reward">'+got+' / '+list.length+' spells · '+escS(z.tier)+'</span></h3>'
   +'<div class="bar"><i style="width:'+pct+'%"></i></div></summary>'
   +'<p class="sub"><strong>Who drops them:</strong> '+escS(z.droppers)
   +(z.loc?' '+wayBtnS(z.loc)+(z.locName?' <span class="arte-loc">'+escS(z.locName)+'</span>':''):'')
   +(z.note?'<br>'+escS(z.note):'')+'</p>'
   +'<div id="'+zid+'"></div></details>';
 }).join('');
}
function renderSpells(){
 const total=SPELLS.spells.length;
 const got=SPELLS.spells.filter(s=>spellSource(s)).length;
 const ov=document.getElementById('spellsOverall');
 if(ov)ov.innerHTML='<div class="stat"><b>'+got+' / '+total+'</b><span>Spells ticked</span></div>'
  +'<div class="stat"><b>'+SPELLS.zones.length+'</b><span>Drop zones</span></div>'
  +'<div class="stat"><b>51–60</b><span>Kunark levels (cap 55)</span></div>';
 const pick=document.getElementById('spellPick');
 if(pick&&!pick.innerHTML){
  const sorted=[...SPELLS.spells].sort((a,b)=>a.n.localeCompare(b.n)||a.cls.localeCompare(b.cls));
  pick.innerHTML='<option value="">Pick one spell…</option>'
   +sorted.map(s=>'<option value="'+s.id+'">'+escS(s.n)+' — '+escS(s.cls)+' '+s.lvl+'</option>').join('');
 }
 if(pick&&selectedSpellId)pick.value=selectedSpellId;
 const det=document.getElementById('spellDetail');
 if(det)det.innerHTML=spellDetailHtml(SPELLS.spells.find(x=>x.id===selectedSpellId));
 const wrap=document.getElementById('spellZones');
 if(wrap){
  wrap.innerHTML=zonesHtmlS();
  for(const z of SPELLS.zones)if(spellsOpen[z.zone])renderSpellZone(z.zone);
 }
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
/* Inventory auto-check: held scrolls tick their spell. Scroll items are
   named "Spell: <name>" in classic EQ; match both forms. */
function importSpellsText(text,filename){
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
 if(msg)msg.textContent=out;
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
 const take=files=>{[...files].forEach(f=>readGameFile(f,(text,name)=>importSpellsText(text,name)))};
 if(drop){
  drop.addEventListener('dragover',e=>{e.preventDefault();drop.style.borderColor='var(--gold)'});
  drop.addEventListener('dragleave',()=>drop.style.borderColor='');
  drop.addEventListener('drop',e=>{e.preventDefault();drop.style.borderColor='';take(e.dataTransfer.files)});
 }
 if(input)input.addEventListener('change',e=>{take(e.target.files);input.value=''});
})();
