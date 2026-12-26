const C='turbo-racer-v1',F=["peerjs.min.js","./", "favicon.ico", "icon-1024.png", "icon-120.png", "icon-152.png", "icon-16.png", "icon-167.png", "icon-180.png", "icon-192.png", "icon-256.png", "icon-32.png", "icon-48.png", "icon-512.png", "icon-96.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request))));
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
