{
// ---- Hilfen ----
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const loc = () => LANG==='en'?'en-US':'de-DE', ps = () => LANG==='en'?'%':' %';
const nf = (v,d=0) => v.toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d});
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,JSON.stringify(v)); } catch {} } };
let S, ref=null, saved=[], tab='gear', sel='weapon', open=new Set(), hist=[], msgT;
const nm = k => STAT[k][LANG==='en'?1:0];
const sn = s => TR(s.de,s.en), iname = it => TR(it.de,it.name), cname = id => TR(clsOf(id)[1],clsOf(id)[2]), pname = p => TR(PAN_DE[p.n]||p.n,p.n);
const pc = k => STAT[k] && STAT[k][2]==='p';
const fv = (k,v) => pc(k) ? nf(v/100,v%10?2:1)+ps() : nf(v);
const say = t => { $('msg').textContent=t; clearTimeout(msgT); msgT=setTimeout(()=>$('msg').textContent='',3200); };
const push = () => { hist.push(JSON.stringify(S)); if (hist.length>60) hist.shift(); };
const diff = (a,b,f=nf) => { const d=a-b; return Math.abs(d)<1e-9 ? '' : ` <span class="${d>0?'up':'dn'}">${d>0?'+':'−'}${f(Math.abs(d))}</span>`; };
const lines = (g,it) => it.lines+(g.fuse&&it.fuse?1:0);

