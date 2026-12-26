// 이준 달탐사 웹 앱: 한 번 열면 모든 파일을 기기에 저장해서 인터넷 없이도 열림.
// 새 버전을 올리면 VERSION이 바뀌어 다음에 인터넷이 될 때 자동으로 새 파일로 바뀜.
const VERSION='ijun-moon-20261226-095936';
const FILES=[
  "./",
  "hero.png",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/icon.svg",
  "index.html",
  "manifest.webmanifest",
  "moon.png",
  "solar/planets/earth.png",
  "solar/planets/jupiter.png",
  "solar/planets/mars.png",
  "solar/planets/mercury.png",
  "solar/planets/moon.png",
  "solar/planets/neptune.png",
  "solar/planets/saturn.png",
  "solar/planets/sun.png",
  "solar/planets/uranus.png",
  "solar/planets/venus.png",
  "solar/space.jpg",
  "solar/spaceship.png",
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 // 게임 화면은 인터넷이 되면 새 것, 안 되면 저장해 둔 것
 if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(ca=>ca.put('./',c))}return res}).catch(()=>caches.match('./')));return}
 // 그림 등은 저장해 둔 것을 바로 사용
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
