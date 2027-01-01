const kn = k => k[0]==='~'?TR(...GEN_X[k.slice(1)]):STAT[k]?TR(STAT[k][0],STAT[k][1]):k==='WeaponMax'?TR('Max. Angriff','Max Attack'):k;
// Optimizer: sucht für das gewählte Ziel die besten Rolls, Steine, Verstärkungen, Arkana usw.
const copyS = S => JSON.parse(JSON.stringify(S));
const score = (S,goal) => goal==='cp' ? cpS(S) : index(totals(S),S.target);
const gearOn = S => SLOTS.filter(s=>S.gear[s.id]&&S.gear[s.id].on).map(s=>[s.id,S.gear[s.id],findItem(s.id,S.gear[s.id].item,S.cls)]).filter(x=>x[2]);
const daeOf = S => S.cls==='Fighter' ? DAE.Fighter : DAE.std;
const valOf = (S,goal) => { cpS(S); return goal==='cp' ? t=>cpScore(t) : t=>index(t,S.target)+cpScore(t)*1e-6; }; // bei gleichem Schaden entscheidet die Kampfkraft
const stoneKeys = (S,goal='dmg') => { const f=valOf(S,goal), b=f(totals(S)); return Object.keys(MS).filter(k=>MS[k][2]&&f(totals(S,{add:[[k,MS[k][2][2]]]}))>b); };
function bestStones(S0, id, keys=stoneKeys(S0), goal='dmg') { // je Fassung der Stein mit dem größten Plus, höchste Stufe
  const g=S0.gear[id], it=findItem(id,g.item,S0.cls), out=[], T={...S0,gear:{...S0.gear,[id]:{...g,on:true,ms:[]}}}, f=valOf(S0,goal);
  for (let n=0;n<it.sock;n++) { let b=null, bv=f(totals(T,{add:out.filter(Boolean).map(m=>[m[0],MS[m[0]][2][2]])})); for (const k of keys) { const v=f(totals(T,{add:[...out.filter(Boolean).map(m=>[m[0],MS[m[0]][2][2]]),[k,MS[k][2][2]]]})); if (v>bv+1e-9) { bv=v; b=[k,2,2]; } } out.push(b); }
  return out;
}
function bestArcana(S, goal='dmg') {
  const f=valOf(S,goal), sc=T=>f(totals(T)); let win=null, wv=-1;
  for (const k in ARC_SETS) { const T={...S,arc:[...S.arc]}, one=(i,s)=>ARC_DEITY[i][s]?{set:+s,grade:4,enh:5}:null; T.arc=T.arc.map((_,i)=>one(i,k)||one(i,5)); let v=sc(T);
    for (let go=true;go;) { go=false; for (let i=0;i<6;i++) for (const s in ARC_DEITY[i]) { const old=T.arc[i]; T.arc[i]=one(i,s); const x=sc(T); if (x>v*1.000001) { v=x; go=true; } else T.arc[i]=old; } }
    if (v>wv) { wv=v; win=T.arc; } }
  return win;
}
const panKnown = S => !S.who||(S.who.q?S.pan.some(Boolean)||Object.keys(S.pu).length>0:S.pan.every(Boolean)); // NC zeigt das Pantheon nicht, erst die Daten aus dem Spiel
function bestPan(S, goal='dmg') { // Plätze mit unbekannten Stücken bleiben, wie sie sind
  const T={...S,pan:S.pan.map(()=>null)}, A=PAN.filter(p=>p.r==='A'||p.r===S.race), sum=p=>Object.values(p.v).reduce((a,b)=>a+b,0), f=valOf(S,goal);
  T.pan.forEach((_,i)=>{ if (S.pu[i]) return; const t=i?i<5?'S':'F':'L'; let b=null,bv=-1; for (const p of A) { if (p.t!==t||T.pan.includes(p.id)) continue; T.pan[i]=p.id; const v=f(totals(T))*(1+sum(p)*1e-9); T.pan[i]=null; if (v>bv) { bv=v; b=p.id; } } T.pan[i]=b; });
  return T.pan;
}
// Genus Insight: je Platz alle möglichen Werte mit Höchstwert, bester zuerst -> {Art: [[k, max, Plus], ...] je Platz}
function genusRank(S, goal='dmg') {
  const f=valOf(S,goal), t0=totals(S), R={}; for (const g in GEN) R[g]=GEN_P[g].map((P,i)=>{ const t={...t0}, c=S.ge[g]&&S.ge[g][i]; if (c&&c[0][0]!=='~') t[c[0]]=(t[c[0]]||0)-c[1]; const b=f(t);
    return Object.entries(P).filter(([k])=>k[0]!=='~').map(([k,m])=>[k,m,f({...t,[k]:(t[k]||0)+m})-b]).sort((a,b)=>b[2]-a[2]); }); return R;
}
const bestGenus = (S,goal) => Object.fromEntries(Object.entries(genusRank(S,goal)).map(([g,L])=>[g,L.map(l=>[l[0][0],l[0][1]])]));
function bestWing(S, goal='dmg') { const t={...totals(S)}, f=valOf(S,goal), w=WINGS[S.we]; if (w) for (const [k,v] of w.eq) t[k]-=v; let b=-1,bv=-1; WINGS.forEach((w,i)=>{ const x={...t}; for (const [k,v] of w.eq) x[k]=(x[k]||0)+v; const v=f(x); if (v>bv) { bv=v; b=i; } }); return b; }
const titleFor = (S,t) => t.f.includes(S.race==='L'?'1':'2')||t.f.includes('3');
const AREA = { // was "am besten" für jeden Bereich heißt
  lines(S,goal){ for (const [id,g,it] of gearOn(S)) if (it.lines&&!it.custom) { g.fuse=!!it.fuse; g.lines=bestLines(S,id,goal); } },
  ms(S,goal){ const k=stoneKeys(S,goal); for (const [id,g,it] of gearOn(S)) if (it.sock) g.ms=bestStones(S,id,k,goal); },
  enh(S){ for (const [,g,it] of gearOn(S)) if (!it.custom) { g.enh=it.enhMax; g.amp=it.ampMax; } },
  arc(S,goal){ S.arc=bestArcana(S,goal); }, pan(S,goal){ if (panKnown(S)) S.pan=bestPan(S,goal); },
  dae(S){ for (const b of DAE_BOARDS) setBoard(S,b,allNodes(S,b)); },
  gen(S,goal){ S.ge=bestGenus(S,goal); },
  pets(S){ PETS.forEach((p,i)=>{ if (p.g!=='s'&&(petHere(S,p)||S.pets[i])) S.pets[i]=3; }); },
  wing(S,goal){ S.we=bestWing(S,goal); WINGS.forEach((w,i)=>{ S.wi[i]=10; }); },
  ti(S){ TITLES.forEach((t,i)=>{ if (titleFor(S,t)) S.ti[i]=1; }); }
};
// Überblick: je Bereich der Unterschied zwischen jetzt und dem Bestmöglichen
function areas(S, goal) { const a=cpS(S), b=index(totals(S),S.target); return Object.keys(AREA).filter(k=>k!=='pan'||panKnown(S)).map(k=>{ const T=copyS(S); AREA[k](T,goal); const c=cpS(T)-a, d=b>0?index(totals(T),S.target)/b-1:0; return {k,T,cp:c,d}; }); }
// what: {gear: höchstes Itemlevel oder 0, dazu die Bereiche aus AREA als Schalter}
function optimize(S0, goal, what) {
  const S=copyS(S0);
  if (what.gear) for (const s of SLOTS) if ('wgac'.includes(s.type)) { const g=S.gear[s.id], L=items(s.id,S.cls).filter(i=>i.il<=what.gear), cur=g&&findItem(s.id,g.item,S.cls); if (!L.length||cur&&cur.il>=L[0].il) continue;
    const it=L.find(i=>cur&&i.fam===cur.fam&&i.il===L[0].il)||L[0], n=S.gear[s.id]={...newGear(it),ms:g?g.ms.slice(0,it.sock):[]}; if (!what.lines&&it.lines) n.lines=bestLines(S,s.id,goal); }
  for (const k of ['enh','dae','pets','ti','wing','pan','arc','gen']) if (what[k]) AREA[k](S,goal);
  for (let pass=0;pass<2;pass++) for (const k of ['lines','ms','arc']) if (what[k]) AREA[k](S,goal);
  return S;
}
// Einzelne nächste Schritte je Teil, nach Plus sortiert: {id|null, where, text, hint, d, S}
function nextSteps(S, goal='dmg') {
  const sk=stoneKeys(S,goal), base=score(S,goal)||1, c0=cpS(S), x0=index(totals(S),S.target), out=[], nm=k=>TR(STAT[k][0],STAT[k][1]), pct=x=>x.toLocaleString(LANG==='en'?'en-US':'de-DE',{maximumFractionDigits:0})+(LANG==='en'?'%':' %'), mid=r=>Math.round((r[0]+r[1])/2);
  const go=(id,where,text,f,hint='')=>{ const T=copyS(S); f(T); const d=score(T,goal)/base-1; if (d>5e-5) out.push({id,where,text,hint,d,c:cpS(T)-c0,dm:x0>0?index(totals(T),S.target)/x0-1:0,S:T,ms:/^(Steine|Stones): /.test(text)}); };
  for (const [id,g,it] of gearOn(S)) { const w=TR(SLOT[id].de,SLOT[id].en), L=items(id,S.cls), iname=i=>`${TR(i.de,i.name)} (${i.il})`;
    const next=f=>[...L].reverse().find(i=>i.il>it.il&&f(i)), up=next(i=>!/Dragon Lord/.test(i.name))||next(()=>1);
    if (it.custom) { const n=up||L[0]; go(id,w,TR('Ersetzen durch ','Replace with ')+iname(n),T=>{ const P=pool(id,n); T.gear[id]={...newGear(n),enh:Math.min(g.enh,n.enhMax),ms:g.ms.slice(0,n.sock)}; if (n.lines) T.gear[id].lines=bestLines(T,id,goal).map(l=>P[l[0]]?[l[0],mid(P[l[0]])]:l); },n.lines?TR('mit guten Linien, mittlere Rolls','with good lines, average rolls'):''); continue; }
    if (up&&it.lines) go(id,w,TR('Nächste Stufe: ','Next tier: ')+iname(up),T=>{ T.gear[id]=swapItem(S,id,up); },TR('gleiche Roll-Qualität, gleiche Verstärkung','same roll quality, same enhancement'));
    if (g.enh<it.enhMax) go(id,w,TR('Verstärkung','Enhance')+` +${g.enh} → +${it.enhMax}`,T=>{T.gear[id].enh=it.enhMax});
    if (g.amp<it.ampMax) go(id,w,TR('Zenit-Verstärkung','Amplify')+` +${g.amp} → +${g.amp+1}`,T=>{T.gear[id].amp++});
    if (it.lines) { const P=pool(id,it), n=it.lines+(g.fuse&&it.fuse?1:0), free=Object.keys(P).filter(k=>!g.lines.some(l=>l&&l[0]===k));
      const val=(i,l,T=copyS(S))=>{ for (let j=0;j<i;j++) T.gear[id].lines[j]??=null; T.gear[id].lines[i]=l; return score(T,goal); };
      let worst=0, wv=-1; for (let i=0;i<n;i++) { const v=val(i,null)-(g.lines[i]&&g.lines[i][0]==='SKILL'&&skillSlot(id)?base*.004:0); if (v>wv) { wv=v; worst=i; } } // die Linie, deren Verlust am wenigsten kostet
      const good=free.map(k=>[k,val(worst,[k,mid(P[k])])/base-1]).filter(x=>x[1]>.002).sort((a,b)=>b[1]-a[1]);
      if (good.length) { const W=rollWeights(id,it,g.lines.filter((l,j)=>l&&j!==worst&&l[0]!=='SKILL').map(l=>l[0])), sum=W.reduce((a,x)=>a+x[1],0), ch=W.filter(x=>good.some(y=>y[0]===x[0])).reduce((a,x)=>a+x[1],0)/sum, o=g.lines[worst];
        go(id,w,(o?TR(`„${nm(o[0])}“ neu rollen auf `,`Reroll “${nm(o[0])}” to `):TR('Leere Linie rollen auf ','Roll empty line to '))+nm(good[0][0]),T=>{ for (let j=0;j<worst;j++) T.gear[id].lines[j]??=null; T.gear[id].lines[worst]=[good[0][0],mid(P[good[0][0]])]; },
          (good.length>1?TR('auch gut: ','also good: ')+good.slice(1,4).map(x=>nm(x[0])).join(', ')+'; ':'')+(it.deity?TR('mittlerer Roll','average roll'):TR(`Treffer bei etwa ${pct(ch*100)} der Versuche, mittlerer Roll`,`hits on about ${pct(ch*100)} of tries, average roll`))); }
      if (it.fuse&&!g.fuse) { const T=copyS(S); T.gear[id].fuse=true; while (T.gear[id].lines.length<it.lines) T.gear[id].lines.push(null); const k=free.map(k=>{ T.gear[id].lines[it.lines]=[k,mid(P[k])]; return [k,score(T,goal)]; }).sort((a,b)=>b[1]-a[1])[0]; if (k) { T.gear[id].lines[it.lines]=[k[0],mid(P[k[0]])]; go(id,w,TR('Seelenfusion, Zusatzlinie ','Soul Fuse, extra line ')+nm(k[0]),X=>{X.gear[id]=T.gear[id]},TR('mittlerer Roll','average roll')); } }
    }
    if (it.sock) { const m=bestStones(S,id,sk,goal); go(id,w,TR('Steine: ','Stones: ')+[...new Set(m.filter(Boolean).map(x=>nm(x[0])))].join(', '),X=>{X.gear[id].ms=m},TR('alle Fassungen mit Höchstwert','all sockets at top value')); } }
  { const arc=bestArcana(S,goal); go(null,TR('Arkana','Arcana'),TR('Beste Kombination auf +5: ','Best combination at +5: ')+Object.entries(arc.reduce((a,x)=>(a[x.set]=(a[x.set]||0)+1,a),{})).map(([k,n])=>n+'× '+TR(ARC_SETS[k][2],ARC_SETS[k][0])).join(', '),T=>{T.arc=arc});
    if (panKnown(S)) { const p=bestPan(S,goal); go(null,'Pantheon',TR('Beste Stücke einsetzen','Use the best pieces'),T=>{T.pan=p}); }
    { const R=genusRank(S,goal); for (const f in GEN) { let w=null; R[f].forEach((l,i)=>{ const c=S.ge[f]&&S.ge[f][i], h=c?(l.find(x=>x[0]===c[0])||[0,1,0]):[0,1,0], now=c?h[2]*c[1]/h[1]:0, d=l[0][2]*.75-now; if (d>0&&(!w||d>w.d)) w={d,i,l}; }); if (w) go(null,'Genus Insight',TR(`${GEN[f][0]}, Platz ${w.i+1}: ${kn(w.l[0][0])}`,`${GEN[f][1]}, slot ${w.i+1}: ${kn(w.l[0][0])}`),T=>{ T.ge[f]??=Array(9).fill(null); T.ge[f][w.i]=[w.l[0][0],Math.round(w.l[0][1]*.75)]; },TR('auch gut: ','also good: ')+w.l.slice(1,4).map(x=>kn(x[0])).join(', ')+TR('; mittlerer Roll','; average roll')); } }
    if (S.who?S.who.q:Object.keys(S.wi).length) { const b=bestWing({...S},goal), own=WINGS.map((w,i)=>i).filter(i=>i in S.wi); let best=S.we,bv=-1; const f=valOf(S,goal); for (const i of own) { const v=f(totals({...S,we:i})); if (v>bv) { bv=v; best=i; } } if (best!==S.we&&best>=0) go(null,TR('Flügel','Wings'),TR('Anlegen: ','Equip: ')+TR(WINGS[best].de,WINGS[best].en),T=>{T.we=best},TR('hast du schon','you already own them')); if (b!==S.we&&!(b in S.wi)) go(null,TR('Flügel','Wings'),TR('Besorgen und anlegen: ','Get and equip: ')+TR(WINGS[b].de,WINGS[b].en),T=>{T.we=b;T.wi[b]=0}); }
    for (const b of DAE_BOARDS) { const w=bestWay(S,b); if (w) go(null,'Daevanion',TR(`${b}, ${w.p.length} Punkte bis ${w.t}`,`${b}, ${w.p.length} points to ${w.t}`),T=>setBoard(T,b,[...(T.dn[b]||[]),...w.p].sort((x,y)=>x-y))); }
    const P=petPlan(S)[0]; if (P) go(null,'Pets',TR(`${PETS[P.i].de} auf Stufe 3`,`${PETS[P.i].en} to level 3`),T=>{T.pets[P.i]=3},TR(`${P.souls} Seelen`,`${P.souls} souls`)); }
  return out.sort((a,b)=>b.d-a.d);
}
// Note je Teil: Roll-CP der Linien im Verhältnis zum besten möglichen Ergebnis auf genau diesem Teil
const GRADES = [[.85,'S+'],[.7,'S'],[.55,'A'],[.4,'B'],[.25,'C'],[0,'D']];
function gradeOf(S, id, g=S.gear[id]) {
  const it=g&&findItem(id,g.item,S.cls); if (!it||!it.lines) return null; if (it.custom) return {p:0,g:'D'};
  const P=pool(id,it), n=it.lines, v=l=>l?it.deity?l[1]:lineCP(id,it,l[0],l[1],it.enhMax)||0:0;
  const best=it.deity?n*it.deity[1]:Object.keys(P).map(k=>v([k,P[k][1]])).sort((a,b)=>b-a).slice(0,n).reduce((a,b)=>a+b,0);
  const p=best?g.lines.map(v).sort((a,b)=>b-a).slice(0,n).reduce((a,b)=>a+b,0)/best:0; return {p,g:GRADES.find(x=>p>=x[0])[1]};
}
// Jede Linie einordnen: ok = gehört hierher (und ist am Maximum), mid = gehört hierher, bad = [Ersatz]. Die schwächste Linie weicht zuerst.
function lineStates(S, id, goal) {
  const g=S.gear[id], it=g&&findItem(id,g.item,S.cls); if (!it||!it.lines||it.custom) return null;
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
// Daevanion: der Weg mit dem meisten Schaden je Punkt
function bestWay(S, b) { const N=nodesOf(S,b), open=new Set(S.dn[b]||[]), base=score(S,'dmg'), nm=k=>TR(STAT[k][0],STAT[k][1]); let best=null;
  if (S.dae[b]&&!S.dn[b]) return null;
  N.forEach((n,i)=>{ if (n.start||open.has(i)||!n.fx.length) return; const p=pathTo(N,open,i); if (!p.length||p.length>14) return; const add=p.flatMap(x=>N[x].fx), d=(index(totals(S,{add}),S.target)/base-1)/p.length; if (d>1e-7&&(!best||d>best.d)) best={d,p,t:n.fx.map(f=>nm(f[0])).join(', ')}; });
  return best; }
// Pets nach Kampfkraft je Seele; nur was man in der eigenen Fraktion oder im Abgrund findet
const petHere = (S,p) => p.r!=='-'&&(p.r.includes('X')||p.r.includes('B')||p.r.includes(S.race==='L'?'V':'A'));
function petPlan(S) { return PETS.flatMap((p,i)=>{ const lv=S.pets[i]||0; if (lv===3||p.g==='s'||!petHere(S,p)) return []; const cp=petCP(p.g,3)-petCP(p.g,lv), souls=105-PET_SOULS[lv]; return [{i,cp,souls}]; }).sort((a,b)=>b.cp/b.souls-a.cp/a.souls); }
