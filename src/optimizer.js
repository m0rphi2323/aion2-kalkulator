const kn = k => k[0]==='~'?TR(...GEN_X[k.slice(1)]):STAT[k]?TR(STAT[k][0],STAT[k][1]):k==='WeaponMax'?TR('Max. Angriff','Max Attack'):k;
// Optimizer: sucht für das gewählte Ziel die besten Rolls, Steine, Verstärkungen, Arkana usw.
const copyS = S => JSON.parse(JSON.stringify(S));
const score = (S,goal) => goal==='cp' ? cpS(S) : index(totals(S),S.target);
const gearOn = S => SLOTS.filter(s=>S.gear[s.id]&&S.gear[s.id].on).map(s=>[s.id,S.gear[s.id],findItem(s.id,S.gear[s.id].item,S.cls)]).filter(x=>x[2]);
const daeOf = S => S.cls==='Fighter' ? DAE.Fighter : DAE.std;
const valOf = (S,goal) => { cpS(S); return goal==='cp' ? t=>cpScore(t) : t=>index(t,S.target)+cpScore(t)*1e-6; }; // bei gleichem Schaden entscheidet die Kampfkraft
// Steine: Chancen laut NC-Tabelle (hochwertige Steine). Jede der fünf Schadenszeilen 0,5 %, die übrigen teilen sich den Rest; Wertstufe 50 / 35 / 15 %
const STONE_RARE = new Set(['AmplifyAllDamage','AmplifyWeaponDamage','AmplifyCriticalDamage','AmplifyBackAttack','AmplifyFrontAttack']), STONE_Q = [.5,.35,.15];
const stoneP = k => STONE_RARE.has(k)?.005:/^PvP/.test(k)?.045:.975/9, stoneRoll = (k,q) => stoneP(k)*STONE_Q[q], stoneMin = (k,q) => stoneP(k)*STONE_Q.slice(q).reduce((a,b)=>a+b,0);
const stoneKeys = (S,goal='dmg') => { const f=valOf(S,goal), b=f(totals(S)); return Object.keys(MS).filter(k=>MS[k][2]&&!STONE_RARE.has(k)&&(S.target.mode==='pvp'||!/^PvP/.test(k))&&f(totals(S,{add:[[k,MS[k][2][1]]]}))>b); };
function bestStones(S0, id, keys=stoneKeys(S0), goal='dmg') { // erreichbares Ziel: normale Werte ab mittlerem Wert. Was schon besser sitzt, bleibt
  const S=copyS(S0), g=S.gear[id], it=findItem(id,g.item,S.cls), out=[], f=valOf(S,goal), val=m=>{ const t=totals(S,{add:m?[[m[0],MS[m[0]][m[1]][m[2]]]]:[]}); return f(t); }; g.ms=[];
  const b=val(null), T=keys.map(k=>[k,2,1]).map(m=>[m,val(m)]).filter(x=>x[1]>b).sort((a,b)=>b[1]-a[1])[0];
  for (let i=0;i<it.sock;i++) { const m=S0.gear[id].ms[i]||null; out.push(T&&(!m||val(m)<T[1]*(1-1e-9))?[...T[0]]:m); } return out; }
// Arkana je Klasse: im PvE immer 4x Bestrafung und 2x Schutz. Der Spiegel entscheidet: Weisheit (Wucht) oder Illusion (Abklingzeit). Reihenfolge wie ARC_TYPES.
// Empfehlung: wakayashi.gg (Arkana-Guide), gegengeprüft mit den Karten der besten 1 % Global (cfnboost.com, 27.12.2026). PvP: RiftWave (Global, Season-2-Guide, 30.12.2026).
const ARC_KIND = {w:[5,6,5,5,6,5],c:[5,6,5,6,5,5],p:[7,6,6,6,6,7]}, ARC_CD=['Assassin','Sorcerer'], ARC_BOTH=['Ranger','Cleric','Chanter'];
let arcPick={};
const arcDef = S => S.target.mode==='pvp'?'p':ARC_CD.includes(S.cls)?'c':'w', arcKind = S => arcPick[S.cls+(S.target.mode==='pvp'?'p':'')]||arcDef(S);
function bestArcana(S, goal='dmg', kind=arcKind(S)) {
  if (ARC_KIND[kind]) return ARC_KIND[kind].map(set=>({set,grade:4,enh:5}));
  const f=valOf(S,goal), sc=T=>f(totals(T)); let win=null, wv=-1;
  for (const k in ARC_SETS) { const T={...S,arc:[...S.arc]}, one=(i,s)=>ARC_DEITY[i][s]?{set:+s,grade:4,enh:5}:null; T.arc=T.arc.map((_,i)=>one(i,k)||one(i,5)); let v=sc(T);
    for (let go=true;go;) { go=false; for (let i=0;i<6;i++) for (const s in ARC_DEITY[i]) { const old=T.arc[i]; T.arc[i]=one(i,s); const x=sc(T); if (x>v*1.000001) { v=x; go=true; } else T.arc[i]=old; } }
    if (v>wv) { wv=v; win=T.arc; } }
  return win;
}
const panKnown = S => !S.who||(S.who.q?S.pan.some(Boolean)||Object.keys(S.pu).length>0:S.pan.every(Boolean)); // NC zeigt das Pantheon nicht, erst die Daten aus dem Spiel
// Nur per Name geladen: NC zeigt Pets, Titel, Flügelsammlung und Genus Insight nicht. Unbekannt ist nicht dasselbe wie leer
const known = (S,k) => k==='pan'?panKnown(S):!S.who||!!S.who.q||!/^(gen|pets|ti|wing)$/.test(k)||(k==='gen'?Object.keys(S.ge).length:k==='pets'?Object.keys(S.pets).length>20:k==='ti'?Object.keys(S.ti).length>20:Object.keys(S.wi).length>3)>0;
let panMax = false; // true: auch extrem seltene Stücke vorschlagen
const panHard = (S,p) => p.g==='H'||p.t==='F'&&((PAN_WO.F_L||[]).includes(p.n)&&S.race==='D'||(PAN_WO.F_D||[]).includes(p.n)&&S.race==='L');
function bestPan(S, goal='dmg') { // Plätze mit unbekannten Stücken bleiben, wie sie sind
  const T={...S,pan:S.pan.map(()=>null)}, A=PAN.filter(p=>(p.r==='A'||p.r===S.race)&&!PAN_NO.has(p.id)&&(panMax||S.pan.includes(p.id)||!panHard(S,p))), sum=p=>Object.values(p.v).reduce((a,b)=>a+b,0), f=valOf(S,goal);
  T.pan.forEach((_,i)=>{ if (S.pu[i]) return; const t=i?i<5?'S':'F':'L'; let b=null,bv=-1; for (const p of A) { if (p.t!==t||T.pan.includes(p.id)) continue; T.pan[i]=p.id; const v=f(totals(T))*(1+sum(p)*1e-9); T.pan[i]=null; if (v>bv) { bv=v; b=p.id; } } T.pan[i]=b; });
  return T.pan;
}
// Genus Insight: je Platz alle möglichen Werte mit Höchstwert, bester zuerst -> {Art: [[k, max, Plus], ...] je Platz}
// [Wert, Höchstwert, Plus, 'g'|'o'|'n'], beste Stufe zuerst
function genusSlot(S, g, i, C=genusCtx(S)) { const {pvp,f,t0,b0,need}=C, P=GEN_P[g][i], t={...t0}, c=S.ge[g]&&S.ge[g][i]; if (c&&c[0][0]!=='~') t[c[0]]=(t[c[0]]||0)-c[1];
  const b=f(t), L=genLim(S,t), v={}; for (const k in P) if (k[0]!=='~') v[k]=f({...t,[k]:(t[k]||0)+P[k]})-b;
  const tier=genTiers(S.cls,pvp,i,P,k=>v[k]/Math.max(1e-9,b),{pos:S.target.pos,capC:!pvp&&L.crit>=need[0],capA:!pvp&&L.acc>=need[1]}), pr=genPrio(S.cls,pvp,i), def=i===1||i===6||i===7||pvp&&i!==0&&i!==4&&i!==3;
  return Object.keys(v).map(k=>{ const n=pr.indexOf(k), q=tier(k); return [k,P[k],def?(q==='g'?b0*(.0016-.0002*Math.max(0,n)):q==='o'?b0*.0005:0)+v[k]*.02:v[k],q]; }).sort((a,b)=>'gon'.indexOf(a[3])-'gon'.indexOf(b[3])||b[2]-a[2]); }
