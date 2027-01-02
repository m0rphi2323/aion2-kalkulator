// Rechenkern: Gegenstände, Seelenbindungs-Spannen, Stat-Summen, Schadensindex, Roll-CP
const SLOTS = [ // id, Deutsch, Englisch, Typ, Datenpool, Seite im Bild
  ['weapon','Waffe','Weapon','w','MainHand',0], ['guard','Schützer','Guard','g','SubHand',1],
  ['helm','Helm','Helmet','a','Helmet',0], ['ear1','Ohrring 1','Earring 1','c','Earring',1],
  ['shoulder','Schultern','Shoulder','a','Shoulder',0], ['ear2','Ohrring 2','Earring 2','c','Earring',1],
  ['chest','Brust','Chest','a','Torso',0], ['neck','Halskette','Necklace','c','Necklace',1],
  ['belt','Gürtel','Belt','belt',null,0], ['amulet','Amulett','Amulet','amulet',null,1],
  ['pants','Beine','Pants','a','Pants',0], ['ring1','Ring 1','Ring 1','c','Ring',1],
  ['gloves','Handschuhe','Gloves','a','Gloves',0], ['ring2','Ring 2','Ring 2','c','Ring',1],
  ['cape','Umhang','Cape','a','Cape',0], ['brace1','Armband 1','Bracelet 1','b','Bracelet',1],
  ['boots','Stiefel','Boots','a','Boots',0], ['brace2','Armband 2','Bracelet 2','b','Bracelet',1],
  ['rune1','Rune 1','Rune 1','rune',null,0], ['rune2','Rune 2','Rune 2','rune',null,1]
].map(([id,de,en,type,pool,side])=>({id,de,en,type,pool,side}));
const SLOT = Object.fromEntries(SLOTS.map(s=>[s.id,s]));
const clsOf = id => CLS.find(c=>c[0]===id) || CLS[0];
const rule = (tot,n,l) => { const s=Math.floor(tot/n), r=tot-s*n; return s*l+Math.max(0,l-(n-r)); };

// ---- Gegenstände ----
const DL = [[126,'Splendent Horned','Splendent Noble'],[118,'Horned','Noble'],[110,'Celestial','Demonic'],[102,'Splendent Ebony','Splendent Wise'],[94,'Ebony','Wise'],[86,'Splendent Dark','Splendent White'],[78,'Dark','White'],[70,'Splendent Star','Splendent True'],[62,'Star','True']];
const dlTier = {126:7,118:6,110:6,102:5,94:4,86:3,78:2,70:1,62:0};
const itemCache = {};
function items(slotId, cls) {
  const s = SLOT[slotId], key = s.type==='w' ? 'w'+clsOf(cls)[3] : s.type==='a'||s.type==='c' ? s.pool : s.type;
  if (itemCache[key]) return itemCache[key];
  const out = [], i = il => IL.indexOf(il);
  const add = (fam,name,il,lines,tier,opt={}) => {
    const n=i(il), it={ id:fam+'|'+il, name, de:deName(s.type==='w'?clsOf(cls)[3]:s.pool,fam), fam, il, grade:il>=110?5:4, lines, sock:il>=110?5:4, fuse:il!==98, tier, main:{}, enhMax:il>=110?20:15, enh:{}, ampMax:il<78?3:5, amp:{} };
    if (s.type==='w') { const w=WEAPON[clsOf(cls)[3]]; it.main={WeaponMin:w[0][n],WeaponMax:w[1][n],WeaponAccuracy:w[2],Critical:w[3],...(w[6]?{Block:w[6]}:{})}; it.enh={WeaponMin:ENH.wAtk[n],WeaponMax:ENH.wAtk[n]}; it.amp={WeaponFixingDamage:AMP.wAtk[n],AmplifyAllDamage:it.ampMax*100}; }
    if (s.type==='g') { it.main={WeaponFixingDamage:GUARD_ATK[n],WeaponAccuracy:50,Critical:50}; it.enh={WeaponFixingDamage:ENH.wAtk[n]}; it.amp={WeaponFixingDamage:AMP.wAtk[n],AmplifyAllDamage:it.ampMax*100}; }
    if (s.type==='a') { const a=ARMOR[s.pool]; it.main={ArmorDefense:a[0][n],HPMax:a[1][n]}; it.enh={ArmorDefense:ENH.aDef[n],HPMax:ENH.aHp[n]}; it.amp={ArmorDefense:AMP.a[n],HPMax:AMP.a[n],DecreaseDamage:it.ampMax*50,MaxHPRatio:it.ampMax*50}; }
    if (s.type==='c') { const a=ACC[s.pool]; it.main={WeaponFixingDamage:a[0][n],ArmorDefense:a[1][n]}; it.enh={WeaponFixingDamage:ENH.cAtk[n],ArmorDefense:ENH.cDef[n]}; it.amp={WeaponFixingDamage:AMP.cAtk[n],ArmorDefense:AMP.cDef[n],AmplifyAllDamage:it.ampMax*50}; }
    out.push(Object.assign(it,opt));
  };
  if ('wgac'.includes(s.type)) {
    const w = s.type==='w' ? WEAPON[clsOf(cls)[3]] : null;
    const noun = w ? w[4] : s.type==='g' ? 'Guard' : s.type==='a' ? ARMOR[s.pool][2] : ACC[s.pool][2];
    const L = (il,dl) => { const weapon=s.type==='w'; return il>=118 ? (weapon?5:6) : il===110 ? (weapon?4:5)+(dl?1:0) : dl ? 5 : 4; };
    for (const [il,a,b] of DL) for (const p of [a,b]) add(p+' Dragon Lord', `${p} Dragon Lord ${noun}`, il, L(il,1), dlTier[il]);
    add('Ancient Spirit','Ancient Spirit '+noun,110,L(110),6);
    if (w) { const F=['Ludra','Bakarma','Abyssal','Kromede','Soaring Daeva','Aulamus','Leaping Daeva'], V=[[102,3,5],[98,4,5],[86,4,4],[86,3,4],[86,3,4],[70,4,2],[70,4,2]];
      F.forEach((f,k)=>add(f,w[5][k],V[k][0],V[k][1],V[k][2])); }
    else if (s.type==='g') [['Ludra',"Ludra's Heart",102,5],['Durvati','Durvati Guard',98,5],['Abyssal','Abyssal Guard',86,4],['Nahma','Heart of Nahma',86,4],['Nuakum','Nuakum Guard',86,4],['Soaring Daeva','Soaring Daeva Guard',86,4],['Leaping Daeva','Leaping Daeva Guard',70,2],['Vakron','Vakron Guard',70,2]].forEach(([f,n,il,t])=>add(f,n,il,4,t));
    else if (s.type==='a') { [['Durvati',98,5],['Abyssal',86,4],['Nahma',86,4,'Guardian Lord Nahma'],['Nuakum',86,4],['Soaring Daeva',86,4],['Argo',70,2],['Gartua',70,2],['Leaping Daeva',70,2],['Vakron',70,2]].forEach(([f,il,t,n])=>add(f,`${n||f} ${noun}`,il,4,t));
      if (s.pool==='Torso') add('Kaira','Kaira Breastplate',62,4,1,{ampMax:1,amp:{ArmorDefense:18,HPMax:18,DecreaseDamage:50,MaxHPRatio:50}}); }
    else [['Bakarma',98,5,'Afflicted Bakarma'],['Abyssal',86,4],['Kromede',86,4,'Enraged Kromede'],['Nahma',86,4,'Guardian Lord Nahma'],['Soaring Daeva',86,4],['Argo',70,2],['Aulamus',70,2],['Gartua',70,2],['Leaping Daeva',70,2]].forEach(([f,il,t,n])=>add(f,`${n||f} ${noun}`,il,4,t));
    out.sort((a,b)=>b.il-a.il);
  }
  const base = (id,name,il,o) => out.push({id,name,de:name,il,grade:4,lines:0,sock:0,fuse:false,tier:0,ampMax:0,amp:{},enhMax:10,...o});
  if (s.type==='b') [["Ludra's Bracelet",86,111,265,72,184,5,30,62,7,15],['Abyssal Bracelet',70,90,216,59,149,3,15,30,5,10],["Soaring Daeva's Bracelet",60,77,184,50,128,1,5,9,3,6]].forEach(([n,il,at,df,ea,ed,am,aa,ad,lo,hi])=>
    out.push({id:n+'|'+il,name:n,de:{86:'Ludras Armband',70:'Armband des Abgrunds',60:'Armband des Aufstiegsdaeva'}[il],il,grade:4,lines:4,sock:4,fuse:true,main:{WeaponFixingDamage:at,ArmorDefense:df},enhMax:15,enh:{WeaponFixingDamage:ea,ArmorDefense:ed},ampMax:am,amp:{WeaponFixingDamage:aa,ArmorDefense:ad,DecreaseDamage:am*50,MaxHPRatio:am*50},deity:[lo,hi]}));
  if (s.type==='belt') { base('Noble Belt|65','Noble Belt',65,{de:'Edler Gürtel',main:{HpPotionRate:3000,Restoration:500,HPMax:1100,ArmorDefense:500},enh:{HPMax:500,ArmorDefense:300}}); base('Fighting Spirit Belt|65','Fighting Spirit Belt (PvP)',65,{de:'Gürtel des Kampfgeists (PvP)',main:{HpPotionRate:3000,HPMax:1100,PvPDamageDefense:1000,PvPDecreaseDamage:100},enh:{HPMax:500,PvPDamageDefense:500,PvPDecreaseDamage:400}}); }
  if (s.type==='amulet') { base('Revelation Amulet|65','Revelation Amulet',65,{de:'Offenbarungsamulett',main:{AmplifyWeaponDamage:1000,Perfect:500,DefensePierce:700,SealStoneAddDamage:40},enh:{DefensePierce:300,SealStoneAddDamage:30}}); base('Fierce Battle Amulet|65','Fierce Battle Amulet (PvP)',65,{de:'Schlachtamulett (PvP)',main:{PvPAmplifyDamage:2000,Perfect:500,DefensePierce:700,SealStoneAddDamage:40},enh:{DefensePierce:300,SealStoneAddDamage:30}}); }
  if (s.type==='rune') for (const [n,p,de] of [['Clash Rune','PvE','Rune des Zusammenstoßes'],['Devotion Rune','PvP','Rune der Hingabe']]) base(n+'|40',`${n} (${p})`,40,{de:`${de} (${p})`,main:{[p+'DecreaseDamage']:50,[p+'AmplifyDamage']:50,DefensePierce:100,CombatSpeed:100,AdditionalHitRate:100},
    enh:{[p+'DecreaseDamage']:[50,100,150,200,250,300,350,400,450,500],[p+'AmplifyDamage']:[0,0,50,100,150,200,250,300,400,500],DefensePierce:[0,0,0,0,50,100,150,200,300,400],CombatSpeed:[0,0,0,0,0,0,100,200,300,400],AdditionalHitRate:[0,0,0,0,0,0,0,0,200,400]}});
  return itemCache[key]=out;
}
// Importierte Teile, die nicht in den Listen stehen: '~'+JSON [Name, deutscher Name, Itemlevel, Grad, Linien, Steine, Werte samt Verstärkung]
const customCache = {};
function customItem(id) {
  if (customCache[id]!==undefined) return customCache[id];
  let r=null; try { const a=JSON.parse(id.slice(1)), n=(v,hi)=>Math.min(hi,Math.max(0,Math.round(+v)||0)), main={};
    for (const k in a[6]) if (k==='WeaponMin'||k==='WeaponMax'||Object.prototype.hasOwnProperty.call(STAT,k)) main[k]=n(a[6][k],1e5);
    r={id,name:String(a[0]).slice(0,80),de:String(a[1]).slice(0,80),fam:'~',il:n(a[2],200),grade:n(a[3],5),lines:n(a[4],7),sock:n(a[5],5),fuse:false,tier:0,main,enhMax:20,enh:{},ampMax:0,amp:{},custom:true}; } catch {}
  return customCache[id]=r;
}
const findItem = (slotId,id,cls) => id[0]==='~' ? customItem(id) : items(slotId,cls).find(i=>i.id===id);

