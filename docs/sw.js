// Phần chạy nền của app Gà Đen. scripts/build.mjs điền số bản, mã từng tệp và danh sách tệp lõi.
// Bản mới chỉ cần phần lõi là thay ngay. Phần còn lại tải dần phía sau, đứt giữa chừng thì lần sau tải tiếp.
const V = 'gym60-dc9256a731ca', F = {"./":"debacf72a0","GaDenSoDo.shortcut":"dbfd8d0c80","alt.js":"683c67a99d","app.css":"0fb5b95cd8","app.js":"33276c7363","data.js":"3db71b80df","dong/abs.mp4":"46c92ba15b","dong/calf.mp4":"d29f90f043","dong/cpd.mp4":"5f57db59bc","dong/cur.mp4":"2bfffb13ba","dong/ext.mp4":"5a18678afb","dong/flat.mp4":"51d0c01be9","dong/ham.mp4":"15a5b322e9","dong/icurl.mp4":"1d624b39ca","dong/inc.mp4":"c20bbc0a19","dong/kel.mp4":"ea1618c82c","dong/lat.mp4":"da18804f9d","dong/lp.mp4":"69da39264e","dong/lun.mp4":"9b78f61027","dong/ohp.mp4":"5788faf5e8","dong/over.mp4":"735a5c2ead","dong/pec.mp4":"7982409440","dong/push.mp4":"84a624caf5","dong/rdl.mp4":"b55aa81bcd","dong/rev.mp4":"baf0201604","dong/row.mp4":"11bb5368f1","dong/wpd.mp4":"da517ea38c","dong/wri.mp4":"413810d31a","dong/xr.mp4":"a267f9746f","dongho.js":"28359d5798","dt3d.js":"bab5d1e2f5","fonts/archivo-latin-wdth-normal.woff2":"39e5ac09cb","fonts/archivo-vietnamese-wdth-normal.woff2":"bb91f36157","fonts/be-vietnam-pro-latin-400-normal.woff2":"c8b8062da2","fonts/be-vietnam-pro-latin-600-normal.woff2":"f180fe1d31","fonts/be-vietnam-pro-latin-700-normal.woff2":"df84eba086","fonts/be-vietnam-pro-vietnamese-400-normal.woff2":"14e414d604","fonts/be-vietnam-pro-vietnamese-600-normal.woff2":"b9ecd7ebb5","fonts/be-vietnam-pro-vietnamese-700-normal.woff2":"58b50f517a","giang.js":"8d28fe4bb4","hinh/abs.webp":"d8642ad9b9","hinh/assisted-pull-ups.webp":"56d5c0cf1e","hinh/back-extension.webp":"d647b3fcf1","hinh/ball-leg-curl.webp":"d68ab0b94e","hinh/band-pull-apart.webp":"9095995e48","hinh/banded-lateral-walk.webp":"a93cba2dd9","hinh/banded-standing-row.webp":"ae97b1daad","hinh/bicep-curl.webp":"560ae75bd2","hinh/bird-dog.webp":"996b8236fb","hinh/bodyweight-lateral-raise.webp":"14c478416f","hinh/bodyweight-squat.webp":"52e7c7373e","hinh/bulgarian-split-squat.webp":"7cce320879","hinh/c_add.webp":"20cbf8fb14","hinh/c_calfst.webp":"93dc8292fa","hinh/c_cross.webp":"1883f946e6","hinh/c_dep.webp":"7c9c0364d3","hinh/c_doorway.webp":"c9e44b7080","hinh/c_dui_sau.webp":"399cb2700e","hinh/c_duoitay.webp":"5534f7cb84","hinh/c_embe.webp":"9692fa622a","hinh/c_gaptay.webp":"0fe3f6d9eb","hinh/c_glu.webp":"b21b723fe1","hinh/c_hams.webp":"6ff634e063","hinh/c_hipf.webp":"cde8b6d759","hinh/c_latst.webp":"b8665c9c9f","hinh/c_nghieng.webp":"601ab71c11","hinh/c_ngucmot.webp":"5f243e56cc","hinh/c_quad.webp":"e42eeb3f78","hinh/c_taysau.webp":"85db954add","hinh/c_wrist.webp":"6884b77ce6","hinh/cable-chest-press.webp":"b71f4dbd64","hinh/cable-crunch.webp":"98b7fd5b27","hinh/cable-curl.webp":"babaeb6f8d","hinh/cable-reverse-fly.webp":"91f25ac066","hinh/cable-rotation.webp":"7098568eb6","hinh/cable-woodchop.webp":"6848050aa6","hinh/calf.webp":"a81f93c4d1","hinh/chest-press-machine.webp":"dd9d5bb239","hinh/chest-supported-db-row.webp":"60a08d7dab","hinh/chest-supported-machine-row.webp":"2256137500","hinh/close-grip-bench-press.webp":"fb7a4d4cdc","hinh/cossack-squat.webp":"257997845b","hinh/cpd.webp":"53826ad4ac","hinh/cur.webp":"093c843fbe","hinh/day-dia.webp":"112cd1ced9","hinh/day-doc-dia.webp":"b1378f26a2","hinh/db-bench-press.webp":"20bb87bc5c","hinh/db-goblet-squat.webp":"118e809418","hinh/db-reverse-curl.webp":"24c17789a3","hinh/dead-bug.webp":"7ef3984b42","hinh/diamond-push-ups.webp":"157ca402ee","hinh/dumbbell-romanian-deadlift.webp":"557bc05b5f","hinh/dumbbell-split-squat.webp":"99176e04f9","hinh/ext.webp":"e82323ba72","hinh/ez-bar-curl.webp":"8a728795fc","hinh/ez-bar-lying-tricep-extension.webp":"40c0faf720","hinh/face-pull.webp":"47c3b68db9","hinh/flat.webp":"adf05d1ec6","hinh/glute-bridge.webp":"7e48f3a5cb","hinh/hack-squat.webp":"087b75bafa","hinh/ham.webp":"2682b1d3bd","hinh/hammer-curl.webp":"7f0a225d80","hinh/hanging-knee-raise.webp":"23cf154d97","hinh/hip-thrust.webp":"2cd330769e","hinh/icurl.webp":"e2dd12031a","hinh/inc.webp":"88ae2a8fb0","hinh/incline-bench-press.webp":"ea1e69f949","hinh/inverted-row.webp":"4fbea1602e","hinh/kel.webp":"bf6c640fca","hinh/keo-dia.webp":"a57d5519c5","hinh/knee.webp":"b330be03da","hinh/landmine-press.webp":"c9ad8d1db6","hinh/lat.webp":"04bd30127b","hinh/lateral-raise.webp":"2b14e29fe1","hinh/lp.webp":"b79877d3c9","hinh/lun.webp":"ada7698ab6","hinh/machine-bicep-curl.webp":"4e5268d7d3","hinh/machine-calf-raise.webp":"2cd5f1a70a","hinh/machine-reverse-fly.webp":"e4dbb6a7f9","hinh/machine-seated-crunch.webp":"5a5017d4a5","hinh/machine-shoulder-press.webp":"b320a3ac41","hinh/machine-triceps-extension.webp":"7302d8e13f","hinh/medicine-ball-slam.webp":"773c14907f","hinh/neutral-grip-pull-ups.webp":"985f8f01f5","hinh/ohp.webp":"ab9afcb325","hinh/one-arm-lat-pulldown.webp":"3e7d65a10a","hinh/over.webp":"0aa054b6c8","hinh/pal.webp":"2c6a36302d","hinh/pec.webp":"3bc5368050","hinh/pike-push-ups.webp":"13c9ed4952","hinh/plank.webp":"3bc56ea0bb","hinh/plate-loaded-lateral-raise.webp":"cee91a622f","hinh/pull-up.webp":"74c8300522","hinh/push-up.webp":"075b24b4d5","hinh/push.webp":"035d445c78","hinh/rdl.webp":"4c331955ec","hinh/rev.webp":"52983eaa78","hinh/reverse-crunches.webp":"1920774401","hinh/reverse-grip-lat-pulldown.webp":"fcfcb9d9e2","hinh/reverse-lunge.webp":"ea7a9cf85f","hinh/row.webp":"635496c996","hinh/russian-twist.webp":"06168c959d","hinh/san-c_add.webp":"bc1159aec0","hinh/san-c_calfst.webp":"cbea816f1b","hinh/san-c_cross.webp":"cf14038cd7","hinh/san-c_glu.webp":"d463a0f459","hinh/san-c_hipf.webp":"f40bbfc03c","hinh/san-c_quad.webp":"c1143cdc56","hinh/san-w_er.webp":"5d8656499d","hinh/san-w_swf.webp":"836648110f","hinh/san-w_sws.webp":"5d1e41ef2e","hinh/san-w_wg.webp":"5057bc3273","hinh/seated-calf-raise.webp":"1cd4ae5b52","hinh/seated-leg-curl.webp":"29a2087828","hinh/seated-smith-machine-shoulder-press.webp":"129fad90b2","hinh/side-plank.webp":"f6f618bb6e","hinh/single-arm-db-row.webp":"3c8d7a4f43","hinh/single-leg-calf-raise.webp":"5d75e447ea","hinh/single-leg-extension.webp":"e9b92763b1","hinh/single-leg-rdl.webp":"1fcc31f3f9","hinh/smith-machine-bench-press.webp":"1d25386460","hinh/smith-machine-incline-bench-press.webp":"1becf9d941","hinh/smith-machine-rdl.webp":"b12fb19e6d","hinh/smith-machine-squat.webp":"b874ba8726","hinh/step-up.webp":"809c7b41e6","hinh/suitcase-carry.webp":"b4d958cd30","hinh/superman.webp":"26e3c25546","hinh/t-bar-row.webp":"c031a519ea","hinh/thr.webp":"c0d563376e","hinh/v-bar-tricep-pushdown.webp":"2b9c224325","hinh/w_battach.webp":"cea9bbeb5a","hinh/w_bw.webp":"a93cba2dd9","hinh/w_chay.webp":"891ee0ac01","hinh/w_cheo.webp":"c19c1dc492","hinh/w_chimen.webp":"5dee5d49ec","hinh/w_cochan.webp":"f18d4e1e97","hinh/w_cotay.webp":"aa5d259065","hinh/w_er.webp":"656c2f719a","hinh/w_hk.webp":"2ae00cfeab","hinh/w_jj.webp":"2d7fcaeff5","hinh/w_nhun.webp":"927c8c95aa","hinh/w_omgoi.webp":"cca1a80dad","hinh/w_omvai.webp":"1b3712eb46","hinh/w_saudo.webp":"24da70666b","hinh/w_sp.webp":"b5e2b5a53e","hinh/w_sq.webp":"52e7c7373e","hinh/w_swf.webp":"f9c71884e1","hinh/w_sws.webp":"4c8d93f2f4","hinh/w_truot.webp":"088c629bd3","hinh/w_vongtay.webp":"8ee41c2ea0","hinh/w_wg.webp":"0c0da8e9d0","hinh/w_wl.webp":"7037849ca0","hinh/w_xoaythan.webp":"04d19e3fc4","hinh/wpd.webp":"90a0de99b9","hinh/wri.webp":"586110c93f","hinh/xr.webp":"656c2f719a","icon-180.png":"e4a46a42a1","icon-192.png":"e8e409c1ca","icon-512.png":"c6d8f0205e","index.html":"debacf72a0","kienthuc.js":"3175968197","logo.webp":"4b4a895d59","manifest.webmanifest":"980716d1d4","mau3d.js":"6c6c509e21","nguoi.js":"bc4b82d623","plan.js":"d5447508d7","pwa.js":"f8b7d6b069","sodo.js":"1ce159fd3d","stills.js":"02d8943f4b","ta.js":"d7a3372227","the-thao.js":"5175648ac2","video/abs.webp":"d5c5312090","video/calf.webp":"3c4ce7cc49","video/cpd.webp":"cf8c6b63ea","video/cur.webp":"5d73e0ec66","video/ext.webp":"8c51e14197","video/flat.webp":"24f1281a34","video/ham.webp":"2efe44357e","video/icurl.webp":"bfa5b34251","video/inc.webp":"db77f41855","video/kel.webp":"8cf644ae58","video/lat.webp":"11ec9ddf1a","video/lp.webp":"02529d61e6","video/ohp.webp":"24c53b3baf","video/over.webp":"c3faccf57b","video/pec.webp":"682930dcf7","video/push.webp":"16a21ffb73","video/rdl.webp":"d42ed1e2ac","video/rev.webp":"5343fe4395","video/row.webp":"c9e648ce63","video/wpd.webp":"0827ee2240","xuong.js":"267119bc79"}, LOI = ["alt.js","app.css","app.js","data.js","dongho.js","fonts/archivo-vietnamese-wdth-normal.woff2","fonts/be-vietnam-pro-latin-400-normal.woff2","fonts/be-vietnam-pro-latin-600-normal.woff2","fonts/be-vietnam-pro-latin-700-normal.woff2","fonts/be-vietnam-pro-vietnamese-400-normal.woff2","fonts/be-vietnam-pro-vietnamese-600-normal.woff2","fonts/be-vietnam-pro-vietnamese-700-normal.woff2","giang.js","index.html","kienthuc.js","logo.webp","manifest.webmanifest","plan.js","pwa.js","sodo.js","stills.js","ta.js","the-thao.js","./"], KHO = 'gym60-kho', GOC = self.registration.scope;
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
