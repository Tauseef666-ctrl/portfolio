/* Field Notes service worker.
   Network-first for pages, stale-while-revalidate for same-origin assets.
   Certificate PDFs stay network-only so large files never fill the cache. */

const CACHE = "tk-field-notes-v2";
const SHELL = ["./", "./offline.html", "./favicon.svg", "./manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

function isCertificate(url) {
  return url.pathname.includes("/certificates/") || url.pathname.endsWith(".pdf");
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || isCertificate(url)) return;

  if (request.mode === "navigate") {
    // Cache pages without the fragment so later visits to the same path or a
    // different #section still find the cached document offline.
    const cacheKey = `${url.origin}${url.pathname}${url.search}`;
    const network = fetch(request);
    event.waitUntil(
      network
        .then((response) => {
          if (!response.ok) return undefined;
          const copy = response.clone();
          return caches.open(CACHE).then((cache) => cache.put(cacheKey, copy));
        })
        .catch(() => undefined),
    );
    event.respondWith(
      network.catch(async () => {
        const cached = await caches.match(cacheKey);
        return cached || caches.match("./offline.html");
      }),
    );
    return;
  }

  if (["style", "script", "font", "image"].includes(request.destination)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      }),
    );
  }
});