// ---- Seelenbindung: Spanne [min,max] je Linie ----
const poolCache = {};
function pool(slotId, it) {
  const s = SLOT[slotId];
  if (it.custom) return poolCache.custom ??= Object.fromEntries(Object.keys(STAT).filter(k=>k!=='SKILL').map(k=>[k,[1,40000]]));
  if (it.deity) return Object.fromEntries(['Justice','Freedom','Illusion','Life','Destruction','Death','Wisdom','Destiny'].map(d=>[d,it.deity]));
  if (!s.pool || !it.lines) return {};
  const key = s.pool+it.tier;
  if (poolCache[key]) return poolCache[key];
  const o = {};
  for (const r of POOL[s.pool].split(' ')) { const [st,k,h,e]=r.split(':'); const min = it.tier<6 ? Math.floor(k*TIER[it.tier]+1e-7) : it.tier===6 ? +h : +e; o[st]=[min, POOLX[`${s.pool}.${st}.${it.tier}`] ?? Math.floor(1.15*min+7.5)]; if (st==='FPMax') o[st]=o[st].map(x=>Math.floor(x/100)); }
  return poolCache[key]=o;
}

// ---- CP je Linie (aus dem Sheet, zwischen den Stufen interpoliert) ----
function lineCP(slotId, it, stat, val, enh) {
  const p = SHEET[SLOT[slotId].pool], row = p && p[stat]; if (!row) return null;
  const full = it.enhMax ? enh/it.enhMax : 1, q = row[0]/row[1], f = q+(1-q)*full;
  if (stat==='SKILL') return row[1];
  const anchor = [[86,4,row[1]],[98,5,row[2]],[110,6,row[3]],[126,7,row[4]]].map(([il,t,cp])=>[il, cp/pool(slotId,{tier:t,lines:1})[stat][1]]);
  let k = anchor[0][1];
  for (let i=0;i<3;i++) if (it.il>=anchor[i][0]) { const a=anchor[i], b=anchor[i+1]; k = a[1]+(b[1]-a[1])*Math.min(1,(it.il-a[0])/(b[0]-a[0])); }
  return k*val*f;
}

const arcStep = set => ARC_SETS[set][4];
// Quellen für freie Zusatzwerte: gespeichert wird der deutsche Name, angezeigt die gewählte Sprache
const SRC = {'Ausprobiert':'Tried out',Titel:'Titles','Flügel':'Wings',Begleiter:'Pets',Spezieskenntnis:'Genus Insight',Monolith:'Monolith',Schrank:'Closet','Essen und Schriftrollen':'Food and scrolls','Passive und Stigma':'Passives and stigmas','Gruppen-Buff':'Group buff',Sonstiges:'Other'};
const srcName = s => TR(s,SRC[s]||s);

// ---- Daevanion-Brett: S.dn[Brett] = Nummern der gesetzten Knoten, S.dae[Brett] = daraus berechnete Werte ----
const nodesOf = (S,b) => boardNodes(S.cls,DAE_BOARDS.indexOf(b));
const allNodes = (S,b) => nodesOf(S,b).flatMap((n,i)=>n.start?[]:[i]);
function setBoard(S, b, ids) { const N=nodesOf(S,b), o={}; for (const i of ids) for (const [k,v] of N[i].fx) o[k]=(o[k]||0)+v;
  if (ids.length) { S.dn[b]=ids; S.dae[b]=o; } else { delete S.dn[b]; delete S.dae[b]; } }
