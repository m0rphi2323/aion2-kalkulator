// Relay für die Charakter-Suche (Vercel-Funktion). Reicht nur diese zwei Abfragen an die öffentlichen NC-Daten weiter:
//   /api/nc?op=sig&... nur Kampfkraft und Fingerabdruck
//   /api/nc?op=search&region=eu&name=...      /api/nc?op=char&region=eu&server=2319&id=...
const grab = require('./_grab.js');
const NC='https://aion2.plaync.com', FIND='https://api-search.plaync.com/aion2global/search/v2/character', REGIONS=['eu','nae','naw','la','as'];
const HEAD={'User-Agent':'Mozilla/5.0 (compatible; aion2-kalkulator)','Referer':NC+'/','Accept':'application/json'};
async function json(url) {
  const r=await fetch(url,{headers:HEAD,signal:AbortSignal.timeout(8000)});
  if (!r.ok) throw Object.assign(Error('nc '+r.status),{status:r.status});
  return r.json();
}
module.exports = async (req,res) => {
  res.setHeader('Access-Control-Allow-Origin','*');
  const q=req.query, region=String(q.region||''), fail=(c,m)=>{ res.setHeader('Cache-Control','no-store'); res.status(c).json({error:m}); };
  if (req.method!=='GET') return fail(405,'method');
  if (!REGIONS.includes(region)) return fail(400,'region');
  try {
    if (q.op==='search') {
      const name=String(q.name||'').trim(); if (!name||name.length>30) return fail(400,'name');
      const d=await json(`${FIND}?${new URLSearchParams({keyword:name,region,localeInfo:'en-US',page:1,size:30})}`);
      res.setHeader('Cache-Control','public, s-maxage=120');
      return res.status(200).json((d.list||[]).map(x=>({n:String(x.name).replace(/<[^>]*>/g,''),lv:x.level,race:x.race,sv:x.serverName,s:x.serverId,id:x.characterId,r:region,pc:x.pcId,img:(String(x.profileImageUrl||'').match(/charKey=(\d+)/)||[])[1]||''})));
    }
    if (q.op==='char'||q.op==='sig') { // t im Aufruf umgeht den Zwischenspeicher („Neu holen“)
      const server=String(q.server||''), id=String(q.id||''); if (!/^\d{1,6}$/.test(server)||!/^[\w\-%=.~]{10,120}$/.test(id)) return fail(400,'id');
      const d=await grab(p=>json(NC+p),region,server,id,q.op==='sig');
      res.setHeader('Cache-Control',d.cp?'public, max-age=0, s-maxage='+(q.op==='sig'?40:120):'no-store');
      return res.status(200).json(d);
    }
    return fail(400,'op');
  } catch (e) { return fail(e.status===429?429:502,'nc'); }
};
