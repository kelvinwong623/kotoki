const CACHE_NAME = "kotoki-v2";

const PRECACHE_ASSETS = [
  "/",
  "/index.html",
  "/tutor.html",
  "/manifest.webmanifest",
  "/css/styles.css",
  "/icons/icon-180.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/js/app.js",
  "/js/tutor.js",
  "/js/state.js",
  "/js/cloud-sync.js",
  "/js/audio.js",
  "/js/conjugator.js",
  "/js/phrase-aligner.js",
  "/js/data/curriculum-track1.js",
  "/js/data/curriculum-track2.js",
  "/js/data/kana-kanji.js",
  "/js/data/script-courses.js",
  "/js/data/natural-japanese.js",
  "/js/data/readings.js",
  "/js/data/roleplay.js",
  "/js/data/sensei-segments.js",
  "/js/views/roadmap.js",
  "/js/views/reader.js",
  "/js/views/flashcards.js",
  "/js/views/drills.js",
  "/js/views/writing.js",
  "/js/views/chat.js",
  "/js/views/custom.js",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        await Promise.allSettled(
          PRECACHE_ASSETS.map(async (assetUrl) => {
            try {
              const response = await fetch(new Request(assetUrl, { cache: "reload" }));
              if (response && response.ok) {
                await cache.put(assetUrl, response);
              }
            } catch (_) {
              // Ignore missing assets during iterative development
            }
          })
        );
      } catch (_) {
        // Ignore cache open errors
      }
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === "basic") {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (_) {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === "navigate") {
      const shell = await cache.match("/index.html");
      if (shell) return shell;
    }
    return new Response("Offline", { status: 503, statusText: "Offline" });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) {
    // Revalidate in the background
    fetch(request)
      .then((response) => {
        if (response && response.ok && response.type === "basic") {
          return cache.put(request, response);
        }
      })
      .catch(() => {});
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === "basic") {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (_) {
    return new Response("Offline", { status: 503, statusText: "Offline" });
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  const isCodeOrDoc =
    request.mode === "navigate" ||
    url.pathname === "/" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".mjs") ||
    url.pathname.endsWith(".css");

  event.respondWith(isCodeOrDoc ? networkFirst(request) : cacheFirst(request));
});