function reach(N, open) { const seen=new Set(N.flatMap((n,i)=>n.start?[i]:[])), q=[...seen]; while (q.length) for (const j of N[q.pop()].nb) if (open.has(j)&&!seen.has(j)) { seen.add(j); q.push(j); } return seen; }
const nodeSum = (N,ids) => ids.reduce((a,i)=>a+N[i].p,0), daePts = (S,b) => nodeSum(nodesOf(S,b),S.dn[b]||[]), daeMax = (S,b) => nodeSum(nodesOf(S,b),allNodes(S,b));
// So viele Splitter gibt es heute (Global, Saison 2): die ersten vier Bretter teilen sich einen Topf
const DAE_CAP = {Ariel:180,Azphel:162,Marchutan:90}, DAE_POOL = 416, daeLeft = (S,b) => DAE_CAP[b]?DAE_CAP[b]-daePts(S,b):DAE_POOL-DAE_BOARDS.filter(x=>!DAE_CAP[x]).reduce((a,x)=>a+daePts(S,x),0);
function pathTo(N, open, to, w=i=>N[i].p) { const seen=reach(N,open), D=new Map([...seen].map(i=>[i,0])), from={}, done=new Set(); // billigster Weg von den gesetzten Knoten zum Ziel
  for (;;) { let u=-1, d=Infinity; for (const [i,x] of D) if (!done.has(i)&&x<d) { d=x; u=i; } if (u<0) return []; if (u===to) break; done.add(u); for (const j of N[u].nb) if (!seen.has(j)) { const x=d+w(j); if (!(D.get(j)<=x)) { D.set(j,x); from[j]=u; } } }
  const p=[]; for (let x=to;x!==undefined&&!seen.has(x);x=from[x]) p.push(x); return p; }
function toggleNode(S, b, i) { const N=nodesOf(S,b), open=new Set(S.dn[b]||[]); if (N[i].start) return; if (open.has(i)) { open.delete(i); const r=reach(N,open); for (const x of [...open]) if (!r.has(x)) open.delete(x); } else for (const x of pathTo(N,open,i)) open.add(x); setBoard(S,b,[...open].sort((a,b)=>a-b)); }

// ---- Pets: S.pets[Nummer] = Stufe 1-3. Jedes Pet einer Art gibt dasselbe ----
const PET_FX = {c:[{HPMax:10},{HPMax:20,Critical:1},{HPMax:30,Critical:2,STR:1}],f:[{},{WeaponAccuracy:1},{WeaponAccuracy:2,DEX:1}],n:[{},{CriticalResist:1},{CriticalResist:2,AGI:1}],v:[{},{ArmorEvasion:1},{ArmorEvasion:2,CON:1}],s:[{},{},{}]};
const PET_SOULS = [0,5,30,105];
const petSum = pets => { const o={}; for (const i in pets) { const f=PETS[i]&&pets[i]&&PET_FX[PETS[i].g][pets[i]-1]; for (const k in f) o[k]=(o[k]||0)+f[k]; } return o; };
function setPets(S, pets) { // nach einem Import stecken die Hauptwerte der Pets schon in den angezeigten Punkten
  if (S.who) { const a=petSum(S.pets), b=petSum(pets); for (const k of MAIN) { const d=(b[k]||0)-(a[k]||0); if (d) { S.attr[k]=(S.attr[k]||0)-d; if (!S.attr[k]) delete S.attr[k]; } } } S.pets=pets; }
const PT = {HPMax:.23,Critical:7.5,STR:60,WeaponAccuracy:6.4,AGI:9,ArmorEvasion:0,CriticalResist:0,DEX:0,CON:3.5}, ptCP = k => PT[k]||0; // grobe Kampfkraft je Punkt
const petCP = (g,lv) => lv ? Object.entries(PET_FX[g][lv-1]).reduce((a,[k,v])=>a+v*ptCP(k),0) : 0;

// ---- Flügel und Titel: S.wi = {Nummer: Stufe}, S.we = angelegt, S.ti = {Nummer: 1} ----
const wingOwn = (i,lv) => WINGS[i].ow.map(([k,v,g])=>[k,g?Math.round(v*lv/10):v]);
const titleSum = S => { const o={}; for (const i in S.ti) for (const [k,v] of TITLES[i].fx) o[k]=(o[k]||0)+v; return Object.entries(o); };

// ---- Kampfkraft: NC veröffentlicht keine Formel. Gewichte je Stat aus Community-Messungen (Soulbind Stat Scaling, Aida, atreia.app),
// geprüft an zwei Charakteren mit vollständigen Spielwerten (Abweichung +0,3 % und -2 %) ----
const CPW = {CombatSpeed:1,AmplifyAllDamage:.66,PvEAmplifyDamage:.61,BossNpcAmplifyDamage:.61,AmplifyWeaponDamage:.625,HardHit:1.02,AdditionalHitRate:.272,AmplifyCriticalDamage:.301,Perfect:.2,DecreaseDamage:.354,DecreaseWeaponDamage:.346,DecreaseCriticalDamage:.163}; // im Verhältnis zu 1 % Kampftempo
const CPF = {CriticalAddDamage:5.4,PvEAddDamage:30,BossNpcAddDamage:30,PvEAccuracy:6,DefensePierce:1,BackAttackDamage:5,FrontAttackDamage:5,SealStoneAddDamage:6,BlockPierce:.5,IronWall:.51,MoveSpeed:2.98,CoolTimeDecrease:3,HardHitResist:.89,AmplifyHpHealGet:.314,HpHealRate:2,SKILL:40}; // feste Werte je Punkt, bei Prozent je 0,01 %
const CPT = .00165; // 1 % Kampftempo bringt 0,165 % der Kampfkraft (330 bei 200.000)
let cpRef = 0; // Kampfkraft, an der sich die Prozentwerte bemessen: die echte oder, ohne Charakter, die geschätzte
function cpParts(t) { const g=k=>t[k]||0, r=(k,...a)=>a.reduce((s,x)=>s+g(x),0)*(1+g(k)/10000), A=(g('WeaponMin')+g('WeaponMax'))/2+g('WeaponFixingDamage')+g('FixingDamage');
  let c=24.5*A*(1+g('DamageRatio')/10000)+5.7*r('AccuracyRatio','Accuracy','WeaponAccuracy')+6.9*r('CriticalRatio','Critical')+r('DefenseRatio','Defense','ArmorDefense')+.2*r('MaxHPRatio','HPMax'), x=0;
  for (const k in CPF) c+=CPF[k]*g(k); for (const k in CPW) x+=CPW[k]*g(k)/100; return [c,x*CPT]; }
const cpScore = t => { const [c,x]=cpParts(t); return c+x*cpRef; };
function cpS(S) { const t=totals(S); let n=0; for (const b in S.dn) { const N=nodesOf(S,b); for (const i of S.dn[b]) if (N[i].sk>=0) n++; } for (const j in S.up||{}) if (+j>=0) n+=S.up[j];
  if (n) t.SKILL=(t.SKILL||0)+n; if (S.who&&S.who.cp) cpRef=S.who.cp; else { const [c,x]=cpParts(t); cpRef=c/(1-Math.min(.6,x)); } return cpScore(t); }
const estCP = S => S.who&&S.who.cp ? Math.round(S.who.cp+cpS(S)-S.who.b) : 0; // geladener Wert plus alles, was sich seitdem geändert hat

