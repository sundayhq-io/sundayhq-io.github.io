/* Makes Sunday HQ installable and lets it open without internet.
   It always asks the website for the newest file first and only uses the saved copy when that fails. */
const BOX='sundayhq-1';
const keep=async(req,res)=>{if(!res||!res.ok)return;const c=await caches.open(BOX),u=new URL(req.url);
  for(const k of await c.keys()){const o=new URL(k.url);if(o.origin===u.origin&&o.pathname===u.pathname&&o.search!==u.search&&u.origin===location.origin)await c.delete(k)}
  await c.put(req.mode==='navigate'?new Request('./'):req,res)};
self.addEventListener('install',e=>e.waitUntil((async()=>{const page=await fetch('./',{cache:'reload'}),html=await page.clone().text(),c=await caches.open(BOX);await c.put(new Request('./'),page);
  const files=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).concat(['real26.js','manifest.json','icon-192.png','icon-512.png']);
  await Promise.all(files.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(new Request(f),r)).catch(()=>{})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==BOX)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
  e.respondWith((async()=>{const old=()=>q.mode==='navigate'?caches.match(new Request('./')):caches.match(q,{ignoreSearch:u.origin===location.origin});
    if(font){const h=await caches.match(q);if(h)return h}
    let wait;const net=(q.mode==='navigate'?fetch(q.url,{cache:'no-cache',credentials:'same-origin'}):fetch(q)).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(keep(q,k).catch(()=>{}))}return r});
    const slow=new Promise(ok=>{wait=setTimeout(async()=>{const h=await old();if(h)ok(h)},6000)});
    try{return await Promise.race([net,slow])}catch(x){const h=await old();if(h)return h;throw x}finally{clearTimeout(wait)}})())});