// ---- Symbole ----
const IC = { weapon:'M4 20l4-4M6 14l4 4M9 15L20 4v-0l-1 5-8 8', guard:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', helm:'M5 20v-9a7 7 0 0114 0v9h-5v-6h-4v6zM12 4V2', shoulder:'M3 16c0-6 4-10 9-10s9 4 9 10M3 16h6c0-3 1-4 3-4s3 1 3 4h6', chest:'M6 4l3 2h6l3-2 2 6-3 2v8H7v-8l-3-2z', belt:'M2 10h20v5H2zM9 8h6v9H9z', pants:'M7 3h10l1 18h-4l-2-11-2 11H6z', gloves:'M7 21v-7L5 8l2-1 2 4V4h2v6V3h2v7l1-6h2l-1 8v9z', cape:'M8 3h8l4 17-4-2-4 3-4-3-4 2z', boots:'M8 3h6v10l6 4v4H8z', ear:'M12 3v4M12 7l4 6-4 8-4-8z', neck:'M4 3c0 8 4 12 8 12s8-4 8-12M12 15l3 3-3 4-3-4z', amulet:'M12 3l7 9-7 9-7-9zM12 8l3 4-3 4-3-4z', ring:'M12 9a6 6 0 100 12 6 6 0 000-12M9 4h6l-3 5z', brace:'M4 9c0-3 16-3 16 0v6c0 3-16 3-16 0zM4 9c0 3 16 3 16 0', rune:'M7 3h10l3 9-8 9-8-9zM12 7v10M9 10l6 4' };
const WI = { Sword:'M12 2l2 4v10h-4V6zM7 16h10M12 16v6', Greatsword:'M12 1l4 5-1 10H9L8 6zM5 16h14M12 16v7', Dagger:'M6 3l3 4-1 8H5L4 7zM3 15h6M6 15v5M18 4l2 4-1 7h-3l-1-8zM15 15h6M18 15v5', Bow:'M6 2c10 3 12 17 0 20M6 2v20M3 12h18M18 9l3 3-3 3', Magicbook:'M3 5c4-2 7-1 9 1 2-2 5-3 9-1v14c-4-2-7-1-9 1-2-2-5-3-9-1zM12 6v14', Orb:'M12 5a7 7 0 100 14 7 7 0 000-14M3 17c5 6 13 6 18 0M9 9c1-1 2-1 3-1', Mace:'M12 2l4 3v5l-4 3-4-3V5zM12 13v9M6 7h12', Staff:'M12 7v15M12 2a3 3 0 100 6 3 3 0 000-6M6 4c-2 6 3 8 6 8s8-2 6-8', Gauntlet:'M6 21v-5l-2-5 3-6h10l3 5-2 6v5zM8 5v5M12 5v5M16 5v5' };
const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
const icon = s => ico(s.type==='w' ? WI[clsOf(S.cls)[3]] : IC[s.id.replace(/\d$/,'')]);

// ---- Figur: jedes Teil leuchtet, wenn es angelegt ist ----
function figure() {
  const on = id => S.gear[id] && S.gear[id].on;
  const c = (id,d,col,hi) => `<path data-a="pick" data-k="${id}" d="${d}" style="cursor:pointer" ${on(id)?`fill="${col}" stroke="${sel===id?'var(--hit)':hi||'var(--ps)'}" stroke-width="${sel===id?2.4:1}"`:`fill="transparent" stroke="${sel===id?'var(--hit)':'var(--off)'}" stroke-dasharray="4 3"`}><title>${sn(SLOT[id])}</title></path>`;
  const feather = (x,y,l,a,f) => `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}c-9 ${l*.3} -9 ${l*.75} 0 ${l}c9 ${-l*.25} 9 ${-l*.7} 0 ${-l}" fill="${f}"/>`;
  const wing = [[30,178],[48,182],[66,176],[84,158],[101,132],[118,100]].map(([a,l],i)=>feather(88,122,l,a,`var(--w${i})`)).join('');
  const W = { Sword:'M171 92l6 12-3 108h-7l-3-108zM158 212h25v6h-25zM167 218h7v22h-7z', Greatsword:'M170 62l12 20-6 132h-12l-6-132zM152 214h36v7h-36zM166 221h8v32h-8z', Dagger:'M170 150l7 12-4 52h-6l-4-52zM160 214h20v5h-20zM167 219h6v18h-6z', Bow:'M160 110c34 24 34 170 0 196c20-34 20-160 0-196M159 110h2v196h-2z', Magicbook:'M150 196l20 6 20-6v34l-20 7-20-7zM169 202h2v34h-2z', Orb:'M170 186a20 20 0 100 40 20 20 0 000-40M146 222c10 20 38 20 48 0c-6 28-42 28-48 0', Mace:'M170 100l14 10v20l-14 10-14-10v-20zM167 140h6v104h-6z', Staff:'M167 96h6v220h-6zM170 62a15 15 0 100 30 15 15 0 000-30M146 72c0 32 48 32 48 0c8 42-56 42-48 0', Gauntlet:'M154 198h32l6 16-6 26h-32l-6-26z' }[clsOf(S.cls)[3]];
  return `<svg viewBox="0 0 200 430" role="img" aria-label="${TR('Figur mit angelegter Ausrüstung','Figure wearing the equipped gear')}"><g>${wing}</g><g transform="matrix(-1 0 0 1 200 0)">${wing}</g>
  ${c('cape','M72 108Q40 250 50 392L74 382 100 398 126 382 150 392Q160 250 128 108Z','var(--p1)','var(--p3)')}
  <g fill="var(--skin)"><circle cx="100" cy="66" r="21"/><path d="M93 84h14v18H93zM76 104h48l-5 92H81zM74 106l-14 8-16 84 12 4 24-72zM126 106l14 8 16 84-12 4-24-72zM80 194h40l6 170h-20l-6-130-6 130H74z"/></g>
  ${c('pants','M79 200H121L127 312H107L100 232 93 312H73Z','var(--p2)')}${c('boots','M73 306H94L93 372H64Q64 360 73 354ZM127 306H106L107 372H136Q136 360 127 354Z','var(--p3)')}
  ${c('chest','M74 104Q100 114 126 104L121 190H79Z','var(--p4)')}${c('gloves','M45 176L63 182 58 212H42ZM155 176L137 182 142 212H158Z','var(--p3)')}
  ${c('shoulder','M84 100Q52 92 46 128Q66 132 78 120ZM116 100Q148 92 154 128Q134 132 122 120Z','var(--p5)')}${c('belt','M78 186H122V202H78Z','var(--gold)','var(--gold2)')}
  ${c('helm','M76 70Q72 32 100 26Q128 32 124 70L115 76Q116 52 100 52 84 52 85 76ZM78 50L62 30 84 40ZM122 50L138 30 116 40Z','var(--p5)')}
  ${c('neck','M88 100Q100 120 112 100L108 98Q100 110 92 98Z','var(--gold)','var(--gold2)')}${c('amulet','M100 118l8 11-8 11-8-11z','var(--gem)','var(--gem2)')}
  ${c('ear1','M77 76l4 7-4 7-4-7z','var(--gold)','var(--gold2)')}${c('ear2','M123 76l4 7-4 7-4-7z','var(--gold)','var(--gold2)')}${c('brace1','M46 166L66 172 64 179 44 173Z','var(--gold)','var(--gold2)')}${c('brace2','M154 166L134 172 136 179 156 173Z','var(--gold)','var(--gold2)')}
  ${c('ring1','M50 214a5 5 0 100 10 5 5 0 000-10z','var(--gold)','var(--gold2)')}${c('ring2','M150 214a5 5 0 100 10 5 5 0 000-10z','var(--gold)','var(--gold2)')}
  ${c('guard','M30 170l20 8v24c0 18-10 26-20 30c-10-4-20-12-20-30v-24z','var(--p6)')}${c('weapon',W,'var(--wpn)','var(--hit)')}
  ${c('rune1','M16 90l8-7 8 7-3 13h-10z','var(--gem)','var(--gem2)')}${c('rune2','M168 30l8-7 8 7-3 13h-10z','var(--gem)','var(--gem2)')}</svg>`;
}

// ---- Auswahl-Listen ----
const GRP = { main:['Hauptwerte','Primary stats'], deity:['Gottheitswerte','Deity stats'], off:['Angriff','Offense'], def:['Verteidigung','Defense'], pve:['PvE und Boss','PvE and boss'], pvp:['PvP','PvP'], misc:['Sonstiges','Other'] };
const statOpts = (keys,cur,dis=()=>0) => Object.keys(GRP).map(g=>{ const k=keys.filter(k=>STAT[k][3]===g); return k.length?`<optgroup label="${TR(...GRP[g])}">${k.map(k=>`<option value="${k}"${k===cur?' selected':''}${dis(k)?' disabled':''}>${esc(nm(k))}</option>`).join('')}</optgroup>`:''; }).join('');
const opt = (v,t,cur) => `<option value="${esc(v)}"${String(v)===String(cur)?' selected':''}>${esc(t)}</option>`;

// ---- Ansicht: Ausrüstung ----
function vGear() {
  const fams = items('helm',S.cls).map(i=>[i.id,TR(setName(i.fam),i.name.replace(' Helm','')),i.il]);
  return `<div class="tools"><select id="setfam" aria-label="Set">${fams.map(f=>opt(f[0],`${f[1]} (${TR('Gegenstandsstufe','Item level')} ${f[2]})`,'Splendent Noble Dragon Lord|126')).join('')}</select><button class="p" data-a="set" id="setgo">${TR('Ganzes Set anlegen','Equip full set')}</button><button data-a="alloff" id="alloff">${TR('Alles ausziehen','Unequip all')}</button><button data-a="allon" id="allon">${TR('Alles anziehen','Equip all')}</button></div>
  <div class="gear"><div class="doll"><div class="fig" id="fig">${figure()}</div>${SLOTS.map(slotCard).join('')}</div><section class="ed" id="ed" aria-label="${TR('Gegenstand bearbeiten','Edit item')}">${editor()}</section></div>`;
}
function slotCard(s) {
  const g=S.gear[s.id], it=g&&findItem(s.id,g.item,S.cls), on=g&&g.on, q=it&&gradeOf(S,s.id);
  return `<div class="slot ${s.side?'r':'l'}${on?' on':''}${sel===s.id?' sel':''}"><button class="pick" data-a="pick" data-k="${s.id}" id="p-${s.id}" title="${sn(s)}"><i class="ic${it?' q'+it.grade:''}">${icon(s)}</i><span><b class="${it?'g'+it.grade:''}">${it?esc(iname(it)):sn(s)}</b><small>${it?`${q?`<b class="gr${q.g[0]}">${q.g}</b> `:''}${TR('Stufe','Level')} ${it.il}${g.enh?' +'+g.enh:''}${g.amp?'/'+g.amp:''}`:TR('leer','empty')}</small></span></button>
  ${it?`<button class="tog" data-a="tog" data-k="${s.id}" id="t-${s.id}" role="switch" aria-checked="${!!on}" aria-label="${sn(s)}: ${on?TR('ausziehen','unequip'):TR('anziehen','equip')}"><i></i></button>`:''}</div>`;
}
function editor() {
  const s=SLOT[sel], g=S.gear[sel], L=items(sel,S.cls), it=g&&findItem(sel,g.item,S.cls);
  let h = `<h3><span>${sn(s)}</span>${it?esc(iname(it)):TR('Nichts ausgewählt','Nothing selected')}</h3>
  <div class="sec" style="margin-top:12px"><label class="s" for="e-item">${TR('Gegenstand','Item')}</label><select id="e-item" data-c="item">${opt('',TR('— leer —','— empty —'),g?g.item:'')}${it&&it.custom?opt(it.id,`${it.il} · ${iname(it)}`,it.id):''}${L.map(i=>opt(i.id,`${i.il} · ${iname(i)}`,g?g.item:'')).join('')}</select></div>`;
  if (!it) return h+`<p class="s" style="margin-top:12px">${TR('Wähle einen Gegenstand, dann erscheinen Verstärkung, Rolls und Steine.','Pick an item to see enhancement, rolls and stones.')}</p>`;
  h += `<div class="two">${it.custom?`<p class="s">${TR(`Importiert, Werte samt +${g.enh}.`,`Imported, stats include +${g.enh}.`)}</p>`:`<div class="f"><span><label for="e-enh">${TR('Verstärkung','Enhancement')}</label><b id="o-enh">+${g.enh}</b></span><input type="range" id="e-enh" data-r="enh" min="0" max="${it.enhMax}" value="${g.enh}"></div>`}
  ${it.ampMax?`<div class="f"><span><label for="e-amp">${TR('Zenit-Verstärkung','Amplified Enhancement')}</label><b id="o-amp">+${g.amp}</b></span><input type="range" id="e-amp" data-r="amp" min="0" max="${it.ampMax}" value="${g.amp}"></div>`:''}</div><p class="s" id="o-base">${baseText(it,g)}</p>`;
  if (it.lines) {
    const P=pool(sel,it), n=lines(g,it), keys=Object.keys(P).concat(SHEET[s.pool]&&SHEET[s.pool].SKILL?['SKILL']:[]);
    h += `<div class="sec"><div class="row"><h3>${TR('Seelenbindung','Soul Binding')}</h3><div class="row">${it.deity||it.custom?'':`<button data-a="best" data-k="dmg" id="b-dmg">${TR('Beste für Schaden','Best for damage')}</button><button data-a="best" data-k="cp" id="b-cp">${TR('Beste für CP','Best for CP')}</button>`}${it.custom?'':`<button data-a="max" id="b-max">${TR('Alle 100 %','All 100%')}</button><button data-a="rnd" id="b-rnd">${TR('Zufalls-Roll','Random roll')}</button>`}</div></div>
    ${it.fuse?`<label class="c"><input type="checkbox" id="e-fuse" data-c="fuse"${g.fuse?' checked':''}>${TR('Zusatzlinie durch Seelenfusion','Extra line from Soul Fuse')}</label>`:''}`;
    for (let i=0;i<n;i++) { const l=g.lines[i], sk=l&&l[0]==='SKILL', r=l&&!sk?P[l[0]]:null;
      h += `<div class="ln${r?'':' sk'}"><select id="l-${i}" data-c="ls" data-i="${i}" aria-label="${TR('Linie','Line')} ${i+1}">${opt('',`${TR('Linie','Line')} ${i+1}: ${TR('leer','empty')}`,l?l[0]:'')}${statOpts(keys,l?l[0]:'',k=>k!=='SKILL'&&g.lines.slice(0,n).some((x,j)=>x&&j!==i&&x[0]===k))}</select>
      ${r?`<input type="range" id="lr-${i}"${it.custom?' disabled':''} data-r="lv" data-i="${i}" min="${r[0]}" max="${r[1]}" value="${l[1]}" aria-label="Wert"><input type="number" id="ln-${i}" data-n="lv" data-i="${i}" step="${pc(l[0])?.01:1}" value="${pc(l[0])?l[1]/100:l[1]}" aria-label="${TR('Wert als Zahl','Value as number')}">`:''}<div class="rd" id="lo-${i}"></div></div>`; }
    h += `</div>`;
  }
  if (it.sock) { h += `<div class="sec"><div class="row"><h3>${'wga'.includes(s.type)?TR('Manasteine','Manastones'):TR('Seelensteine','Soulstones')}</h3><button data-a="msall" id="b-ms">${TR('Alle wie Stein 1','Copy stone 1 to all')}</button></div>`;
    for (let i=0;i<it.sock;i++) { const m=g.ms[i]; h += `<div class="ms"><select id="m-${i}" data-c="ms" data-i="${i}" aria-label="${TR('Stein','Stone')} ${i+1}">${opt('',`${TR('Stein','Stone')} ${i+1}: ${TR('leer','empty')}`,m?m[0]:'')}${statOpts(Object.keys(MS),m?m[0]:'')}</select><select id="mq-${i}" data-c="mq" data-i="${i}" aria-label="${TR('Größe','Size')}"${m?'':' disabled'}>${m?msOpts(m):''}</select></div>`; }
    h += `</div>`; }
  return h;
}
const msOpts = m => [2,1,0].flatMap(t=>MS[m[0]][t]?[2,1,0].map(q=>opt(t+'-'+q,`+${fv(m[0],MS[m[0]][t][q])} · ${TR(...MSG[t])}, ${TR(...MSQ[q])}`,m[1]+'-'+m[2])):[]).join('');
function baseText(it,g) { const o={}; const a=(k,v)=>{if(v)o[k]=(o[k]||0)+v}; for (const k in it.main) a(k,it.main[k]);
  if (g.enh) for (const k in it.enh) a(k,Array.isArray(it.enh[k])?it.enh[k][g.enh-1]:rule(it.enh[k],it.enhMax,g.enh)); if (g.amp) for (const k in it.amp) a(k,rule(it.amp[k],it.ampMax,g.amp));
  const w=o.WeaponMax?[`${nm('WeaponFixingDamage')} ${nf(o.WeaponMin)}–${nf(o.WeaponMax)}`]:[]; return esc(w.concat(Object.keys(o).filter(k=>STAT[k]).map(k=>(w.length&&k==='WeaponFixingDamage'?'+ ':'')+nm(k)+' '+fv(k,o[k]))).join(' · ')); }

// ---- Ansicht: Haupt- und Gottheitswerte ----
function vAttr() {
  const T=totals(S,{src:1}), q=k=>{ const own=S.attr[k]||0, tot=(T.src[k]||[]).reduce((a,x)=>a+x[1],0), dei=DEITY.includes(k);
    return `<div class="q"><label for="a-${k}">${esc(nm(k))}</label><input type="number" id="a-${k}" data-n="attr" data-k="${k}" value="${tot}"><small>${tot-own?`${nf(tot-own)} ${TR('aus Gear, Pantheon, Arkana','from gear, Pantheon, Arcana')}`:TR('nichts aus Gear','nothing from gear')}${dei&&tot>DEITY_CAP?' · <span class="dn">Cap 200</span>':''}<br>${TR('+1 Punkt','+1 point')}: ${CONV[k].map(x=>esc(nm(x))+' +'+nf(.1,1)+ps()).join(', ')}</small></div>`; };
  return `<div class="box"><h2>${TR(...GRP.main)}</h2><p class="s">${TR('Trag den Wert ein, den dein Charakterfenster anzeigt. Der Kalkulator merkt sich die Differenz zum Gear als Zusatzpunkte.','Enter the value shown in your character window. The calculator keeps the difference to your gear as extra points.')}</p><div class="grid">${MAIN.map(q).join('')}</div></div>
  <div class="box"><h2>${TR(...GRP.deity)}</h2><p class="s">${TR('Gear, Arkana, Pantheon und Zusatzpunkte zusammen zählen bis 200 je Gottheit.','Gear, Arcana, Pantheon and extra points together count up to 200 per deity.')}</p><div class="grid">${DEITY.map(q).join('')}</div></div>`;
}
// ---- Ansicht: Pantheon ----
function vPan() {
  const A=PAN.filter(p=>p.r==='A'||p.r===S.race), txt=p=>`${pname(p)} · ${Object.entries(p.v).map(([k,v])=>`${nm(k).split(' [')[0]} ${v}`).join(', ')}`, name={L:TR('Koloss','Colossus'),S:TR('Steinstatue','Statue'),F:TR('Gemälde','Artwork')};
  const sl=i=>{const t=i?i<5?'S':'F':'L', no=i?i<5?' '+i:' '+(i-4):''; return `<div class="q"><label for="n-${i}">${name[t]}${no}</label><select id="n-${i}" data-c="pan" data-i="${i}">${opt('',TR('— leer —','— empty —'),S.pan[i]||'')}${A.filter(p=>p.t===t).map(p=>`<option value="${esc(p.id)}"${p.id===S.pan[i]?' selected':''}${S.pan.includes(p.id)&&p.id!==S.pan[i]?' disabled':''}>${esc(txt(p))}</option>`).join('')}</select></div>`;};
  return `<div class="box"><div class="row" style="justify-content:space-between"><h2>Pantheon</h2><div class="row"><select id="race" data-c="race" style="width:auto" aria-label="${TR('Fraktion','Faction')}">${opt('D',TR('Asmodier','Asmodians'),S.race)}${opt('L','Elyos',S.race)}</select></div></div>
  <div class="tools" style="margin:12px 0 0"><select id="panfoc" aria-label="${TR('Schwerpunkt','Focus')}">${DEITY.map(d=>opt(d,TR('Schwerpunkt: ','Focus: ')+nm(d),'Wisdom')).join('')}</select><button class="p" data-a="panfill" id="panfill">${TR('Beste Stücke einsetzen','Fill with best pieces')}</button><button data-a="panclr" id="panclr">${TR('Leeren','Clear')}</button></div>
  <div class="grid">${S.pan.map((_,i)=>sl(i)).join('')}</div></div>`;
}
// ---- Ansicht: Arkana ----
function vArc() {
  const cnt={}; S.arc.forEach(a=>{if(a)cnt[a.set]=(cnt[a.set]||0)+1});
  return `<div class="box"><h2>${TR('Arkana','Arcana')}</h2><div class="tools" style="margin:12px 0 0"><select id="arcset" aria-label="${TR('Arkana-Set','Arcana set')}">${Object.entries(ARC_SETS).map(([k,v])=>opt(k,TR(`Set ${v[2]} (${v[3]})`,`${v[0]} set (${v[1]})`),5)).join('')}</select><button class="p" data-a="arcall" id="arcall">${TR('Ganzes Set einsetzen','Use full set')}</button><button data-a="arcclr" id="arcclr">${TR('Leeren','Clear')}</button></div>
  <div class="grid">${ARC_TYPES.map(([en,de],i)=>{const a=S.arc[i]; return `<div class="q"><label for="c-${i}">${TR(de,en)}</label><select id="c-${i}" data-c="arc" data-i="${i}">${opt('',TR('— leer —','— empty —'),a?a.set:'')}${Object.keys(ARC_DEITY[i]).map(k=>opt(k,`${TR(ARC_SETS[k][2],ARC_SETS[k][0])} · ${ARC_DEITY[i][k].split(',').map(d=>nm(d).split(' [')[0]).join(' + ')}`,a?a.set:'')).join('')}</select>
    ${a?`<div class="ms"><select id="cg-${i}" data-c="arcg" data-i="${i}" aria-label="${TR('Qualität','Grade')}">${[4,3,2,1].map(g=>opt(g,TR(ARC_GRADE[g][3],ARC_GRADE[g][0]),a.grade)).join('')}</select><select id="ce-${i}" data-c="arce" data-i="${i}" aria-label="${TR('Verstärkung','Enhancement')}">${Array.from({length:ARC_GRADE[a.grade][2]+1},(_,e)=>opt(e,'+'+e,a.enh)).join('')}</select></div><small>${TR('Summe','Total')} ${ARC_GRADE[a.grade][1]+arcStep(a.set)*a.enh} ${TR('Punkte','points')}</small>`:''}</div>`}).join('')}</div>
  <div class="sec"><h3>${TR('Set-Effekte','Set effects')}</h3>${Object.entries(cnt).flatMap(([k,n])=>ARC_BONUS[k].filter(b=>n>=b[0]).map(b=>`<p>${TR(ARC_SETS[k][3],ARC_SETS[k][1])}, ${b[0]} ${TR('Teile','pieces')}: ${esc(TR(b[1],b[2]))}</p>`)).join('')||`<p class="s">${TR('Ab zwei Teilen aus demselben Set.','From two pieces of the same set.')}</p>`}
  <label class="c"><input type="checkbox" id="arccond" data-c="arccond"${S.arcCond?' checked':''}>${TR('Effekte mit LP- oder MP-Bedingung mitrechnen','Count effects with an HP or MP condition')}</label></div></div>`;
}
// ---- Ansicht: Daevanion ----
function vDae() {
  const B=S.cls==='Fighter'?DAE.Fighter:DAE.std;
  return `<p class="s" style="margin-bottom:14px">${TR('Trag ein, was dein Brett unter „Effekte“ anzeigt, oder nimm das volle Brett. Fertigkeitsknoten fehlen hier, weil sie keine Werte geben.','Enter what your board lists under “Effects”, or use the full board. Skill nodes are left out because they give no stats.')}</p><div class="brd">${DAE_BOARDS.map(b=>{const d=S.dae[b]||{}; return `<div class="box"><div class="row" style="justify-content:space-between"><h3>${b}</h3><div class="row"><button data-a="daefull" data-k="${b}" id="df-${b}">${TR('Voll','Full')}</button><button data-a="daeclr" data-k="${b}" id="dc-${b}">${TR('Leer','Empty')}</button></div></div>
  <div class="dn2">${Object.entries(B[b]).map(([k,m])=>`<label for="d-${b}-${k}">${esc(nm(k))}</label><input type="number" id="d-${b}-${k}" data-n="dae" data-b="${b}" data-k="${k}" min="0" max="${pc(k)?m/100:m}" step="${pc(k)?.5:1}" value="${pc(k)?(d[k]||0)/100:d[k]||0}"><i>/ ${fv(k,m)}</i>`).join('')}</div></div>`}).join('')}</div>`;
}
// ---- Ansicht: Weitere Werte ----
const SK = Object.keys(SRC);
function vExtra() {
  const keys=Object.keys(STAT).filter(k=>k!=='SKILL');
  return `<div class="box"><h2>${TR('Weitere Werte','More stats')}</h2><p class="s">${TR('Für alles, was nicht am Gear hängt: Titel, Flügel, Begleiter, Spezieskenntnis, Monolith, Schrank, Buffs. Prozentwerte einfach als Prozent eintragen.','For everything that is not on your gear: titles, wings, pets, Genus Insight, Monolith, closet, buffs. Enter percentages as percent.')}</p>
  ${S.extra.map((e,i)=>`<div class="ex"><select id="x-${i}" data-c="exs" data-i="${i}" aria-label="${TR('Quelle','Source')}">${[...new Set([...SK,e[0]])].map(s=>opt(s,srcName(s),e[0])).join('')}</select><select id="xk-${i}" data-c="exk" data-i="${i}" aria-label="${TR('Wert','Stat')}">${statOpts(keys,e[1])}</select><input type="number" id="xv-${i}" data-n="ex" data-i="${i}" step="any" value="${pc(e[1])?e[2]/100:e[2]}" aria-label="${TR('Höhe','Amount')}"><button data-a="exdel" data-i="${i}" id="xd-${i}" aria-label="${TR('Zeile löschen','Delete row')}">✕</button></div>`).join('')}
  <div class="tools" style="margin:14px 0 0">${SK.slice(0,6).map((s,i)=>`<button data-a="exadd" data-k="${s}" id="xa-${i}">+ ${srcName(s)}</button>`).join('')}<button data-a="exadd" data-k="Sonstiges" id="xa-9">+ ${srcName('Sonstiges')}</button></div></div>
  <div class="box"><h3>${TR('Siegelstein','Power Shard')}</h3><select id="shard" data-c="shard" style="margin-top:10px" aria-label="${TR('Siegelstein','Power Shard')}">${opt(0,TR('Keiner','None'),S.shard)}${opt(1,TR('Siegelstein: +5 %, +10 Zusatzschaden','Power Shard: +5%, +10 damage bonus'),S.shard)}${opt(2,TR('Hochwertiger Siegelstein oder Siegelstein des Abgrunds: +10 %, +20 Zusatzschaden','Superior or Abyssal Power Shard: +10%, +20 damage bonus'),S.shard)}</select><p class="s" style="margin-top:8px">${TR('Wird bei den Werten angezeigt, geht aber nicht in den Schadensindex ein.','Shown in the stat list, but not part of the damage index.')}</p></div>`;
}
// ---- Ansicht: Optimizer ----
const OW = [['lines','Rolls','Rolls'],['ms','Steine','Stones'],['enh','Verstärkung auf Maximum','Enhancement to max'],['arc','Arkana','Arcana'],['pan','Pantheon','Pantheon'],['dae','Daevanion','Daevanion']];
let openP=new Set(), optw={lines:true,ms:true,enh:false,arc:false,pan:false,dae:false,gear:0}, goal='dmg', found=null;
function vOpt() {
  const on=gearOn(S), steps=on.length?nextSteps(S,goal):[]; vOpt.steps=steps; let res='';
  if (found) { const b=score(found,goal), a=score(S,goal), ch=[];
    for (const s of SLOTS) { const x=S.gear[s.id], y=found.gear[s.id]; if (JSON.stringify(x)===JSON.stringify(y)||!y) continue; const it=findItem(s.id,y.item,S.cls), p=[];
      if (!x||x.item!==y.item) p.push(iname(it)); if (!x||x.enh!==y.enh||x.amp!==y.amp) p.push(`+${y.enh}${y.amp?` / +${y.amp}`:''}`);
      if (!x||JSON.stringify(x.lines)!==JSON.stringify(y.lines)) p.push(y.lines.filter(Boolean).map(l=>nm(l[0])).join(', ')); if (y.ms.length&&(!x||JSON.stringify(x.ms)!==JSON.stringify(y.ms))) p.push(TR('Steine: ','Stones: ')+[...new Set(y.ms.filter(Boolean).map(m=>nm(m[0])))].join(', '));
      if (p.length) ch.push([sn(s),p.join('; ')]); }
    if (JSON.stringify(S.arc)!==JSON.stringify(found.arc)) ch.push([TR('Arkana','Arcana'),found.arc.map((a,i)=>a?`${TR(ARC_TYPES[i][1],ARC_TYPES[i][0])} ${TR(ARC_SETS[a.set][2],ARC_SETS[a.set][0])}`:'').filter(Boolean).join(', ')]);
    if (JSON.stringify(S.pan)!==JSON.stringify(found.pan)) ch.push(['Pantheon',TR('neu besetzt','refilled')]); if (JSON.stringify(S.dae)!==JSON.stringify(found.dae)) ch.push(['Daevanion',TR('alle Bretter voll','all boards complete')]);
    res=ch.length?`<div class="res"><p><b class="num">${nf(Math.round(a))} → ${nf(Math.round(b))}</b> <b class="up">+${nf((b/Math.max(1,a)-1)*100,1)}${ps()}</b></p><button class="p" data-a="optuse" id="optuse">${TR('Übernehmen','Apply')}</button><button data-a="optno" id="optno">${TR('Verwerfen','Discard')}</button></div><div class="scroll"><table class="chg"><tbody>${ch.map(c=>`<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td></tr>`).join('')}</tbody></table></div>`:`<p style="margin-top:10px">${TR('Mit dieser Auswahl geht es nicht besser, dein Build ist hier schon am Maximum.','Nothing better with this selection, your build is already at the maximum here.')}</p>`; }
  if (!on.length) return `<div class="box"><h2>${TR('Noch keine Ausrüstung','No gear yet')}</h2><p>${TR('Lade oben deinen Charakter oder lege unter „Ausrüstung“ ein Set an. Dann siehst du hier, was dein Gear am meisten verbessert.','Load your character at the top or equip a set under “Gear”. Then you will see here what improves your gear the most.')}</p></div>`;
  const btn=x=>`<button data-a="step" data-i="${steps.indexOf(x)}" id="st-${steps.indexOf(x)}">${TR('Übernehmen','Apply')}</button>`, plus=x=>`<span class="num up">+${nf(x.d*100,x.d<.1?2:1)}${ps()}</span>`, row=(x,pre)=>`<li>${plus(x)}<span>${typeof pre==='string'?`<b>${esc(pre)}</b>`:''}${esc(x.text)}${x.hint?` <small>(${esc(x.hint)})</small>`:''}</span>${btn(x)}</li>`;
  const parts=on.map(([id,g,it])=>({id,g,it,q:gradeOf(S,id),st:steps.filter(x=>x.id===id).sort((a,b)=>a.ms-b.ms)})).sort((a,b)=>{ const v=p=>p.st[0]?(p.st[0].ms?0:1)+p.st[0].d:-1; return v(b)-v(a); }), rest=steps.filter(x=>!x.id);
  return `<div class="box"><div class="row" style="justify-content:space-between"><h2>${TR('Was bringt dir jetzt am meisten?','What helps you most right now?')}</h2><select id="ogoal" data-c="goal" style="width:auto" aria-label="${TR('Ziel','Goal')}">${opt('dmg',TR('Mehr Schaden','More damage'),goal)}${opt('cp',TR('Mehr Roll-CP','More Roll CP'),goal)}</select></div>
  <ol class="top">${steps.filter(x=>!x.ms).slice(0,3).map(x=>`<li>${plus(x)}<b>${esc(x.where)}</b><span>${esc(x.text)}</span>${x.hint?`<small>${esc(x.hint)}</small>`:''}${btn(x)}</li>`).join('')}</ol>${steps.length?'':`<p>${TR('Für dieses Ziel ist alles am Maximum.','Everything is at its maximum for this goal.')}</p>`}</div>
  <div class="box"><h2>${TR('Deine Teile im Einzelnen','Your pieces in detail')}</h2><p class="s">${TR('Die Note bewertet die Seelenbindung: 100 % wäre das bestmögliche Ergebnis auf genau diesem Teil. Das Plus gilt je Schritt, gerechnet von deinem jetzigen Build aus.','The grade rates the soul binding: 100% would be the best possible result on this exact piece. Gains are per step, measured from your current build.')}</p>
  ${parts.map(p=>`<details class="part" data-o="${p.id}"${openP.has(p.id)?' open':''}><summary><span class="gr gr${p.q?p.q.g[0]:'x'}">${p.q?p.q.g:'–'}</span><span><b>${esc(iname(p.it))}</b> <small>${sn(SLOT[p.id])}, ${TR('Stufe','level')} ${p.it.il}, +${p.g.enh}${p.q&&!p.it.custom?`, ${nf(p.q.p*100)}${ps()}`:''}</small></span><span class="nx">${p.st[0]?`${plus(p.st[0])} <small>${esc(p.st[0].text)}</small>`:`<small>${TR('nichts mehr zu holen','nothing left to gain')}</small>`}</span></summary>${p.st.length?`<ul>${p.st.map(row).join('')}</ul>`:''}</details>`).join('')}</div>
  ${rest.length?`<div class="box"><h2>${TR('Arkana, Pantheon und Daevanion','Arcana, Pantheon and Daevanion')}</h2><div class="part"><ul>${rest.map(x=>row(x,x.where+': ')).join('')}</ul></div></div>`:''}
  <div class="box"><h2>${TR('Automatisch optimieren','Optimize automatically')}</h2><p class="s">${TR('Der Optimizer rechnet alle Möglichkeiten für dein Ziel durch und zeigt das Ergebnis, bevor er etwas ändert. Er rechnet mit Höchst-Rolls, das Ergebnis ist also die Obergrenze.','The optimizer works through all options for your target and shows the result before changing anything. It assumes top rolls, so the result is the upper limit.')}</p>
  <div class="chk">${OW.map(([k,d,e])=>{ const off=k==='pan'&&S.who; return `<label class="c"><input type="checkbox" id="ow-${k}" data-c="ow" data-i="${k}"${optw[k]&&!off?' checked':''}${off?' disabled':''}>${TR(d,e)}${off?` <small>${TR('steckt beim Import in den Gottheitswerten','part of the imported deity stats')}</small>`:''}</label>`; }).join('')}</div>
  <div class="tools" style="margin:8px 0 0"><select id="ogear" data-c="ogear" aria-label="${TR('Ausrüstung','Gear')}">${opt(0,TR('Jetzige Ausrüstung behalten','Keep current gear'),optw.gear)}${[...IL].reverse().map(i=>opt(i,TR(`Ausrüstung bis Stufe ${i} tauschen`,`Swap gear up to item level ${i}`),optw.gear)).join('')}</select><button class="p" data-a="opt" id="opt">${TR('Optimieren','Optimize')}</button></div>${res}</div>`;
}
// ---- Ansicht: Vergleichen und Teilen ----
function vCmp() {
  let t='';
  if (ref) { const a=totals(ref), b=totals(S), fa=finals(a), fb=finals(b), ia=index(a,S.target), ib=index(b,S.target);
    const r=(n,x,y,f)=>x===y&&!x?'':`<tr><td>${esc(n)}</td><td>${f(x)}</td><td>${f(y)}</td><td>${diff(y,x,f)||'0'}</td></tr>`;
    t=`<p style="margin:10px 0">${TR('Schadensindex','Damage index')} ${ib>=ia?'<b class="up">':'<b class="dn">'}${ib>=ia?'+':'−'}${nf(Math.abs(ib/ia-1)*100,1)}${ps()}</b> ${TR('gegenüber dem gemerkten Build','compared to the remembered build')} (${cname(ref.cls)}).</p><div class="scroll"><table><thead><tr>${TR('Wert|Gemerkt|Aktuell|Änderung','Stat|Remembered|Current|Change').split('|').map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r(TR('Schadensindex','Damage index'),Math.round(ia),Math.round(ib),nf)}${r('Roll-CP',gearCP(ref),gearCP(S),nf)}${FIN.map(([k,d,e,p])=>r(TR(d,e),fa[k],fb[k],p?v=>nf(v/100,1)+ps():nf)).join('')}${Object.keys(STAT).filter(k=>(a[k]||b[k])&&!HIDE.has(k)&&k!=='SKILL').map(k=>r(nm(k),a[k]||0,b[k]||0,v=>fv(k,v))).join('')}</tbody></table></div>`; }
  return `<div class="box"><h2>${TR('Vergleichen','Compare')}</h2><p class="s">${TR('Merk dir den jetzigen Stand, ändere danach Gear oder Rolls und sieh die Differenz hier und in der Werteliste.','Remember the current build, then change gear or rolls and see the difference here and in the stat list.')}</p><div class="tools" style="margin:12px 0 0"><button class="p" data-a="ref" id="ref">${TR('Jetzigen Build merken','Remember this build')}</button>${ref?`<button data-a="swap" id="swap">${TR('Mit gemerktem tauschen','Swap with remembered')}</button><button data-a="unref" id="unref">${TR('Vergleich beenden','End comparison')}</button>`:''}</div>${t}</div>
  <div class="box"><h2>${TR('Discord und Build-Code','Discord and build code')}</h2><p class="s">${TR('„Für Discord kopieren“ erzeugt eine fertige Nachricht mit Werten, Waffen-Rolls und Link. Ein Klick auf den Link öffnet genau diesen Build.','“Copy for Discord” creates a ready-made message with stats, weapon rolls and a link. One click on the link opens exactly this build.')}</p><div class="tools" style="margin:12px 0"><button class="p" data-a="discord" id="discord">${TR('Für Discord kopieren','Copy for Discord')}</button><button data-a="copy" id="copy">${TR('Nur Code kopieren','Copy code only')}</button><button data-a="import" id="import">${TR('Code unten laden','Load code below')}</button></div><textarea id="code" rows="4" aria-label="Build-Code" placeholder="${TR('Hier einen Code oder eine ganze Discord-Nachricht einfügen','Paste a code or a whole Discord message here')}"></textarea></div>`;
}

// ---- Werteliste ----
const FIN = [['atk','Angriffskraft','Attack'],['def','Verteidigung','Defense'],['acc','Präzision','Accuracy'],['crit','Krit. Treffer','Critical Hit'],['hp','LP','HP'],['mp','MP (ca.)','MP (approx.)'],['cs','Kampftempo','Combat Speed',1],['ms','Bewegung','Move Speed',1],['eva','Ausweichen','Evasion'],['cres','Krit.-Widerst.','Crit Resist'],['block','Block','Block']];
const HIDE = new Set(['WeaponMin','WeaponMax']);
function paintStats() {
  const {t,src}=totals(S,{src:1}), f=finals(t), R=ref&&totals(ref), rf=R&&finals(R), ix=index(t,S.target), ri=R&&index(R,S.target), cp=gearCP(S), il=avgIL(S);
  const pct=R&&ri?` <span class="${ix>=ri?'up':'dn'}" style="font-size:18px">${ix>=ri?'+':'−'}${nf(Math.abs(ix/ri-1)*100,1)}${ps()}</span>`:'', p1=v=>nf(v/100,1)+ps();
  $('sum').innerHTML=`<span>${TR('Schaden','Damage')} <b>${nf(Math.round(ix))}</b>${pct.replace('18px','15px')}</span><span>Roll-CP <b>${nf(cp)}</b></span><span>${TR('Angriff','Attack')} <b>${nf(f.atk)}</b></span><span>${TR('LP','HP')} <b>${nf(f.hp)}</b></span><span>${TR('Tempo','Speed')} <b>${p1(f.cs)}</b></span>`;
  const g=S.target, groups=Object.keys(GRP).map(G=>{ const ks=Object.keys(STAT).filter(k=>STAT[k][3]===G&&k!=='SKILL'&&(t[k]||R&&R[k])); if (!ks.length) return '';
    return `<h3>${TR(...GRP[G])}</h3>`+ks.map(k=>`<details data-k="${k}"${open.has(k)?' open':''}><summary><span>${esc(nm(k))}</span><b>${fv(k,t[k]||0)}${R?diff(t[k]||0,R[k]||0,v=>fv(k,v)):''}</b></summary>${merge(src[k]||[]).map(([l,v])=>`<p><span>${esc(l)}</span><span>${fv(k,v)}</span></p>`).join('')}</details>`).join(''); }).join('');
  $('stats').innerHTML=`<div class="big"><div><small>${TR('Schadensindex','Damage index')}</small><b>${nf(Math.round(ix))}${pct}</b></div><div><small>${TR('Roll-CP (Bindung)','Roll CP (binding)')}</small><b>${nf(cp)}</b></div><div><small>${TR('Ø Gegenst.-Stufe','Avg. item level')}</small><b>${nf(il,1)}</b></div>${S.who?`<div style="grid-column:1/-1"><small>${TR('Kampfkraft im Spiel (beim Import)','In-game Combat Power (at import)')}</small><b>${nf(S.who.cp)}</b></div>`:''}</div>
  <div class="two" style="margin:0 0 10px"><select id="g-mode" data-c="mode" aria-label="${TR('Ziel','Target')}">${opt('boss',TR('Ziel: Boss','Target: boss'),g.mode)}${opt('mob',TR('Ziel: Monster','Target: mobs'),g.mode)}${opt('pvp',TR('Ziel: Spieler','Target: players'),g.mode)}</select><select id="g-pos" data-c="pos" aria-label="Position">${opt('side',TR('seitlich','from the side'),g.pos)}${opt('back',TR('von hinten','from behind'),g.pos)}${opt('front',TR('frontal','from the front'),g.pos)}</select></div>
  <label class="c s" for="g-crit" style="margin-bottom:8px"><span style="flex:1">${TR('Krit-Chance in % (Global-Cap 50)','Crit chance in % (Global cap 50)')}</span><input type="number" id="g-crit" data-n="crit" min="0" max="50" value="${g.crit}" style="width:80px"></label>
  <div class="fin">${FIN.map(([k,d,e,p])=>`<div><span>${TR(d,e)}</span><b>${p?p1(f[k]):nf(f[k])}${R?diff(f[k],rf[k],p?p1:nf):''}</b></div>`).join('')}</div>${groups}`;
}
const merge = a => { const m={}; for (const [l,v] of a) m[l]=(m[l]||0)+v; return Object.entries(m).sort((a,b)=>b[1]-a[1]); };
function paintLines() { // CP und Schadensanteil je Linie
  if (tab!=='gear') return; const g=S.gear[sel], it=g&&findItem(sel,g.item,S.cls); if (!it||!it.lines) return;
  const full=index(totals(S),S.target), P=pool(sel,it);
  for (let i=0;i<lines(g,it);i++) { const o=$('lo-'+i), l=g.lines[i]; if (!o) continue; if (!l) { o.textContent=''; continue; }
    const cp=lineCP(sel,it,l[0],l[1],g.enh), d=g.on?full/index(totals(S,{skip:[sel,i]}),S.target)-1:0, r=P[l[0]];
    o.innerHTML=`${r&&!it.custom?`<span>Roll <b>${r[1]>r[0]?Math.round((l[1]-r[0])/(r[1]-r[0])*100):100}${ps()}</b> ${TR('von','from')} ${fv(l[0],r[0])} ${TR('bis','to')} ${fv(l[0],r[1])}</span>`:''}${cp!=null?`<span>CP <b>${nf(Math.round(cp))}</b></span>`:''}${d>1e-6?`<span>${TR('Schaden','Damage')} <b class="up">+${nf(d*100,2)}${ps()}</b></span>`:''}`; }
}

// ---- Zeichnen ----
const TABS = [['gear','Ausrüstung',vGear,'Gear'],['optimizer','Upgrades und Optimizer',vOpt,'Upgrades and optimizer'],['werte','Haupt- und Gottheitswerte',vAttr,'Primary and deity stats'],['pantheon','Pantheon',vPan,'Pantheon'],['arkana','Arkana',vArc,'Arcana'],['daevanion','Daevanion',vDae,'Daevanion'],['weitere','Weitere Werte',vExtra,'More stats'],['vergleich','Vergleich und Discord',vCmp,'Compare and Discord']];
function paint() {
  const id=document.activeElement&&document.activeElement.id;
  $('cls').innerHTML=CLS.map(c=>`<button data-a="cls" data-k="${c[0]}" id="k-${c[0]}" aria-pressed="${c[0]===S.cls}">${ico(WI[c[3]])}${cname(c[0])}</button>`).join('');
  $('tabs').innerHTML=TABS.map(t=>`<button role="tab" data-a="tab" data-k="${t[0]}" id="tb-${t[0]}" aria-selected="${t[0]===tab}">${TR(t[1],t[3])}</button>`).join('');
  $('view').innerHTML=TABS.find(t=>t[0]===tab)[2]();
  $('undo').disabled=!hist.length; document.documentElement.lang=LANG; document.title=TR('Aion 2 Charakter-Kalkulator','Aion 2 Character Calculator'); for (const l of ['de','en']) $('lang-'+l).setAttribute('aria-pressed',l===LANG);
  paintHead(); paintTheme(); quick(); if (id&&$(id)) $(id).focus({preventScroll:true});
}
function quick() { paintStats(); paintLines(); store.set('a2kalk.state',S); store.set('a2kalk.ui',{ref,lang:LANG,sel}); }

// ---- Kopf: Charakter holen, Speichern, Farben ----
// Adresse des Relays (api/nc.js). Auf Vercel liegt es neben der Seite; null schaltet auf das Lesezeichen um.
const RELAY = window.A2_RELAY ?? (location.hostname.endsWith('.vercel.app') ? '/api/nc' : 'https://aion2-kalkulator.vercel.app/api/nc'), NCSITE='https://aion2.plaync.com/en-us/characters/index';
const REG = [['eu','EU','EU'],['nae','NA Ost','NA East'],['naw','NA West','NA West'],['la','Südamerika','South America'],['as','Asien','Asia']];
let hits=null, busy=false, query='', region='eu';
const bookmark = () => 'javascript:'+encodeURIComponent(`(async()=>{${grab}
const m=location.pathname.match(/characters\\/(\\d+)\\/([^/?]+)/);if(location.hostname!=='aion2.plaync.com'||!m){alert(${JSON.stringify(TR('Öffne zuerst deinen Charakter auf der NC-Seite und klicke dann noch einmal.','Open your character on the NC site first, then click again.'))});location.href='${NCSITE}';return}
const J=async p=>{const r=await fetch(p);if(!r.ok)throw Error(r.status);return r.json()};
try{const d=await grab(J,new URLSearchParams(location.search).get('region')||'eu',m[1],m[2]),z=new Uint8Array(await new Response(new Blob([JSON.stringify(d)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
let b='';for(const x of z)b+=String.fromCharCode(x);location.href='${PAGE}#nc='+btoa(b).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'')}catch(e){alert(${JSON.stringify(TR('NC antwortet gerade nicht, bitte in ein paar Minuten noch einmal. Fehler: ','NC is not answering right now, please try again in a few minutes. Error: '))}+e.message)}})()`);
async function nc(params) { const r=await fetch(RELAY+'?'+new URLSearchParams(params)); if (!r.ok) throw Error(r.status===429||r.status===503?TR('NC lässt gerade keine weiteren Abfragen zu. Bitte in ein paar Minuten noch einmal.','NC is limiting requests right now. Please try again in a few minutes.'):TR('NC ist gerade nicht erreichbar. Bitte später noch einmal.','NC cannot be reached right now. Please try again later.')); return r.json(); }
function useNC(d) { const r=fromNC(d,S&&S.target); if (!r) return say(TR('Diese Klasse kenne ich nicht','Unknown class')); if (S) push(); S=r.S; tab='gear'; hits=null;
  say(r.miss.length?TR('Geladen. Nicht zugeordnet: ','Loaded. Not recognized: ')+r.miss.slice(0,4).join(', '):TR(`${S.who.n} geladen`,`${S.who.n} loaded`)); paint(); }
async function ask(f) { if (busy) return; busy=true; paintHead(); try { await f(); } catch (e) { say(e instanceof TypeError?TR('Keine Verbindung zur Charakter-Suche','No connection to the character search'):e.message); } busy=false; paintHead(); }
function paintHead() {
  const id=document.activeElement&&document.activeElement.id;
  $('find').innerHTML = RELAY!=null ? `<form id="ncform" role="search"><select id="ncreg" aria-label="Region">${REG.map(r=>opt(r[0],TR(r[1],r[2]),region)).join('')}</select><input type="text" id="ncname" maxlength="30" autocomplete="off" spellcheck="false" value="${esc(query)}" placeholder="${TR('Charaktername','Character name')}" aria-label="${TR('Charaktername','Character name')}"><button class="p" id="ncgo"${busy?' disabled':''}>${busy?TR('Lädt …','Loading …'):TR('Charakter laden','Load character')}</button></form>`
    : `<details class="pop" id="ncpop"><summary>${TR('Charakter laden','Load character')}</summary><div style="right:auto;left:0"><p>${TR('Einmal einrichten, danach reicht ein Klick:','Set it up once, then it takes one click:')}</p><ol style="padding-left:18px;margin:6px 0"><li>${TR('Zieh diesen Knopf in deine Lesezeichenleiste:','Drag this button to your bookmarks bar:')} <p style="margin:6px 0"><a id="bm" draggable="true" href="${esc(bookmark())}" style="display:inline-block;background:var(--act);color:#fff;border-radius:7px;padding:5px 11px;font-weight:700;text-decoration:none">Aion 2 → ${TR('Kalkulator','Calculator')}</a></p></li><li>${TR('Öffne deinen Charakter auf der','Open your character on the')} <a href="${NCSITE}" target="_blank" rel="noopener">${TR('offiziellen NC-Seite','official NC site')}</a>.</li><li>${TR('Klick dort auf das Lesezeichen. Der Kalkulator öffnet sich mit deinem Gear.','Click the bookmark there. The calculator opens with your gear.')}</li></ol></div></details>`;
  $('hits').innerHTML = !hits?'':hits.length?hits.map((h,i)=>`<button data-a="hit" data-i="${i}" id="h-${i}"${busy?' disabled':''}><b>${esc(h.n)}</b><small>${esc(h.sv)} · Lv. ${h.lv} · ${h.race===1?'Elyos':TR('Asmodier','Asmodian')}</small></button>`).join(''):`<p class="s">${TR('Niemand mit diesem Namen in dieser Region gefunden.','Nobody with this name found in this region.')}</p>`;
  const w=S.who; $('who').innerHTML=w?`<b style="color:var(--ink)">${esc(w.n)}</b> · ${esc(w.sv)} · ${TR('Kampfkraft','Combat Power')} ${nf(w.cp)}${RELAY!=null&&w.id?` · <button data-a="again" id="again" style="min-height:24px;padding:0 8px"${busy?' disabled':''}>${TR('Neu holen','Refresh')}</button>`:''} <span>· ${TR('Flügel, Begleiter, Monolith und gesammelte Titel liefert NC nicht, trag sie unter „Weitere Werte“ nach.','NC does not provide wings, pets, Monolith or collected titles; add them under “More stats”.')}</span>`:'';
  $('savesum').innerHTML=TR('Meine Builds','My builds')+(saved.length?` (${saved.length})`:'');
  if (!$('savebox').contains(document.activeElement)||document.activeElement.id!=='bname') $('savebox').innerHTML=`<div class="row" style="flex-wrap:nowrap"><input type="text" id="bname" maxlength="40" value="${esc(S.who?S.who.n:'')}" placeholder="${TR('Name, z. B. Raid-Set','Name, e.g. raid set')}" aria-label="${TR('Name des Builds','Build name')}"><button class="p" data-a="save" id="save">${TR('Speichern','Save')}</button></div>
    <div id="svlist">${saved.map((b,i)=>`<div class="sv"><span>${esc(b.n)} <small>${cname(b.s.cls)}</small></span><button data-a="load" data-i="${i}" id="sl-${i}">${TR('Laden','Load')}</button><button data-a="del" data-i="${i}" id="sd-${i}" aria-label="${esc(b.n)} ${TR('löschen','delete')}">✕</button></div>`).join('')}</div>
    <p class="s" style="margin:8px 0">${TR('Jeder speichert für sich in seinem Browser. Gleicher Name überschreibt. Für andere Geräte oder Freunde: Link kopieren oder Datei.','Everyone saves in their own browser. The same name overwrites. For other devices or friends: copy the link or use a file.')}</p>
    <div class="row"><button data-a="file" id="file"${saved.length?'':' disabled'}>${TR('Alle als Datei','All as file')}</button><button data-a="fileopen" id="fileopen">${TR('Datei laden','Load file')}</button><input type="file" id="filein" accept=".json,application/json" hidden></div>`;
  if (id&&$(id)&&document.activeElement!==$(id)) $(id).focus({preventScroll:true});
}
const HUES = [[302,1,'Violett','Purple'],[265,1,'Blau','Blue'],[220,.85,'Eisblau','Ice blue'],[180,.7,'Türkis','Teal'],[150,.8,'Grün','Green'],[85,.7,'Gold','Gold'],[50,.85,'Orange','Orange'],[20,1,'Rot','Red'],[350,1,'Pink','Pink'],[280,.08,'Grau','Gray']];
let theme={h:302,k:1,m:'dark'};
function paintTheme() { const e=document.documentElement; e.style.setProperty('--h',theme.h); e.style.setProperty('--k',theme.k); e.dataset.m=theme.m; store.set('a2kalk.theme',theme);
  $('colbox').innerHTML=`<div class="lg" role="group" aria-label="${TR('Helligkeit','Brightness')}"><button data-a="mode" data-k="dark" id="md-dark" style="flex:1" aria-pressed="${theme.m==='dark'}">${TR('Dunkel','Dark')}</button><button data-a="mode" data-k="light" id="md-light" style="flex:1" aria-pressed="${theme.m==='light'}">${TR('Hell','Light')}</button></div>
  <div class="sw">${HUES.map((c,i)=>`<button data-a="hue" data-i="${i}" id="hu-${i}" style="--c:oklch(.56 ${.19*c[1]} ${c[0]})" aria-pressed="${c[0]===theme.h&&c[1]===theme.k}" title="${TR(c[2],c[3])}">${TR(c[2],c[3])}</button>`).join('')}</div><label class="s">${TR('Eigene Farbe','Custom color')}<div class="sw" style="grid-template-columns:1fr;margin:4px 0 0"><input type="color" id="hucus" value="${theme.x||'#8a4fe0'}"></div></label>`; }
const hueOf = hex => { const [r,g,b]=[1,3,5].map(i=>{ const c=parseInt(hex.slice(i,i+2),16)/255; return c<=.04045?c/12.92:((c+.055)/1.055)**2.4; }); // sRGB -> OKLab
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b), m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b), s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b), A=1.9779984951*l-2.428592205*m+.4505937099*s, B=.0259040371*l+.7827717662*m-.808675766*s;
  return [Math.round((Math.atan2(B,A)*180/Math.PI+360)%360), +Math.min(1,Math.hypot(A,B)/.17).toFixed(2)]; };