// ---- Summen ----
function totals(S, opt={}) {
  const t = {}, src = opt.src ? {} : null;
  const add = (k,v,label) => { if (!v) return; t[k]=(t[k]||0)+v; if (src) (src[k]??=[]).push([label,v]); };
  const c = clsOf(S.cls);
  add('FixingDamage',61,'Level 45'); add('Defense',450,'Level 45'); add('HPMax',c[4],'Level 45'); add('MPMax',1500,TR('Level 45 (geschätzt)','Level 45 (estimate)'));
  for (const s of SLOTS) {
    const g = S.gear[s.id]; if (!g || !g.on || opt.without===s.id) continue;
    const it = findItem(s.id,g.item,S.cls); if (!it) continue;
    const L = TR(s.de,s.en);
    for (const k in it.main) add(k,it.main[k],L);
    if (g.enh) for (const k in it.enh) { const e=it.enh[k]; add(k, Array.isArray(e)?e[g.enh-1]:rule(e,it.enhMax,g.enh), L+' +'+g.enh); }
    if (g.amp && it.ampMax) for (const k in it.amp) add(k, rule(it.amp[k],it.ampMax,g.amp), L+TR(' Zenit-Verstärkung',' Amplified'));
    const n = it.lines+(g.fuse&&it.fuse?1:0);
    for (let i=0;i<n;i++) { const l=g.lines[i]; if (l && !(opt.skip && opt.skip[0]===s.id && opt.skip[1]===i)) add(l[0],l[1],L+TR(' (Seelenbindung)',' (Soul Binding)')); }
    for (let i=0;i<it.sock;i++) { const m=g.ms[i]; if (m) add(m[0],MS[m[0]][m[1]][m[2]],L+TR(' (Stein)',' (stone)')); }
  }
  for (const id of S.pan) { const p=PAN.find(x=>x.id===id); if (p) for (const k in p.v) add(k,p.v[k],'Pantheon'); }
  const cnt = {};
  S.arc.forEach((a,i)=>{ if (!a||!ARC_DEITY[i][a.set]) return; cnt[a.set]=(cnt[a.set]||0)+1; const d=ARC_DEITY[i][a.set].split(','); for (const k of d) add(k,(ARC_GRADE[a.grade][1]+arcStep(a.set)*a.enh)/d.length,TR('Arkana','Arcana')); });
  for (const set in cnt) for (const [n,,,v,cond] of ARC_BONUS[set]) if (cnt[set]>=n && (!cond||S.arcCond)) for (const k in v) add(k,v[k],TR('Arkana-Set '+ARC_SETS[set][3],'Arcana set '+ARC_SETS[set][1]));
  for (const b in S.dae) for (const k in S.dae[b]) add(k,S.dae[b][k],'Daevanion '+b);
  { const p=petSum(S.pets); for (const k in p) add(k,p[k],'Pets'); }
  for (const [k,v] of titleSum(S)) add(k,v,TR('Titelsammlung','Title collection'));
  { const w=WINGS[S.we]; if (w) for (const [k,v] of w.eq) add(k,v,TR('Angelegte Flügel','Equipped wings')); for (const i in S.wi) for (const [k,v] of wingOwn(i,S.wi[i])) add(k,v,TR('Flügelsammlung','Wing collection')); }
  for (const f in S.ge) for (const x of S.ge[f]) if (x&&x[0][0]!=='~') add(x[0],x[1],'Genus Insight');
  for (const k in S.rest) add(k,S.rest[k],TR('Schrank, Monolith, Passive, Buffs (aus dem Spiel)','Closet, Monolith, passives, buffs (from the game)'));
  for (const k in S.attr) add(k,S.attr[k],TR('Zusatzpunkte','Extra points'));
  for (const e of S.extra) add(e[1],e[2],srcName(e[0]));
  if (S.shard) { add('AmplifySealStone',S.shard*500,TR('Siegelstein','Power Shard')); add('SealStoneAddDamage',S.shard*10,TR('Siegelstein','Power Shard')); }
  for (const [k,v] of opt.add||[]) add(k,v,'Test');
  for (const d of DEITY) if (t[d]>DEITY_CAP) t[d]=DEITY_CAP;
  for (const k in CONV) if (t[k]) for (const to of CONV[k]) add(to,t[k]*10,STAT[k][LANG==='en'?1:0]);
  for (const k in CAPS) if (t[k]>CAPS[k]) t[k]=CAPS[k];
  ctxTo(t,dpsCtx(S)); // was die Fertigkeiten zum Schaden beitragen, für index(). Die Kampfkraft rechnet damit nicht
  return src ? {t,src} : t;
}
// Anzeigewerte wie im Fenster "Werte": (Punkte + Mittel der Waffe) x (1 + Prozent)
function finals(t) {
  const g=k=>t[k]||0, f=(flat,ratio,w=0,ceil)=>Math[ceil?'ceil':'floor']((2*flat+w)*(10000+g(ratio))/20000);
  return { atk:f(g('WeaponFixingDamage')+g('FixingDamage'),'DamageRatio',g('WeaponMin')+g('WeaponMax')), def:f(g('ArmorDefense')+g('Defense'),'DefenseRatio'),
    acc:f(g('WeaponAccuracy')+g('Accuracy'),'AccuracyRatio'), eva:f(g('ArmorEvasion')+g('Evasion'),'EvasionRatio'), crit:f(g('Critical'),'CriticalRatio'), cres:f(g('CriticalResist'),'CriticalResistRatio'),
    hp:f(g('HPMax'),'MaxHPRatio',0,1), mp:f(g('MPMax'),'MaxMPRatio',0,1), block:f(g('Block'),'BlockRatio'), cs:g('CombatSpeed'), ms:g('MoveSpeed') };
}
// Schadensindex nach der auf Global gemessenen Formel (aion2maps.com, 24.12.2026), für eine durchschnittliche Fertigkeit
// Was Bosse abziehen: [deutsch, englisch, Schadensresistenz, Resistenz gegen Krit-Schaden, gegen Wucht, Kritischer Treffer für 50 %, Verteidigung]. Messwerte aus Global, Dezember 2026 (aion2maps.com)
const BOSSES = {nn:['Saison 2','Season 2',.74,.05,.05,1460,16700],nh:['Saison 2, Schwer','Season 2, Hard',.96,.075,.07,1615,19900],st:['Versunkener Lebenstempel, Stufe 3','Submerged Life Temple, Stage 3',.97,.07,.07,1640,21400],lu:['Ludra','Ludra',.78,.1,.1,1800,13000],ol:['ältere Dungeons, Schwer','older dungeons, Hard',.62,.05,.05,1555,9500]};
const critSide = (t,T) => T.pos==='back'?t.BackAttackCritical||0:T.pos==='front'?t.FrontAttackCritical||0:0; // zählt nur bei Treffern von dieser Seite
const critAt = (crit,T) => { const n=T.mode==='boss'&&foeOf(T)[5]; return n?Math.round(Math.max(0,Math.min(50,50-(n-crit)/10))):null; }; // 100 Punkte sind 10 %
const foeOf = T => T.mode==='boss'?BOSSES[T.b]||BOSSES.nn:T.mode==='mob'?['','',.1,0,0,0,1800]:['','',0,0,0,0,0];
const SKILL_X = 3, SKILL_FLAT = 1300; // Ohne Klassendaten: dreifacher Anteil am Angriff, dazu ein fester Teil (umgerechnet 1.300 Angriff). Bedingte Werte und Verteidigung kommen erst nach dem Anteil dazu
const extraHits = m => { const a=Math.min(1,.2+m), b=Math.min(1,.5+m); return a*(1+b*(1+b*(1+b))); }; // erster Zusatztreffer 20 % + Wert, jeder weitere 50 % + Wert, höchstens vier
const cdrOf = t => Math.min(.6,((t.CoolTimeDecrease||0)+(t.$q&&t.$q.CoolTimeDecrease||0))/10000);
const withP = (t,k) => (t[k]||0)+(t.$p?(t.$p[k]||0)+(t.$q[k]?t.$q[k]/(1-cdrOf(t)):0):0); // Wert samt Passiven und eigenen Buffs im Schnitt. Weniger Abklingzeit heißt, die Buffs laufen öfter
const critOf = t => Math.floor(2*withP(t,'Critical')*(10000+withP(t,'CriticalRatio'))/20000), accOf = t => Math.floor((2*withP(t,'Accuracy')+(t.WeaponAccuracy||0)*2)*(10000+withP(t,'AccuracyRatio'))/20000)+(t.PvEAccuracy||0)+(t.BlockPierce||0);
// Schadensindex: eine Rechnung für alles. Anteile von vorne und hinten wie bei der Klasse üblich, Krit-Chance und Paraden aus den echten Werten, Tempo und Abklingzeit, Buffs der Gruppe
// tgt.need: eigene Grenzen [Krit, Präzision] (Genus plant für schwere Bosse). parts: Liste für die Erklärung [Grundschaden, Schadensverstärkung, Krit, Wucht, Lage und Paraden, Tempo]
function index(t, tgt, parts) {
  const g=k=>withP(t,k), p=k=>g(k)/10000, pvp=tgt.mode==='pvp', boss=tgt.mode==='boss', cls=tgt.cls||t.$c, G=GEN_PROF[cls]||[0,0,0,0,1], F=foeOf(tgt), [nC,nA]=tgt.need||[F[5],boss?GEN_ACC[tgt.b]||1100:0];
  const lo=g('WeaponMin'), hi=g('WeaponMax'), avg=(lo+hi)/2, wf=g('WeaponFixingDamage'), W=1+p('AmplifyWeaponDamage'), R=1+p('DamageRatio'), pf=Math.min(1,p('Perfect'));
  let A = ((avg+(hi-avg)*pf+wf)*W+g('FixingDamage'))*R + .1*pf*(hi+wf)*W + .1*extraHits(p('AdditionalHitRate'))*(avg+wf)*R; // Perfektion: Höchstwert der Waffe und 10 % obendrauf. Mehrfachtreffer: je Zusatztreffer 10 %
  A += (pvp ? g('PvPAddDamage') : g('PvEAddDamage')+(boss?g('BossNpcAddDamage')+g('SealStoneAddDamage'):0)) - .1*Math.max(0,F[6]-g('DefensePierce'))/SKILL_X;
  const D = Math.max(.2,1+p('AmplifyAllDamage')+(pvp?p('PvPAmplifyDamage'):p('PvEAmplifyDamage')+(boss?p('BossNpcAmplifyDamage')+p('AmplifySealStone')+(tgt.grp===0?0:DPS_GRP):0))-F[2]); // ein Topf, der Boss zieht seine Resistenz davon ab
  const cd=Math.max(0,(pvp?.25:.5)+p('AmplifyCriticalDamage')-F[3]), H=1+Math.max(0,p('HardHit')-F[4])*(pvp?.5:1); // gegen Spieler zählt Krit ab 1,25×, Wucht 1,5×
  const cs=p('CombatSpeed'), sh=t.$cd||0, V=(1-sh)*(1+cs)+sh*(1+cs/2)/(1-.7*cdrOf(t)); // Füller folgen dem Tempo, Fertigkeiten mit Abklingzeit zur Hälfte dem Tempo und zu 70 % der Abklingzeit, weil man sie nie genau auf die Sekunde drückt
  const crit=boss?critOf(t):0, miss=boss?Math.min(.8,Math.max(0,nA-accOf(t))*.000667)*.5:0, mix=tgt.pos==='back'?[0,1]:tgt.pos==='front'?[1,0]:[G[0],G[1]];
  const sm=t.$m||1, sf=t.$f||SKILL_FLAT; // Anteil am Angriff und fester Schaden aus Stufen und Spezialitäten
  let s=0, a=0, c=0;
  for (let i=0;i<3;i++) { const w=i<2?mix[i]:1-mix[0]-mix[1]; if (w<=1e-9) continue; const fr=i===0, bk=i===1, ch=boss?Math.max(0,Math.min(50,50-(nC-crit-(fr?g('FrontAttackCritical'):bk?g('BackAttackCritical'):0))/10)):tgt.crit, cc=(G[4]*ch+(1-G[4])*50)/100;
    const C=1+cc*cd, X=sf+sm*(A+(cc*g('CriticalAddDamage')*(1+cd)/C+(fr?g('FrontAttackDamage'):bk?g('BackAttackDamage'):0))/SKILL_X); s+=w*X*C*(1+(fr?p('AmplifyFrontAttack'):bk?p('AmplifyBackAttack'):0))*(bk?1:1-miss); a+=w*X; c+=w*C; }
  if (parts) parts.push(a,D,c,H,s/(a*c),V);
  return s*D*H*V;
}
const gearCP = S => Math.round(cpScore(totals(S))-cpScore(totals({...S,gear:Object.fromEntries(Object.entries(S.gear).map(([k,g])=>[k,{...g,lines:[]}]))}))); // Anteil der Seelenbindung
function avgIL(S) { const on=SLOTS.filter(s=>'wgac'.includes(s.type)&&S.gear[s.id]&&S.gear[s.id].on); return on.length?on.reduce((a,s)=>a+findItem(s.id,S.gear[s.id].item,S.cls).il,0)/on.length:0; }

