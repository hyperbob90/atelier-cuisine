const CACHE_NAME = "reyhuns-cuisine-v10";
const IMAGE_CACHE = "reyhuns-images-v1";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=10",
  "./app.js?v=10",
  "./manifest.json",
  "./icon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) => c.addAll(APP_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== IMAGE_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

function isCacheableExternalImage(url) {
  return (
    /\.(jpe?g|png|webp|gif|svg)(\?|$)/i.test(url.pathname + url.search) ||
    url.hostname.includes("images.unsplash.com") ||
    url.hostname.includes("upload.wikimedia.org") ||
    (url.hostname.includes("supabase.co") && url.pathname.includes("/storage/v1/object/public/"))
  );
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Never cache Supabase REST/Auth/Functions API calls in SW (handled by app offline cache)
  if (
    url.hostname.includes("supabase.co") &&
    !url.pathname.includes("/storage/v1/object/public/")
  ) {
    return;
  }

  // Same-origin app shell: network-first with cache fallback
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          if (req.mode === "navigate") return caches.match("./index.html");
          return new Response("Offline", { status: 503 });
        })
    );
    return;
  }

  // External recipe photos: stale-while-revalidate for fast & offline display
  if (req.destination === "image" || isCacheableExternalImage(url)) {
    e.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const networkPromise = fetch(req)
          .then((res) => {
            if (res && (res.status === 200 || res.type === "opaque")) {
              cache.put(req, res.clone());
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkPromise;
      })
    );
  }
});