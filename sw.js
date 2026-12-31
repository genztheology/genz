/* শুধু অ্যাপের খোলস (ছোট ফাইলগুলো) ফোনে রাখে — পড়ার কন্টেন্ট বা ব্যক্তিগত তথ্য কিছুই এখানে জমা হয় না।
   দ্রুত খোলা: আগে ফোনে রাখা কপি সাথে সাথে দেখায়, পেছনে নতুনটা এনে রাখে (config.js নেটওয়ার্ক-প্রথম)। */
var C = 'gzt-shell-v12';
var FILES = ['./', './index.html', './admin.html', './slide.html', './offline.html', './gzoff.js', './gzinst.js', './config.js', './manifest.json', './admin.webmanifest', './icon-192.png', './icon-512.png', './maskable-512.png', './admin-192.png', './admin-512.png'];
self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(C).then(function(c) {
      return Promise.all(FILES.map(function(f) { return c.add(f).catch(function() {}); }));
    }).then(function() { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(ks) {
      return Promise.all(ks.filter(function(k) { return k !== C && k !== 'gzt-fonts-v1'; }).map(function(k) { return caches.delete(k); }));
    }).then(function() { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function(e) {
  var u = new URL(e.request.url);
  /* ফন্ট (Google Fonts): একবার অনলাইনে নামলে অফলাইনেও একই সুন্দর বাংলা/আরবি ফন্ট */
  if ((u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') && e.request.method === 'GET') {
    e.respondWith(caches.open('gzt-fonts-v1').then(function(c) { return c.match(e.request).then(function(hit) {
      return hit || fetch(e.request).then(function(r) { if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()); return r; });
    }); }));
    return;
  }
  if (u.origin !== location.origin || e.request.method !== 'GET') return;   // Apps Script-এর কিছুই ধরা হয় না
  var keyUrl = u.origin + u.pathname;                                         // query string (যেমন ?ref=) বাদে পরিষ্কার চাবি
  /* config.js নেটওয়ার্ক-প্রথম — ডিপ্লয়মেন্ট URL বদলালে সাথে সাথে নতুনটা আসে */
  if (/\/config\.js$/.test(u.pathname)) {
    e.respondWith(caches.open(C).then(function(c) {
      return fetch(e.request).then(function(r) { if (r && r.ok) c.put(keyUrl, r.clone()); return r; })
        .catch(function() { return c.match(keyUrl); });
    }));
    return;
  }
  e.respondWith(caches.open(C).then(function(c) {
    return c.match(keyUrl).then(function(hit) {
      var net = fetch(e.request).then(function(r) { if (r && r.ok) c.put(keyUrl, r.clone()); return r; });
      if (hit) { e.waitUntil(net.catch(function() {})); return hit; }
      return net.catch(function() {
        if (e.request.mode === 'navigate') return c.match(/\/admin(\.html)?$/i.test(u.pathname) ? './admin.html' : './index.html');
        return Response.error();
      });
    });
  }));
});
