const CACHE_NAME = 'pizza-calc-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './src/css/style.css',
    './src/js/app.js',
    './src/js/state.js',
    './src/js/i18n.js',
    './src/js/calculator.js'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(keys.map((key) => {
                if (key !== CACHE_NAME) return caches.delete(key);
            }));
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});
