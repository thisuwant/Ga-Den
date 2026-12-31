// Phần chạy nền của app Gà Đen. scripts/build.mjs điền số bản, mã từng tệp và danh sách tệp lõi.
// Bản mới chỉ cần phần lõi là thay ngay. Phần còn lại tải dần phía sau, đứt giữa chừng thì lần sau tải tiếp.
const V = '__V__', F = __F__, LOI = __LOI__, KHO = 'gym60-kho', GOC = self.registration.scope;
const dau = f => GOC + (f === './' ? '' : f), khoa = f => dau(f) + '?h=' + F[f], nghi = ms => new Promise(r => setTimeout(r, ms));
const bam = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 10);

// Kho của các bản app trước đây: mỗi bản một kho, kèm bảng mã __tep. Tệp nào không đổi thì dùng lại, khỏi tải
let CU = null;
const khocu = () => CU ||= (async () => { const o = []; for (const k of await caches.keys()) if (/^gym60-[0-9a-f]{12}$/.test(k)) { const c = await caches.open(k), r = await c.match('__tep'); o.push([c, r ? await r.json() : {}]) } return o })();

// Tải một tệp rồi đối chiếu mã. Sai mã nghĩa là máy chủ chưa kịp đổi bản: thử lại, không lưu nhầm
async function tai(f) {
  let loi;
  for (let i = 0; i < 3; i++) {
    if (i) await nghi(700 * i);
    try {
      const r = await fetch(khoa(f) + (i ? '&l=' + i : ''), { cache: 'no-store', signal: AbortSignal.timeout?.(30000) });
      if (!r.ok) throw new Error(f + ' ' + r.status);
      const b = await r.arrayBuffer(); if (await bam(b) !== F[f]) throw new Error(f + ' chưa đúng bản');
      return new Response(b, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream', 'content-length': b.byteLength } });
    } catch (e) { loi = e }
  }
  throw loi;
}
async function lay(f) {
  const c = await caches.open(KHO), k = khoa(f); let r = await c.match(k); if (r) return r;
  for (const [o, m] of await khocu()) if (m[f] === F[f] && (r = await o.match(f))) { await c.put(k, r.clone()); return r }
  r = await tai(f); await c.put(k, r.clone()); return r;
}
// Mất mạng mà chưa kịp tải tệp mới: dùng tạm tệp của bản trước
async function cuhon(f) {
  let r = await (await caches.open(KHO)).match(dau(f), { ignoreSearch: true }); if (r) return r;
  for (const [o] of await khocu()) if (r = await o.match(f)) return r;
  return Response.error();
}
// Safari chỉ phát video khi máy chủ trả đúng đoạn được xin (206)
async function cut(q, r) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range') || ''); if (!m || !r.ok) return r;
  const b = await r.blob(), a = +m[1], z = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  if (a > z) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + b.size } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'content-type': r.headers.get('content-type') || 'video/mp4', 'accept-ranges': 'bytes', 'content-length': String(z - a + 1), 'content-range': 'bytes ' + a + '-' + z + '/' + b.size } });
}

self.addEventListener('install', e => e.waitUntil(Promise.all(LOI.map(lay)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); doitrangcu() });
// Trang của bản app đời đầu không biết tự đổi bản: chờ 8 giây không thấy chào thì tải lại giúp
const CHAO = new Set();
async function doitrangcu() {
  await nghi(8000);
  for (const c of await self.clients.matchAll({ type: 'window' })) if (!CHAO.has(c.id)) await c.navigate(c.url).catch(() => {});
}

const cs = async d => { for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage(d) };
const uutien = f => /^(nguoi|mau3d|dt3d)/.test(f) ? 0 : /^(hinh\/|xuong)/.test(f) ? 1 : 2;
let DANG = null;
const taihet = () => DANG ||= (async () => {
  const c = await caches.open(KHO), tat = Object.keys(F), dung = new Set(tat.map(khoa)), co = new Set((await c.keys()).map(q => q.url)), thieu = tat.filter(f => !co.has(khoa(f))).sort((a, b) => uutien(a) - uutien(b));
  let i = 0, hong = 0, xong = tat.length - thieu.length; const bao = () => cs({ kho: [xong, tat.length] });
  await Promise.all([1, 2, 3, 4].map(async () => { while (i < thieu.length && hong < 5) { const f = thieu[i++]; try { await lay(f); if (++xong % 10 === 0) bao() } catch { hong++ } } }));
  // Đủ bộ mới dọn đồ cũ, để lúc nào cũng có một bản dùng được khi mất mạng
  if (xong === tat.length) { for (const q of await c.keys()) if (!dung.has(q.url)) await c.delete(q); for (const k of await caches.keys()) if (/^gym60-[0-9a-f]{12}$/.test(k)) await caches.delete(k); CU = null }
  await bao();
})().finally(() => { DANG = null });
self.addEventListener('message', e => {
  const d = e.data || {}; if (d.chao && e.source) CHAO.add(e.source.id); if (d.tai) e.waitUntil(taihet());
  if (d.dem) e.waitUntil(caches.open(KHO).then(c => c.keys()).then(k => { const co = new Set(k.map(q => q.url)), tat = Object.keys(F); e.source.postMessage({ kho: [tat.filter(f => co.has(khoa(f))).length, tat.length] }) }));
});

self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(GOC) || /\.shortcut$/.test(q.url)) return; // file phím tắt để Safari tự tải về
  const f = q.mode === 'navigate' ? './' : decodeURIComponent(q.url.slice(GOC.length).split(/[?#]/)[0]) || './';
  if (!Object.hasOwn(F, f)) return;
  e.respondWith(lay(f).catch(() => cuhon(f)).then(r => cut(q, r)));
});