function genusCtx(S) { const d=genDmg(S); cpS(S); const t0=genTot(S); return {pvp:S.target.mode==='pvp',need:genNeed(S),f:t=>d(t)+cpScore(t)*1e-6,t0,b0:d(t0)}; }
function genusRank(S) { const C=genusCtx(S), R={}; for (const g in GEN) R[g]=GEN_P[g].map((P,i)=>genusSlot(S,g,i,C)); return R; }
// Plätze mit Krit und Präzision nacheinander füllen: Ist die Grenze erreicht, bekommt der nächste Platz etwas anderes
const genTierOf = (R,c) => { const x=c&&R.find(x=>x[0]===c[0]); return x?x[3]:'n'; }, genDone = (R,i,c) => { const x=c&&R.find(x=>x[0]===c[0]); return !!x&&x[3]==='g'&&(!!R.hold||(i===0||i===3||i===4?genNow(R,c)>=Math.max(...R.map(x=>x[2]))*GEN_OK-1e-12:c[1]>=x[1]*genEnough(i))); }, genNow = (R,c) => { const x=c&&R.find(x=>x[0]===c[0]); return x?x[2]*c[1]/x[1]:0; };
// Zielwert je Platz vom jetzigen Board aus: Fertige Plätze bleiben, die anderen werden nacheinander gefüllt. So bekommen nur so viele Plätze Krit oder Präzision als Ziel, wie wirklich noch fehlen
// P Ziel je Platz, RK die Bewertung an der Stelle im Plan
function genPlan(S, R=genusRank(S)) { const T=copyS(S), P={}, RK={}, rest=[], L0=genLim(S,genTot(S)), N0=genNeed(S), full=S.target.mode==='boss'?[L0.crit>=N0[0],L0.acc>=N0[1]]:[false,false]; for (const f in GEN) { T.ge[f]=Array.from({length:9},(_,i)=>(T.ge[f]||[])[i]||null); RK[f]=[...R[f]]; P[f]=R[f].map((l,i)=>{ const c=T.ge[f][i]; if (i%3===2&&!genDone(l,i,c)) rest.push([f,i,c?'nog'.indexOf(genTierOf(l,c)):-1,c?c[1]/(GEN_P[f][i][c[0]]||c[1]):0]); return l[0]; }); }
  for (const [f,i] of rest.sort((a,b)=>a[2]-b[2]||a[3]-b[3])) { const l=RK[f][i]=genusSlot(T,f,i), c=T.ge[f][i], e=c&&l.find(x=>x[0]===c[0]); if (e&&e[3]==='n'&&genTierOf(R[f][i],c)!=='n') e[3]='o'; // jetzt bringt es noch was, nach dem Umbau nicht mehr
    if (e&&e[3]==='g'&&(/Critical$/.test(c[0])&&full[0]||/^(PvE)?Accuracy$/.test(c[0])&&full[1])) l.hold=true; // Grenze ist erreicht und die Zeile hält sie: höher rollen bringt nichts
    const same=genTierOf(l,c)==='g'; P[f][i]=same?l.find(x=>x[0]===c[0]):l[0]; if (!same) T.ge[f][i]=[l[0][0],Math.round(l[0][1]*GEN_OK)]; }
  return {P,RK}; }
function bestGenus(S) { const T=copyS(S), R=genusRank(S); for (const g in R) { T.ge[g]=R[g].map((l,i)=>i===2||i===5||i===8?null:[l[0][0],l[0][1]]); } for (const i of [2,5,8]) for (const g in R) { const l=genusSlot(T,g,i); T.ge[g][i]=[l[0][0],l[0][1]]; } return T.ge; }
function bestWing(S, goal='dmg') { const t={...totals(S)}, f=valOf(S,goal), w=WINGS[S.we]; if (w) for (const [k,v] of w.eq) t[k]-=v; let b=-1,bv=-1; WINGS.forEach((w,i)=>{ const x={...t}; for (const [k,v] of w.eq) x[k]=(x[k]||0)+v; const v=f(x); if (v>bv) { bv=v; b=i; } }); return b; }
const titleFor = (S,t) => t.f.includes(S.race==='L'?'1':'2')||t.f.includes('3');
// ---- Chancen beim Verstärken (Global, Stand Dezember 2026: wikily.gg, metabot.gg, aion2timers.com) ----
const isRune = id => SLOT[id].type==='rune', RUNE_GOAL = 7; // weiter kommen laut Kanon's Bible auch die Besten selten
const RUNE_P = [1,.8,.66,.5,.33,.25,.2,.15,.12,.1], ENH_P = [.65,.5,.35,.25,.2], AMP_P = [.66,.5,.33,.25,.2], AMP_PITY = [.05,.04,.03,.02,.01];
const tries = (p,pity) => { let left=1, n=0; for (let i=0;i<400&&left>1e-6;i++) { n+=left; left*=1-Math.min(1,p+i*pity); } return n; };
const runeTries = l => { let e=0; for (let i=1;i<=l;i++) e=(1+(1-RUNE_P[i-1])*e)/RUNE_P[i-1]; return e; }; // Fehlschlag kostet eine Stufe, die man erst wieder holen muss
function rateOf(id, it, kind, l) { // -> {p: Chance, n: Versuche im Schnitt} oder null, wenn unbekannt
  if (isRune(id)) return {p:RUNE_P[l-1],n:runeTries(l)}; if (/^(belt|amulet)$/.test(SLOT[id].type)) return null;
  if (kind==='amp') return it.grade>=5?{p:AMP_P[l-1]/2,n:2/AMP_P[l-1]}:{p:AMP_P[l-1],n:tries(AMP_P[l-1],AMP_PITY[l-1])};
  return l<=10?{p:1,n:1}:{p:ENH_P[(l-11)%5],n:tries(ENH_P[(l-11)%5],.05)}; }
// Einzelne Stufen eines Teils: [{kind, l, p, n, c: CP, d: Schaden}], jede gegenüber dem Stand in S
function rungs(S, id, kind, from, to) { const it=findItem(id,S.gear[id].item,S.cls), T=copyS(S), out=[]; cpS(S); const t0=totals(S), c0=cpScore(t0), x0=index(t0,S.target);
  for (let l=from+1;l<=to;l++) { T.gear[id]={...S.gear[id],on:true}; if (kind==='amp') T.gear[id].enh=Math.max(T.gear[id].enh,it.enhMax); T.gear[id][kind]=l; const t=totals(T); out.push({kind,l,...(rateOf(id,it,kind,l)||{}),c:cpScore(t)-c0,d:x0>0?index(t,S.target)/x0-1:0}); } return out; }
const ownWing = (S,goal) => { const t={...totals(S)}, f=valOf(S,goal), w=WINGS[S.we]; if (w) for (const [k,v] of w.eq) t[k]-=v; let b=S.we,bv=-1; for (const i in S.wi) { const x={...t}; for (const [k,v] of WINGS[i].eq) x[k]=(x[k]||0)+v; const v=f(x); if (v>bv) { bv=v; b=+i; } } return b; };
// Der Upgrade-Weg: von sicher nach schwer, Runen zuletzt. f wendet die Stufe an, rows sind Bereiche, lad die Teile mit einzelnen Stufen
const STAGES = [
  {k:'safe',f(S,goal){ S.we=ownWing(S,goal); for (const [id,g,it] of gearOn(S)) if (!it.custom&&!isRune(id)) g.enh=Math.max(g.enh,Math.min(it.enhMax,10)); },lad:['enh',0,10]},
  {k:'farm',f(S,goal){ for (const k of ['ms','arc','pan','gen']) if (known(S,k)) AREA[k](S,goal); },rows:['ms','arc','pan','gen']},
  {k:'enh',f(S){ for (const [id,g,it] of gearOn(S)) if (!it.custom&&!isRune(id)) g.enh=it.enhMax; },lad:['enh',10,99]},
  {k:'lines',f(S,goal){ AREA.lines(S,goal); },rows:['lines']},
  {k:'amp',f(S){ AREA.enh(S); },lad:['amp',0,99]},
  {k:'coll',f(S,goal){ for (const k of ['dae','pets','ti','wing']) if (known(S,k)) AREA[k](S,goal); },rows:['dae','pets','ti','wing']},
  {k:'rune',f(S){ AREA.rune(S); },lad:['enh',0,99,1]}];
