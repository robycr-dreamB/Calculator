const CACHE = "fp-calculator-k5-v1";
const page = new URL("./", self.location.href).href;
const icon = new URL("../icon.png", page).href;
const index = new URL("index.html", page).href;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([page, icon])));
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  url.search = "";
  url.hash = "";
  const key = url.href === index ? page : url.href;
  if (key !== page && key !== icon) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(key);
    if (saved) return saved;
    const response = await fetch(request);
    if (response.ok) await cache.put(key, response.clone());
    return response;
  }));
});
