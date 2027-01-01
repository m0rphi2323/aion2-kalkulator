// Holt einen Charakter aus den öffentlichen NC-Daten und kürzt ihn auf das Nötige.
// J(pfad) liefert JSON. Läuft unverändert im Relay (api/nc.js) und im Lesezeichen auf aion2.plaync.com.
async function grab(J, region, server, id, only) { // only: nur der Fingerabdruck, um Änderungen billig zu erkennen
  const c=encodeURIComponent(decodeURIComponent(id)), q=l=>`region=${region}&lang=${l}&serverId=${server}&characterId=${c}`, A='/api/character/';
  const sig=i=>{ const p=i.profile||{}; return [p.combatPower,p.characterLevel,...(i.stat&&i.stat.statList||[]).map(s=>s.value),...(i.title&&i.title.titleList||[]).map(t=>t.id),...(i.daevanion&&i.daevanion.boardList||[]).map(b=>b.openNodeCount)].join(','); };
  if (only) { const i=await J(A+'info?'+q('en-US')); return {cp:i.profile&&i.profile.combatPower||0,sig:sig(i)}; }
  let [i,e,de]=await Promise.all([J(A+'info?'+q('en-US')),J(A+'equipment?'+q('en-US')),J(A+'equipment?'+q('de-DE')).catch(()=>null)]);
  for (let n=0;n<2&&!(i.profile&&i.profile.combatPower);n++) { await new Promise(r=>setTimeout(r,1500)); i=await J(A+'info?'+q('en-US')); } // NC liefert die Kampfkraft manchmal erst beim zweiten Mal
  const list=e.equipment.equipmentList||[], names={}; for (const x of de&&de.equipment&&de.equipment.equipmentList||[]) names[x.slotPos]=x.name;
  const boards=(i.daevanion&&i.daevanion.boardList||[]).filter(b=>b.openNodeCount), it=[], dae={}, dn={}, jobs=[];
  for (const x of list) { const row={p:x.slotPosName,n:x.name,d:names[x.slotPos]||x.name,g:x.grade,e:x.enchantLevel||0,a:x.exceedLevel||0,u:x.id,i:String(x.icon||'').split('/').pop().replace(/^Icon_|\.png.*$/g,'')}; it.push(row);
    if (/^Arcana/.test(x.slotPosName)) jobs.push(async()=>{ const d=await J(A+`equipment/item?${q('en-US')}&id=${x.id}&slotPos=${x.slotPos}&enchantLevel=${row.e}&exceedLevel=${row.a}`).catch(()=>({})); row.ak=(d.subSkills||[]).map(s=>[s.name,s.level]); });
    else if (!/^(Rune|Belt|Amulet)/.test(x.slotPosName)) jobs.push(async()=>{ const d=await J(A+`equipment/item?${q('en-US')}&id=${x.id}&slotPos=${x.slotPos}&enchantLevel=${row.e}&exceedLevel=${row.a}`);
      row.l=d.level; row.m=(d.mainStats||[]).map(m=>[m.id,m.minValue||'',m.value,m.extra||'0']); row.s=(d.subStats||[]).map(s=>[s.id,s.value,s.added?1:0]); row.k=(d.subSkills||[]).map(s=>[s.added?1:0,s.id]); row.t=(d.magicStoneStat||[]).map(s=>[s.id,s.value]); }); }
  for (const b of boards) jobs.push(async()=>{ const d=await J(A+`daevanion/detail?${q('en-US')}&boardId=${b.id}`); dae[b.name]=(d.openStatEffectList||[]).map(x=>x.desc); dn[b.name]=(d.nodeList||[]).filter(n=>n.open&&/^(Stat|SkillLevel)$/.test(n.type)).map(n=>n.row.toString(36)+n.col.toString(36)).join(''); });
  await Promise.all([0,1,2,3].map(async()=>{ while (jobs.length) await jobs.shift()(); }));
  const p=i.profile;
  return {v:1,sig:sig(i),n:p.characterName,cls:p.className,race:p.raceId,lv:p.characterLevel,cp:p.combatPower,sv:p.serverName,r:region,s:server,id:c,g:p.gender===2||p.genderName==='Female'?'f':'m',img:(String(p.profileImage||'').match(/charKey=(\d+)/)||[])[1]||'',
    st:Object.fromEntries((i.stat&&i.stat.statList||[]).map(s=>[s.type,s.value])), ti:(i.title&&i.title.titleList||[]).flatMap(t=>(t.equipStatList||[]).map(x=>x.desc)), to:(i.title&&i.title.titleList||[]).map(t=>[t.id,(t.statList||[]).map(x=>x.desc)]), w:e.petwing&&e.petwing.wing?[e.petwing.wing.id,e.petwing.wing.enchantLevel||0]:0, sk:(e.skill&&e.skill.skillList||[]).filter(s=>s.acquired).map(s=>[s.name,s.skillLevel,s.category==='Dp'?s.equip?2:1:0]), it, dae, dn};
}
if (typeof module!=='undefined') module.exports=grab;
