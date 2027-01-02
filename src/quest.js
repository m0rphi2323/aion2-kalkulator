// Liest die Charakterdatei der Questlog-App (characters.json). Die App liest per Npcap mit, was das Spiel empfängt, und speichert es auf dem eigenen PC.
const QS = Object.fromEntries("1:STR,2:DEX,3:INT,4:CON,5:AGI,6:WIS,7:Justice,8:Freedom,9:Illusion,10:Life,11:Time,13:Destruction,14:Death,15:Wisdom,16:Destiny,17:Space,19:FixingDamage,28:AmplifyAllDamage,31:WeaponMax,32:AmplifyWeaponDamage,33:WeaponMin,38:CriticalAddDamage,41:CriticalDamageDefense,44:AmplifyCriticalDamage,47:DecreaseCriticalDamage,50:BossNpcAddDamage,51:BossNpcDefense,52:Defense,56:PvEAddDamage,57:PvEDamageDefense,58:PvPAddDamage,61:PvPDamageDefense,65:PvPAmplifyDamage,69:SealStoneAddDamage,70:DecreaseDamage,74:DecreaseWeaponDamage,76:PvPDecreaseDamage,98:BackAttackDamage,99:BackAttackDefense,100:BackAttackCritical,101:BackAttackCriticalResist,102:AmplifyBackAttack,103:DecreaseBackAttack,104:Accuracy,110:PvEAccuracy,113:PvPAccuracy,116:Evasion,122:PvEEvasion,125:PvPEvasion,128:Critical,132:PvPCritical,133:CriticalResist,136:PvPCriticalResist,146:AdditionalHitRate,147:AdditionalHitResistRate,158:AbnormalAccuracy,159:AbnormalResistance,193:HPMax,194:HPRegen,195:RestHPRegen,196:MaxHPRatio,197:MaxMPRatio,198:MPUseDecrease,199:MPMax,200:MPRegen,201:RestMPRegen,205:MoveSpeed,214:FlySpeed,215:CoolTimeDecrease,218:HpHealRate,220:HpPotionRate,221:HpPotionRegen,235:AmplifyHpHealGet,244:RestSPRegen,255:Block,256:BlockPierce,275:BattleHPRegen,276:BattleMPRegen,282:CombatSpeed,284:DefensePierce,298:FPMax,307:ArmorDefense,312:ArmorEvasion,317:WeaponFixingDamage,318:WeaponAccuracy,379:PvEAmplifyDamage,380:PvEDecreaseDamage,385:-CoolTimeDecrease,386:-MPUseDecrease,425:DamageRatio,426:DefenseRatio,427:AccuracyRatio,428:EvasionRatio,429:CriticalRatio,430:CriticalResistRatio,432:BlockRatio,442:Perfect,443:HardHit,444:Restoration,445:IronWall,446:PerfectResist,447:HardHitResist,448:IgnoreRestoration,449:IgnoreIronWall,520:BossNpcAmplifyDamage,521:BossNpcDecreaseDamage,534:AmplifySealStone,569:PvPBlock,587:FrontAttackDamage,588:FrontAttackDefense,589:AmplifyFrontAttack,590:DecreaseFrontAttack,591:FrontAttackCritical,592:FrontAttackCriticalResist".split(',').map(x=>x.split(':'))); // Stat-Nummern des Spiels
QS[242]='Stamina';
const wingOf = id => WINGS.findIndex(w=>w.ids.includes(String(id))), titleOf = id => TITLES.findIndex(t=>t.f.includes(String(id)[0])&&t.id===String(id).slice(1));
const q100 = {FPMax:1,Stamina:1,RestSPRegen:1};
function parseQL(j) { // -> Liste der eigenen Charaktere, neuester zuerst
  const num=x=>Number.isFinite(+x)?+x:0, arr=x=>Array.isArray(x)?x:[];
  return Object.values(j&&j.characters||{}).filter(c=>c&&/^\d{5,25}$/.test(c.id)&&CLS.some(k=>k[0].toLowerCase()===String(c.class).toLowerCase())).map(c=>{
    const o={img:String(c.id),n:String(c.name).slice(0,40),cls:CLS.find(k=>k[0].toLowerCase()===String(c.class).toLowerCase())[0],s:num(c.server),cp:num(c.combatPower),lv:num(c.level),at:num(c.updatedAt),gs:num(c.gearScore),pets:{},ti:[],wi:{},we:-1,ge:{},pan:[],st:{},it:[],gv:2};
    for (const x of arr(c.pets)) { const i=PET_ID.indexOf(String(x.pet)); if (i>=0&&x.level>0) o.pets[i]=Math.min(3,num(x.level)); }
    for (const x of arr(c.ownedTitles)) { const i=titleOf(x); if (i>=0) o.ti.push(i); }
    for (const x of arr(c.wings)) { const i=wingOf(x.wing); if (i>=0) o.wi[i]=Math.min(10,num(x.level)); }
    o.we=c.equippedWing?wingOf(c.equippedWing):-1;
    for (const g of arr(c.genus)) { const f={intellect:'c',feral:'f',nature:'n',trans:'v',special:'s'}[g.genus]; if (!f) continue; o.ge[f]=Array(9).fill(null); for (const e of arr(g.effects)) { const k=QS[e.option]||(GEN_Q[e.option]&&'~'+GEN_Q[e.option]); if (k&&k[0]!=='-'&&e.slot>=0&&e.slot<9) o.ge[f][e.slot]=[k,num(e.value)]; } }
    for (const x of arr(c.pantheon)) o.pan.push(num(x.deco));
    for (const x of arr(c.stats)) { const k=QS[x.stat]; if (!k) continue; if (k[0]==='-') o.st[k.slice(1)]=(o.st[k.slice(1)]||0)-num(x.value); else o.st[k]=(o.st[k]||0)+num(x.value)/(q100[k]?100:1); }
    for (const g of arr(c.gear)) { const soul=new Set(arr(g.soulStats).map(x=>x.stat)), ln=f=>arr(g.stats).filter(x=>soul.has(x.stat)===f&&QS[x.stat]&&STAT[QS[x.stat]]).map(x=>[QS[x.stat],num(x.value)]); o.it.push([String(g.item),num(g.enchant),ln(false),ln(true),arr(g.skills).map(x=>skillOf(o.cls,x.skill))]); }
    const nk=x=>{ const j=skillOf(o.cls,x.skill); return j<0?null:DB_SK[o.cls][j][0]; }; o.sk=arr(c.skills).map(x=>[nk(x),num(x.level),0]).filter(x=>x[0]); o.ak={};
    for (const g of arr(c.gear)) { const i={8101:1,8102:4,8103:2,8104:0,8105:3,8106:5}[String(g.item).slice(0,4)]; if (i===undefined) continue; const m={}; for (const x of arr(g.skills)) { const n=nk(x); if (n) m[n]=(m[n]||0)+num(x.level); } o.ak[i]=Object.entries(m); }
    return o; }).sort((a,b)=>b.at-a.at);
}
// Sammlung und echte Endwerte in einen Build übernehmen.
// same: Questlog und Build zeigen denselben Stand. Sonst ist der Build (von NC) neuer: Questlog liefert nur Sammlung und genauere Nachkommastellen, Gear und Punkte bleiben.
function applyQL(S, c, same=true, rest) { const ge=S.ge, gb=S.gb; applyQL0(S,c,same,rest); if (c.gv===2&&genHas(c.ge)) { S.ge=ge; S.gb=gb; genTake(S,c.ge,c.s,c.at||0); } return S; }
// Welche Fertigkeit auf einer Linie steht, weiß oft erst Questlog. Bis dahin steckte die Stufe in den Skillpunkten, also von dort abziehen
function skGear(S) { const w=S.who; if (!w||!w.sb||!S.spk) return; const n={}; for (const id in S.gear) if (S.gear[id].on) for (const l of S.gear[id].lines) if (l&&l[0]==='SKILL'&&l[2]>=0) n[l[2]]=(n[l[2]]||0)+1;
  const o=w.sg||Object.fromEntries(Object.entries(n).map(([j,x])=>[j,Math.min(x,w.sb[j]||0)])); for (const j in {...n,...o}) { const d=(n[j]||0)-(o[j]||0); if (!d) continue; if (S.spk[j]!=null) S.spk[j]=Math.max(0,S.spk[j]-d); w.sb[j]=Math.max(0,(w.sb[j]||0)+d); } w.sg=n; }