// ---- Was für die Klasse zählt ----
const klBase = id => id.replace(/\d$/,''), klPvp = S => S.target.mode==='pvp'?1:0, skPas = x => /Passive|SO_SKILL_038/.test(x[2]);
// Fertigkeitsstufen: Skillpunkte (S.spk) + Ausrüstung + Daevanion + Arkana-Karten (S.ask: je Karte [[Nummer, Stufen], ...])
function skCount(S, cards=true) { const m={}, add=(j,n)=>{ m[j]=(m[j]||0)+n; }; for (const s of SLOTS) { const g=S.gear[s.id]; if (g&&g.on) g.lines.forEach(l=>{ if (l&&l[0]==='SKILL'&&l[2]>=0) add(l[2],1); }); }
  for (const b of DAE_BOARDS) { const N=S.dn[b]&&nodesOf(S,b); for (const i of S.dn[b]||[]) if (N[i]&&N[i].sk>=0) add(N[i].sk,1); } if (cards&&S.ask) for (const i in S.ask) if (S.arc[i]) for (const [j,n] of S.ask[i]) add(j,n); return m; }
// Aus den geladenen Gesamtstufen ausrechnen, was davon Skillpunkte sind
function skInit(S) { const w=S.who; if (!w||!w.sk||!w.sk.length) return S; const L=DB_SK[S.cls], no=n=>L.findIndex(x=>x[0]===n), c=w.sb||{}, card={}; S.ask={}; for (const i in w.ak||{}) { S.ask[i]=w.ak[i].map(([n,v])=>[no(n),v]).filter(x=>x[0]>=0&&x[1]>0); for (const [j,v] of S.ask[i]) card[j]=(card[j]||0)+v; }
  S.spk={}; for (const [n,lv] of w.sk) { const j=no(n); if (j>=0) S.spk[j]=Math.max(0,lv-(c[j]||0)-(card[j]||0)); } return S; }