// Felder eines Bereichs von X nach T übernehmen
const putArea = { ms(T,X){ for (const id in X.gear) if (T.gear[id]) T.gear[id].ms=copyS(X.gear[id].ms); }, lines(T,X){ for (const id in X.gear) if (T.gear[id]) { T.gear[id].lines=copyS(X.gear[id].lines); T.gear[id].fuse=X.gear[id].fuse; } },
  enh(T,X){ for (const id in X.gear) if (T.gear[id]&&!isRune(id)) { T.gear[id].enh=X.gear[id].enh; T.gear[id].amp=X.gear[id].amp; } }, rune(T,X){ for (const id in X.gear) if (T.gear[id]&&isRune(id)) T.gear[id].enh=X.gear[id].enh; },
  arc(T,X){ T.arc=copyS(X.arc); }, pan(T,X){ T.pan=[...X.pan]; T.pu={...X.pu}; }, dae(T,X){ T.dae=copyS(X.dae); T.dn=copyS(X.dn); }, gen(T,X){ T.ge=copyS(X.ge); }, pets(T,X){ T.pets={...X.pets}; }, wing(T,X){ T.wi={...X.wi}; T.we=X.we; }, ti(T,X){ T.ti={...X.ti}; } };
const areaSame = (A,B,k) => { const a=copyS(A), b=copyS(A); putArea[k](b,B); return JSON.stringify(a)===JSON.stringify(b); };
// Der ganze Weg. B: dein echter Stand (bestimmt Liste und Reihenfolge, damit beim Ausprobieren nichts springt), S: der angezeigte Stand, von dem aus alle Gewinne zählen, A: Bereiche aus areas(S)
function roadmap(B, S, goal, A) {
  const x0=index(totals(S),S.target), all=copyS(S), res=T=>{ const c=cpS(T), x=index(totals(T),S.target); return [c,x0>0?x/x0-1:0]; }, c0=cpS(S), L=gearOn(B).filter(([id])=>S.gear[id]&&S.gear[id].item===B.gear[id].item&&S.gear[id].on);
  const out=STAGES.map((s,i)=>{ const T=copyS(S), lad=[];
    for (const k of s.rows||[]) { const a=A.find(x=>x.k===k); if (a) { putArea[k](T,a.T); putArea[k](all,a.T); } }
    if (s.k==='safe') { const w=ownWing(S,goal); T.we=w; if (!A.some(x=>x.k==='wing')) all.we=w; }
    if (s.lad) { const [kind,lo,hi,rn]=s.lad; for (const [id,,it] of L) { if (it.custom||isRune(id)!==!!rn) continue; const max=Math.min(hi,kind==='amp'?it.ampMax:it.enhMax), goalL=rn?Math.min(max,RUNE_GOAL):max, from=Math.max(lo,B.gear[id][kind]);
      for (const X of [T,all]) { const g=X.gear[id]; if (kind==='amp'&&g.amp<goalL) g.enh=it.enhMax; g[kind]=Math.max(g[kind],goalL); } if (from<max) lad.push({id,it,from,to:max}); } }
    const [c,d]=res(T); cpS(S); return {k:s.k,i,T,c:c-c0,d,rows:s.rows||[],lad}; });
  for (const o of out) for (const x of o.lad) { const kind=STAGES[o.i].lad[0]; x.kind=kind; x.steps=rungs(S,x.id,kind,x.from,x.to); const w=rungs(B,x.id,kind,x.from,x.from+1)[0]; x.w=(goal==='cp'?w.c:w.d+w.c*1e-9)/(w.n||1); }
  for (const o of out) o.lad.sort((a,b)=>b.w-a.w);
  const [c,d]=res(all); cpS(S); return {stages:out,c:c-c0,d,all}; }
