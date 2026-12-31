const CACHE='linkora-shell-v5-checkout-admin';
const SHELL=['./','./index.html','./gifts.html','./checkout.html','./dashboard.html','./admin-dashboard.html','./checkout.js','./customer.js','./admin.js','./manifest.webmanifest','./icon.svg','./styles.css','./script.js','./public-cms.js','./public-cms.css','./seo-config.js','./seo.js','./pwa.js','./robots.txt','./sitemap.xml','./llms.txt'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('linkora-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.mode==='navigate'||/\.(?:html|js|css|webmanifest|xml|txt)$/.test(url.pathname)){event.respondWith(fetch(req).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;}).catch(()=>caches.match(req).then(hit=>hit||caches.match('./index.html'))));return;}
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;})));
});
