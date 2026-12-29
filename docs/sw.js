// Tạo tự động. Lưu cả app vào máy; có bản mới thì tải xong mới đổi.
const V = 'gym60-95289629969b', F = ["./","alt-images.js","alt.js","app.css","app.js","data.js","dong/abs.mp4","dong/calf.mp4","dong/cpd.mp4","dong/cur.mp4","dong/ext.mp4","dong/flat.mp4","dong/ham.mp4","dong/icurl.mp4","dong/inc.mp4","dong/kel.mp4","dong/lat.mp4","dong/lp.mp4","dong/lun.mp4","dong/ohp.mp4","dong/over.mp4","dong/pec.mp4","dong/push.mp4","dong/rdl.mp4","dong/rev.mp4","dong/row.mp4","dong/wpd.mp4","dong/wri.mp4","dong/xr.mp4","fonts/be-vietnam-pro-latin-400-normal.woff2","fonts/be-vietnam-pro-latin-600-normal.woff2","fonts/be-vietnam-pro-latin-700-normal.woff2","fonts/be-vietnam-pro-vietnamese-400-normal.woff2","fonts/be-vietnam-pro-vietnamese-600-normal.woff2","fonts/be-vietnam-pro-vietnamese-700-normal.woff2","icon-180.png","icon-192.png","icon-512.png","images.js","index.html","logo.webp","manifest.webmanifest","plan.js","pwa.js","stills.js","video/abs.webp","video/calf.webp","video/cpd.webp","video/cur.webp","video/ext.webp","video/flat.webp","video/ham.webp","video/icurl.webp","video/inc.webp","video/kel.webp","video/lat.webp","video/lp.webp","video/ohp.webp","video/over.webp","video/pec.webp","video/push.webp","video/rdl.webp","video/rev.webp","video/row.webp","video/wpd.webp"];
// Safari chỉ phát video khi máy chủ trả đúng đoạn được xin (206)
async function cut(q, r) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range') || '');
  if (!m) return r;
  const b = await r.blob(), a = +m[1], z = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  if (a > z) return new Response(null, {status: 416, headers: {'content-range': 'bytes */' + b.size}});
  return new Response(b.slice(a, z + 1), {status: 206, headers: {'content-type': r.headers.get('content-type') || 'video/mp4', 'accept-ranges': 'bytes', 'content-length': String(z - a + 1), 'content-range': 'bytes ' + a + '-' + z + '/' + b.size}});
}
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gym60-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, {ignoreSearch: true}).then(r => (r && cut(e.request, r)) || (e.request.mode === 'navigate' ? c.match('./') : null) || fetch(e.request))));
});