const AREA = { // was "am besten" für jeden Bereich heißt
  lines(S,goal){ for (const [id,g,it] of gearOn(S)) if (it.lines&&!it.custom) { g.fuse=!!it.fuse; const P=pool(id,it), L=lineStates(S,id,goal); g.lines=L.map((q,i)=>q.to?P[q.to[0]]?[q.to[0],Math.round((P[q.to[0]][0]+P[q.to[0]][1])/2)]:q.to:g.lines[i]); } },
  ms(S,goal){ const k=stoneKeys(S,goal); for (const [id,g,it] of gearOn(S)) if (it.sock) g.ms=bestStones(S,id,k,goal); },
  enh(S){ for (const [id,g,it] of gearOn(S)) if (!it.custom&&!isRune(id)) { g.enh=it.enhMax; g.amp=it.ampMax; } },
  rune(S){ for (const [id,g,it] of gearOn(S)) if (!it.custom&&isRune(id)) g.enh=Math.max(g.enh,Math.min(it.enhMax,RUNE_GOAL)); },
  arc(S,goal){ S.arc=bestArcana(S,goal); }, pan(S,goal){ if (panKnown(S)) S.pan=bestPan(S,goal); },
  dae(S,goal){ daeBest(S,goal==='cp'?'cp':'dmg'); },
  gen(S){ const {P,RK}=genPlan(S); for (const f in P) { const a=S.ge[f]||[]; S.ge[f]=P[f].map((b,i)=>{ const c=a[i], l=RK[f][i]; return genDone(l,i,c)||genTierOf(l,c)==='g'&&genNow(l,c)>=b[2]*GEN_OK?c:[b[0],Math.round(b[1]*GEN_OK)]; }); } },
  pets(S){ PETS.forEach((p,i)=>{ if (p.g!=='s'&&(petHere(S,p)||S.pets[i])) S.pets[i]=3; }); },
  wing(S,goal){ S.we=bestWing(S,goal); WINGS.forEach((w,i)=>{ S.wi[i]??=0; }); },
  ti(S){ TITLES.forEach((t,i)=>{ if (titleFor(S,t)) S.ti[i]=1; }); }
};
// Überblick: je Bereich der Unterschied zwischen jetzt und dem Bestmöglichen
function areas(S, goal) { const a=cpS(S), b=index(totals(S),S.target); return Object.keys(AREA).filter(k=>known(S,k)).map(k=>{ const T=copyS(S); AREA[k](T,goal); const c=cpS(T)-a, d=b>0?index(totals(T),S.target)/b-1:0; return {k,T,cp:c,d}; }); }
// what: {gear: höchstes Itemlevel oder 0, dazu die Bereiche aus AREA als Schalter}
function optimize(S0, goal, what) {
  const S=copyS(S0);
  if (what.gear) for (const s of SLOTS) if ('wgac'.includes(s.type)) { const g=S.gear[s.id], L=items(s.id,S.cls).filter(i=>i.il<=what.gear), cur=g&&findItem(s.id,g.item,S.cls); if (!L.length||cur&&cur.il>=L[0].il) continue;
    const it=L.find(i=>cur&&i.fam===cur.fam&&i.il===L[0].il)||L[0], n=S.gear[s.id]={...newGear(it),ms:g?g.ms.slice(0,it.sock):[]}; if (!what.lines&&it.lines) n.lines=bestLines(S,s.id,goal); }
  for (const k of ['enh','dae','pets','ti','wing','pan','arc','gen']) if (what[k]) AREA[k](S,goal);
  for (let pass=0;pass<2;pass++) for (const k of ['lines','ms','arc']) if (what[k]) AREA[k](S,goal);
  return S;
}
const nf1 = (v,d=0) => v.toLocaleString(LANG==='en'?'en-US':'de-DE',{maximumFractionDigits:d}), nfT = n => nf1(n,n<10?1:0), pcT = p => nf1(p*100,p<.001?3:p<.1?2:1)+(LANG==='en'?'%':' %'), rateTx = r => !(r&&r.p&&r.n) ? '' : !r?'':r.p>=1?TR('klappt immer','always succeeds'):`${TR('Chance','chance')} ${pcT(r.p)}, ${TR('im Schnitt','on average')} ${nfT(r.n)} ${TR('Versuche','tries')}`;
// Einzelne nächste Schritte je Teil, nach Plus sortiert: {id|null, where, text, hint, d, S}
function nextSteps(S, goal='dmg') {
  const sk=stoneKeys(S,goal), base=score(S,goal)||1, c0=cpS(S), x0=index(totals(S),S.target), out=[], nm=k=>TR(STAT[k][0],STAT[k][1]), pct=x=>x.toLocaleString(LANG==='en'?'en-US':'de-DE',{maximumFractionDigits:0})+(LANG==='en'?'%':' %'), mid=r=>Math.round((r[0]+r[1])/2);
  const go=(id,where,text,f,hint='')=>{ const T=copyS(S); f(T); const d=score(T,goal)/base-1; if (d>5e-5) out.push({id,where,text,hint,d,c:cpS(T)-c0,dm:x0>0?index(totals(T),S.target)/x0-1:0,S:T,ms:/^(Steine|Stones): /.test(text)}); };
  for (const [id,g,it] of gearOn(S)) { const w=TR(SLOT[id].de,SLOT[id].en), L=items(id,S.cls), iname=i=>`${TR(i.de,i.name)} (${i.il})`;
    const next=f=>[...L].reverse().find(i=>i.il>it.il&&f(i)), up=next(i=>!/Dragon Lord/.test(i.name))||next(()=>1);
    if (it.custom) { const n=up||L[0]; go(id,w,TR('Ersetzen durch ','Replace with ')+iname(n),T=>{ const P=pool(id,n); T.gear[id]={...newGear(n),enh:Math.min(g.enh,n.enhMax),ms:g.ms.slice(0,n.sock)}; if (n.lines) T.gear[id].lines=bestLines(T,id,goal).map(l=>P[l[0]]?[l[0],mid(P[l[0]])]:l); },n.lines?TR('mit guten Linien, mittlere Rolls','with good lines, average rolls'):''); continue; }
    if (up&&it.lines) go(id,w,TR('Nächste Stufe: ','Next tier: ')+iname(up),T=>{ T.gear[id]=swapItem(S,id,up); },TR('gleiche Roll-Qualität, gleiche Verstärkung','same roll quality, same enhancement'));
    if (g.enh<it.enhMax) go(id,w,TR('Verstärkung','Enhance')+` +${g.enh} → +${g.enh+1}`,T=>{T.gear[id].enh++},rateTx(rateOf(id,it,'enh',g.enh+1)));
    if (g.amp<it.ampMax) go(id,w,TR('Zenit-Verstärkung','Amplify')+` +${g.amp} → +${g.amp+1}`,T=>{T.gear[id].amp++},rateTx(rateOf(id,it,'amp',g.amp+1)));
    if (it.lines) { const P=pool(id,it), n=it.lines+(g.fuse&&it.fuse?1:0), free=Object.keys(P).filter(k=>!g.lines.some(l=>l&&l[0]===k));
      const val=(i,l,T=copyS(S))=>{ for (let j=0;j<i;j++) T.gear[id].lines[j]??=null; T.gear[id].lines[i]=l; return score(T,goal); };
      let worst=0, wv=-1; for (let i=0;i<n;i++) { const v=val(i,null)-(g.lines[i]&&g.lines[i][0]==='SKILL'&&skillSlot(id)?base*.004:0); if (v>wv) { wv=v; worst=i; } } // die Linie, deren Verlust am wenigsten kostet
      const good=free.map(k=>[k,val(worst,[k,mid(P[k])])/base-1]).filter(x=>x[1]>.002).sort((a,b)=>b[1]-a[1]);
      if (good.length) { const W=rollWeights(id,it,g.lines.filter((l,j)=>l&&j!==worst&&l[0]!=='SKILL').map(l=>l[0])), sum=W.reduce((a,x)=>a+x[1],0), ch=W.filter(x=>good.some(y=>y[0]===x[0])).reduce((a,x)=>a+x[1],0)/sum, o=g.lines[worst];
        go(id,w,(o?TR(`„${nm(o[0])}“ neu rollen auf `,`Reroll “${nm(o[0])}” to `):TR('Leere Linie rollen auf ','Roll empty line to '))+nm(good[0][0]),T=>{ for (let j=0;j<worst;j++) T.gear[id].lines[j]??=null; T.gear[id].lines[worst]=[good[0][0],mid(P[good[0][0]])]; },
          (good.length>1?TR('auch gut: ','also good: ')+good.slice(1,4).map(x=>nm(x[0])).join(', ')+'; ':'')+(it.deity?TR('mittlerer Roll','average roll'):TR(`Treffer bei etwa ${pct(ch*100)} der Versuche, mittlerer Roll`,`hits on about ${pct(ch*100)} of tries, average roll`))); }
      if (it.fuse&&!g.fuse) { const T=copyS(S); T.gear[id].fuse=true; while (T.gear[id].lines.length<it.lines) T.gear[id].lines.push(null); const k=free.map(k=>{ T.gear[id].lines[it.lines]=[k,mid(P[k])]; return [k,score(T,goal)]; }).sort((a,b)=>b[1]-a[1])[0]; if (k) { T.gear[id].lines[it.lines]=[k[0],mid(P[k[0]])]; go(id,w,TR('Seelenfusion, Zusatzlinie ','Soul Fuse, extra line ')+nm(k[0]),X=>{X.gear[id]=T.gear[id]},TR('mittlerer Roll','average roll')); } }
    }
    if (it.sock) { const m=bestStones(S,id,sk,goal); go(id,w,TR('Steine: ','Stones: ')+[...new Set(m.filter(Boolean).map(x=>nm(x[0])))].join(', '),X=>{X.gear[id].ms=m},TR('hochwertige Steine ab mittlerem Wert','superior stones from mid value')); } }
  { const arc=bestArcana(S,goal); go(null,TR('Arkana','Arcana'),TR('Beste Kombination auf +5: ','Best combination at +5: ')+Object.entries(arc.reduce((a,x)=>(a[x.set]=(a[x.set]||0)+1,a),{})).map(([k,n])=>n+'× '+TR(ARC_SETS[k][2],ARC_SETS[k][0])).join(', '),T=>{T.arc=arc});
    if (panKnown(S)) { const p=bestPan(S,goal); go(null,'Pantheon',TR('Beste Stücke einsetzen','Use the best pieces'),T=>{T.pan=p}); }
    if (known(S,'gen')) { const {P,RK:R}=genPlan(S); for (const f in GEN) { let w=null; P[f].forEach((b,i)=>{ const c=S.ge[f]&&S.ge[f][i], d=b[2]*GEN_OK-genNow(R[f][i],c); if (!genDone(R[f][i],i,c)&&d>0&&(!w||d>w.d)) w={d,i,b}; }); if (w) { const also=R[f][w.i].filter(x=>x[3]==='g'&&x[0]!==w.b[0]).slice(0,3); go(null,'Genus Insight',TR(`${GEN[f][0]}, Platz ${w.i+1}: ${kn(w.b[0])}`,`${GEN[f][1]}, slot ${w.i+1}: ${kn(w.b[0])}`),T=>{ T.ge[f]??=Array(9).fill(null); T.ge[f][w.i]=[w.b[0],Math.round(w.b[1]*GEN_OK)]; },(also.length?TR('auch gut: ','also good: ')+also.map(x=>kn(x[0])).join(', ')+'; ':'')+TR('guter Roll','good roll')); } } }
    if (S.who?S.who.q:Object.keys(S.wi).length) { const b=bestWing({...S},goal), own=WINGS.map((w,i)=>i).filter(i=>i in S.wi); let best=S.we,bv=-1; const f=valOf(S,goal); for (const i of own) { const v=f(totals({...S,we:i})); if (v>bv) { bv=v; best=i; } } if (best!==S.we&&best>=0) go(null,TR('Flügel','Wings'),TR('Anlegen: ','Equip: ')+TR(WINGS[best].de,WINGS[best].en),T=>{T.we=best},TR('hast du schon','you already own them')); if (b!==S.we&&!(b in S.wi)) go(null,TR('Flügel','Wings'),TR('Besorgen und anlegen: ','Get and equip: ')+TR(WINGS[b].de,WINGS[b].en),T=>{T.we=b;T.wi[b]=0}); }
    for (const b of DAE_BOARDS) { const w=bestWay(S,b); if (w) go(null,'Daevanion',TR(`${b}, ${w.c} Splitter bis ${w.t}`,`${b}, ${w.c} crystals to ${w.t}`),T=>setBoard(T,b,[...(T.dn[b]||[]),...w.p].sort((x,y)=>x-y))); }
    const P=known(S,'pets')&&petPlan(S)[0]; if (P) go(null,'Pets',TR(`${PETS[P.i].de} auf Stufe 3`,`${PETS[P.i].en} to level 3`),T=>{T.pets[P.i]=3},TR(`${P.souls} Seelen`,`${P.souls} souls`)); }
  return out.sort((a,b)=>b.d-a.d);
}
// Note je Teil: Roll-CP der Linien im Verhältnis zum besten möglichen Ergebnis auf genau diesem Teil
const GRADES = [[.85,'S+'],[.7,'S'],[.55,'A'],[.4,'B'],[.25,'C'],[0,'D']];
function gradeOf(S, id, g=S.gear[id], goal='cls') {
  const it=g&&findItem(id,g.item,S.cls); if (!it||!it.lines) return null; if (it.custom) return {p:0,g:'D'};
  if (goal==='cls') { const P=pool(id,it), n=it.lines, R=klRank({...S,gear:{...S.gear,[id]:g}},id), best=R.slice(0,n).reduce((a,x)=>a+x.v,0), cnt=skCount(S), p=best?Math.min(1,g.lines.map(l=>klVal(S,id,it,P,l,cnt)).sort((a,b)=>b-a).slice(0,n).reduce((a,b)=>a+b,0)/best):0; return {p,g:GRADES.find(x=>p>=x[0])[1]}; }
  const P=pool(id,it), n=it.lines, v=l=>l?it.deity?l[1]:lineCP(id,it,l[0],l[1],it.enhMax)||0:0;
  const best=it.deity?n*it.deity[1]:Object.keys(P).map(k=>v([k,P[k][1]])).sort((a,b)=>b-a).slice(0,n).reduce((a,b)=>a+b,0);
  const p=best?g.lines.map(v).sort((a,b)=>b-a).slice(0,n).reduce((a,b)=>a+b,0)/best:0; return {p,g:GRADES.find(x=>p>=x[0])[1]};
}
// Jede Linie einordnen: ok = gehört hierher (und ist am Maximum), mid = gehört hierher, bad = [Ersatz]. Die schwächste Linie weicht zuerst.
function lineStates(S, id, goal) {
  const g=S.gear[id], it=g&&findItem(id,g.item,S.cls); if (!it||!it.lines||it.custom) return null;
  if (goal==='cls') return klStates(S,id);
  const P=pool(id,it), n=it.lines+(g.fuse&&it.fuse?1:0), B=bestLines(S,id,goal), L=Array.from({length:n},(_,i)=>g.lines[i]||null), rest=[...B], out=Array(n).fill(null), full=l=>!P[l[0]]||l[1]>=P[l[0]][1]*.95, loose=[];
  const T={...S,gear:{...S.gear,[id]:{...g,on:true,lines:[]}}}, t0=totals(T), x0=goal==='cp'?cpScore(t0):index(t0,S.target), val=k=>k==='SKILL'?0:P[k]?(goal==='cp'?cpScore(totals(T,{add:[[k,P[k][1]]]}))-x0:x0>0?index(totals(T,{add:[[k,P[k][1]]]}),S.target)/x0-1:0):0;
  L.forEach((l,i)=>{ if (!l) return loose.push(i); const j=rest.findIndex(b=>b[0]===l[0]); if (j>=0) { rest.splice(j,1); out[i]={st:l[0]==='SKILL'||full(l)?'ok':'mid'}; } else loose.push(i); });
  loose.sort((a,b)=>(L[a]?val(L[a][0]):-1)-(L[b]?val(L[b][0]):-1)); rest.sort((a,b)=>val(b[0])-val(a[0]));
  for (const i of loose) { const b=rest.shift(), v=L[i]?val(L[i][0]):-1; if (!b) { out[i]={st:L[i]?'mid':''}; continue; } const w=val(b[0]);
    out[i]=L[i]&&v>0&&v>=.85*w?{st:full(L[i])?'ok':'mid',near:b}:{st:L[i]?L[i][0]==='AGI'&&goal==='dmg'?'mid':'bad':'',to:b}; }
  return out; }
