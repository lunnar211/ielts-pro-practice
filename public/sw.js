/* IELTS Pro Practice — service worker.
 * Offline shell + caching for the PWA. Plain vanilla, no dependencies.
 * Strategy:
 *  - /api/*            -> network only (AI marking, dictionary lookups
 *                         and other live data must never be served stale).
 *  - Page navigations  -> network first, cached page, then /offline.
 *  - /_next/static, icons, fonts -> cache first, refreshed in background.
 *  - Other same-origin GET -> network first with cache fallback.
 * Bump CACHE_VERSION when the shell changes so old caches are dropped.
 */
const CACHE_VERSION = "ielts-pro-v1";
const CACHE_NAME = `ielts-pro-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "/",
  "/offline",
  "/practice",
  "/dictionary",
  "/calculator",
  "/band-descriptors",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        // Cache each URL on its own so one failure cannot block install.
        await Promise.all(
          PRECACHE_URLS.map(async (url) => {
            try {
              await cache.add(url);
            } catch (err) {
              // Precaching is best-effort; the page still works online.
            }
          }),
        );
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Live API routes are never cached.
  if (url.pathname.startsWith("/api/")) return;

  // Page navigations: fresh when online, cached shell when offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const offline = await caches.match("/offline");
          if (offline) return offline;
          return new Response("You are offline.", {
            status: 503,
            headers: { "Content-Type": "text/plain" },
          });
        }),
    );
    return;
  }

  // Versioned static assets and icons: cache first, refresh in background.
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.endsWith(".woff2")
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
        return cached || network;
      }),
    );
    return;
  }

  // Everything else same-origin: network first, cache fallback.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request)),
  );
});
