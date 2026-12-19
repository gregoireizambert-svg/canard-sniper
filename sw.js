// Garde le jeu sur l'appareil : il s'ouvre sans réseau. Avec du réseau, il montre la nouvelle version dès l'ouverture.
const C='canard-sniper',L=['./','manifest.webmanifest','bowlby.woff2','outfit4.woff2','outfit6.woff2','outfit7.woff2','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/.netlify/'))return;
  const nav=r.mode==='navigate',cle=nav?new URL('./',self.registration.scope).href:r.url;
  e.respondWith(caches.open(C).then(async c=>{const g=await c.match(cle),n=fetch(nav?cle:r,{cache:'no-cache'}).then(x=>{if(x.ok&&!x.redirected)return c.put(cle,x.clone()).then(()=>x);return x});
    if(!g)return n;e.waitUntil(n.catch(()=>{}));if(!nav)return g;
    // page du jeu : on attend le réseau 3 secondes au plus, sinon la version gardée
    return Promise.race([n.then(x=>x.ok&&!x.redirected?x:g).catch(()=>g),new Promise(f=>setTimeout(()=>f(g),3000))])}))});
