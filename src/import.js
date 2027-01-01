// NC-Daten (grab.js) in einen Build übersetzen
const NC_SLOT = {MainHand:'weapon',SubHand:'guard',Helmet:'helm',Shoulder:'shoulder',Torso:'chest',Pants:'pants',Gloves:'gloves',Boots:'boots',Cape:'cape',Belt:'belt',Necklace:'neck',Earring1:'ear1',Earring2:'ear2',Ring1:'ring1',Ring2:'ring2',Bracelet1:'brace1',Bracelet2:'brace2',Rune1:'rune1',Rune2:'rune2',Amulet:'amulet'};
const NC_GRADE = {Common:1,Rare:2,Legend:3,Epic:3,Unique:4,Special:4,Hero:5,Mythic:5};
const EN_KEY = Object.fromEntries(Object.entries(STAT).map(([k,v])=>[v[1].toLowerCase(),k]));
const ncVal = (k,v) => { const x=parseFloat(String(v).replace(/[+,\s]/g,'')); return Math.round(STAT[k][2]==='p'&&String(v).includes('%')?x*100:x); };
const ncDesc = s => { const m=String(s).match(/^(.+?)\s*([+-][\d.,]+\s*%?)$/), k=m&&EN_KEY[m[1].trim().toLowerCase()]; return k?[k,ncVal(k,m[2])]:null; };
const nearStone = (k,v) => { let b=null; (MS[k]||[]).forEach((q,t)=>q&&q.forEach((x,i)=>{ const d=Math.abs(x-v); if (!b||d<b[0]) b=[d,t,i]; })); return b?[k,b[1],b[2]]:null; };
function fromNC(d, target, pets) { // -> {S, miss:[Texte, die nicht zugeordnet werden konnten]}
  const c=d&&CLS.find(c=>c[2]===d.cls); if (!c) return null;
  const S=emptyState(c[0]), miss=[], ak={}, bare=s=>s.replace(/ \(PvP\)| \(PvE\)/,'').toLowerCase(); S.race=+d.race===1?'L':'D'; if (target) S.target={...target}; if (pets) S.pets={...pets}; if (d.w) { const i=wingOf(d.w[0]); if (i>=0) { S.we=i; S.wi[i]=d.w[1]; } }
  for (const x of d.it||[]) {
    if (/^Arcana/.test(x.p)) { const i=ARC_TYPES.findIndex(t=>x.n.startsWith(t[0]+' ')), set=Object.keys(ARC_SETS).find(k=>x.n.endsWith(' '+ARC_SETS[k][0])), g=NC_GRADE[x.g];
      if (i>=0&&set&&ARC_DEITY[i][set]&&ARC_GRADE[g]) { S.arc[i]={set:+set,grade:g,enh:Math.min(x.e,ARC_GRADE[g][2])}; if (x.ak) ak[i]=x.ak; } else miss.push(x.n); continue; }
    const id=NC_SLOT[x.p]; if (!id) continue;
    const subs=(x.s||[]).filter(s=>STAT[s[0]]||void miss.push(s[0])), sk=(x.k||[]).map(z=>Array.isArray(z)?z:[z]);
    let it=items(id,c[0]).find(i=>bare(i.name)===bare(x.n)&&(!x.l||i.il===x.l));
    if (!it) { const main={}; for (const [k,lo,hi,ex] of x.m||[]) { const add=(k,v)=>{ if (STAT[k]&&v) main[k]=(main[k]||0)+v; }, e=parseFloat(ex)||0;
        if (k==='WeaponFixingDamage'&&lo&&id==='weapon') { main.WeaponMin=+lo+e; main.WeaponMax=+hi+e; } else if (STAT[k]) add(k,ncVal(k,hi)+ncVal(k,ex)); }
      it=customItem('~'+JSON.stringify([x.n,x.d||x.n,x.l||0,NC_GRADE[x.g]||4,(x.s||[]).length+sk.length,(x.t||[]).length,main])); }
    const P=pool(id,it), top=(k,v)=>!it.custom&&P[k]&&STAT[k][2]==='p'&&P[k][1]>v&&P[k][1]-v<10?P[k][1]:v; // NC rundet auf eine Nachkommastelle
    const ln=a=>[...subs.filter(s=>s[2]===a).map(s=>[s[0],top(s[0],ncVal(s[0],s[1]))]),...sk.filter(z=>z[0]===a).map(z=>{ const i=z[1]?skillOf(c[0],z[1]):-1; return i<0?['SKILL',1]:['SKILL',1,i]; })], own=ln(0).slice(0,it.lines);
    while (ln(1).length&&own.length<it.lines) own.push(null);
    const own0=itemIcon(SLOT[id].type,SLOT[id].pool,c[3],it);
    S.gear[id]={...(x.i&&x.i!==own0?{ic:x.i}:{}),...(x.u?{nid:String(x.u)}:{}),on:true,item:it.id,enh:x.e,amp:x.a,fuse:it.fuse&&ln(1).length>0,lines:[...own,...(it.fuse?ln(1).slice(0,1):[])],ms:(x.t||[]).slice(0,it.sock).map(([k,v])=>nearStone(k,ncVal(k,v)))};
  }
  for (const b in d.dae||{}) { if (!DAE_BOARDS.includes(b)) { miss.push(b); continue; } for (const t of d.dae[b]) { const e=ncDesc(t); if (e) (S.dae[b]??={})[e[0]]=e[1]; else miss.push(t); } }
  for (const b in d.dn||{}) if (DAE_BOARDS.includes(b)) { const at={}; nodesOf(S,b).forEach((n,i)=>at[n.r.toString(36)+n.c.toString(36)]=i); setBoard(S,b,(d.dn[b].match(/../g)||[]).map(x=>at[x]).filter(i=>i!==undefined).sort((x,y)=>x-y)); }
  const ti={}; for (const t of d.ti||[]) { const e=ncDesc(t); if (e) ti[e[0]]=(ti[e[0]]||0)+e[1]; else miss.push(t); } for (const [id,l] of d.to||[]) { const i=titleOf(id); if (i>=0) S.ti[i]=1; else for (const t of l) { const e=ncDesc(t); if (e) ti[e[0]]=(ti[e[0]]||0)+e[1]; } } for (const k in ti) S.extra.push(['Titel',k,ti[k]]);
  const src=totals(S,{src:1}).src; // Rest zu den angezeigten Punkten: Pantheon, Spezieskenntnis usw.
  if (Object.values(d.st||{}).some(v=>+v)) for (const k of [...MAIN,...DEITY]) { const r=(+(d.st||{})[k]||0)-(src[k]||[]).reduce((a,x)=>a+x[1],0); if (r) S.attr[k]=r; }
  S.who={n:d.n,sv:d.sv,gs:+(d.st||{}).ItemLevel||0,cp:d.cp,r:d.r,s:d.s,id:d.id,g:d.g,img:d.img,t:Date.now(),sig:d.sig||'',sk:d.sk||[],ak,sb:{}}; S.who.sb=skCount(S,false); skInit(S);
  return {S:clean(S),miss:[...new Set(miss)]};
}