function applyQL0(S, c, same, rest) {
  if (same&&S.who&&!(S.who.sk&&S.who.sk.length)&&c.sk&&c.sk.length) { S.who.sk=c.sk; S.who.ak=c.ak; S.who.sb=skCount(S,false); skInit(S); }
  const pts=[...MAIN,...DEITY], t0=totals(S), has=Object.keys(c.st).length>0;
  if (!same&&!rest&&has) { const T=copyS(S); applyQL0(T,c,true); rest=T.rest; } // Schrank, Monolith usw. aus dem alten Stand
  S.pets={...c.pets}; S.ti=Object.fromEntries(c.ti.map(i=>[i,1])); S.wi={...c.wi}; if (same||S.we<0) S.we=c.we; S.ge=c.gv===2?copyS(c.ge):{}; S.rest={};
  if (c.pan&&c.pan.length) { S.pan.fill(null); S.pu={}; const R={L:[0],S:[1,2,3,4],F:[5,6,7,8,9,10,11,12,13,14,15,16]}, un=[]; for (const d of c.pan) { const n=DECO[d], p=n&&PAN.find(p=>p.t===n[0]&&p.n===n.slice(1)&&(p.r==='A'||p.r===S.race)), t=p?p.t:d>=5000?'L':d>=1000?'S':'F'; if (p&&R[t].length&&!S.pan.includes(p.id)) S.pan[R[t].shift()]=p.id; else un.push([t,d]); } for (const [t,d] of un) if (R[t].length) S.pu[R[t].shift()]=d; }
  const used=new Set();
  for (const id in S.gear) { const g=S.gear[id], x=g.nid&&c.it.find(x=>x[0]===g.nid&&!used.has(x)), it=x&&findItem(id,g.item,S.cls); if (x) used.add(x); if (!it||it.custom) continue; // dasselbe Teil
    const P=pool(id,it), ok=l=>P[l[0]]&&l[1]>=P[l[0]][0]&&l[1]<=P[l[0]][1], sk=g.lines.filter(l=>l&&l[0]==='SKILL').length, own=x[2], f=x[3];
    if (!same) { for (const l of g.lines) { const e=l&&l[0]!=='SKILL'&&[...own,...f].find(e=>e[0]===l[0]&&Math.abs(e[1]-l[1])<=10); if (e&&STAT[l[0]][2]==='p'&&ok(e)) l[1]=e[1]; } continue; }
    g.enh=Math.min(x[1],it.enhMax); g.amp=Math.min(Math.max(0,x[1]-it.enhMax),it.ampMax);
    if (it.lines&&own.length+sk<=it.lines&&[...own,...f].every(ok)&&own.length) { g.lines=[...own,...Array.from({length:sk},()=>['SKILL',1])]; if (it.fuse&&f.length) { while (g.lines.length<it.lines) g.lines.push(null); g.lines.push(f[0]); g.fuse=true; } }
    const no=x[4]||[], sl=g.lines.filter(l=>l&&l[0]==='SKILL'); if (no.length===sl.length) sl.forEach((l,i)=>{ if (no[i]>=0) l[2]=no[i]; }); }
  if (same) skGear(S);
  if (!same&&rest) S.rest={...rest};
  if (has||rest) S.slb=c.sk&&c.sk.length?skBase(S.cls,c.sk):skBaseNow(S);
  if (!has) return S;
  const src=totals(S,{src:1}).src; for (const k of pts) { const v=((same?c.st:t0)[k]||0)-(src[k]||[]).reduce((a,x)=>a+x[1],0)+(S.attr[k]||0); if (v) S.attr[k]=v; else delete S.attr[k]; }
  if (!same) return S;
  const t=totals(S), conv=new Set(Object.values(CONV).flat());
  for (const k in c.st) { if (pts.includes(k)) continue; const d=Math.round(c.st[k]-(t[k]||0)); if (Math.abs(d)>(conv.has(k)?10:0)) S.rest[k]=d; }
  return S;
}
// Zeigt Questlog denselben Stand wie NC? Gleiche Kampfkraft, oder Questlog hat gerade eben erst geschrieben
const qlSame = (c, cp) => !cp||Math.abs((c.cp||0)/cp-1)<4e-4||Date.now()-c.at<12e5;
