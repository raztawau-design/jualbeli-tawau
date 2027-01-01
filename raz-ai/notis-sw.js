// Raz Ai: hanya untuk notis telefon pemilik. Tidak menyimpan atau mengubah halaman.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.t||'Raz Ai',{body:d.b||'',tag:d.tag,icon:'ikon-192.png?v=5',badge:'ikon-192.png?v=5',vibrate:[180,80,180]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(x=>x.url.includes('/raz-ai/'));return w?w.focus():self.clients.openWindow('./')}))});
