/* Presentation only; original quest data and progress keys remain intact. */
let pubAllItems=false;
function pubRenderCards(quests, progress, selected, currentView){
 const isEpic=!!document.getElementById('viewEpic');
 const section=document.querySelector('.pub-dashboard');
 const target=document.getElementById('pubCards');
 target.replaceChildren();
 for(const q of quests){
  const p=progress(q)||{pct:0,got:0,need:0};
  const b=document.createElement('button');b.type='button';b.className='pub-card'+(selected.has(q.class)?' selected':'');
  b.setAttribute('aria-pressed',String(selected.has(q.class)));
  const top=document.createElement('span');top.className='pub-card-top';
  const eInfo=(isEpic&&typeof DATA!=='undefined'&&(DATA.epicInfo||{})[q.class])||null;
  const icon=eInfo&&(eInfo.rewards||[])[0]?eInfo.rewards[0].img||'':'';
  if(icon){const im=document.createElement('img');im.className='pub-card-icon';im.src=icon;im.alt=q.reward;top.append(im);}
  const name=document.createElement('strong');name.textContent=q.className;
  const pct=document.createElement('b');pct.textContent=p.pct+'%';top.append(name,pct);
  const reward=document.createElement('span');reward.className='pub-reward';reward.textContent=q.reward;
  const bar=document.createElement('progress');bar.max=100;bar.value=p.pct;bar.setAttribute('aria-label',q.className+' item progress');
  const foot=document.createElement('small');foot.textContent=p.got+' / '+p.need+' pieces';
  b.append(top,reward,bar,foot);b.onclick=()=>{selClasses.clear();selClasses.add(q.class);pubAllItems=true;document.getElementById('search').value='';if(isEpic){progClass=q.class;try{localStorage.setItem('eql-epic-progclass',q.class)}catch(e){}}setView(isEpic?'progress':'quest');const _t=document.getElementById(isEpic?'viewProgress':'viewQuest');if(_t)_t.scrollIntoView({block:'start'});};target.append(b);
 }
 section.hidden=currentView==='zone'||currentView==='drops';
 for(const id of ['navEpics','navCabilis','navZones','navMuse']){const el=document.getElementById(id);if(!el)continue;const active=id===(currentView==='zone'?'navZones':isEpic?'navEpics':'navCabilis');if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');}
}
// Main navigation also works when the same hash is already selected.
if(document.getElementById('viewEpic')){
 document.getElementById('navZones').addEventListener('click',e=>{e.preventDefault();try{history.replaceState(null,'','#zones')}catch(_){/* sandboxed viewers (file preview) have no usable history — navigation must still proceed */}setView('zone');document.querySelector('.findbar').scrollIntoView({block:'start'});});
 document.getElementById('navEpics').addEventListener('click',e=>{e.preventDefault();try{history.replaceState(null,'',location.pathname+location.search)}catch(_){/* see above */}view='epic';pubAllItems=false;selClasses.clear();document.getElementById('search').value='';render();window.scrollTo(0,0);});
}
// Click-to-copy waypoint: copies "/way x, y" ready to paste in game (Ctrl+V).
function copyWay(el){
 const t=el.getAttribute('data-way');if(!t)return;
 const done=()=>{const o=el.textContent;el.textContent='Copied '+t;setTimeout(()=>{el.textContent=o},1400)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done).catch(()=>{});
}
function wayChip(wp){
 const m=String(wp||'').match(/-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?(?:\s*,\s*-?\d+(?:\.\d+)?)?/);
 if(!m)return wp?'<br><small>'+esc(wp)+'</small>':'';
 const coords=m[0].replace(/\s+/g,' ');
 return '<br><button type="button" class="saychip waychip" data-way="/way '+coords+'" onclick="copyWay(this)" title="Copy /way '+coords+' — paste in game with Ctrl+V">/way '+coords+'</button>';
}
