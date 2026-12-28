// רק התראות. בלי שמירת עותקים, כדי שקורל תמיד תראה את הגרסה החדשה.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||'הדרך',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',lang:'he',dir:'rtl'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>{const c=l.find(x=>!x.url.includes('ari.html'));return c?c.focus():self.clients.openWindow('./')}))});
