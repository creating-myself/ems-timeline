// 救急活動タイムライン：オフライン用。
// ファイルを更新したら VERSION の数字を上げてください（index.html の APP_VERSION も同じ値に）。
const VERSION = 'v17';
const CACHE = 'ems-tl-' + VERSION;
// 必須のファイル（1つでも取れなければ更新しない）と、なくても動くファイル（アイコン）
const FILES = ['./', 'index.html', 'exceljs.min.js'];
const OPTIONAL = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  // cache:'reload' でブラウザの一時保存を飛ばし、必ずサーバーの最新ファイルを取りに行く
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})))
      .then(() => Promise.all(OPTIONAL.map(u => c.add(new Request(u, {cache: 'reload'})).catch(() => {})))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ems-tl-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const timeout = ms => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const path = new URL(req.url).pathname;
  // アプリ本体（index.html）だけを画面として扱う。review.html など別のページは通常どおり取得
  const isPage = path.endsWith('/') || path.endsWith('/index.html');
  if (req.mode === 'navigate' && !isPage) return;
  if (isPage) {
    // 画面本体：通信できれば最新版（4秒で諦めて保存版を表示）
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(req, {cache: 'no-cache'}), timeout(4000)]);
        if (res && res.ok) { c.put('index.html', res.clone()); return res; }
      } catch (_) {}
      return (await c.match('index.html')) || (await c.match('./')) ||
        new Response('オフラインです', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
    })());
    return;
  }
  // そのほかのファイル：保存版を優先
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, {ignoreSearch: true});
    if (hit) return hit;
    try { const res = await fetch(req); if (res && res.ok) c.put(req, res.clone()); return res; }
    catch (_) { return new Response('', {status: 503}); }
  }));
});
