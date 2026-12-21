/* Louie's Pub — Artes page (Dec 18, 2026).
   Data: EQL Wiki Artes/Stances page + NPC pages, official Artes article
   (Nov 24, 2026), Dec 8 + Dec 15, 2026 patch notes. Waypoints are
   wiki-documented spawn locs; loc:null = not documented yet, never guessed.
   Progress in localStorage under its own key. */
const ARTES_LS='eql-artes-v1';
let artesDone={}; try{artesDone=JSON.parse(localStorage.getItem(ARTES_LS)||'{}')}catch(e){artesDone={}}

// Click-to-copy waypoint: copies "/way x, y" ready to paste in game (Ctrl+V).
function copyWay(el){
 const t=el.getAttribute('data-way');if(!t)return;
 const done=()=>{const o=el.textContent;el.textContent='Copied '+t;setTimeout(()=>{el.textContent=o},1400)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done).catch(()=>{});
}
function wayBtn(coords){
 return '<button type="button" class="saychip waychip" data-way="/way '+coords+'" onclick="copyWay(this);event.preventDefault();event.stopPropagation()" title="Copy /way '+coords+' — paste in game with Ctrl+V">/way '+coords+'</button>';
}
function locHtml(loc){
 if(!loc)return 'waypoint not documented yet';
 const pairs=[...String(loc).matchAll(/(-?\d+)\s*,\s*(-?\d+)/g)].map(m=>m[1]+', '+m[2]);
 if(!pairs.length)return esc(loc);
 const label=String(loc).replace(/\(?-?\d+\s*,\s*-?\d+\)?(\s*\/\s*)?/g,'').replace(/\s+/g,' ').trim();
 return (label?esc(label)+' ':'')+pairs.map(wayBtn).join(' ');
}
const SCRIBE_WAY=wayBtn('-101, 638');