// Chance je Versuch, dass eine neu gerollte Linie einer der guten Stats wird (Chancen aus dem Sheet)
function rollWeights(id, it, used) {
  const P=pool(id,it), sh=SHEET[SLOT[id].pool]||{}, w=Object.keys(P).map(k=>[k,sh[k]?sh[k][5]:sh.WeaponAccuracy?sh.WeaponAccuracy[5]:1]);
  if (sh.SKILL) w.push(['SKILL',Math.max(5,100-w.reduce((a,x)=>a+x[1],0))]);
  return w.filter(x=>!used.includes(x[0]));
}
// Daevanion: was ein Knoten wert ist. foc: 'dmg' Schaden, 'def' Schaden und Schutz, 'cp' Kampfkraft
const daeView = (S,b) => b==='Azphel'&&S.target.mode!=='pvp'?{...S,target:{...S.target,mode:'pvp'}}:S;
function nodeWorth(S0, b, foc='dmg') { const S=daeView(S0,b), N=nodesOf(S,b), f=valOf(S,foc==='cp'?'cp':'dmg'), t0=totals(S), b0=f(t0), pvp=S.target.mode==='pvp', C={}, one=(k,v)=>C[k+v]??=Math.max(0,f({...t0,[k]:(t0[k]||0)+v})/b0-1);
  const atk=one('FixingDamage',3), big=Math.max(one('AmplifyAllDamage',150),one('AmplifyWeaponDamage',150)), uncap=S.target.crit<50;
  const fx=(k,v)=>{ let x=one(k,v); if (foc!=='cp'&&uncap&&/Critical$/.test(k)) x+=.0006*v; // unter der Grenze von 50 % ist ein Krit-Knoten je Splitter etwa so viel wert wie ein Eckknoten
    if (foc==='def') { if (/Decrease(Damage|CriticalDamage|WeaponDamage)$/.test(k)) x+=/Weapon|Critical/.test(k)&&!pvp||/^PvP/.test(k)&&!pvp||/^(PvE|Boss)/.test(k)&&pvp?0:big*.9*v/150; else if (k==='HPMax'||k==='MaxHPRatio') x+=atk*(k==='HPMax'?.9*v/100:2.5*v/100); else if (/Defense$/.test(k)) x+=atk*.25; } return x; };
  return N.map(n=>n.sk>=0?atk*n.p*1.6*(n.sk<DB_SK[S.cls].length?Math.max(.05,skShare(S,n.sk)):.05):n.fx.reduce((a,[k,v])=>a+fx(k,v)+(k==='CoolTimeDecrease'?big*.6:0),0)*(foc!=='cp'&&/[lu]/.test(n.g)?1.6:1)); } // Eckknoten zuerst
