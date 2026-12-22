/* Tauseef Khan portfolio service worker — chromatic press edition.
   Network-first for pages, stale-while-revalidate for same-origin assets.
   Certificate PDFs stay network-only so large files never fill the cache. */

const CACHE = "tk-press-v5";
const SHELL = [
  "./",
  "./offline.html",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./fonts/bricolage.woff2",
  "./fonts/archivo.woff2",
  "./fonts/jetbrains-mono.woff2",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(SHELL);
      // Hashed Vite bundles are discovered from the prerendered page so a
      // single visit is enough for the shell to work offline.
      try {
        const page = await cache.match("./");
        const html = page ? await page.text() : "";
        const assets = [...html.matchAll(/(?:src|href)="(\.?\/[^"]+\.(?:js|css))"/g)].map(
          (match) => new URL(match[1], self.location.href).href,
        );
        await Promise.all(
          [...new Set(assets)].map((asset) => cache.add(asset).catch(() => undefined)),
        );
      } catch {
        // The runtime cache below still fills in missing assets after the shell.
      }
      await self.skipWaiting();
    })(),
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
