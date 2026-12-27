/* BachatCard service worker — browser notification alerts ke liye.
 *
 * Sachai: abhi koi push server nahi hai, is liye ye worker khud se
 * notification nahi bhejta. Site khulne par page nayi deals check karke
 * is worker ke zariye asal browser notification dikhata hai.
 * Domain + Cloudflare Worker stage par asal Web Push isi worker par
 * 'push' event se jud jayega (neeche handler tayyar hai).
 *
 * Cache policy — purani site kabhi chipki na rahe:
 *  - Pages (navigation): network-first, sirf offline par cache.
 *  - Hashed static assets (_next/static): stale-while-revalidate.
 *  - Baaki sab: network, cache sirf fallback.
 */
const VERSION = "bachatcard-sw-v1";
const CACHE = VERSION;

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Service worker khud kabhi cache se na aaye — update foran mile.
  if (url.pathname.endsWith("/sw.js")) return;

  const isStaticAsset =
    url.pathname.includes("/_next/static/") ||
    /\.(?:png|jpe?g|svg|webp|ico|woff2?)$/.test(url.pathname);

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(request);
          const cache = await caches.open(CACHE);
          cache.put(request, fresh.clone());
          return fresh;
        } catch {
          const cached = await caches.match(request, { ignoreSearch: true });
          if (cached) return cached;
          const home = await caches.match(self.registration.scope, { ignoreSearch: true });
          if (home) return home;
          return new Response(
            "Internet nahi hai — BachatCard offline hai. Connection wapas aate hi page dobara kholein.",
            { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
          );
        }
      })()
    );
    return;
  }

  if (isStaticAsset) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(request);
        const network = fetch(request)
          .then((res) => {
            if (res.ok) cache.put(request, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })()
    );
  }
  // Baaki requests (data, RSC payloads waghera) seedha network se —
  // deals kabhi purani cache se na dikhein.
});

/* Notification par click — deal wala page khule, khuli tab ho to wahi aage aaye. */
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const client of windows) {
        if (new URL(client.url).origin === self.location.origin) {
          await client.focus();
          if ("navigate" in client) {
            try {
              await client.navigate(target);
            } catch {
              /* navigate na ho to khuli tab hi kaafi hai */
            }
          }
          return;
        }
      }
      await self.clients.openWindow(target);
    })()
  );
});

/* Aane wale push server (domain stage) ke liye tayyar handler.
   Abhi koi server push nahi bhejta — ye sirf mustaqbil ki tayyari hai. */
self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { body: event.data ? event.data.text() : "" };
  }
  const title = payload.title || "BachatCard — nayi deal";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: payload.body || "Aap ke card par nayi deal aayi hai.",
      icon: new URL("icon.svg", self.registration.scope).href,
      badge: new URL("icon.svg", self.registration.scope).href,
      data: { url: payload.url || self.registration.scope },
    })
  );
});
