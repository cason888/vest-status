var C='vest-555a75f4d0be';
self.oninstall=function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','manifest.webmanifest','icon-192.png'])}))};
self.onactivate=function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return clients.claim()}))};
self.onfetch=function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  e.respondWith(u.origin===location.origin&&!u.pathname.endsWith('data.json')?caches.match(r,{ignoreSearch:true}).then(function(c){return c||fetch(r)})
    :fetch(r).then(function(x){if(x.ok){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)})}return x}).catch(function(){return caches.match(r)}))};