// ---- Aktionen ----
const gear = () => S.gear[sel];
// Build-Code: kompakte Liste, gepackt und als Text. STAT-Reihenfolge darf deshalb nur am Ende erweitert werden.
const PAGE = location.hostname.endsWith('.vercel.app') ? location.origin+'/' : 'https://m0rphi2323.github.io/aion2-kalkulator/', KEYS = Object.keys(STAT), kx = k => KEYS.indexOf(k);
const pack = S => [S.cls,S.race,Object.entries(S.gear).map(([k,g])=>[k,g.on?1:0,g.item,g.enh,g.amp,g.fuse?1:0,g.lines.map(l=>l?[kx(l[0]),l[1]]:0),g.ms.map(m=>m?[kx(m[0]),m[1],m[2]]:0)]),Object.entries(S.attr).map(([k,v])=>[kx(k),v]),S.pan.map(p=>PAN.findIndex(x=>x.id===p)),S.arc.map(a=>a?[a.set,a.grade,a.enh]:0),S.arcCond?1:0,Object.entries(S.dae).map(([b,o])=>[b,Object.entries(o).map(([k,v])=>[kx(k),v])]),S.extra.map(e=>[e[0],kx(e[1]),e[2]]),S.shard,[S.target.mode,S.target.pos,S.target.crit],S.who||0];
const unpack = a => ({cls:a[0],race:a[1],gear:Object.fromEntries(a[2].map(g=>[g[0],{on:g[1],item:g[2],enh:g[3],amp:g[4],fuse:g[5],lines:g[6].map(l=>l?[KEYS[l[0]],l[1]]:null),ms:g[7].map(m=>m?[KEYS[m[0]],m[1],m[2]]:null)}])),attr:Object.fromEntries(a[3].map(x=>[KEYS[x[0]],x[1]])),pan:a[4].map(i=>PAN[i]?PAN[i].id:null),arc:a[5].map(x=>x?{set:x[0],grade:x[1],enh:x[2]}:null),arcCond:a[6],dae:Object.fromEntries(a[7].map(([b,l])=>[b,Object.fromEntries(l.map(x=>[KEYS[x[0]],x[1]]))])),extra:a[8].map(e=>[e[0],KEYS[e[1]],e[2]]),shard:a[9],target:{mode:a[10][0],pos:a[10][1],crit:a[10][2]},who:a[11]});
const pipe = async (bytes,T) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(T)).arrayBuffer());
const b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''), un64 = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
const code = async () => 'A3.'+b64(await pipe(new TextEncoder().encode(JSON.stringify(pack(S))),new CompressionStream('deflate-raw')));
const decode = async txt => { try {
    const n=txt.match(/A3\.([\w-]{20,})/); if (n) return clean(unpack(JSON.parse(new TextDecoder().decode(await pipe(un64(n[1]),new DecompressionStream('deflate-raw'))))));
    const o=txt.match(/A2-([\w+/=]{20,})/); return o ? clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(o[1]),x=>x.charCodeAt(0))))) : null;
  } catch { return null; } };
