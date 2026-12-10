// 우리반 Unlock! - 앱 화면을 휴대폰에 보관해 두는 작은 도우미
// 새 버전을 올리면 아래 숫자를 바꿔 주세요 (예: v1 → v2)
const CACHE = 'unlock-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// 항상 인터넷에서 최신 화면을 먼저 받고, 안 되면 보관해 둔 화면을 보여 줘요.
// (구글 서버로 가는 의견·투표 자료는 보관하지 않아요)
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
