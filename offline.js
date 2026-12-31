const scope = self.registration.scope;
const prefix = "atlas:" + scope + ":";
const key = prefix + version;
const urls = files.map(file => new URL(file, scope).href);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(key).then(cache =>
    cache.addAll(urls.map(url => new Request(url, {cache:"reload"})))));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(k => k.startsWith(prefix) && k !== key)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (request.mode === "navigate") url.search = "";
  const file = url.href === scope ? scope + "index.html" : url.href;
  if (urls.includes(file)) event.respondWith(caches.open(key)
    .then(cache => cache.match(file)).then(hit => hit || fetch(request)));
});