async function discordText() {
  const t=totals(S), f=finals(t), c=await code(), ln=id=>{ const g=S.gear[id]; if (!g||!g.on) return ''; const it=findItem(id,g.item,S.cls); return `**${sn(SLOT[id])}:** ${iname(it)} +${g.enh}\n`+g.lines.slice(0,lines(g,it)).filter(Boolean).map(l=>`> ${nm(l[0])}${l[0]==='SKILL'?'':' '+fv(l[0],l[1])}`).join('\n'); };
  const head=`## Aion 2 Build: ${S.who?S.who.n+' · ':''}${cname(S.cls)}\n${TR('Schadensindex','Damage index')} **${nf(Math.round(index(t,S.target)))}** · Roll-CP **${nf(gearCP(S))}** · ${TR('Gegenstandsstufe','Item level')} **${nf(avgIL(S),1)}**\n${TR('Angriffskraft','Attack')} ${nf(f.atk)} · ${TR('LP','HP')} ${nf(f.hp)} · ${TR('Kampftempo','Combat Speed')} ${nf(f.cs/100,1)}${ps()}`;
  const tail=`${TR('Build öffnen','Open build')}: <${PAGE}#b=${c}>`, full=[head,ln('weapon'),ln('guard'),tail].filter(Boolean).join('\n'); // Discord erlaubt 2000 Zeichen
  return full.length<=1990 ? full : [head,tail].join('\n');
}
const copyOut = (txt,ok) => { const e=$('code')||Object.assign(document.createElement('textarea'),{style:'position:fixed;opacity:0'}); if (!e.id) { document.body.append(e); setTimeout(()=>e.remove(),4000); } e.value=txt; return (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>say(ok),()=>{ e.select(); say(TR('Text markiert, bitte selbst kopieren','Text selected, please copy it yourself')); }); };
const ACT = {
  cls(k){ push(); switchClass(S,k); if (!S.gear.weapon) { const it=items('weapon',k).find(i=>i.il===86); S.gear.weapon=newGear(it); S.gear.weapon.lines=bestLines(S,'weapon','dmg'); } },
  tab(k){ tab=k; found=null; if (k==='gear') history.replaceState(null,'','#'); else location.hash=k; },
  pick(k){ sel=k; setTimeout(()=>{ const e=$('ed'); if (e&&e.getBoundingClientRect().top>innerHeight*.75) e.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); }); },
  tog(k){ push(); S.gear[k].on=!S.gear[k].on; },
  alloff(){ push(); for (const k in S.gear) S.gear[k].on=false; }, allon(){ push(); for (const k in S.gear) S.gear[k].on=true; },
  set(){ push(); applySet(S,$('setfam').value,'dmg'); say(TR('Set mit Top-Rolls angelegt','Set equipped with top rolls')); },
  best(k){ push(); gear().lines=bestLines(S,sel,k); },
  max(){ push(); const g=gear(), P=pool(sel,findItem(sel,g.item,S.cls)); g.lines=g.lines.map(l=>l&&P[l[0]]?[l[0],P[l[0]][1]]:l); },
  rnd(){ push(); gear().lines=randomLines(S,sel); },
  msall(){ push(); const g=gear(), n=findItem(sel,g.item,S.cls).sock; g.ms=Array.from({length:n},()=>g.ms[0]?[...g.ms[0]]:null); },
  panfill(){ push(); const d=$('panfoc').value, used=new Set(), A=PAN.filter(p=>p.r==='A'||p.r===S.race), sum=p=>Object.values(p.v).reduce((a,b)=>a+b,0);
    S.pan=S.pan.map((_,i)=>{ const t=i?i<5?'S':'F':'L', b=A.filter(p=>p.t===t&&!used.has(p.id)).sort((x,y)=>(y.v[d]||0)-(x.v[d]||0)||sum(y)-sum(x))[0]; used.add(b.id); return b.id; }); },
  opt(){ found=optimize(S,goal,{...optw,pan:optw.pan&&!S.who}); }, optuse(){ push(); S=clean(found); found=null; say(TR('Übernommen. Rückgängig holt den alten Build zurück.','Applied. Undo brings the old build back.')); }, optno(){ found=null; },
  step(_,i){ push(); S=clean(vOpt.steps[i].S); found=null; },
  panclr(){ push(); S.pan.fill(null); }, arcclr(){ push(); S.arc.fill(null); },
  arcall(){ push(); const k=+$('arcset').value; S.arc=S.arc.map((_,i)=>ARC_DEITY[i][k]?{set:k,grade:4,enh:5}:null); },
  daefull(k){ push(); S.dae[k]={...(S.cls==='Fighter'?DAE.Fighter:DAE.std)[k]}; }, daeclr(k){ push(); delete S.dae[k]; },
  exadd(k){ push(); S.extra.push([k,'PvEAddDamage',0]); }, exdel(_,i){ push(); S.extra.splice(i,1); },
  ref(){ ref=JSON.parse(JSON.stringify(S)); say(TR('Gemerkt. Änderungen werden jetzt angezeigt.','Remembered. Changes are now shown.')); }, unref(){ ref=null; },
  swap(){ push(); const a=ref; ref=JSON.parse(JSON.stringify(S)); S=clean(a); },
  hit(_,i){ const h=hits[i]; return ask(async()=>useNC(await nc({op:'char',region:h.r,server:h.s,id:h.id}))); }, again(){ const w=S.who; return ask(async()=>useNC(await nc({op:'char',region:w.r,server:w.s,id:w.id}))); },
  hue(_,i){ theme={...theme,h:HUES[i][0],k:HUES[i][1],x:undefined}; paintTheme(); $('hu-'+i).focus(); return 1; }, mode(k){ theme.m=k; paintTheme(); $('md-'+k).focus(); return 1; },
  async link(){ copyOut(PAGE+'#b='+await code(),TR('Link kopiert. Wer ihn öffnet, sieht genau diesen Build.','Link copied. Whoever opens it sees exactly this build.')); },
  file(){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify({a2kalk:1,saved})],{type:'application/json'})); a.download='aion2-builds.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5e3); return 1; }, fileopen(){ $('filein').click(); return 1; },
  save(){ const n=$('bname').value.trim()||cname(S.cls)+' '+new Date().toLocaleDateString(loc()); saved=saved.filter(b=>b.n!==n); saved.unshift({n,s:JSON.parse(JSON.stringify(S))}); document.activeElement.blur(); store.set('a2kalk.saved',saved); say(TR('Gespeichert','Saved')); },
  load(_,i){ push(); S=clean(saved[i].s); tab='gear'; $('saves').open=false; say(TR('Build geladen','Build loaded')); }, del(_,i){ saved.splice(i,1); store.set('a2kalk.saved',saved); },
  undo(){ if (hist.length) S=clean(JSON.parse(hist.pop())); },
  empty(){ push(); S=emptyState(S.cls); ref=null; say(TR('Alles leer. Rückgängig holt den Build zurück.','All cleared. Undo brings the build back.')); },
  lang(k){ LANG=k; },
  async import(){ const n=await decode($('code').value); if (!n) return say(TR('Der Code ist unvollständig oder kein Build-Code','The code is incomplete or not a build code')); push(); S=n; tab='gear'; say(TR('Build geladen','Build loaded')); paint(); },
  async copy(){ copyOut(await code(),TR('Code kopiert','Code copied')); },
  async discord(){ copyOut(await discordText(),TR('Nachricht kopiert, in Discord einfügen','Message copied, paste it into Discord')); }
};
document.addEventListener('submit',e=>{ if (e.target.id!=='ncform') return; e.preventDefault(); query=$('ncname').value.trim(); region=$('ncreg').value; if (!query) return $('ncname').focus();
  ask(async()=>{ hits=(await nc({op:'search',region,name:query})).sort((a,b)=>b.lv-a.lv); const ex=hits.filter(h=>h.n.toLowerCase()===query.toLowerCase()); if (ex.length===1) useNC(await nc({op:'char',region:ex[0].r,server:ex[0].s,id:ex[0].id})); }); });
