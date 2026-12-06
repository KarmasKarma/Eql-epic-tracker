/* EQL Epic 1.0 Tracker — Loot Filter Forge logic: LF file parsing, item-ID
   learning from the user's own LF / inventory files, the three rule modes,
   preview, and LF_<Char>_<city>.ini download. Never writes a Sell (4) entry. */
/* ===== Loot Filter Forge ===== */
const FLS='eql-epic-forge-v1';
let forge={idMap:{},invMap:{},lfEntries:[],lfName:'',lfText:'',char:'',city:''};
try{const f=JSON.parse(localStorage.getItem(FLS)||'null');if(f&&typeof f==='object')forge=Object.assign(forge,f)}catch(e){}
function forgeSave(){try{localStorage.setItem(FLS,JSON.stringify(forge))}catch(e){}}
function normName(s){return String(s||'').trim().replace(/\s+\+\d+\s*$/,'').trim().toLowerCase()}
function learnId(name,itemId,iconId,src){const id=parseInt(itemId,10);if(!name||!(id>0))return;const k=normName(name);if(!k)return;const cur=forge.idMap[k];const icon=parseInt(iconId,10);
 forge.idMap[k]={id:id,icon:(icon>0?icon:(cur&&cur.icon)||0),name:String(name).trim().replace(/\s+\+\d+\s*$/,'').trim(),src:src||(cur&&cur.src)||''}}
