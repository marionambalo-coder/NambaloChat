const CACHE = "nambalochat-v5";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(clients.claim()); });
self.addEventListener("fetch", function(event){
  var url = new URL(event.request.url);
  if (url.origin.indexOf("supabase.co") !== -1) return;
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).then(function(res){
    var copy = res.clone();
    caches.open(CACHE).then(function(c){ c.put(event.request, copy); });
    return res;
  }).catch(function(){ return caches.match(event.request); }));
});