// ein Schritt: der Weg mit dem meisten Nutzen je Splitter. rho lenkt den Weg über nützliche Knoten
function daeStep(N, V, open, left, rho, only) { const D=new Map(), from={}, real={}, done=new Set(), Q=[]; const put=(i,d)=>{ let a=0, z=Q.length; while (a<z) { const m=a+z>>1; Q[m][0]>d?a=m+1:z=m; } Q.splice(a,0,[d,i]); };
  for (const i of open) { D.set(i,0); real[i]=[0,0]; put(i,0); } let best=null;
  while (Q.length) { const [d,u]=Q.pop(); if (done.has(u)) continue; done.add(u); const R=real[u]; if (R[0]&&R[0]<=left) { const q=R[1]/R[0]; if (!best||q>best.q*1.0000001) best={q,u,c:R[0],v:R[1]}; }
    for (const j of N[u].nb) { if (open.has(j)||done.has(j)||only&&!only.has(j)) continue; const x=d+Math.max(.04,N[j].p-rho*V[j]); if (!(D.get(j)<=x)) { D.set(j,x); from[j]=u; real[j]=[R[0]+N[j].p,R[1]+V[j]]; put(j,x); } } }
  if (!best) return null; const p=[]; for (let x=best.u;!open.has(x);x=from[x]) p.unshift(x); return {...best,p}; }
function daeFill(N, V, start, budget, rho, only) { const open=new Set(start), out=[]; let left=budget; for (let s;left>0&&(s=daeStep(N,V,open,left,rho,only));) { left-=s.c; for (const i of s.p) { open.add(i); out.push(i); } } return out; }
// Was auf einem Brett zuerst kommt, Stufe für Stufe. Sonst immer die orangen Verstärkungs-Knoten, auf Azphel erst LP, dann Verstärkung, dann Resistenz
function daeStage(N, b, foc) { if (foc==='cp') return []; const of=re=>N.flatMap((n,i)=>!n.start&&n.fx.some(([k])=>re.test(k))&&(n.g==='u'||re.source==='^HPMax$')?[i]:[]), up=of(/Amplify|^CombatSpeed$|^AdditionalHitRate$|^CoolTimeDecrease$/), dn=of(/Decrease(Damage|WeaponDamage)$/);
  return (b==='Azphel'?[of(/^HPMax$/),up,dn]:foc==='def'&&DAE_CAP[b]?[up,dn]:[up]).filter(l=>l.length); }
const daeKeys = (N,b,foc) => daeStage(N,b,foc).flat();
// Der kürzeste gemeinsame Weg zu so vielen dieser Knoten wie möglich. Kostet ein anderer Weg gleich viel, gewinnt der mit mehr Schaden unterwegs
function daeTree(N, V, own, room, keys, eps=.008) { const at=reach(N,new Set(own)), K=keys.filter(i=>!at.has(i)); if (!K.length) return []; const top=Math.max(...N.map((n,i)=>n.p?V[i]/n.p:0))||1, w=i=>at.has(i)?0:Math.max(.05,N[i].p-eps*V[i]/top), full=1<<K.length, D=[], F=[];
  for (let m=1;m<full;m++) { const d=D[m]=new Float64Array(N.length).fill(1e9), f=F[m]=[]; K.forEach((k,t)=>{ if (m===1<<t) { d[k]=w(k); f[k]=null; } });
    for (let a=m-1&m;a>m-a-1;a=a-1&m) for (let i=0;i<N.length;i++) { const x=D[a][i]+D[m^a][i]-w(i); if (x<d[i]-1e-9) { d[i]=x; f[i]=[a,m^a]; } }
    const done=new Uint8Array(N.length); for (;;) { let u=-1, b=1e8; for (let i=0;i<N.length;i++) if (!done[i]&&d[i]<b) { b=d[i]; u=i; } if (u<0) break; done[u]=1; for (const j of N[u].nb) { const x=b+w(j); if (x<d[j]-1e-9) { d[j]=x; f[j]=u; } } } }
  let best=null; for (let m=1;m<full;m++) { let r=-1; for (const i of at) if (r<0||D[m][i]<D[m][r]) r=i; const set=new Set(), go=(m,i)=>{ if (!at.has(i)) set.add(i); const x=F[m][i]; if (Array.isArray(x)) { go(x[0],i); go(x[1],i); } else if (x!=null) go(m,x); }; go(m,r); const L=[...set], c=nodeSum(N,L), n=K.filter(k=>set.has(k)).length; if (c<=room&&(!best||n>best.n||n===best.n&&c<best.c)) best={L,n,c}; }
  if (!best) return []; const T=new Set(best.L), is=new Set(K); return daeFill(N,N.map((n,i)=>is.has(i)?1:T.has(i)?1e-6:0),[...at],1e9,0,T); }
const daeMemo = new Map();
// Reihenfolge zum Setzen: erst das Beste, was heute mit den holbaren Splittern geht, danach der Rest des Bretts
function daeOrder(S, b, foc='dmg', own=S.dn[b]||[]) { const N=nodesOf(S,b), V=nodeWorth(S,b,foc), key=S.cls+b+foc+own+'|'+V.map(v=>v.toPrecision(4)); if (daeMemo.has(key)) return daeMemo.get(key);
  const keep=L=>{ daeMemo.size>40&&daeMemo.clear(); daeMemo.set(key,L); return L; }, G=foc!=='cp'&&daeGuide(S.cls,b), st=daeStage(N,b,foc);
  if (G) { // die ersten vier Bretter: die Endgame-Variante, orange Knoten zuerst
    const s0=[...own,N.findIndex(n=>n.start)], is=new Set(G), K=new Set(st.flat()), top=Math.max(...N.map((n,i)=>n.p?V[i]/n.p:0))||1, a=daeFill(N,N.map((n,i)=>!is.has(i)?0:K.has(i)?1:1e-7),s0,1e9,0,is), e=a.findLastIndex(i=>K.has(i))+1, h=a.slice(0,e), m=daeFill(N,V.map((v,i)=>is.has(i)?Math.max(v,1e-9):0),[...s0,...h],1e9,.9/top,is);
    return keep([...h,...m,...daeFill(N,V,[...s0,...h,...m],1e9,.6/top)]); }
  if (st.length>1) { const s0=[...own,N.findIndex(n=>n.start)], top=Math.max(...N.map((n,i)=>n.p?V[i]/n.p:0))||1, cap=DAE_CAP[b]?DAE_CAP[b]-nodeSum(N,own):0, out=[]; for (const k of st) out.push(...daeTree(N,V,[...own,...out],cap>0?cap-nodeSum(N,out):1e9,k));
    const room=Math.max(0,cap-nodeSum(N,out)), a=room?[0,.3,.6,.9,1.3].map(r=>daeFill(N,V,[...s0,...out],room,r/top)).reduce((x,y)=>y.reduce((t,i)=>t+V[i],0)>x.reduce((t,i)=>t+V[i],0)?y:x):[]; out.push(...a); for (const k of st) out.push(...daeTree(N,V,[...own,...out],1e9,k)); return keep([...out,...daeFill(N,V,[...s0,...out],1e9,.6/top)]); }
  const s0=[...own,N.findIndex(n=>n.start)], K=st.flat(), top=Math.max(...N.map((n,i)=>n.p?V[i]/n.p:0))||1, cap=DAE_CAP[b]?Math.max(0,DAE_CAP[b]-nodeSum(N,own)):0, sum=L=>L.reduce((a,i)=>a+V[i],0), rhos=[0,.3,.6,.9,1.3,2].map(x=>x/top), nK=L=>L.filter(i=>K.includes(i)).length;
  let t1=daeTree(N,V,own,cap||1e9,K), set=[], bv=-1, seed=7; const k0=nK(t1), c0=nodeSum(N,t1), rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const best=t=>{ const s1=[...s0,...t], room=cap-nodeSum(N,t); let cur=[], cv=-1; for (const r of rhos) { const L=daeFill(N,V,s1,room,r), v=sum(L); if (v>cv) { cv=v; cur=L; } }
    for (let n=0;n<90&&cur.length;n++) { const cut=new Set(cur); for (let c=1+Math.floor(rnd()*3);c--;) cut.delete(cur[Math.floor(rnd()*cur.length)]); const ok=reach(N,new Set([...own,...t,...cut])), keep=cur.filter(i=>cut.has(i)&&ok.has(i)), L=[...keep,...daeFill(N,V,[...s1,...keep],room-nodeSum(N,keep),rhos[Math.floor(rnd()*rhos.length)])], v=sum(L); if (v>cv*1.0000001) { cv=v; cur=L; } } return cur; };
  if (cap) { set=best(t1); bv=sum(t1)+sum(set); // ein paar Splitter Umweg zu den Verstärkungen sind erlaubt, wenn am Ende mehr Schaden herauskommt
    if (k0) { const L=best([]), is=new Set(L), t=daeFill(N,N.map((n,i)=>!is.has(i)?0:K.includes(i)?1:1e-6),s0,1e9,0,is), e=t.findLastIndex(i=>K.includes(i))+1, h=t.slice(0,e); if (nK(h)===k0&&nodeSum(N,h)<=c0+4&&sum(L)>bv*1.0000001) { t1=h; set=L.filter(i=>!h.includes(i)); } } }
  const s1=[...s0,...t1], a=set.length?daeFill(N,V,s1,1e9,.9/top,new Set(set)):[], t2=daeTree(N,V,[...own,...t1,...a],1e9,K), z=daeFill(N,V,[...s1,...a,...t2],1e9,.6/top), out=[...t1,...a,...t2,...z]; return keep(out); }