function parseLF(text,name){
 const entries=[];let bad=0;
 String(text||'').split(/\r?\n/).forEach(line=>{line=line.trim();if(!line||line.startsWith('#'))return;
  const p=line.split('^');if(p.length<4){bad++;return}
  const id=parseInt(p[0],10),fid=parseInt(p[1],10),icon=parseInt(p[2],10);
  const nm=p.slice(3).join('^').trim();
  if(!(id>0)||!nm){bad++;return}
  entries.push({id:id,fid:fid,icon:icon||0,name:nm});learnId(nm,id,icon,'LF file')});
 forge.lfEntries=entries;forge.lfText=String(text||'');forge.lfName=name||'';
 const m=String(name||'').match(/^LF_(.+?)_(.+)\.ini$/i);if(m){if(!forge.char)forge.char=m[1];if(!forge.city)forge.city=m[2]}
 forgeSave();
 document.getElementById('lfMsg').textContent=`✅ LF file loaded: ${entries.length} filter entr${entries.length===1?'y':'ies'} read, item IDs learned.${bad?` ${bad} line(s) skipped (didn't parse).`:''}`;
 const bb=document.getElementById('lfBackupBtn');if(bb)bb.disabled=false;
 render()}
function downloadLFBackup(){if(!forge.lfText){alert('Upload your current LF file first.');return}
 const blob=new Blob([forge.lfText],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(forge.lfName||'LF_backup.ini').replace(/\.ini$/i,'')+'-BACKUP.ini';a.click();URL.revokeObjectURL(a.href)}
function forgeRule(){const r=document.querySelector('input[name="forgeRule"]:checked');return r?r.value:'A'}
function forgeOptChange(){forge.char=(document.getElementById('forgeChar').value||'').trim();forge.city=(document.getElementById('forgeCity').value||'').trim();forge.rule=forgeRule();forge.keepOther=document.getElementById('forgeKeepOther').checked;forge.motes=document.getElementById('forgeMotes').checked;forgeSave();renderForge()}
function syncForgeInputs(){const c=document.getElementById('forgeChar'),t=document.getElementById('forgeCity');if(c&&forge.char&&!c.value)c.value=forge.char;if(t&&forge.city&&!t.value)t.value=forge.city;
 if(forge.rule){const r=document.querySelector('input[name="forgeRule"][value="'+forge.rule+'"]');if(r&&!r.checked)r.checked=true}
 const ko=document.getElementById('forgeKeepOther');if(ko&&typeof forge.keepOther==='boolean'&&ko.checked!==forge.keepOther)ko.checked=forge.keepOther;
 const mo=document.getElementById('forgeMotes');if(mo&&typeof forge.motes==='boolean'&&mo.checked!==forge.motes)mo.checked=forge.motes;
 if(forge.lfEntries.length){const lm=document.getElementById('lfMsg');if(lm&&!lm.textContent)lm.textContent=`✅ LF file from last time: ${forge.lfEntries.length} entries remembered in this browser.`;const bb=document.getElementById('lfBackupBtn');if(bb&&forge.lfText)bb.disabled=false}}
function computeForge(){
 const rule=forgeRule(),keepOther=document.getElementById('forgeKeepOther').checked,motesOn=document.getElementById('forgeMotes').checked;
 const items=modeItems(),byName={};
 items.forEach(it=>{const k=normName(it.item);(byName[k]=byName[k]||[]).push(it)});
 const allEpic=new Set(INCLUDED.map(i=>normName(i.item)));
 const entries=[],missing=[],seenId=new Set();let unfilteredHave=0;
 Object.keys(byName).sort().forEach(k=>{const rows=byName[k];const haveEnough=rows.every(r=>getHave(r)>=r.need);
  if(rule==='C')return;
  if(rule==='B'&&haveEnough){unfilteredHave++;return}
  const known=forge.idMap[k];
  if(!known){missing.push({name:rows[0].item,rows:rows});return}
  if(seenId.has(known.id))return;seenId.add(known.id);
  entries.push({id:known.id,fid:haveEnough?3:1,icon:known.icon||0,name:rows[0].item,kind:haveEnough?'Store — you have it':'Loot — still needed',epic:true,classes:[...new Set(rows.map(r=>r.class))].join(', ')})});
 let motes=[];
 if(motesOn){Object.keys(forge.invMap).forEach(k=>{if(!k.includes('mote'))return;const v=forge.invMap[k];if(seenId.has(v.id))return;seenId.add(v.id);
  const known=forge.idMap[k];motes.push({id:v.id,fid:3,icon:(known&&known.icon)||0,name:v.name,kind:'Store — Mote of Potential',epic:false,classes:'—'})})}
 const kept=[],dropped=[];
 (forge.lfEntries||[]).forEach(e=>{const k=normName(e.name);if(allEpic.has(k))return;if(seenId.has(e.id))return;
  if(keepOther){kept.push({id:e.id,fid:e.fid,icon:e.icon||0,name:e.name,kind:'Kept from your old file',epic:false,classes:'—'});seenId.add(e.id)}else dropped.push(e)});
 const all=[...entries,...motes,...kept].sort((a,b)=>a.name.localeCompare(b.name));
 return{rule,keepOther,motesOn,entries,motes,kept,dropped,missing,all,unfilteredHave,uniqTotal:Object.keys(byName).length}}
function forgeFileName(){const c=(forge.char||'Character').replace(/[\\/:*?"<>|]/g,'').trim()||'Character';const t=(forge.city||'server').replace(/[\\/:*?"<>|]/g,'').trim()||'server';return `LF_${c}_${t}.ini`}
function forgeText(c){return '#ITEM_ID^FILTER_ID^ICON_ID^ITEM_NAME\n'+c.all.map(e=>`${e.id}^${e.fid}^${e.icon||0}^${e.name}`).join('\n')+(c.all.length?'\n':'')}
function renderForge(){
 const st=document.getElementById('forgeStats');if(!st)return;syncForgeInputs();
 const c=computeForge();
 const loot=c.entries.filter(e=>e.fid===1).length,store=c.entries.filter(e=>e.fid===3).length;
 st.innerHTML=`<div class="stat"><b>${loot}</b><span>Set to Loot (1)</span></div><div class="stat"><b>${store+c.motes.length}</b><span>Set to Store (3)</span></div><div class="stat"><b>${c.dropped.length}</b><span>Non-epic filters dropped</span></div><div class="stat"><b>${c.rule==='C'?0:c.missing.length}</b><span>Still need an ID</span></div><div class="stat"><b>${c.kept.length}</b><span>Other filters kept</span></div><div class="stat"><b>${c.all.length}</b><span>Lines in new file</span></div>`;
 document.getElementById('forgeIdStatus').innerHTML=`IDs known for <strong>${c.uniqTotal-c.missing.length} of ${c.uniqTotal}</strong> unique epic items in this mode${c.rule==='C'?' (IDs not needed in Clean slate mode)':''}. Known IDs live in this browser — re-upload your LF file / inventory any time to teach it more.`;
 const sellKept=c.kept.filter(e=>e.fid===4);
 document.getElementById('forgeWarn').innerHTML=(sellKept.length?`<div class="banner red" style="margin-top:10px">⚠️ <strong>${sellKept.length} of your kept non-epic filters are set to Sell (4)</strong> — you chose to keep them unchanged, so they stay exactly as they were. If you didn't set those on purpose, untick “Keep my other filters” and they'll be dropped: ${sellKept.map(e=>esc(e.name)).join(', ')}</div>`:'')+(c.dropped.length&&forge.lfEntries.length?`<p class="sub" style="margin-top:8px">${c.dropped.length} non-epic filter(s) from your old file will be <strong>dropped</strong> — those items go back to manual, nothing auto-loots / auto-stores / auto-sells them.</p>`:'');
 document.getElementById('forgeFileName').innerHTML=`Your new file: <strong>${esc(forgeFileName())}</strong> — put it in your EQL <code>userdata</code> folder <strong>while the game is fully closed</strong>.${(!forge.char||!forge.city)?' <strong style="color:var(--gold)">Fill in character + city above so the name matches your character exactly.</strong>':''}`;
 const pill=f=>f===1?'<span class="pill loot">1 · Loot</span>':f===3?'<span class="pill store">3 · Store</span>':f===2?'<span class="pill store">2 · Merge</span>':f===4?'<span class="pill sell">4 · Sell ⚠️ kept by your choice</span>':'<span class="pill none">'+f+'</span>';
 document.getElementById('forgePreview').innerHTML=c.all.length?`<div class="tablewrap"><table><thead><tr><th>Item</th><th>For</th><th>Filter in new file</th><th>Item ID</th></tr></thead><tbody>${c.all.map(e=>`<tr><td><b>${esc(e.name)}</b><br><small style="color:var(--muted)">${esc(e.kind)}</small></td><td>${esc(e.classes)}</td><td>${pill(e.fid)}</td><td>${e.id}</td></tr>`).join('')}</tbody></table></div>`:'<p class="sub">The new file will contain <strong>no filter entries</strong> — everything is manual in the loot window. That is exactly right for Clean slate, or if no item IDs are known yet.</p>';
 document.getElementById('forgeMissing').innerHTML=(c.rule!=='C'&&c.missing.length)?`<h3 style="margin:18px 0 6px;color:var(--gold)">Still need an ID (${c.missing.length}) — left out of the file</h3><p class="sub"><strong>Fix, per item:</strong> in game, drag the item into the AdvLoot filters once (or set a filter on it from the loot window when it drops). The game writes its real ID into your LF file. Then re-upload that LF file here and the Forge learns it for good.</p><div class="tablewrap"><table><thead><tr><th>Item</th><th>For</th><th>Zone(s)</th><th>Have</th></tr></thead><tbody>${c.missing.map(m=>`<tr><td><b>${esc(m.name)}</b></td><td>${[...new Set(m.rows.map(r=>r.class))].join(', ')}</td><td>${esc([...new Set(m.rows.map(r=>r.zone))].join('; '))}</td><td>${m.rows.map(r=>getHave(r)+'/'+r.need).join(', ')}</td></tr>`).join('')}</tbody></table></div>`:'';
 document.getElementById('forgeText').value=forgeText(c);
 const dl=document.getElementById('forgeDlBtn'),cp=document.getElementById('forgeCopyBtn');const empty=c.rule!=='C'&&!c.all.length;if(dl){dl.disabled=empty;dl.title=empty?'Nothing to download yet — upload your LF file / inventory in Step 1 so the Forge learns item IDs':''}if(cp){cp.disabled=empty;cp.title=empty?'Nothing to copy yet — upload your LF file / inventory in Step 1 so the Forge learns item IDs':''}}
function downloadForge(){const c=computeForge();if(c.rule!=='C'&&!c.all.length){alert('Nothing to download yet — no item IDs are known, so the file would be empty. Upload your current LF file and/or inventory above first (Step 1), then download.');return}const blob=new Blob([forgeText(c)],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=forgeFileName();a.click();URL.revokeObjectURL(a.href)}
function copyForge(){const t=document.getElementById('forgeText');t.select();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t.value).then(()=>alert('File contents copied. Paste them into a text file named '+forgeFileName()))}else{document.execCommand('copy');alert('File contents copied.')}}
document.getElementById('lfFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>parseLF(String(r.result||''),f.name);r.readAsText(f);e.target.value=''});
document.getElementById('forgeInvFile').addEventListener('change',e=>{if(e.target.files[0])readInvFile(e.target.files[0]);e.target.value=''});

// Initial render — runs once all scripts (data, tracker, forge) are loaded.
render();
