const CACHE_NAME = 'wapwrapped-offline-v21-pdf';
const SHARED_CACHE = 'wapwrapped-shared-file';
const SHARED_KEY = '/__shared_chat_file__';
const CORE_ASSETS = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME && k !== SHARED_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function handleShareTarget(request) {
  try {
    const formData = await request.formData();
    let sharedFile = formData.get('chat');

    // Fallback: pick the first File entry regardless of field name
    if (!(sharedFile instanceof File)) {
      for (const value of formData.values()) {
        if (value instanceof File && value.size > 0) {
          sharedFile = value;
          break;
        }
      }
    }

    if (sharedFile instanceof File) {
      const buffer = await sharedFile.arrayBuffer();
      const cache = await caches.open(SHARED_CACHE);
      await cache.put(
        SHARED_KEY,
        new Response(buffer, {
          headers: {
            'Content-Type': sharedFile.type || 'application/octet-stream',
            'X-File-Name': encodeURIComponent(sharedFile.name || 'chat.txt'),
          },
        })
      );
      return Response.redirect('/?shared=1', 303);
    }
  } catch {
    // Fall through to home redirect if share payload could not be read
  }
  return Response.redirect('/?shareError=1', 303);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;

  // Handle native Android Share Sheet -> WapWrapped 100% locally (zero server!)
  if (isSameOrigin && request.method === 'POST' && url.pathname === '/share-target') {
    event.respondWith(handleShareTarget(request));
    return;
  }

  // Never send internal shared-file cache key to the network
  if (isSameOrigin && url.pathname === SHARED_KEY) {
    event.respondWith(
      caches.open(SHARED_CACHE).then((cache) => cache.match(SHARED_KEY))
    );
    return;
  }

  if (request.method !== 'GET') return;

  const isFontAsset =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';

  if (!isSameOrigin && !isFontAsset) return;

  // Same-origin app shell & hashed bundles: network-first so updates arrive immediately,
  // with full offline cache fallback when Airplane Mode is ON.
  if (isSameOrigin) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, clone);
              if (request.mode === 'navigate') {
                cache.put('/index.html', response.clone());
              }
            });
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => {
            if (cached) return cached;
            if (request.mode === 'navigate') return caches.match('/index.html');
            return undefined;
          })
        )
    );
    return;
  }

  // External Google Fonts: cache-first with offline fallback
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && (response.ok || response.type === 'opaque')) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