function saveArtes(){try{localStorage.setItem(ARTES_LS,JSON.stringify(artesDone))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

const ARTES=[
 {id:'summoner',name:'Summoner Arte',classes:'BST · ENC · MAG · NEC',
  effect:'Run <strong>three pets at once</strong> — one from each pet class in your loadout. Needs <strong>3 pet classes</strong> (Necromancer, Magician, Enchanter, Beastlord). A charmed pet counts toward the three, and you still only get one charmed pet. Pets cannot be summoned in combat.',
  book:'Treatise on the Summoner Arte',
  kills:[
   {n:'Atheling Plague',zone:'Burning Woods',loc:'(6246, -4047)',note:'Eastern tower of the gates to Chardok — levitate up from the mountains SE of the tower, or send pets from the walkway between the towers. Casts a teleport spell.'},
   {n:'Soothsayer Dregzak',zone:'Temple of Droga',loc:'(726, 1967)',note:'25% spawn, chamber in the far northwest corner of the mines (Inner Sanctum, lower room).'},
   {n:'Xalgoz',zone:'Kaesora',loc:'(-112, 560)',note:'Deep in Kaesora; the bottom of the ramp behind his spawn is the usual camp spot. Loc from classic-era wiki data.'},
   {n:'Chancellor of Di`Zok',zone:'Lake of Ill Omen',loc:'(-2514, 5015)',note:'Back of the Sarnak fortress, by the throne. Loc from classic-era wiki data.'},
   {n:'a caller of Sathir',zone:"Karnor's Castle",loc:'(67, -546)',note:'20% spawn.'},
   {n:'Emperor Chottal',zone:'The Ruins of Sebilis',loc:'(-1913, 225)',note:'25% spawn. Final kill. Player reports credit from a solo instance — unverified.'},
  ]},
 {id:'triumvirate',name:'Triumvirate Arte',classes:'All classes',
  effect:'Accuracy <strong>+15%</strong>, damage taken <strong>−15%</strong>, detrimental spell resists <strong>−35%</strong> (wording ambiguous — penalty on you or bonus against mobs is unconfirmed), <strong>25%</strong> chance to resist loss-of-control effects, <strong>double HP regeneration</strong> out of combat. <em>Numbers are wiki/client text, not yet verified in game.</em>',
  book:'Treatise on the Triumvirate Arte',
  kills:[
   {n:'Kerosh Blackhand',zone:'Field of Bone',loc:'(1509, 3120)',note:'Room at the end of the Forsaken tunnel, NW corner of the zone.'},
   {n:'the Kly Overseer',zone:'Crypt of Dalnir',loc:'(-308, -78)',note:'Overseer Room; placeholder for The Kly.'},
   {n:'a goblin bodyguard',zone:'Temple of Droga',loc:'Inner Sanctum: Ledge Room',note:'Rare spawn in the same ledge room as Chief RokGus. No coordinates documented.'},
   {n:'a drolvarg pawbuster',zone:"Karnor's Castle",loc:'(105, -590)',note:'Third spawn from the left counting from the door; has placeholders.'},
   {n:'Tzirathk',zone:'City of Mist',loc:'(0, 390)',note:''},
   {n:'myconid spore king',zone:'The Ruins of Sebilis',loc:'(-910, 109)',note:''},
  ]},
 {id:'unyielding',name:'Unyielding Arte',classes:'BER · MNK · PAL · ROG · SHD · WAR',
  effect:'Damage taken <strong>−55%</strong>, <strong>immune to loss-of-control</strong> effects, movement speed <strong>−33%</strong>, endurance costs 5% less than Defensive Stance. <em>Numbers are wiki/client text, not yet verified in game.</em> Not to be confused with the classic <strong>Unyielding Invocation</strong> (doubled HP regen, loss-of-control resistance) — different ability, similar name.',
  book:'Treatise on the Unyielding Arte',
  kills:[
   {n:'Grachnist the Destroyer',zone:'Warsliks Woods',loc:'various — goblin fort (2883, -85)',note:'Can spawn in place of most goblins in the zone, sometimes multiple times. Easiest: clear the goblin fort.'},
   {n:'Chief RokGus',zone:'Temple of Droga',loc:'(-575, 2115)',note:'Back of the ledge in the inner sanctum.'},
   {n:'a black reaver',zone:'City of Mist',loc:'various (20% spawn)',note:'Elite guard of the city lords. Killing one can chain-spawn another in its place; after 5-6, Lord Rak\'Ashiir can spawn.'},
   {n:'a Knight of Sathir',zone:"Karnor's Castle",loc:'(-111, -740) / (-126, -666) / (-174, -504)',note:'33% spawn at one of three spots.'},
   {n:'Skeletal Procurator',zone:'Howling Stones',loc:'(-90, 675)',note:'25% spawn. Howling Stones needs its key (Charasis key quest).'},
   {n:'Baron Yosig',zone:'The Ruins of Sebilis',loc:'(-1425, 27)',note:'12% spawn, SE room of the crypt 4-rooms in the pyramid; skeletal baron is the placeholder.'},
  ]},
];

const ARTE_BOOKS=[
 {id:'bifurcation',name:'Bifurcation Invocation',classes:'ENC · MAG · NEC · BST',book:'Teachings: Bifurcation Invocation',
  effect:'<strong>Two summoned pets</strong> with 2+ pet classes in your loadout. Summons are <strong>free</strong> and cast in <strong>half the time</strong>, but <strong>maximum mana is reduced by one third</strong>. No summoning in combat, no charm. Unlike an Arte, it <strong>stacks with any stance</strong>. <em>Exact numbers are wiki/client text.</em>'},
 {id:'anchored',name:'Anchored Invocation',classes:'CLR · DRU · ENC · MAG · NEC · SHM · WIZ',book:'Teachings: Anchored Invocation',
  effect:'While casting, your position <strong>cannot change</strong> and casting <strong>cannot be interrupted</strong>. You root yourself to cast through anything.'},
 {id:'weapon-affinity',name:'Weapon Affinity Stance',classes:'BER · BRD · BST · MNK · PAL · RNG · ROG · SHD · WAR',book:'Teachings: Weapon Affinity Stance',
  effect:'<strong>Weapon proc rate doubled.</strong> Dec 15, 2026 patch: the bonus now applies to <strong>all melee and ranged procs</strong>.'},
];

function arteProgress(a){const got=a.kills.filter((k,i)=>artesDone[a.id+'-'+(i+1)]).length;return{got,need:a.kills.length,pct:Math.round(got/a.kills.length*100)}}
function sharedZones(zone,ownId){
 const others=ARTES.filter(a=>a.id!==ownId&&a.kills.some(k=>k.zone===zone)).map(a=>a.name.replace(' Arte',''));
 return others.length?'Also here: '+others.join(' + '):'';
}
function toggleArteKill(id,n,checked){artesDone[id+'-'+n]=!!checked;if(!checked)delete artesDone[id+'-'+n];saveArtes();renderArtes()}
function toggleArteBook(id,checked){artesDone['book-'+id]=!!checked;if(!checked)delete artesDone['book-'+id];saveArtes();renderArtes()}
function resetArtes(){if(typeof confirm==='function'&&!confirm('Reset all Artes progress?'))return;artesDone={};saveArtes();renderArtes()}

/* ===== Least-running route for all 3 Artes together (Dec 18) =====
   Reuses the Route tab's zone graph (js/route-data.js): zone line = 1 hop,
   druid/wizard port = 1 hop. Player-confirmed in game: each Arte quest
   shows only ONE step at a time — kills count only in book order per Arte,
   you cannot kill ahead. So the route is the exact least-hops interleave
   of the three ordered sequences (Dijkstra over state = next step of each
   Arte + current zone, starting Cabilis; ties break toward fewer ports).
   Only the next unlocked kill of each Arte is ever offered. */
const ARTE_ZONE_ALIAS={'The Ruins of Sebilis':'Old Sebilis','Crypt of Dalnir':'Dalnir'};
const ARTE_ZONE_DISPLAY={'Old Sebilis':'The Ruins of Sebilis','Dalnir':'Crypt of Dalnir','Cabilis East':'Cabilis'};
function arteZoneNode(z){return ARTE_ZONE_ALIAS[z]||z}
function arteZoneName(z){return ARTE_ZONE_DISPLAY[z]||z}
const arteAdj=(()=>{const m={};(typeof ZONE_EDGES!=='undefined'?ZONE_EDGES:[]).forEach(([a,b])=>{(m[a]=m[a]||[]).push(b);(m[b]=m[b]||[]).push(a)});return m})();
function arteWalk(from,to){
 if(from===to)return{cost:0,path:[from]};
 if(!arteAdj[from]||!arteAdj[to])return null;
 const prev={[from]:null},q=[from];
 while(q.length){
  const z=q.shift();
  for(const n of arteAdj[z]||[]){
   if(prev[n]!==undefined)continue;
   prev[n]=z;
   if(n===to){const path=[n];let c=z;while(c){path.unshift(c);c=prev[c]}return{cost:path.length-1,path}}
   q.push(n);
  }
 }
 return null;
}
/* Cheapest leg between zones; label says how, and what a no-port run looks like. */
function arteTravel(from,to){
 if(from===to)return{cost:0,ports:0,lines:0,label:'already here'};
 const walk=arteWalk(from,to);
 let best=walk?{cost:walk.cost,ports:0,lines:walk.cost,
   label:'run '+walk.path.map(arteZoneName).join(' → ')}:null;
 const portSets=[['Druid port',typeof DRUID_PORTS!=='undefined'?DRUID_PORTS:[]],
                 ['Wizard port',typeof WIZARD_PORTS!=='undefined'?WIZARD_PORTS:[]]];
 for(const [name,dests] of portSets){
  for(const d of dests){
   const leg=arteWalk(d,to);
   if(!leg)continue;
   const cost=1+leg.cost;
   if(!best||cost<best.cost){
    best={cost,ports:1,lines:leg.cost,
      label:name+' → '+arteZoneName(d)+(leg.cost?' then run '+leg.path.map(arteZoneName).join(' → '):'')
        +(walk?' (no port? run '+walk.path.map(arteZoneName).join(' → ')+', '+walk.cost+' zone lines)'
              :' (no land route in our zone graph — port needed)')};
   }
  }
 }
 return best||{cost:999,ports:0,lines:0,label:'no known route — get there your own way'};
}
function arteRoute(){
 /* Dijkstra: state = (next step index per Arte, current zone node).
    Cost is lexicographic (hops, ports). */
 const start={idx:[0,0,0],zone:'Cabilis East',from:'Cabilis',hops:0,ports:0,lines:0,steps:[]};
 const keyOf=st=>st.idx.join(',')+'|'+st.zone;
 const best={[keyOf(start)]:[0,0]};
 const pq=[start];
 let done=null;
 while(pq.length){
  pq.sort((x,y)=>x.hops-y.hops||x.ports-y.ports);
  const cur=pq.shift();
  const bk=best[keyOf(cur)];
  if(bk&&(cur.hops>bk[0]||(cur.hops===bk[0]&&cur.ports>bk[1])))continue;
  if(cur.idx.every(n=>n===6)){done=cur;break}
  ARTES.forEach((arte,ai)=>{
   const n=cur.idx[ai];
   if(n>=6)return;
   const kill=arte.kills[n],node=arteZoneNode(kill.zone);
   const t=arteTravel(cur.zone,node);
   const ns={idx:cur.idx.slice(),zone:node,from:kill.zone,
     hops:cur.hops+t.cost,ports:cur.ports+t.ports,lines:cur.lines+t.lines,
     steps:cur.steps.concat([{arte,num:n+1,kill,zone:kill.zone,from:cur.from,travel:t}])};
   ns.idx[ai]++;
   const k=keyOf(ns),old=best[k];
   if(!old||ns.hops<old[0]||(ns.hops===old[0]&&ns.ports<old[1])){best[k]=[ns.hops,ns.ports];pq.push(ns)}
  });
 }
 const steps=done?done.steps:[];
 /* Group consecutive kills in the same zone into one stop. */
 const stops=[];
 steps.forEach((st,i)=>{
  const last=stops[stops.length-1];
  if(last&&last.zone===st.zone){last.kills.push(st);last.lastStep=i+1}
  else stops.push({zone:st.zone,from:st.from,travel:st.travel,firstStep:i+1,lastStep:i+1,kills:[st]});
 });
 return{steps,stops,
  lines:steps.reduce((sum,st)=>sum+st.travel.lines,0),
  ports:steps.reduce((sum,st)=>sum+st.travel.ports,0)};
}

function renderArtes(){
 const totalKills=ARTES.reduce((s,a)=>s+a.kills.length,0);
 const gotKills=ARTES.reduce((s,a)=>s+arteProgress(a).got,0);
 const gotBooks=ARTE_BOOKS.filter(b=>artesDone['book-'+b.id]).length;
 const ov=document.getElementById('artesOverall');
 if(ov)ov.innerHTML='<div class="stat"><b>'+gotKills+' / '+totalKills+'</b><span>Arte kills</span></div>'
  +ARTES.map(a=>{const p=arteProgress(a);return '<div class="stat"><b>'+p.got+' / '+p.need+'</b><span>'+esc(a.name)+'</span></div>'}).join('')
  +'<div class="stat"><b>'+gotBooks+' / '+ARTE_BOOKS.length+'</b><span>Books learned</span></div>';

 const routeEl=document.getElementById('artesRoute');
 if(routeEl){
  const r=arteRoute();
  routeEl.innerHTML='<p class="sub"><strong>18 steps</strong> · '+r.stops.length+' stops · '
   +r.lines+' zone lines · '+r.ports+' ports — Cabilis out to '+esc(r.stops[r.stops.length-1].zone)+'. Least hops on the zone graph while respecting each quest\'s unlock order.</p>'
   +r.stops.map((st,si)=>{
    const rows=st.kills.map((entry,ki)=>{
     const {arte,num,kill}=entry;
     const done=!!artesDone[arte.id+'-'+num];
     return '<label class="arte-kill'+(done?' done':'')+'">'
      +'<input type="checkbox" '+(done?'checked ':'')+'onchange="toggleArteKill(\''+arte.id+'\','+num+',this.checked)">'
      +'<span class="arte-kill-main"><strong>Step '+(st.firstStep+ki)+'. '+esc(kill.n)+'</strong>'
      +' <span class="badge kunark">'+esc(arte.name.replace(' Arte',''))+' #'+num+'</span>'
      +' <span class="arte-loc">'+locHtml(kill.loc)+'</span>'
      +(kill.note?'<small>'+esc(kill.note)+'</small>':'')
      +'</span></label>';
    }).join('');
    return '<section class="card arte-card" aria-label="Stop '+(si+1)+': '+esc(st.zone)+'">'
     +'<h3>Stop '+(si+1)+' — '+esc(st.zone)+' <span class="reward">Step'+(st.firstStep===st.lastStep?' '+st.firstStep:'s '+st.firstStep+'–'+st.lastStep)+'</span></h3>'
     +'<p class="sub">From '+esc(st.from)+': '+esc(st.travel.label)+'</p>'
     +(st.zone==='Howling Stones'?'<p class="sub"><strong>Key needed:</strong> Howling Stones requires the Charasis key — get it before this stop.</p>':'')
     +'<div class="arte-kills">'+rows+'</div></section>';
   }).join('');
 }

 const cards=document.getElementById('artesCards');
 if(cards)cards.innerHTML=ARTES.map(a=>{
  const p=arteProgress(a);
  const rows=a.kills.map((k,i)=>{
   const key=a.id+'-'+(i+1),done=!!artesDone[key],shared=sharedZones(k.zone,a.id);
   return '<label class="arte-kill'+(done?' done':'')+'">'
    +'<input type="checkbox" '+(done?'checked ':'')+'onchange="toggleArteKill(\''+a.id+'\','+(i+1)+',this.checked)">'
    +'<span class="arte-kill-main"><strong>'+(i+1)+'. '+esc(k.n)+'</strong>'
    +' <span class="arte-zone">'+esc(k.zone)+'</span>'
    +' <span class="arte-loc">'+locHtml(k.loc)+'</span>'
    +(shared?' <span class="badge kunark">'+esc(shared)+'</span>':'')
    +(k.note?'<small>'+esc(k.note)+'</small>':'')
    +'</span></label>';
  }).join('');
  return '<section class="card arte-card" aria-label="'+esc(a.name)+'">'
   +'<h3>'+esc(a.name)+' <span class="reward">'+p.got+' / '+p.need+' kills</span></h3>'
   +'<p class="sub">'+esc(a.classes)+' · Start: buy <strong>'+esc(a.book)+'</strong> from a forbidden scribe, Cabilis '+SCRIBE_WAY+' (observed 15p 3g 7s 3c; may vary with faction/CHA), and read it.</p>'
   +'<p>'+a.effect+'</p>'
   +'<div class="bar"><i style="width:'+p.pct+'%"></i></div>'
   +'<div class="arte-kills">'+rows+'</div></section>';
 }).join('');

 const trips=document.getElementById('artesTrips');
 if(trips){
  const byZone={};
  for(const a of ARTES)a.kills.forEach((k,i)=>{(byZone[k.zone]=byZone[k.zone]||[]).push({arte:a.name.replace(' Arte',''),n:k.n,num:i+1,done:!!artesDone[a.id+'-'+(i+1)]})});
  const shared=Object.keys(byZone).filter(z=>byZone[z].length>1).sort((x,y)=>byZone[y].length-byZone[x].length);
  trips.innerHTML=shared.map(z=>'<div class="banner"><strong>'+esc(z)+'</strong> — '
   +byZone[z].map(t=>(t.done?'✓ ':'')+esc(t.n)+' ('+esc(t.arte)+' #'+t.num+')').join(' · ')+'</div>').join('');
 }

 const books=document.getElementById('artesBooks');
 if(books)books.innerHTML=ARTE_BOOKS.map(b=>{
  const done=!!artesDone['book-'+b.id];
  return '<section class="card arte-card" aria-label="'+esc(b.name)+'">'
   +'<h3>'+esc(b.name)+(done?' <span class="reward">learned ✓</span>':'')+'</h3>'
   +'<p class="sub">'+esc(b.classes)+' · Book: <strong>'+esc(b.book)+'</strong> — a forbidden scribe, Cabilis '+SCRIBE_WAY+' (observed 1p 5g 3s 7c; may vary with faction/CHA)</p>'
   +'<p>'+b.effect+'</p>'
   +'<label class="arte-kill'+(done?' done':'')+'"><input type="checkbox" '+(done?'checked ':'')
   +'onchange="toggleArteBook(\''+b.id+'\',this.checked)"><span class="arte-kill-main"><strong>Learned</strong></span></label></section>';
 }).join('');

 const cmp=document.getElementById('artesCompare');
 if(cmp)cmp.innerHTML='<div style="overflow-x:auto"><table class="arte-compare"><thead><tr><th></th><th>Summoner Arte</th><th>Bifurcation Invocation</th></tr></thead><tbody>'
  +'<tr><td>Pets out</td><td><strong>3</strong> — one per pet class</td><td><strong>2</strong> summoned</td></tr>'
  +'<tr><td>Loadout needed</td><td>3 pet classes (NEC/MAG/ENC/BST)</td><td>2+ pet classes</td></tr>'
  +'<tr><td>Stance + Invocation</td><td>Both suppressed while active</td><td>Stance kept — stacks with any stance</td></tr>'
  +'<tr><td>Cost</td><td>Resource regen from stance/invocation gone</td><td>Maximum mana −1/3</td></tr>'
  +'<tr><td>Charm</td><td>One charmed pet counts toward the 3</td><td>No charm</td></tr>'
  +'<tr><td>Summoning</td><td>Not in combat</td><td>Free, half cast time, not in combat</td></tr>'
  +'<tr><td>How to get</td><td>Treatise book + 6 boss kills</td><td>Teachings book only — just buy it</td></tr>'
  +'</tbody></table></div>'
  +'<p class="sub">Pet tools for both: pets are numbered (commands go to all, or one by number), pet gear is shared across all pets, one buff cast hits every pet (+50% mana per extra pet), and pets return in order after zoning or camping.</p>';
}
renderArtes();