function skLevel(S, j, cnt) { return S.spk&&S.spk[j]!=null?Math.max(0,S.spk[j]+((cnt||skCount(S))[j]||0)+(S.up&&S.up[j]||0)):null; }
const arcTakes = (S,i,j) => { const x=DB_SK[S.cls][j], A=ARC_SK[S.cls], pas=skPas(x); return i===1||i===5||(pas?i===0?A[0].includes(x[0]):i===3&&!A[0].includes(x[0]):i===2?A[1].includes(x[0]):i===4&&A[2].includes(x[0])); };
const arcUsed = (S,i) => ((S.ask||{})[i]||[]).reduce((a,x)=>a+x[1],0), arcMax = (S,i) => S.arc[i]?+S.arc[i].grade+S.arc[i].enh:0; // gewöhnlich eine, selten zwei, episch drei, einzigartig vier Fertigkeiten, dazu eine Stufe je Verstärkung
const skTarget = (S,j) => { const k=GUIDE[S.cls].sk[DB_SK[S.cls][j][0]]; return k?k[klPvp(S)]:0; };
const skShare = (S,j) => { const k=KL_SK[S.cls][DB_SK[S.cls][j][0]]; return k?k[klPvp(S)]:0; };
// Welche Spezialität kommt beim Erreichen von Stufe b dazu? Plätze gibt es ab 8, 12 und 20
function skGain(S, j, b) { const k=GUIDE[S.cls].sk[DB_SK[S.cls][j][0]]; if (!k||![8,12,16,20].includes(b)) return []; const L=klPvp(S)&&k[3].length?k[3]:k[2], at=v=>L.filter(i=>k[5][i]&&k[5][i][0]<=v).slice(0,v>=20?3:v>=12?2:v>=8?1:0), old=at(b-1); return at(b).filter(i=>!old.includes(i)).map(i=>k[5][i]); }
// Wert einer Fertigkeits-Linie von 0 bis 1. lv: Stufe mit dieser Linie. Aktive zählen bis zur Zielstufe voll, darüber kaum noch. Passive wirken auch über 20 weiter
function klSkill(S, j, lv) { const x=DB_SK[S.cls][j], sh=skShare(S,j)/100; if (skPas(x)) return sh; const t=skTarget(S,j); if (lv==null||!t) return sh; if (lv>t) return sh*(t>=20?.35:.5); const far=(t-lv)*.006; return t>=20?(lv===t?Math.max(sh,.96):Math.max(sh,.83)-far):t>=16?(lv===t?.72:.62-far):.3; }
// Global statt Korea (RiftWave, Top 100 EU, 2.1.2027): Die Krit-Grenze liegt bei 50 statt 80 %, darum tragen Präzision nur 7 bis 27 %, Perfektion kommt nach den besten passiven Fertigkeiten
const KL_GL = {AGI:.3,Perfect:.74}, klStat = (S,id,k) => { const K=KL_LN[S.cls][klBase(id)]; return K&&K[k]?Math.round(K[k]*(KL_GL[k]||1)):0; };
function klVal(S, id, it, P, l, cnt) { if (!l) return 0; if (l[0]!=='SKILL') return P[l[0]]?klStat(S,id,l[0])/100*Math.min(1,l[1]/P[l[0]][1]):0; return l[2]>=0?klSkill(S,l[2],skLevel(S,l[2],cnt)):.1; }
// Alles, was auf diesem Teil gut wäre, das Beste zuerst: {l: Linie, v: Wert, sh: Anteil der Besten, lv: Stufe mit dieser Linie}
function klRank(S, id) { const g=S.gear[id], it=findItem(id,g.item,S.cls), P=pool(id,it), T={...S,gear:{...S.gear,[id]:{...g,lines:[]}}}, cnt=skCount(T), base=klBase(id), R=Object.keys(P).map(k=>({l:[k,P[k][1]],v:klStat(S,id,k)/100,sh:klStat(S,id,k)})).filter(x=>x.v>0);
  if (skillSlot(id)) DB_SK[S.cls].forEach((x,j)=>{ if (skPas(x)===(base==='ring')) return; const lv=skLevel(T,j,cnt), up=lv==null?null:lv+1, v=klSkill(S,j,up); if (v>.05) R.push({l:['SKILL',1,j],v,sh:skShare(S,j),lv:up}); });
  return R.sort((a,b)=>b.v-a.v||b.sh-a.sh); }
function klIdeal(S, id) { const g=S.gear[id], it=findItem(id,g.item,S.cls), n=it.lines+(g.fuse&&it.fuse?1:0), L=klRank(S,id).slice(0,n).map(x=>x.l), P=pool(id,it); for (const k of Object.keys(P)) { if (L.length>=n) break; if (!L.some(l=>l[0]===k)) L.push([k,P[k][1]]); } return L; }
// Linien einordnen wie lineStates, nur nach Klasse
function klStates(S, id) { const g=S.gear[id], it=findItem(id,g.item,S.cls), P=pool(id,it), n=it.lines+(g.fuse&&it.fuse?1:0), L=Array.from({length:n},(_,i)=>g.lines[i]||null), R=klRank(S,id), same=(a,b)=>a[0]===b[0]&&(a[0]!=='SKILL'||a[2]===b[2]), full=l=>!P[l[0]]||l[1]>=P[l[0]][1]*.95, of=l=>R.find(x=>same(x.l,l)), out=Array(n).fill(null);
  const ideal=R.slice(0,n), cut=ideal.length?ideal[ideal.length-1].v:0, used=new Set(), loose=[];
  L.forEach((l,i)=>{ const r=l&&of(l); if (r&&!used.has(r)&&(ideal.includes(r)||r.v>=cut*.9)) { used.add(r); out[i]={st:full(l)?'ok':'mid'}; } else loose.push(i); });
  loose.sort((a,b)=>klVal(S,id,it,P,L[a])-klVal(S,id,it,P,L[b])); const rest=ideal.filter(r=>!used.has(r));
  for (const i of loose) { const r=rest.shift(); const good=L[i]&&klVal(S,id,it,P,L[i])>=.6; out[i]=r?good?{st:'mid',nx:r.l,lv:r.lv}:{st:L[i]?'bad':'',to:r.l,lv:r.lv}:{st:L[i]?'mid':''}; }
  return out; }

// ---- Automatische Linien ----
// Wo eine Fertigkeits-Linie hingehört (Kanon's Aion 2 Bible): Waffe und Schützer leben von Schadenswerten, bei Rüstung und Schmuck füllen Fertigkeiten die Plätze, auf denen kein Schadenswert mehr möglich ist
const skillSlot = id => { const p=SLOT[id].pool; return !!(SHEET[p]&&SHEET[p].SKILL)&&p!=='MainHand'&&p!=='SubHand'; };
function bestLines(S, slotId, by) { // by: 'dmg' | 'cp' | 'cls'
  if (by==='cls') return klIdeal(S,slotId);
  const g=S.gear[slotId], it=findItem(slotId,g.item,S.cls), P=pool(slotId,it), n=it.lines+(g.fuse&&it.fuse?1:0);
  const tmp={...S,gear:{...S.gear,[slotId]:{...g,on:true,lines:[]}}}, t0=totals(tmp), c0=cpScore(t0), C={};
  for (const k in P) C[k]=cpScore(totals(tmp,{add:[[k,P[k][1]]]}))-c0;
  const up = Math.max(0,foeOf(S.target)[4]*1e4-(t0.HardHit||0)); // unter dem Wucht-Widerstand des Ziels wäre eine einzelne Linie 0 wert, zusammen mit den anderen Teilen zählt sie voll
  const keys = Object.keys(P).sort((a,b)=>C[b]-C[a]), out=[], val = by==='dmg' ? t=>index(up?{...t,HardHit:(t.HardHit||0)+up}:t,S.target) : cpScore;
  while (out.length<n) { let best=null,bv=val(totals(tmp,{add:out}))*1.00001;
    for (const k of keys) if (!out.some(l=>l[0]===k)) { const v=val(totals(tmp,{add:[...out,[k,P[k][1]]]})); if (v>bv) { bv=v; best=k; } }
    if (!best) break; if (by==='dmg'&&best!=='AdditionalHitRate'&&P.AdditionalHitRate&&!out.some(l=>l[0]==='AdditionalHitRate')) { const v0=val(totals(tmp,{add:out})), vm=val(totals(tmp,{add:[...out,['AdditionalHitRate',P.AdditionalHitRate[1]]]})); if ((vm/v0-1)>=.85*(bv/v0-1)) best='AdditionalHitRate'; } // fast gleichauf: Mehrfachtreffer zuerst, bei Fertigkeiten mit eigenem Mehrfachtreffer-Bonus zählt er mehr
    out.push([best,P[best][1]]); }
  if (by==='dmg'&&skillSlot(slotId)) { const own=g.lines.filter(l=>l&&l[0]==='SKILL'); while (out.length<n) out.push(own.shift()||['SKILL',1]); }
  for (const k of keys) { if (out.length>=n) break; if (!out.some(l=>l[0]===k)) out.push([k,P[k][1]]); }
  return out;
}
const pick = (pairs,rnd=Math.random) => { let r=rnd()*pairs.reduce((a,p)=>a+p[1],0); for (const [k,w] of pairs) if ((r-=w)<=0) return k; return pairs[0][0]; };
function randomLines(S, slotId) { // Chancen aus dem Sheet; nicht gelistete Stats wie Präzision gewichtet, Rest = Fertigkeiten
  const g=S.gear[slotId], it=findItem(slotId,g.item,S.cls), P=pool(slotId,it), sh=SHEET[SLOT[slotId].pool]||{}, n=it.lines+(g.fuse&&it.fuse?1:0), out=[];
  const w = Object.keys(P).map(k=>[k, sh[k]?sh[k][5]:sh.WeaponAccuracy?sh.WeaponAccuracy[5]:1]);
  if (sh.SKILL) w.push(['SKILL',Math.max(5,100-w.reduce((a,x)=>a+x[1],0))]);
  while (out.length<n) { const k=pick(w.filter(([k])=>!out.some(l=>l[0]===k))); out.push([k,k==='SKILL'?1:rollValue(P[k])]); }
  return out;
}
const rollValue = ([lo,hi]) => { const s=pick(Array.from({length:20},(_,i)=>[i,Math.pow(.83,i)])); return Math.round(lo+(hi-lo)*s/19); };

