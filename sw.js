// Для телефона: сторінка працює без інтернету, фрази зберігаються після першого прослуховування
const SHELL = "shell-7d7dd1cb3b", VOICE = "voice-1";      // VERSION підставляє tools/publish.sh: нова версія ставиться цілком або ніяк
const FILES = ["./", "theme.css", "base.css", "content.js", "core.js", "gen.js", "sync.js", "app.js", "manifest.json", "icon-180.png", "fonts/Literata.woff2", "fonts/Literata-Italic.woff2", "voice/pack.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL && k !== VOICE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// айфон просить звук шматками (Range), тож із пам'яті віддаємо саме шматок
async function voice(req) {
  const c = await caches.open(VOICE), key = req.url; let r = await c.match(key);
  if (!r) { r = await fetch(key); if (!r.ok) return r; await c.put(key, r.clone()); }
  const range = /bytes=(\d+)-(\d*)/.exec(req.headers.get("range") || ""), all = await r.arrayBuffer(); if (!range) return new Response(all, { headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes" } });
  const from = +range[1], to = Math.min(range[2] ? +range[2] : all.byteLength - 1, all.byteLength - 1); if (from > to) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + all.byteLength } });
  return new Response(all.slice(from, to + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Content-Range": "bytes " + from + "-" + to + "/" + all.byteLength } });
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return;
  if (u.pathname.endsWith(".mp3")) return e.respondWith(voice(e.request));
  e.respondWith(caches.open(SHELL).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
