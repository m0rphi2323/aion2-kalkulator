// Optimizer: sucht für das gewählte Ziel die besten Rolls, Steine, Verstärkungen, Arkana usw.
const copyS = S => JSON.parse(JSON.stringify(S));
const score = (S,goal) => goal==='cp' ? gearCP(S) : index(totals(S),S.target);
const gearOn = S => SLOTS.filter(s=>S.gear[s.id]&&S.gear[s.id].on).map(s=>[s.id,S.gear[s.id],findItem(s.id,S.gear[s.id].item,S.cls)]).filter(x=>x[2]);
const daeOf = S => S.cls==='Fighter' ? DAE.Fighter : DAE.std;
const stoneKeys = S => { const b=score(S,'dmg'); return Object.keys(MS).filter(k=>MS[k][2]&&index(totals(S,{add:[[k,MS[k][2][2]]]}),S.target)>b); }; // nur Steine, die hier Schaden bringen
function bestStones(S, id, keys=stoneKeys(S)) { // je Fassung der Stein mit dem größten Schadensplus, höchste Stufe
  const g=S.gear[id], it=findItem(id,g.item,S.cls), out=[];
  for (let n=0;n<it.sock;n++) { let b=null, bv=0; for (const k of keys) { const m=[k,2,2]; g.ms=[...out,m]; const v=score(S,'dmg'); if (v>bv+1e-9) { bv=v; b=m; } } out.push(b); }
  return out;
}
function bestArcana(S) {
  let win=null, wv=-1;
  for (const k in ARC_SETS) { const T=copyS(S), one=(i,s)=>ARC_DEITY[i][s]?{set:+s,grade:4,enh:5}:null; T.arc=T.arc.map((_,i)=>one(i,k)||one(i,5)); let v=score(T,'dmg');
    for (let go=true;go;) { go=false; for (let i=0;i<6;i++) for (const s in ARC_DEITY[i]) { const old=T.arc[i]; T.arc[i]=one(i,s); const x=score(T,'dmg'); if (x>v*1.000001) { v=x; go=true; } else T.arc[i]=old; } }
    if (v>wv) { wv=v; win=T.arc; } }
  return win;
}
function bestPan(S) {
  const T=copyS(S), A=PAN.filter(p=>p.r==='A'||p.r===S.race), sum=p=>Object.values(p.v).reduce((a,b)=>a+b,0); T.pan.fill(null);
  T.pan.forEach((_,i)=>{ const t=i?i<5?'S':'F':'L'; let b=null,bv=-1; for (const p of A) { if (p.t!==t||T.pan.includes(p.id)) continue; T.pan[i]=p.id; const v=score(T,'dmg')*(1+sum(p)*1e-9); T.pan[i]=null; if (v>bv) { bv=v; b=p.id; } } T.pan[i]=b; });
  return T.pan;
}
// what: {gear: höchstes Itemlevel oder 0, enh, lines, ms, arc, pan, dae}
function optimize(S0, goal, what) {
  const S=copyS(S0);
  if (what.gear) for (const s of SLOTS) if ('wgac'.includes(s.type)) { const g=S.gear[s.id], L=items(s.id,S.cls).filter(i=>i.il<=what.gear), cur=g&&findItem(s.id,g.item,S.cls); if (!L.length||cur&&cur.il>=L[0].il) continue;
    const it=L.find(i=>cur&&i.fam===cur.fam&&i.il===L[0].il)||L[0]; S.gear[s.id]={...newGear(it),ms:g?g.ms.slice(0,it.sock):[]}; }
  const G=gearOn(S), sk=what.ms?stoneKeys(S):[];
  if (what.enh) for (const [,g,it] of G) if (!it.custom) { g.enh=it.enhMax; g.amp=it.ampMax; }
  if (what.dae) for (const b of DAE_BOARDS) setBoard(S,b,allNodes(S,b));
  if (what.pan) S.pan=bestPan(S);
  if (what.arc) S.arc=bestArcana(S);
  for (let pass=0;pass<2;pass++) for (const [id,g,it] of G) {
    if (what.lines&&it.lines&&!it.custom) { g.fuse=!!it.fuse; g.lines=bestLines(S,id,goal==='cp'?'cp':'dmg'); } else if (what.gear&&it.lines&&!g.lines.some(Boolean)) g.lines=bestLines(S,id,goal==='cp'?'cp':'dmg');
    if (what.ms&&it.sock) g.ms=bestStones(S,id,sk); }
  if (what.arc) S.arc=bestArcana(S);
  return S;
}
// Einzelne nächste Schritte je Teil, nach Plus sortiert: {id|null, where, text, hint, d, S}
function nextSteps(S, goal='dmg') {
  const sk=stoneKeys(S), base=score(S,goal)||1, out=[], nm=k=>TR(STAT[k][0],STAT[k][1]), pct=x=>x.toLocaleString(LANG==='en'?'en-US':'de-DE',{maximumFractionDigits:0})+(LANG==='en'?'%':' %'), mid=r=>Math.round((r[0]+r[1])/2);
  const go=(id,where,text,f,hint='')=>{ const T=copyS(S); f(T); const d=score(T,goal)/base-1; if (d>5e-5) out.push({id,where,text,hint,d,S:T,ms:/^(Steine|Stones): /.test(text)}); };
  for (const [id,g,it] of gearOn(S)) { const w=TR(SLOT[id].de,SLOT[id].en), L=items(id,S.cls), iname=i=>`${TR(i.de,i.name)} (${i.il})`;
    const next=f=>[...L].reverse().find(i=>i.il>it.il&&f(i)), up=next(i=>!/Dragon Lord/.test(i.name))||next(()=>1);
    if (it.custom) { const n=up||L[0]; go(id,w,TR('Ersetzen durch ','Replace with ')+iname(n),T=>{ const P=pool(id,n); T.gear[id]={...newGear(n),enh:Math.min(g.enh,n.enhMax),ms:g.ms.slice(0,n.sock)}; if (n.lines) T.gear[id].lines=bestLines(T,id,goal).map(l=>[l[0],mid(P[l[0]])]); },n.lines?TR('mit guten Linien, mittlere Rolls','with good lines, average rolls'):''); continue; }
    if (up&&it.lines) go(id,w,TR('Nächste Stufe: ','Next tier: ')+iname(up),T=>{ T.gear[id]=swapItem(S,id,up); },TR('gleiche Roll-Qualität, gleiche Verstärkung','same roll quality, same enhancement'));
    if (g.enh<it.enhMax) go(id,w,TR('Verstärkung','Enhance')+` +${g.enh} → +${it.enhMax}`,T=>{T.gear[id].enh=it.enhMax});
    if (g.amp<it.ampMax) go(id,w,TR('Zenit-Verstärkung','Amplify')+` +${g.amp} → +${g.amp+1}`,T=>{T.gear[id].amp++});
    if (it.lines) { const P=pool(id,it), n=it.lines+(g.fuse&&it.fuse?1:0), free=Object.keys(P).filter(k=>!g.lines.some(l=>l&&l[0]===k));
      const val=(i,l,T=copyS(S))=>{ for (let j=0;j<i;j++) T.gear[id].lines[j]??=null; T.gear[id].lines[i]=l; return score(T,goal); };
      let worst=0, wv=-1; for (let i=0;i<n;i++) { const v=val(i,null); if (v>wv) { wv=v; worst=i; } } // die Linie, deren Verlust am wenigsten kostet
      const good=free.map(k=>[k,val(worst,[k,mid(P[k])])/base-1]).filter(x=>x[1]>.002).sort((a,b)=>b[1]-a[1]);
      if (good.length) { const W=rollWeights(id,it,g.lines.filter((l,j)=>l&&j!==worst&&l[0]!=='SKILL').map(l=>l[0])), sum=W.reduce((a,x)=>a+x[1],0), ch=W.filter(x=>good.some(y=>y[0]===x[0])).reduce((a,x)=>a+x[1],0)/sum, o=g.lines[worst];
        go(id,w,(o?TR(`„${nm(o[0])}“ neu rollen auf `,`Reroll “${nm(o[0])}” to `):TR('Leere Linie rollen auf ','Roll empty line to '))+nm(good[0][0]),T=>{ for (let j=0;j<worst;j++) T.gear[id].lines[j]??=null; T.gear[id].lines[worst]=[good[0][0],mid(P[good[0][0]])]; },
          (good.length>1?TR('auch gut: ','also good: ')+good.slice(1,4).map(x=>nm(x[0])).join(', ')+'; ':'')+(it.deity?TR('mittlerer Roll','average roll'):TR(`Treffer bei etwa ${pct(ch*100)} der Versuche, mittlerer Roll`,`hits on about ${pct(ch*100)} of tries, average roll`))); }
      if (it.fuse&&!g.fuse) { const T=copyS(S); T.gear[id].fuse=true; while (T.gear[id].lines.length<it.lines) T.gear[id].lines.push(null); const k=free.map(k=>{ T.gear[id].lines[it.lines]=[k,mid(P[k])]; return [k,score(T,goal)]; }).sort((a,b)=>b[1]-a[1])[0]; if (k) { T.gear[id].lines[it.lines]=[k[0],mid(P[k[0]])]; go(id,w,TR('Seelenfusion, Zusatzlinie ','Soul Fuse, extra line ')+nm(k[0]),X=>{X.gear[id]=T.gear[id]},TR('mittlerer Roll','average roll')); } }
    }
    if (it.sock&&goal==='dmg') { const T=copyS(S), m=bestStones(T,id,sk); go(id,w,TR('Steine: ','Stones: ')+[...new Set(m.filter(Boolean).map(x=>nm(x[0])))].join(', '),X=>{X.gear[id].ms=m},TR('alle Fassungen mit Höchstwert','all sockets at top value')); } }
  if (goal==='dmg') { const arc=bestArcana(S); go(null,TR('Arkana','Arcana'),TR('Beste Kombination auf +5: ','Best combination at +5: ')+Object.entries(arc.reduce((a,x)=>(a[x.set]=(a[x.set]||0)+1,a),{})).map(([k,n])=>n+'× '+TR(ARC_SETS[k][2],ARC_SETS[k][0])).join(', '),T=>{T.arc=arc});
    if (!S.who) { const p=bestPan(S); go(null,'Pantheon',TR('Beste Stücke einsetzen','Use the best pieces'),T=>{T.pan=p}); }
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
