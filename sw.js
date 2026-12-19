var C='vest-fedc043f10b5';
const root = self.registration.scope;
const assets = ['./', 'manifest.webmanifest', 'icon-192.png', 'lookout.webp'];
self.oninstall = (event) => event.waitUntil((async () => {
  const cache = await caches.open(C);
  await cache.addAll(assets.map(path => new Request(new URL(path, root), {cache:'reload'})));
  await self.skipWaiting();
})());
self.onactivate = (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name !== C && /^vest-[a-f0-9]{12}$/.test(name)) await caches.delete(name);
  await self.clients.claim();
})());
self.onfetch = (event) => {
  const r = event.request;
  if (r.method !== 'GET' || !r.url.startsWith(root)) return;
  // Only app assets belong in this cache. The client keeps the newest encrypted snapshot.
  if (r.mode === 'navigate') event.respondWith(fetch(r).then(response => response.ok ? response : Promise.reject())
    .catch(() => caches.open(C).then(cache => cache.match(root))));
  else if (assets.includes(r.url.slice(root.length))) event.respondWith(caches.open(C).then(async cache => (await cache.match(r)) || fetch(r)));
};