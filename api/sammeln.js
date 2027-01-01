// Nur vorübergehend: sammelt Brett- und Pet-Daten für den Einbau in die Seite. Wird danach wieder entfernt.
const H={'User-Agent':'Mozilla/5.0 (compatible; aion2-kalkulator)','Referer':'https://aion2.plaync.com/','Accept':'application/json'}, NC='https://aion2.plaync.com/api/character/', B='https://assets.playnccdn.com/static-aion2-gamedata/resources/';
const wait=ms=>new Promise(r=>setTimeout(r,ms)), json=async u=>{ await wait(200); const r=await fetch(u,{headers:H}); if (!r.ok) throw Error(r.status+' '+u.slice(0,90)); return r.json(); };
const CL={Gladiator:[5,11],Templar:[9,21],Ranger:[13,31],Assassin:[17,41],Spiritmaster:[21,51],Sorcerer:[25,61],Cleric:[29,71],Chanter:[33,81],Brawler:[45,91]};
let box=null;
module.exports=async(req,res)=>{ try {
  if (req.method==='POST') { box=typeof req.body==='string'?req.body:JSON.stringify(req.body); return res.status(200).send(String(box.length)); }
  if (req.query.op==='get') return res.status(box?200:404).send(box||'leer');
  if (req.query.op==='pets') { const P={}; for (const g of ['cogni','fera','natura','varian','special']) for (const l of ['','/de']) for (let p=1;p<4;p++) { const h=await (await fetch(`https://wikily.gg${l}/aion-2/pets/${g}${p>1?'?page='+p:''}`,{headers:{'User-Agent':H['User-Agent']}})).text();
      for (const m of h.matchAll(/data-row-key="([^"]+)"[^>]*>.*?unsafe\/[^/]*\/([\w-]+)".*?data-part="title">([^<]+)</g)) { const o=P[m[1]]??={g}; o[l?'de':'en']=m[3]; o.i=Buffer.from(m[2],'base64url').toString().split('/').pop().slice(37); } if (!h.includes('rel="next"')) break; } return res.status(200).json(P); }
  const c=CL[req.query.cls]; if (!c) return res.status(400).json({error:'cls'});
  if (req.query.op==='icons') { const ic={}, l=[]; for (const k of String(req.query.k||'ra,el').split(',')) for (const r of ['eu','nae','naw','as']) { const s=await json('https://api-search.plaync.com/aion2global/search/v2/character?'+new URLSearchParams({keyword:k,region:r,localeInfo:'en-US',page:1,size:50})); l.push(...(s.list||[]).filter(x=>x.level===45&&x.pcId>=c[0]&&x.pcId<c[0]+4)); }
    let n=0; for (const x of l.slice(0,22)) { const e=await json(`${NC}equipment?lang=en-US&region=${x.region}&serverId=${x.serverId}&characterId=${x.characterId}`).catch(()=>null); if (!e) continue; n++; for (const g of e.equipment.equipmentList) ic[g.slotPosName.replace(/\d$/,'')+'|'+g.name]=g.icon.replace(B,'').replace('.png',''); }
    return res.status(200).json({n,ic}); }
  let x=null; for (const k of ['ra','el','an','ka','mi','so','ar','lu']) { for (const r of ['eu','nae']) { const s=await json('https://api-search.plaync.com/aion2global/search/v2/character?'+new URLSearchParams({keyword:k,region:r,localeInfo:'en-US',page:1,size:50})); x=(s.list||[]).find(x=>x.level===45&&x.pcId>=c[0]&&x.pcId<c[0]+4); if (x) break; } if (x) break; }
  const q=`region=${x.region}&serverId=${x.serverId}&characterId=${x.characterId}`, e=await json(`${NC}equipment?lang=en-US&${q}`), d=await json(`${NC}equipment?lang=de-DE&${q}`), b=[];
  for (let i=0;i<7;i++) b.push((await json(`${NC}daevanion/detail?lang=en-US&${q}&boardId=${c[1]+i}`)).nodeList.filter(n=>n.type!=='None').map(n=>[n.row,n.col,n.type,n.grade,n.effectList.map(e=>e.desc).join('|')]));
  res.status(200).json({cls:req.query.cls,sk:e.skill.skillList.map((s,j)=>[s.name,d.skill.skillList[j].name,s.icon.replace(B,'').replace('.png','')]),b});
} catch (e) { res.status(502).json({error:String(e.message)}); } };
