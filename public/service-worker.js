const CACHE_NAME = 'stocknest-shell-v9'
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/precache-manifest.json',
  '/stocknest-logo.png',
  '/stocknest-icon-192.png',
  '/stocknest-icon-512.png',
  '/apple-touch-icon.png',
]
const CACHEABLE_DESTINATIONS = new Set(['script', 'style', 'image', 'font'])

async function fetchAndCache(request) {
  const response = await fetch(request)

  if (response.ok) {
    const cache = await caches.open(CACHE_NAME)
    await cache.put(request, response.clone())
  }

  return response
}

async function fetchWithOfflineFallback(request, fallbackUrl) {
  try {
    return await fetchAndCache(request)
  } catch (error) {
    const cachedResponse = await caches.match(request, { ignoreVary: true })
    const fallbackResponse =
      cachedResponse || (fallbackUrl && (await caches.match(fallbackUrl, { ignoreVary: true })))

    if (fallbackResponse) {
      return fallbackResponse
    }

    throw error
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    fetch('/precache-manifest.json', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load the offline asset list: ${response.status}`)
        }

        return response.json()
      })
      .then((assets) => caches.open(CACHE_NAME).then((cache) => cache.addAll([...APP_SHELL, ...assets])))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('stocknest-shell-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request

  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
    return
  }

  if (request.mode === 'navigate') {
    event.respondWith(fetchWithOfflineFallback(request, '/index.html'))
    return
  }

  if (!CACHEABLE_DESTINATIONS.has(request.destination)) {
    return
  }

  event.respondWith(fetchWithOfflineFallback(request))
})
