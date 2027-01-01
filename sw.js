// 지유쌤 앱 오프라인 저장 (인터넷이 잠깐 끊겨도 앱이 열리게 해요)
// 앱을 고친 뒤에는 아래 숫자(VERSION)를 1 올리면 학생 폰에도 새 버전이 들어가요.
const VERSION = 'jiyu-v21';
const FILES = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('jiyu-v') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// 앱 파일: 인터넷이 되면 새 것, 안 되면 저장된 것. 구글 시트 같은 바깥 주소는 건드리지 않아요.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
