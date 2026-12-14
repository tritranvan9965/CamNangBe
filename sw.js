/* Service worker của Cẩm nang bé: cho app chạy offline.
   - Khung app (HTML, CSS, JS, phông, biểu tượng): lấy từ bộ nhớ đệm trước, đồng thời tải bản mới về cho lần sau.
   - Bài (content/*.json): lấy từ mạng trước để luôn mới, mất mạng thì dùng bản đã lưu.
   Đổi danh sách SHELL hoặc muốn xoá sạch bộ nhớ đệm cũ thì tăng số trong VERSION.
   Mỗi lần đổi giao diện (index.html, app.js, CSS): tăng VERSION ở đây và sửa APP_VERSION trong app.js và index.html cho giống. */
const VERSION = "v3";
const CACHE = "camnangbe-" + VERSION;
const SHELL = [
  "./",
  "index.html",
  "app.css",
  "design-1.css",
  "app.js",
  "manifest.webmanifest",
  "content/manifest.json",
  "content/khung.json",
  "content/hoc-lieu.json",
  "phong/be-vietnam-pro.css",
  "phong/inter.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-400-latin-ext.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-400-latin.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-400-vietnamese.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-500-latin-ext.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-500-latin.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-500-vietnamese.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-600-latin-ext.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-600-latin.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-600-vietnamese.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-700-latin-ext.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-700-latin.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-700-vietnamese.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-800-latin-ext.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-800-latin.woff2",
  "phong/be-vietnam-pro/be-vietnam-pro-800-vietnamese.woff2",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // cache: "reload" để lấy bản mới từ máy chủ, không lấy bản cũ trong bộ nhớ đệm HTTP của trình duyệt.
    await cache.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })));
    // Lưu sẵn các file bài có trong content/manifest.json; file nào chưa có thì bỏ qua.
    try {
      const res = await fetch("content/manifest.json", { cache: "no-cache" });
      if (res.ok) {
        const man = await res.clone().json();
        await cache.put("content/manifest.json", res);
        const files = [].concat(man.files || [], man.sample_files || []);
        await Promise.all(files.map(async (f) => {
          try {
            const r = await fetch("content/" + f, { cache: "no-cache" });
            if (r.ok) await cache.put("content/" + f, r);
          } catch (e) { /* bỏ qua */ }
        }));
      }
    } catch (e) { /* mất mạng lúc cài: lần sau sẽ lưu */ }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("camnangbe-") && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function networkFirst(request, fallbackUrl) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) await cache.put(fallbackUrl || request, res.clone());
    return res;
  } catch (e) {
    const hit = await cache.match(fallbackUrl || request, { ignoreSearch: true });
    if (hit) return hit;
    // File bài chưa từng lưu: trả 404 để app coi như chưa có file, không báo lỗi.
    if (!fallbackUrl) return new Response("", { status: 404, statusText: "Not cached for offline" });
    throw e;
  }
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(event.request, { ignoreSearch: true });
  const update = fetch(event.request).then((res) => {
    if (res.ok) cache.put(event.request, res.clone());
    return res;
  });
  if (hit) {
    event.waitUntil(update.catch(() => {}));
    return hit;
  }
  return update;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;

  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req, "index.html"));
  } else if (url.pathname.startsWith(scope.pathname + "content/")) {
    event.respondWith(networkFirst(new Request(url.pathname, { cache: "no-cache" })));
  } else {
    event.respondWith(staleWhileRevalidate(event));
  }
});
