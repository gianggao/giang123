self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Luôn ưu tiên mạng thật cho dữ liệu đồng bộ, camera và Firebase
  event.respondWith(fetch(event.request));
});
