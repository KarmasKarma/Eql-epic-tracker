/* Louie's Pub — shared /outputfile import helpers (Dec 20, 2026).
   Parses EverQuest Legends /outputfile inventory and achievements files.
   Files are read locally in the browser, never uploaded.

   Format notes (no sample file from a player yet — parser is tolerant):
   - eqlwiki Commands: /outputfile achievements [<filter>] with states
     Complete / Open / Locked; file saved as <player>_<server>-<param>.txt.
   - EQL Tools export guide: client often writes UTF-16; prefer upload
     over paste. eqlegendstools imports achievements + inventory the
     same way ("a finished epic ticks all its steps").
   - Exact achievements line layout is NOT documented publicly, so this
     parser does not assume column order: it collects candidate name
     fields from lines carrying a Complete state token, and callers match
     those candidates against known achievement names exactly. Requirement
     lines like "Complete Cobalt Armor" therefore never match the
     achievement "Collections: Cobalt Armor".
   - If a file has no state tokens at all (e.g. a Complete-filtered export
     listing bare names), candidates from every line are returned with
     noStates=true and callers warn that the format is unverified. */

// Normalize an item/achievement name for matching: lowercase, strip a
// trailing +N merge rank, fold curly apostrophes/backticks to ', drop
// apostrophes entirely (data has "Nature Walkers Scimitar" while the
// game may write "Nature Walker's Scimitar"), collapse whitespace.
function normGameName(s){
 return String(s||'')
  .replace(/[‘’`´]/g,"'")
  .replace(/'/g,'')
  .trim().replace(/\s+\+\d+\s*$/,'').trim()
  .toLowerCase().replace(/\s+/g,' ');
}

// Decode file bytes: BOM sniffing for UTF-16LE/BE and UTF-8, plus a
// no-BOM UTF-16 heuristic (NUL bytes on alternating positions), since
// the EQL client often writes UTF-16.
function decodeGameFile(buf){
 const b=new Uint8Array(buf);
 if(b.length>=2&&b[0]===0xFF&&b[1]===0xFE)return new TextDecoder('utf-16le').decode(b);
 if(b.length>=2&&b[0]===0xFE&&b[1]===0xFF)return new TextDecoder('utf-16be').decode(b);
 if(b.length>=3&&b[0]===0xEF&&b[1]===0xBB&&b[2]===0xBF)return new TextDecoder('utf-8').decode(b);
 let oddNul=0,evenNul=0;const n=Math.min(b.length,2000);
 for(let i=0;i<n;i++)if(b[i]===0){if(i%2)oddNul++;else evenNul++}
 if(oddNul>10&&evenNul===0)return new TextDecoder('utf-16le').decode(b);
 if(evenNul>10&&oddNul===0)return new TextDecoder('utf-16be').decode(b);
 return new TextDecoder('utf-8').decode(b);
}

function readGameFile(file,cb){
 const r=new FileReader();
 r.onload=()=>cb(decodeGameFile(r.result),file.name||'');
 r.readAsArrayBuffer(file);
}

// Inventory: tab-separated rows (location, name, item id, qty), as the
// Epics page has parsed since Dec 2026. Returns counts by normalized name.
function parseInventoryCounts(text){
 const counts={};const ids={};let lines=0;
 String(text||'').split(/\r?\n/).forEach(line=>{
  if(!line.trim())return;lines++;
  const parts=line.split('\t');
  let name='',qty=1,gid=0;
  if(parts.length>=4&&parts[1]){name=parts[1].trim();gid=parseInt(parts[2],10)||0;qty=parseInt(parts[3],10)||1}
  else if(parts.length>=2&&parts[1]){name=parts[1].trim()}
  else{const m=line.trim().match(/^(.*?)(?:\s+x\s*(\d+))?$/i);name=m[1].trim();qty=m[2]?parseInt(m[2],10):1}
  if(!name||name.toLowerCase()==='name')return;
  const k=normGameName(name);counts[k]=(counts[k]||0)+qty;
  if(gid>0)ids[k]={id:gid,name:name.trim().replace(/\s+\+\d+\s*$/,'').trim()};
 });
 return{counts,lines,ids};
}

const ACH_STATE=/^(complete|completed|open|locked|incomplete)$/i;
// Achievements: candidate names from lines whose state is Complete.
// Returns {complete:Set of normalized candidate names, lines, sawStates,
// noStates}. Callers match candidates against known names exactly.
function parseAchievements(text){
 const complete=new Set();let lines=0,sawStates=false;
 const rows=[];
 String(text||'').split(/\r?\n/).forEach(line=>{
  const t=line.trim();if(!t)return;lines++;
  const fields=t.split(/\t|;|,/).map(f=>f.trim()).filter(Boolean);
  let state=null;
  for(const f of fields)if(ACH_STATE.test(f))state=f.toLowerCase();
  if(!state){const m=t.match(/\b(complete|completed|open|locked)\s*$/i);if(m)state=m[1].toLowerCase()}
  if(state)sawStates=true;
  rows.push({t,fields,state});
 });
 const addCandidates=row=>{
  row.fields.forEach(f=>{if(!ACH_STATE.test(f))complete.add(normGameName(f))});
  complete.add(normGameName(row.t.replace(/\b(complete|completed|open|locked)\s*$/i,'')));
 };
 if(sawStates)rows.filter(r=>r.state==='complete'||r.state==='completed').forEach(addCandidates);
 else rows.forEach(addCandidates);
 return{complete,lines,sawStates,noStates:!sawStates};
}

// Which kind of file is this? Filename first, then content shape:
// inventory rows are tab-separated with a numeric id/qty; achievements
// lines carry state tokens or "Collections:"/"Epic" names.
function detectGameFile(text,filename){
 const fn=String(filename||'').toLowerCase();
 if(fn.includes('achievement'))return'achievements';
 if(fn.includes('inventory'))return'inventory';
 const t=String(text||'');
 let inv=0,ach=0;
 t.split(/\r?\n/).slice(0,400).forEach(line=>{
  const p=line.split('\t');
  if(p.length>=4&&/^\d+$/.test((p[2]||'').trim()))inv++;
  if(/\b(complete|completed|open|locked)\b/i.test(line)&&!/^\s*(obtain|complete)\s/i.test(line))ach++;
  if(/collections:/i.test(line))ach++;
 });
 if(ach>0&&ach>=inv)return'achievements';
 if(inv>0)return'inventory';
 return'unknown';
}

// Character name from <player>_<server>-<param>.txt, else ''.
function gameFileCharacter(filename){
 const m=String(filename||'').match(/^([^_\\/-]+)_[^\\/-]+-(?:inventory|achievements)/i);
 return m?m[1]:'';
}
