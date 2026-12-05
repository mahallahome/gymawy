/* Old address: the app moved to /pump/. This worker replaces the old app worker,
   clears the old app caches and sends any open window to the new address. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('gymawi-') === 0; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); }).then(function () {
      return self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    }).then(function (cs) {
      cs.forEach(function (c) {
        try {
          var u = new URL(c.url), p = u.pathname.replace(/^\/gymawy\//, '/pump/');
          if (p.indexOf('/pump/') !== 0) p = '/pump/';
          c.navigate(u.origin + p + (u.search ? u.search + '&moved=1' : '?moved=1') + u.hash);
        } catch (x) {}
      });
    })
  );
});