function daeTake(N, order, room) { const out=[]; for (const i of order) { if (N[i].p>room) break; room-=N[i].p; out.push(i); } return out; }
// Alle Bretter mit den Splittern, die es heute gibt, ohne Gesetztes zurückzunehmen
function daeBest(S, foc) { const B=DAE_BOARDS.filter(b=>S.dn[b]||!S.dae[b]), open={}, V={}, N={}; for (const b of B) { N[b]=nodesOf(S,b); if (DAE_CAP[b]) { const left=daeLeft(S,b); if (left>0) setBoard(S,b,[...(S.dn[b]||[]),...daeTake(N[b],daeOrder(S,b,foc),left)].sort((x,y)=>x-y)); } else { V[b]=nodeWorth(S,b,foc); open[b]=new Set([...(S.dn[b]||[]),N[b].findIndex(n=>n.start)]); } }
  const P=Object.keys(open), only={}; let left=P.length?daeLeft(S,P[0]):0; if (foc!=='cp') for (const b of P) { const G=daeGuide(S.cls,b); if (!G) continue; const is=only[b]=new Set(G), K=new Set(daeKeys(N[b],b,foc)), a=daeFill(N[b],N[b].map((n,i)=>!is.has(i)?0:K.has(i)?1:1e-7),[...open[b]],left,0,is), h=a.slice(0,a.findLastIndex(i=>K.has(i))+1); h.forEach(i=>open[b].add(i)); left-=nodeSum(N[b],h); V[b]=V[b].map((v,i)=>is.has(i)?Math.max(v,1e-9):v); }
  for (const o of foc==='cp'?[{}]:[only,{}]) while (left>0) { let w=null; for (const b of P) { const s=daeStep(N[b],V[b],open[b],left,0,o[b]); if (s&&(!w||s.q>w.q)) w={...s,b}; } if (!w) break; w.p.forEach(i=>open[w.b].add(i)); left-=w.c; }
  for (const b of P) setBoard(S,b,[...open[b]].filter(i=>!N[b][i].start).sort((x,y)=>x-y)); }
// Der beste nächste Schritt für „Nächste Schritte“: nur was es heute auch gibt
function bestWay(S, b) { const N=nodesOf(S,b), nm=k=>TR(STAT[k][0],STAT[k][1]); if (S.dae[b]&&!S.dn[b]) return null; const left=daeLeft(S,b); if (left<1) return null; const V=nodeWorth(S,b), top=Math.max(...N.map((n,i)=>n.p?V[i]/n.p:0))||1, own=S.dn[b]||[], open=new Set([...own,N.findIndex(n=>n.start)]), G=daeGuide(S.cls,b), gs=G&&new Set(G), near=(daeStage(N,b,'dmg').find(l=>l.some(i=>!open.has(i)))||[]).filter(i=>!open.has(i)&&(!gs||gs.has(i))).map(i=>{ const p=pathTo(N,new Set(own),i).reverse(); return {p,c:nodeSum(N,p)}; }).filter(x=>x.c&&x.c<=left).sort((x,y)=>x.c-y.c)[0], s=near||gs&&daeStep(N,V,open,Math.min(left,24),.9/top,gs)||daeStep(N,V,open,Math.min(left,24),.9/top); if (!s) return null;
  const base=score(S,'dmg'), g=index(totals(S,{add:s.p.flatMap(x=>N[x].fx)}),S.target)/base-1; if (g<1e-6) return null; const e=N[s.p[s.p.length-1]]; return {d:g/s.c,g,c:s.c,p:s.p,t:e.sk>=0?TR(DB_SK[S.cls][e.sk][1],DB_SK[S.cls][e.sk][0]):e.fx.map(f=>nm(f[0])).join(', ')}; }
// Pets nach Kampfkraft je Seele; nur was man in der eigenen Fraktion oder im Abgrund findet
const petHere = (S,p) => p.r!=='-'&&(p.r.includes('X')||p.r.includes('B')||p.r.includes(S.race==='L'?'V':'A'));
function petPlan(S) { return PETS.flatMap((p,i)=>{ const lv=S.pets[i]||0; if (lv===3||p.g==='s'||!petHere(S,p)) return []; const cp=petCP(p.g,3)-petCP(p.g,lv), souls=105-PET_SOULS[lv]; return [{i,cp,souls}]; }).sort((a,b)=>b.cp/b.souls-a.cp/a.souls); }
// Roll-Anleitung je Klasse. Stand Dezember 2026, abgeglichen aus: cfnboost.com (Linien der besten 1 % je Klasse und Teil), metabot.gg (54.435 Teile),
// invenglobal.com (Kleriker nach dem Patch vom 2. Dezember), aoeah.com und aion2vault.com.
// p: passive Fertigkeiten für Rüstung, Halskette, Ohrringe; a: aktive für Ringe, wichtigste zuerst
const ROLL_SK = {
  Gladiator:{p:['Attack Preparation','Experienced Counterstrike','Impact Hit'],a:['Rending Blow','Ruinous Blow','Overhead Slam']},
  Templar:{p:['Fury','Impact Hit','Insulting Roar'],a:['Judgment','Punishment','Vicious Strike']},
  Assassin:{p:['Rear Smite','Assault Stance','Exploit Weakness'],a:['Insignia Explosion','Heart Gore','Quick Slice']},
  Ranger:{p:['Focused Eye',"Hunter's Resolve","Hunter's Soul"],a:['Drill Dart','Deadshot','Gale Arrow','Burst Arrow']},
  Sorcerer:{p:['Robe of Flame','Fire Mark'],a:['Wish of Concentration','Hellfire','Blaze','Bittercold Wind']},
  Elementalist:{p:['Spirit Strike','Mental Focus','Element Unification',"Spirit's Descent"],a:['Combustion','Elemental Fusion','Summon: Fire Spirit']},
  Cleric:{p:["Empyrean Lord's Grace","Earth's Grace",'Radiant Benediction'],a:['Condemnation','Bolt',"Earth's Retribution",'Radiant Recovery','Divine Aura']},
  Chanter:{p:["Wind's Promise",'Attack Preparation','Impact Hit'],a:['Onslaught','Dark Crush','Spinning Strike','Incandescent Blow']},
  Fighter:{p:['Dominance','Rampage Boost','Impact Hit'],a:['Exploding Fist','Flurry','Roundhouse','Rampage']}};
