const CACHE_NAME = 'cofre-recorrente-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through network strategy so Supabase data is always fresh
  event.respondWith(fetch(event.request));
});