document.addEventListener('pointerdown',e=>{ for (const d of document.querySelectorAll('.pop[open]')) if (!d.contains(e.target)) d.open=false; });
document.addEventListener('keydown',e=>{ if (e.key==='Escape') for (const d of document.querySelectorAll('.pop[open]')) { d.open=false; d.firstElementChild.focus(); } });
document.addEventListener('click',e=>{ if (e.target.id==='bm') { e.preventDefault(); return say(TR('Nicht klicken, sondern in die Lesezeichenleiste ziehen','Don’t click it, drag it to your bookmarks bar')); } const b=e.target.closest('[data-a]'); if (!b) { const o=e.target.closest('.part>summary'); if (o) { const k=o.parentNode.dataset.o; openP.has(k)?openP.delete(k):openP.add(k); } const s=e.target.closest('#stats summary'); if (s) { const k=s.parentNode.dataset.k; open.has(k)?open.delete(k):open.add(k); } return; }
  const a=b.dataset.a;
  const r=ACT[a](b.dataset.k,+b.dataset.i); if (!r) paint(); });
const CH = {
  item(v){ if (!v) { delete S.gear[sel]; return; } const it=findItem(sel,v,S.cls), n=S.gear[sel]=swapItem(S,sel,it); if (it.lines&&!it.deity&&!n.lines.some(Boolean)) n.lines=bestLines(S,sel,'dmg'); },
  fuse(v,i,e){ gear().fuse=e.checked; },
  ls(v,i){ gear().lines[i]=v?[v,v==='SKILL'?1:pool(sel,findItem(sel,gear().item,S.cls))[v][1]]:null; for (let j=0;j<i;j++) gear().lines[j]??=null; },
  ms(v,i){ gear().ms[i]=v?[v,2,MS[v][2]?2:0]:null; for (let j=0;j<i;j++) gear().ms[j]??=null; },
  mq(v,i){ const m=gear().ms[i]; [m[1],m[2]]=v.split('-').map(Number); },
  pan(v,i){ S.pan[i]=v||null; }, race(v){ S.race=v; S.pan=S.pan.map(id=>PAN.some(p=>p.id===id&&(p.r==='A'||p.r===v))?id:null); },
  arc(v,i){ S.arc[i]=v?{set:+v,grade:S.arc[i]?S.arc[i].grade:4,enh:S.arc[i]?S.arc[i].enh:0}:null; }, arcg(v,i){ S.arc[i].grade=+v; S.arc[i].enh=Math.min(S.arc[i].enh,ARC_GRADE[v][2]); }, arce(v,i){ S.arc[i].enh=+v; }, arccond(v,i,e){ S.arcCond=e.checked; },
  exs(v,i){ S.extra[i][0]=v; }, exk(v,i){ const e=S.extra[i]; if (pc(v)!==pc(e[1])) e[2]=pc(v)?e[2]*100:e[2]/100; e[1]=v; }, shard(v){ S.shard=+v; },
  ow(v,i,e){ optw[e.dataset.i]=e.checked; found=null; }, goal(v){ goal=v; found=null; }, ogear(v){ optw.gear=+v; found=null; },
  mode(v){ S.target.mode=v; }, pos(v){ S.target.pos=v; }
};
const NUM = { // v als Zahl im Feld
  lv(v,d,done){ const l=gear().lines[d.i], r=pool(sel,findItem(sel,gear().item,S.cls))[l[0]], x=Math.round(pc(l[0])?v*100:v); if (!done&&(x<r[0]||x>r[1])) return; l[1]=Math.min(r[1],Math.max(r[0],x)); $('lr-'+d.i).value=l[1]; },
  attr(v,d){ const T=totals(S,{src:1}), tot=(T.src[d.k]||[]).reduce((a,x)=>a+x[1],0); const own=Math.max(-2000,Math.min(2000,v-(tot-(S.attr[d.k]||0)))); if (own) S.attr[d.k]=own; else delete S.attr[d.k]; },
  dae(v,d){ const B=(S.cls==='Fighter'?DAE.Fighter:DAE.std)[d.b][d.k], x=Math.max(0,Math.min(B,Math.round(pc(d.k)?v*100:v))); (S.dae[d.b]??={})[d.k]=x; if (!x) delete S.dae[d.b][d.k]; },
  ex(v,d){ const e=S.extra[d.i]; e[2]=Math.max(-1e6,Math.min(1e6,pc(e[1])?Math.round(v*100):v)); },
  crit(v){ S.target.crit=Math.max(0,Math.min(50,v)); }
};
let drag=null;
document.addEventListener('input',e=>{ const d=e.target.dataset; if (e.target.id==='hucus') { const [h,k]=hueOf(e.target.value); theme={...theme,h,k,x:e.target.value}; const st=document.documentElement.style; st.setProperty('--h',h); st.setProperty('--k',k); return; }
  if (d.r||d.n) { if (drag!==e.target.id) { push(); drag=e.target.id; $('undo').disabled=false; } }
  if (d.r) { const g=gear(), v=+e.target.value; if (d.r==='lv') { const l=g.lines[d.i]; l[1]=v; $('ln-'+d.i).value=pc(l[0])?v/100:v; } else { g[d.r]=v; $('o-'+d.r).textContent='+'+v; $('o-base').innerHTML=baseText(findItem(sel,g.item,S.cls),g); } quick(); }
  else if (d.n && e.target.value!=='') { NUM[d.n](+e.target.value,d,false); if (d.n!=='crit') quick(); else { paintLines(); store.set('a2kalk.state',S); } } });