// m: Spezialwerte, die es nur auf diesem Teil (oder wenigen) gibt; x: gut, wenn noch Platz ist. Zusätze je Klasse, wenn über 60 % der Besten sie tragen
const WPN=['CombatSpeed','AmplifyWeaponDamage','AmplifyAllDamage','STR','AdditionalHitRate'];
// Abgleich mit kisk.app (Linien der besten Spieler je Klasse): Perfektion tragen 92 bis 98 % auf Brust, Hose, Handschuhen und Stiefeln, Präzision (Attribut) 89 bis 99 % auf Waffe und Schmuck
const ROLL_ST = {weapon:{m:WPN,x:['AGI']},guard:{m:WPN,x:['AGI']},helm:{m:['DamageRatio','HardHit']},shoulder:{m:['AmplifyCriticalDamage','HardHit']},chest:{m:['AmplifyAllDamage','Perfect']},pants:{m:['DamageRatio','Perfect','DecreaseDamage']},gloves:{m:['CombatSpeed','Perfect']},boots:{m:['MoveSpeed','Perfect']},cape:{m:['DamageRatio','HardHit']},neck:{m:['CombatSpeed','STR'],x:['AGI']},ear:{m:['MoveSpeed','STR'],x:['AGI']},ring:{m:['STR'],x:['AGI']}};
const ROLL_CL = {Templar:{helm:{x:['AmplifyHpHealGet']},pants:{m:['DecreaseDamage']}},Cleric:{helm:{x:['AmplifyHpHealGet']},pants:{m:['DecreaseDamage']}},Chanter:{helm:{x:['AmplifyHpHealGet']},pants:{m:['DecreaseDamage']},chest:{x:['DecreaseWeaponDamage']},cape:{x:['DecreaseCriticalDamage']}},Gladiator:{pants:{m:['DecreaseDamage']}},
  Sorcerer:{helm:{x:['AmplifyHpHealGet']},chest:{x:['DecreaseWeaponDamage']}},Ranger:{helm:{x:['DecreaseWeaponDamage']},chest:{x:['DecreaseWeaponDamage']},cape:{x:['DecreaseWeaponDamage']}},Elementalist:{helm:{x:['DecreaseWeaponDamage']},chest:{x:['DecreaseWeaponDamage']}}};
const isPas = x => /Passive|SO_SKILL_038/.test(x[2]);
const rollSkills = cls => { const f=L=>L.map(n=>DB_SK[cls].findIndex(x=>x[0]===n)).filter(i=>i>=0), D=ROLL_SK[cls]||{p:[],a:[]}; return {p:f(D.p),a:f(D.a)}; };
// Ein Teil gegen die Vorgabe halten. want: {p,a} mit Nummern aus DB_SK
function rollTarget(S, id, want) { const g=S.gear[id], it=findItem(id,g.item,S.cls), P=pool(id,it), base=id.replace(/\d$/,''), n=it.lines+(it.fuse?1:0), L=Array.from({length:n},(_,i)=>g.lines[i]||null);
  const A=ROLL_ST[base]||{m:[]}, B=(ROLL_CL[S.cls]||{})[base]||{}, W=rollWeights(id,it,[]), sum=W.reduce((a,x)=>a+x[1],0)||1, ch=k=>((W.find(x=>x[0]===k)||[0,0])[1])/sum;
  let must=it.deity?[...new Set(bestLines(S,id,'dmg').map(l=>l[0]))].slice(0,n):[...new Set([...A.m,...(B.m||[])])].filter(k=>P[k]).sort((a,b)=>ch(b)-ch(a)); const extra=it.deity?[]:[...new Set([...(A.x||[]),...(B.x||[])])].filter(k=>P[k]&&!must.includes(k));
  const skOk=!it.deity&&!/^(weapon|guard)$/.test(base)&&W.some(x=>x[0]==='SKILL'), cnt=skCount(S), need=j=>{ const lv=skLevel(S,j,cnt), t=skTarget(S,j); return lv==null||!t||lv<t||L.some(l=>l&&l[0]==='SKILL'&&l[2]===j)?0:1; }, sk=skOk?(base==='ring'?[...want.a].sort((a,b)=>need(a)-need(b)):want.p):[], at=k=>L.findIndex(l=>l&&l[0]===k), skAt=j=>L.findIndex(l=>l&&l[0]==='SKILL'&&l[2]===j);
  const mk=(type,k,j)=>{ const i=type==='sk'?skAt(j):at(k); return {type,k,j,i,has:i>=0,ch:ch(type==='sk'?'SKILL':k),r:P[k]}; };
  const M=must.map(k=>mk('spec',k)), O=[...(it.deity||!P.WeaponFixingDamage?[]:[mk('atk','WeaponFixingDamage')]),...sk.slice(0,2).map(j=>mk('sk','SKILL',j)),...extra.map(k=>mk('extra',k)),...sk.slice(2).map(j=>mk('sk','SKILL',j))];
  const T=M.length>n?[...M.filter(x=>x.has),...M.filter(x=>!x.has)].slice(0,n):[...M,...[...O.filter(x=>x.has),...O.filter(x=>!x.has)].slice(0,n-M.length)], ord={spec:0,atk:1,sk:2,extra:3}; T.sort((a,b)=>ord[a.type]-ord[b.type]);
  for (const x of T) { if (!x.has) { x.st='miss'; continue; } const v=L[x.i][1]; x.v=v; x.st=x.type==='sk'||!x.r||v>=x.r[1]-(x.r[1]-x.r[0])*.3?'ok':'up'; x.full=x.r&&v>=x.r[1]; }
  const used=new Set(T.filter(x=>x.has).map(x=>x.i)); return {it,n,T,P,L,spare:L.map((l,i)=>i).filter(i=>!used.has(i))}; }
// B: echter Stand (bestimmt Liste und Reihenfolge), S: angezeigter Stand, von dem aus die Gewinne zählen
function rollPlan(B, S, want) {
  const meas=X=>{ const c=cpS(X), t=totals(X); return [c,index(t,X.target)]; }, diff=(b,a)=>[b[0]-a[0],a[1]>0?b[1]/a[1]-1:0];
  const put=(X,id,it,i,l,fuse)=>{ const g=X.gear[id]; if (fuse) g.fuse=true; while (g.lines.length<i) g.lines.push(null); g.lines[i]=l?[...l]:null; return X; }, mid=r=>Math.round((r[0]+r[1])/2);
  const b0=meas(B), s0=meas(S), out=[], rest=[];
  for (const [id,g,it] of gearOn(B)) { if (!it.lines||!S.gear[id]||S.gear[id].item!==g.item) continue; if (it.custom) { rest.push({id,it,why:'custom'}); continue; }
    const R=rollTarget(B,id,want), drop=i=>{ const l=R.L[i]; return !l?-1:meas(B)[0]-meas(put(copyS(B),id,it,i,null))[0]; };
    const room=R.spare.map(i=>[i,it.fuse&&!g.fuse&&i>=it.lines?-2:drop(i)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]), skx=new Set(R.L.filter(l=>l&&l[0]==='SKILL').map(l=>l[2]));
    const rows=R.T.map(x=>{ const y={...x}; if (x.st==='miss') { y.i=room.shift(); y.to=x.type==='sk'?['SKILL',1,x.j]:[x.k,mid(x.r)]; } else if (x.st==='up') y.to=[x.k,x.r[1]]; if (y.to==null||y.i==null) return {...y,to:null};
      y.own=g.lines[y.i]||null; y.fuse=it.fuse&&!g.fuse&&y.i>=it.lines; y.tried=JSON.stringify(S.gear[id].lines[y.i]||null)!==JSON.stringify(y.own); y.g=y.tried?[0,0]:diff(meas(put(copyS(S),id,it,y.i,y.to,y.fuse)),s0); return y; });
    const todo=rows.filter(x=>x.to), all=(X,L)=>L.reduce((T,l)=>put(T,id,it,l.i,l.to,l.fuse),copyS(X)), open=todo.filter(x=>!x.tried), c=(t,s)=>rows.filter(x=>x.type===t&&x.st===s).length;
    const o={id,it,rows,T:all(S,open),gb:todo.length?diff(meas(all(B,todo)),b0):[0,0],g:open.length?diff(meas(all(S,open)),s0):[0,0],tried:todo.some(x=>x.tried),spec:[c('spec','ok'),rows.filter(x=>x.type==='spec').length],unk:R.L.some(l=>l&&l[0]==='SKILL'&&l[2]==null)};
    o.w=(c('spec','miss')*100+c('spec','up')*40+c('atk','miss')*12+c('sk','miss')*10+c('atk','up')*5+c('extra','miss'))*(o.it.deity?.2:1); if (todo.length) out.push(o); else rest.push({...o,why:'best'}); }
  out.sort((a,b)=>b.w-a.w||b.gb[0]-a.gb[0]); cpS(S); return {out,rest}; }
