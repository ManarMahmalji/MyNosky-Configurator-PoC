const CACHE_NAME = "nosky-home-screen-v1";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const base = self.registration.scope;
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([
      base,
      new URL("manifest.json", base).href,
      new URL("icons/icon-192.png", base).href,
      new URL("icons/icon-512.png", base).href,
      new URL("icons/icon-512-maskable.png", base).href
    ]);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(self.registration.scope, response.clone());
        }
        return response;
      } catch {
        const cachedPage = await caches.match(self.registration.scope);
        return cachedPage || new Response("NOSKY is offline. Reconnect to the internet and try again.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch {
      return new Response("", { status: 504, statusText: "Offline" });
    }
  })());
});