document.addEventListener('change',async e=>{ const d=e.target.dataset; drag=null;
  if (e.target.id==='hucus') return paintTheme();
  if (e.target.id==='filein') { try { const o=JSON.parse(await e.target.files[0].text()), a=readSaved(o.saved); if (!a.length) throw 0; saved=[...a,...saved.filter(b=>!a.some(x=>x.n===b.n))]; store.set('a2kalk.saved',saved); say(TR(`${a.length} Builds geladen`,`${a.length} builds loaded`)); } catch { say(TR('In der Datei sind keine Builds','No builds in this file')); } return paint(); }
  if (d.c) { if (!['ow','goal','ogear'].includes(d.c)) push(); CH[d.c](e.target.value,+d.i,e.target); paint(); } else if (d.n) { NUM[d.n](+e.target.value||0,d,true); setTimeout(paint); } else if (d.r) setTimeout(paint); });
const readSaved = sv => (Array.isArray(sv)?sv:[]).slice(0,300).map(b=>({n:String(b&&b.n).slice(0,40),s:clean(b&&b.s)})).filter(b=>b.s);
async function fromHash() { const m=location.hash.match(/^#(b|nc)=(.+)$/); if (!m) return false; history.replaceState(null,'',location.pathname+location.search);
  if (m[1]==='b') { const n=await decode(m[2]); if (!n) return say(TR('Der Link ist unvollständig','The link is incomplete')); push(); S=n; tab='gear'; paint(); say(TR('Build aus dem Link geladen. Rückgängig holt deinen zurück.','Build from the link loaded. Undo brings yours back.')); }
  else { let d=null; try { d=JSON.parse(new TextDecoder().decode(await pipe(un64(m[2]),new DecompressionStream('deflate-raw')))); } catch {} d?useNC(d):say(TR('Der Import ist unvollständig','The import is incomplete')); } return true; }
const route = () => { const h=location.hash.slice(1); if (/^(b|nc)=/.test(h)) return fromHash(); if (h==='en'||h==='de') { LANG=h; return paint(); } const n=TABS.some(t=>t[0]===h)?h:'gear'; if (n!==tab) { tab=n; paint(); } };
addEventListener('hashchange',route);

// ---- Start ----
function start(d) {
  const ui=(d&&d.ui)||store.get('a2kalk.ui')||{}; S=clean(d&&d.S)||clean(store.get('a2kalk.state'))||emptyState(); if (JSON.stringify(S.gear)===JSON.stringify(exampleState().gear)) S=emptyState(); // frühere Version startete mit einem Beispiel
  ref=clean(ui.ref); LANG=['de','en'].includes(ui.lang)?ui.lang:/^de/i.test(navigator.language||'de')?'de':'en'; if (SLOT[ui.sel]) sel=ui.sel;
  saved=readSaved(store.get('a2kalk.saved')); const th=store.get('a2kalk.theme'); if (th&&th.h>=0&&th.h<=360&&th.k>=0&&th.k<=1) theme={h:+th.h,k:+th.k,m:th.m==='light'?'light':'dark',x:/^#[0-9a-f]{6}$/i.test(th.x)?th.x:undefined};
  const h=location.hash.slice(1); if (h==='en'||h==='de') LANG=h; else if (TABS.some(t=>t[0]===h)) tab=h; paint(); fromHash();
}
const hot=window.claude&&window.claude.hot;
if (hot&&hot.snapshot) hot.snapshot(()=>({S,ui:{ref,lang:LANG,sel}}));
if (hot&&hot.ready) hot.ready(start); else start(hot&&hot.data);
}
