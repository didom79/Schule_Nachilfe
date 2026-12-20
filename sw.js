/*
 * Service Worker: macht die Seite offline nutzbar.
 * Strategie "erst Netz, sonst Cache": neue Tests erscheinen sofort, wenn Internet da ist,
 * und ohne Internet läuft die zuletzt geladene Version weiter.
 * Bei neuen Dateien in content/ die Liste unten ergänzen und CACHE hochzählen.
 */
var CACHE = "lernseite-v8";
var DATEIEN = [
  "./",
  "index.html",
  "css/style.css",
  "js/spiel.js",
  "js/effekte.js",
  "js/registry.js",
  "js/vokabeln.js",
  "js/erkennung.js",
  "js/plan.js",
  "js/teilen.js",
  "js/app.js",
  "content/mathe.js",
  "content/franzoesisch.js",
  "content/vokabeln-fr.js",
  "content/vokabeln-en.js",
  "content/deutsch.js",
  "content/englisch.js",
  "content/biologie.js",
  "content/chemie.js",
  "content/kapitel.js",
  "content/bauplaene.js",
  "content/englisch-unit2.js",
  "content/deutsch-kap10.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(DATEIEN); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(
    fetch(event.request).then(function (antwort) {
      var kopie = antwort.clone();
      caches.open(CACHE).then(function (c) { c.put(event.request, kopie); });
      return antwort;
    }).catch(function () {
      return caches.match(event.request, { ignoreSearch: true }).then(function (r) {
        return r || caches.match("index.html");
      });
    })
  );
});
