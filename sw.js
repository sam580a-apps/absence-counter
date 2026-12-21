/* Service worker: оболочка приложения открывается без сети.
   Данные берутся только с сервера (онлайн-режим), запросы к Supabase не перехватываются.
   Номер версии: менять в двух местах, index.html (APP_VERSION) и здесь (APP_VERSION). */
var APP_VERSION = 8;
var VERSION = "ac-v" + APP_VERSION;
var SHELL = [
  "./",
  "index.html",
  "calc.js",
  "geo.js",
  "doc.js",
  "manifest.webmanifest",
  "vendor/supabase.js",
  "vendor/fonts/onest.css",
  "vendor/fonts/onest-cyrillic-wght-normal.woff2",
  "vendor/fonts/onest-cyrillic-ext-wght-normal.woff2",
  "vendor/fonts/onest-latin-wght-normal.woff2",
  "vendor/fonts/onest-latin-ext-wght-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", function (e) {
  /* cache: "reload" обходит HTTP-кэш браузера (GitHub Pages отдаёт max-age=600), иначе в кэш попадут старые копии */
  e.waitUntil(
    caches.open(VERSION)
      .then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* Supabase и шрифты не трогаем */
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      /* stale-while-revalidate, но сеть спрашиваем в обход HTTP-кэша */
      var net = fetch(new Request(req.url, { cache: "no-cache" })).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