// ---- Zustand ----
const emptyState = cls => ({v:1,cls:cls||'Elementalist',race:'D',gear:{},attr:{},pan:Array(17).fill(null),arc:Array(6).fill(null),arcCond:true,dae:{},dn:{},pets:{},extra:[],ti:{},wi:{},we:-1,ge:{},rest:{},pu:{},shard:0,target:{mode:'boss',pos:'side',crit:50,grp:1}});
const newGear = it => ({on:true,item:it.id,enh:it.enhMax,amp:0,lines:[],fuse:false,ms:[]});
function swapItem(S, id, it) { // anderes Teil in denselben Slot: Steine, Fusion und Roll-Qualität mitnehmen
  const old=S.gear[id], n=newGear(it), P=pool(id,it), o=old&&findItem(id,old.item,S.cls); if (!old) return n;
  const Q=o?pool(id,o):{}; n.fuse=old.fuse&&it.fuse; n.ms=old.ms.slice(0,it.sock); n.enh=o&&old.enh<o.enhMax?Math.min(old.enh,it.enhMax):it.enhMax; n.amp=Math.min(old.amp,it.ampMax);
  n.lines=old.lines.slice(0,it.lines+(n.fuse?1:0)).map(l=>{ if (!l||l[0]==='SKILL') return l; const a=Q[l[0]], b=P[l[0]]; return a&&b?[l[0],Math.round(b[0]+(b[1]-b[0])*(a[1]>a[0]?Math.min(1,Math.max(0,(l[1]-a[0])/(a[1]-a[0]))):1))]:null; });
  return n;
}
function applySet(S, fam, lines) { // Familie|Itemlevel; fehlt sie in einem Slot, das nächstniedrigere Teil
  const il=+fam.split('|')[1];
  for (const s of SLOTS) { const L=items(s.id,S.cls); const it = 'wgac'.includes(s.type) ? L.find(i=>i.id===fam)||L.find(i=>i.il<=il)||L[L.length-1] : L[0]; const old=S.gear[s.id]; S.gear[s.id]={...newGear(it),ms:old?old.ms.slice(0,it.sock):[]}; }
  for (const s of SLOTS) if (S.gear[s.id] && lines) { const it=findItem(s.id,S.gear[s.id].item,S.cls); if (it.lines) S.gear[s.id].lines=bestLines(S,s.id,lines); }
}
function exampleState() {
  const S=emptyState('Elementalist'); applySet(S,'Abyssal|86','dmg');
  S.gear.weapon={...newGear(findItem('weapon','Aulamus|70','Elementalist')),lines:[['CombatSpeed',1125],['STR',29],['AdditionalHitRate',832],['AmplifyWeaponDamage',835]]};
  for (const s of SLOTS) if (s.id!=='weapon') S.gear[s.id].lines.forEach((l,i)=>{ const p=pool(s.id,findItem(s.id,S.gear[s.id].item,S.cls))[l[0]]; if (p) l[1]=Math.round(p[0]+(p[1]-p[0])*[.9,.55,.7,.4][i%4]); });
  return S;
}
// Fremde Daten (Build-Code, Speicher) auf bekannte Werte zurückführen
const skOk = x => Array.isArray(x)&&/^[A-Za-z][\w' :\-]{1,48}$/.test(x[0]);
const genOk = x => Array.isArray(x)&&/^~?\w{2,40}$/.test(x[0])&&(x[0][0]==='~'||x[0]==='WeaponMax'||Object.prototype.hasOwnProperty.call(STAT,x[0]))?[String(x[0]),Math.round(Math.min(1e5,Math.max(0,Number.isFinite(+x[1])?+x[1]:0)))]:null;
const genClean = x => { const g={}; for (const f in GEN) { const a=x&&x[f]; if (Array.isArray(a)&&a.some(Boolean)) g[f]=Array.from({length:9},(_,i)=>genOk(a[i])); } return g; };
function clean(o) {
  if (!o || typeof o!=='object') return null;
  const S=emptyState(CLS.some(c=>c[0]===o.cls)?o.cls:'Elementalist'), num=(v,lo,hi)=>Math.min(hi,Math.max(lo,Number.isFinite(+v)?+v:0)), own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
  S.race = o.race==='L'?'L':'D'; S.arcCond=!!o.arcCond; S.shard=Math.round(num(o.shard,0,2));
  const T=o.target||{}; S.target={mode:['boss','mob','pvp'].includes(T.mode)?T.mode:'boss',pos:['side','back','front'].includes(T.pos)?T.pos:'side',crit:num(T.crit??50,0,50),b:BOSSES[T.b]?T.b:'nn',grp:T.grp===0?0:1};
  for (const s of SLOTS) { const g=o.gear&&o.gear[s.id]; if (!g) continue; const it=findItem(s.id,String(g.item).slice(0,900),S.cls); if (!it) continue; const P=pool(s.id,it);
    S.gear[s.id]={on:!!g.on,item:it.id,enh:Math.round(num(g.enh,0,it.enhMax)),amp:Math.round(num(g.amp,0,it.ampMax)),fuse:!!g.fuse&&it.fuse,
      lines:(Array.isArray(g.lines)?g.lines:[]).slice(0,7).map(l=>!Array.isArray(l)?null:l[0]==='SKILL'?(Number.isInteger(l[2])&&l[2]>=0&&l[2]<DB_SK[S.cls].length?['SKILL',1,l[2]]:['SKILL',1]):own(P,l[0])?[l[0],Math.round(num(l[1],P[l[0]][0],P[l[0]][1]))]:null),
      ...(/^\w{3,80}$/.test(g.ic)?{ic:g.ic}:{}),...(/^\d{5,12}$/.test(g.nid)?{nid:String(g.nid)}:{}),
      ms:(Array.isArray(g.ms)?g.ms:[]).slice(0,it.sock).map(m=>Array.isArray(m)&&own(MS,m[0])&&MS[m[0]][m[1]]&&MS[m[0]][m[1]][m[2]]?[m[0],+m[1],+m[2]]:null)}; }
  for (const k of [...MAIN,...DEITY]) { const v=num(o.attr&&o.attr[k],-2000,2000); if (v) S.attr[k]=v; }
  if (Array.isArray(o.pan)) S.pan=S.pan.map((_,i)=>PAN.some(p=>p.id===o.pan[i]&&p.t===(i?i<5?'S':'F':'L'))?o.pan[i]:null);
  if (Array.isArray(o.arc)) S.arc=S.arc.map((_,i)=>{const a=o.arc[i]; return a&&own(ARC_DEITY[i],a.set)&&own(ARC_GRADE,a.grade)?{set:+a.set,grade:+a.grade,enh:Math.round(num(a.enh,0,ARC_GRADE[a.grade][2]))}:null;});
  const B=S.cls==='Fighter'?DAE.Fighter:DAE.std;
  for (const b of DAE_BOARDS) for (const k in B[b]) { const v=num(o.dae&&o.dae[b]&&o.dae[b][k],0,B[b][k]); if (v) (S.dae[b]??={})[k]=v; }
  for (const b of DAE_BOARDS) { const N=nodesOf(S,b), a=o.dn&&o.dn[b]; if (Array.isArray(a)) setBoard(S,b,[...new Set(a)].filter(i=>N[i]&&!N[i].start).sort((x,y)=>x-y)); else if (S.dae[b]&&Object.keys(B[b]).every(k=>S.dae[b][k]===B[b][k])) S.dn[b]=allNodes(S,b); }
  for (const i in o.pets||{}) if (PETS[i]&&[1,2,3].includes(+o.pets[i])) S.pets[i]=+o.pets[i];
  for (const i in o.ti||{}) if (own(TITLES,i)&&o.ti[i]) S.ti[i]=1;
  for (const i in o.wi||{}) if (own(WINGS,i)) S.wi[i]=0; if (own(WINGS,o.we)) S.we=+o.we;
  S.ge=genClean(o.ge); if (o.gb&&Array.isArray(o.gb.b)) { const a=[0,1,2].includes(o.gb.a)?o.gb.a:0; genPut(S,{a,b:[0,1,2].map(i=>i===a?S.ge:genClean(o.gb.b[i]))}); }
  for (const i in o.pu||{}) if (+i>=0&&+i<17&&!S.pan[i]) S.pu[i]=Math.round(num(o.pu[i],0,1e5));
  for (const f of ['rest']) for (const k in o[f]||{}) if (own(STAT,k)&&k!=='SKILL'||k==='WeaponMin'||k==='WeaponMax') { const v=num(o[f][k],-1e6,1e6); if (v) S[f][k]=v; }
  if (Array.isArray(o.extra)) S.extra=o.extra.slice(0,80).filter(e=>Array.isArray(e)&&own(STAT,e[1])&&e[1]!=='SKILL').map(e=>[String(e[0]).slice(0,40),e[1],num(e[2],-1e6,1e6)]);
  const w=o.who; if (w&&typeof w==='object') S.who={n:String(w.n).slice(0,40),sv:String(w.sv).slice(0,40),cp:Math.round(num(w.cp,0,1e9)),r:String(w.r).slice(0,5),s:Math.round(num(w.s,0,1e6)),id:String(w.id).slice(0,120),g:w.g==='m'?'m':'f',img:/^\d{1,25}$/.test(w.img)?String(w.img):'',...(w.q?{q:Math.round(num(w.q,0,1e14))}:{}),...(w.t?{t:Math.round(num(w.t,0,1e14))}:{}),...(w.sig?{sig:String(w.sig).slice(0,600)}:{}),...(w.sb&&typeof w.sb==='object'?{sb:Object.fromEntries(Object.entries(w.sb).filter(([k])=>/^\d{1,2}$/.test(k)).map(([k,v])=>[k,Math.round(num(v,0,40))]))}:{}),...(w.sg&&typeof w.sg==='object'?{sg:Object.fromEntries(Object.entries(w.sg).filter(([k])=>/^\d{1,2}$/.test(k)).map(([k,v])=>[k,Math.round(num(v,0,40))]))}:{}),...(Array.isArray(w.sk)?{sk:w.sk.slice(0,60).filter(skOk).map(x=>[x[0],Math.round(num(x[1],0,99)),Math.round(num(x[2],0,2))])}:{}),...(w.ak&&typeof w.ak==='object'?{ak:Object.fromEntries([0,1,2,3,4,5].filter(i=>Array.isArray(w.ak[i])).map(i=>[i,w.ak[i].slice(0,6).filter(skOk).map(x=>[x[0],Math.round(num(x[1],0,20))])]))}:{})};
  const sj=j=>/^\d{1,2}$/.test(j)&&+j<DB_SK[S.cls].length; if (o.spk&&typeof o.spk==='object') { S.spk=Object.fromEntries(Object.entries(o.spk).filter(([j])=>sj(j)).map(([j,v])=>[j,Math.round(num(v,0,30))])); S.ask=Object.fromEntries([0,1,2,3,4,5].filter(i=>o.ask&&Array.isArray(o.ask[i])).map(i=>[i,o.ask[i].filter(x=>Array.isArray(x)&&sj(x[0])).slice(0,4).map(x=>[+x[0],Math.round(num(x[1],1,4))])])); } else if (S.who&&S.who.sk) skInit(S);
  { const g=o.stg&&typeof o.stg==='object'&&!Array.isArray(o.stg)?Object.entries(o.stg):S.who&&S.who.sk?S.who.sk.filter(x=>x[2]===2).map(x=>[x[0],x[1]]):[]; if (g.length) S.stg=Object.fromEntries(g.slice(0,8).filter(skOk).map(([n,l])=>[n,Math.round(num(l,0,40))||1])); } // ausgerüstete Stigmas
  if (o.up&&typeof o.up==='object') { const u=Object.entries(o.up).filter(([j])=>sj(j)||own(GUIDE[S.cls].sg,j)).map(([j,v])=>[j,Math.round(num(v,-40,40))]).filter(x=>x[1]); if (u.length) S.up=Object.fromEntries(u); }
  if (Object.keys(S.rest).length) S.slb=o.slb&&typeof o.slb==='object'?Object.fromEntries(Object.entries(o.slb).filter(([j])=>sj(j)).map(([j,v])=>[j,Math.round(num(v,0,60))])):S.who&&S.who.sk&&S.who.sk.length?skBase(S.cls,S.who.sk):skBaseNow(S);
  if (S.who) { S.who.gs=Math.round(num(w.gs,0,1e5)); S.who.bv=2; const dx=w.dv===DPS_V&&num(w.dx,0,1e7); whoMark(S); if (Number.isFinite(w.b)&&w.bv===2) S.who.b=w.b; if (dx>0) { S.who.dx=dx; delete S.who.g; if (w.g&&typeof w.g==='object') S.who.g=Object.fromEntries(DPS_MISS.filter(k=>w.g[k]).map(k=>[k,Math.round(num(w.g[k],0,1e5))])); } }
  return S;
}
function switchClass(S, cls) { if (S.cls!==cls) { delete S.who; delete S.spk; delete S.ask; delete S.slb; delete S.stg; delete S.up; for (const k in S.gear) for (const l of S.gear[k].lines) if (l&&l[0]==='SKILL') l.length=2; } S.cls=cls; const g=S.gear.weapon; if (g && (g.item[0]==='~'||!findItem('weapon',g.item,cls))) delete S.gear.weapon;
  for (const b in S.dn) setBoard(S,b,S.dn[b]); if (!S.slb&&Object.keys(S.rest||{}).length) S.slb=skBaseNow(S); }
