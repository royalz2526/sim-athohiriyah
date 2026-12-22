// Service worker minimal: membuat aplikasi bisa dipasang (Instal) tanpa menyimpan cache,
// sehingga versi terbaru selalu diambil dari GitHub.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
