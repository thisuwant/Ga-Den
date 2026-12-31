// Phần chạy nền của app Gà Đen. scripts/build.mjs điền số bản, mã từng tệp và danh sách tệp lõi.
// Bản mới chỉ cần phần lõi là thay ngay. Phần còn lại tải dần phía sau, đứt giữa chừng thì lần sau tải tiếp.
const V = 'gym60-3b4a225c3385', F = {"./":"c9042216af","GaDenSoDo.shortcut":"dbfd8d0c80","alt.js":"683c67a99d","app.css":"b5c8cd3ab6","app.js":"33276c7363","data.js":"3db71b80df","dong/abs.mp4":"46c92ba15b","dong/calf.mp4":"d29f90f043","dong/cpd.mp4":"5f57db59bc","dong/cur.mp4":"2bfffb13ba","dong/ext.mp4":"5a18678afb","dong/flat.mp4":"51d0c01be9","dong/ham.mp4":"15a5b322e9","dong/icurl.mp4":"1d624b39ca","dong/inc.mp4":"c20bbc0a19","dong/kel.mp4":"ea1618c82c","dong/lat.mp4":"da18804f9d","dong/lp.mp4":"69da39264e","dong/lun.mp4":"9b78f61027","dong/ohp.mp4":"5788faf5e8","dong/over.mp4":"735a5c2ead","dong/pec.mp4":"7982409440","dong/push.mp4":"84a624caf5","dong/rdl.mp4":"b55aa81bcd","dong/rev.mp4":"baf0201604","dong/row.mp4":"11bb5368f1","dong/wpd.mp4":"da517ea38c","dong/wri.mp4":"413810d31a","dong/xr.mp4":"a267f9746f","dongho.js":"28359d5798","dt3d.js":"25d696a9e4","fonts/archivo-latin-wdth-normal.woff2":"39e5ac09cb","fonts/archivo-vietnamese-wdth-normal.woff2":"bb91f36157","fonts/be-vietnam-pro-latin-400-normal.woff2":"c8b8062da2","fonts/be-vietnam-pro-latin-600-normal.woff2":"f180fe1d31","fonts/be-vietnam-pro-latin-700-normal.woff2":"df84eba086","fonts/be-vietnam-pro-vietnamese-400-normal.woff2":"14e414d604","fonts/be-vietnam-pro-vietnamese-600-normal.woff2":"b9ecd7ebb5","fonts/be-vietnam-pro-vietnamese-700-normal.woff2":"58b50f517a","giang.js":"8d28fe4bb4","hinh/abs.webp":"3c3e2eac67","hinh/assisted-pull-ups.webp":"d286eed2c2","hinh/back-extension.webp":"d4e9a627d2","hinh/ball-leg-curl.webp":"4fbbfc44ed","hinh/band-pull-apart.webp":"8ae84ea346","hinh/banded-lateral-walk.webp":"38ca5fd69d","hinh/banded-standing-row.webp":"56d0802b2a","hinh/bicep-curl.webp":"8607abeb2c","hinh/bird-dog.webp":"0ad1694035","hinh/bodyweight-lateral-raise.webp":"70a2709a06","hinh/bodyweight-squat.webp":"f7f91328b0","hinh/bulgarian-split-squat.webp":"6d4f2f2fa9","hinh/c_add.webp":"67d2fd233f","hinh/c_calfst.webp":"12da2952f1","hinh/c_cross.webp":"e36eaf411f","hinh/c_dep.webp":"3e7bb2f6d2","hinh/c_doorway.webp":"1d3484f986","hinh/c_dui_sau.webp":"ee26b34c75","hinh/c_duoitay.webp":"6af70701a0","hinh/c_embe.webp":"ad2249a22e","hinh/c_gaptay.webp":"4ee652ab99","hinh/c_glu.webp":"8ed5ea5eb3","hinh/c_hams.webp":"8ed16ca4fd","hinh/c_hipf.webp":"c00fecd0b5","hinh/c_latst.webp":"3bdf52958c","hinh/c_nghieng.webp":"3ee3c3e874","hinh/c_ngucmot.webp":"e85d71ec9e","hinh/c_quad.webp":"85ce8d9733","hinh/c_taysau.webp":"a7070610a0","hinh/c_wrist.webp":"bf38f4b98e","hinh/cable-chest-press.webp":"d80eeccf3f","hinh/cable-crunch.webp":"27e526f5fb","hinh/cable-curl.webp":"6c521e97ad","hinh/cable-reverse-fly.webp":"e37c92f098","hinh/cable-rotation.webp":"cc176bee78","hinh/cable-woodchop.webp":"d33403cd5a","hinh/calf.webp":"cc3a73342c","hinh/chest-press-machine.webp":"919264a991","hinh/chest-supported-db-row.webp":"2cceffe499","hinh/chest-supported-machine-row.webp":"6750bd6d36","hinh/close-grip-bench-press.webp":"35a1936e68","hinh/cossack-squat.webp":"92937d7ec6","hinh/cpd.webp":"350aa7885a","hinh/cur.webp":"620c8c8d1b","hinh/day-dia.webp":"11b574468c","hinh/day-doc-dia.webp":"de8ab43cac","hinh/db-bench-press.webp":"0ff90d37c3","hinh/db-goblet-squat.webp":"68a7f00ce1","hinh/db-reverse-curl.webp":"2bee43597d","hinh/dead-bug.webp":"bb977713c9","hinh/diamond-push-ups.webp":"dcdbc940e3","hinh/dumbbell-romanian-deadlift.webp":"6cbc620f13","hinh/dumbbell-split-squat.webp":"f67d95e5d1","hinh/ext.webp":"f73247845e","hinh/ez-bar-curl.webp":"ff65d0d31b","hinh/ez-bar-lying-tricep-extension.webp":"c96ccb1787","hinh/face-pull.webp":"8940bc20e6","hinh/flat.webp":"a8b63f0588","hinh/glute-bridge.webp":"22fab986dc","hinh/hack-squat.webp":"41ce8704a5","hinh/ham.webp":"899ea8acf5","hinh/hammer-curl.webp":"75f9aca100","hinh/hanging-knee-raise.webp":"34f67c6ff7","hinh/hip-thrust.webp":"5ff9810ee6","hinh/icurl.webp":"526ce24eaf","hinh/inc.webp":"8ccb3cb28b","hinh/incline-bench-press.webp":"1aea87ae33","hinh/inverted-row.webp":"2ccb36f612","hinh/kel.webp":"ab6f755512","hinh/keo-dia.webp":"1fb6bb975c","hinh/knee.webp":"1ea380eb52","hinh/landmine-press.webp":"2892da3255","hinh/lat.webp":"b43453022e","hinh/lateral-raise.webp":"962cdd4313","hinh/lp.webp":"57d60ae997","hinh/lun.webp":"06aeeda8f9","hinh/machine-bicep-curl.webp":"653f45908f","hinh/machine-calf-raise.webp":"7ec7351bca","hinh/machine-reverse-fly.webp":"e70c1901a3","hinh/machine-seated-crunch.webp":"c9169cd856","hinh/machine-shoulder-press.webp":"0ca914ea1e","hinh/machine-triceps-extension.webp":"7249ae31c7","hinh/medicine-ball-slam.webp":"e075bd21b5","hinh/neutral-grip-pull-ups.webp":"b9b995e4e1","hinh/ohp.webp":"1e5184e828","hinh/one-arm-lat-pulldown.webp":"186c1f41f6","hinh/over.webp":"fba00f2ca3","hinh/pal.webp":"ccba2c795e","hinh/pec.webp":"43f87854d3","hinh/pike-push-ups.webp":"d4ace002b9","hinh/plank.webp":"1125ae0be7","hinh/plate-loaded-lateral-raise.webp":"5fc339284a","hinh/pull-up.webp":"4c4adb9cca","hinh/push-up.webp":"836722a9cd","hinh/push.webp":"f6ae05fe00","hinh/rdl.webp":"a2daee6612","hinh/rev.webp":"38cfbc5638","hinh/reverse-crunches.webp":"329b57d01e","hinh/reverse-grip-lat-pulldown.webp":"0edb4d6de1","hinh/reverse-lunge.webp":"513808529d","hinh/row.webp":"32b616a40e","hinh/russian-twist.webp":"e886301729","hinh/san-c_add.webp":"0afb23fc77","hinh/san-c_calfst.webp":"3209b115d1","hinh/san-c_cross.webp":"e7710ac06c","hinh/san-c_glu.webp":"01025ef434","hinh/san-c_hipf.webp":"828e7148b1","hinh/san-c_quad.webp":"efa5350ed0","hinh/san-w_er.webp":"944c5d4b9a","hinh/san-w_swf.webp":"38cd3cb166","hinh/san-w_sws.webp":"3dbf61201c","hinh/san-w_wg.webp":"08cd568bd3","hinh/seated-calf-raise.webp":"1f4c198032","hinh/seated-leg-curl.webp":"81b54c3dc8","hinh/seated-smith-machine-shoulder-press.webp":"03628a6f7a","hinh/side-plank.webp":"e3ed65225a","hinh/single-arm-db-row.webp":"1dba48230b","hinh/single-leg-calf-raise.webp":"1570fa4790","hinh/single-leg-extension.webp":"5f40fdd648","hinh/single-leg-rdl.webp":"c1e4083234","hinh/smith-machine-bench-press.webp":"fd38fdea51","hinh/smith-machine-incline-bench-press.webp":"5545ec3dc2","hinh/smith-machine-rdl.webp":"5b9c1a91e8","hinh/smith-machine-squat.webp":"edd6494e95","hinh/step-up.webp":"ececbdad0b","hinh/suitcase-carry.webp":"916dc1bed8","hinh/superman.webp":"8c57f75389","hinh/t-bar-row.webp":"bce8d41977","hinh/thr.webp":"b1c9b9e679","hinh/v-bar-tricep-pushdown.webp":"17093bbced","hinh/w_battach.webp":"0081565092","hinh/w_bw.webp":"38ca5fd69d","hinh/w_chay.webp":"b5812ada20","hinh/w_cheo.webp":"eb3016e84b","hinh/w_chimen.webp":"ce5856920d","hinh/w_cochan.webp":"5e0158c16b","hinh/w_cotay.webp":"08be363700","hinh/w_er.webp":"607774bff6","hinh/w_hk.webp":"f17fb64f9c","hinh/w_jj.webp":"1acac9b0e8","hinh/w_nhun.webp":"848c0dbfcd","hinh/w_omgoi.webp":"9f0909bedb","hinh/w_omvai.webp":"9e8199073f","hinh/w_saudo.webp":"ea46c73b8e","hinh/w_sp.webp":"7ca31720a3","hinh/w_sq.webp":"f7f91328b0","hinh/w_swf.webp":"fe9b046d7b","hinh/w_sws.webp":"17abcd92ac","hinh/w_truot.webp":"bebb3b1595","hinh/w_vongtay.webp":"965e3be7b8","hinh/w_wg.webp":"f90be4cb90","hinh/w_wl.webp":"dc5c5b5240","hinh/w_xoaythan.webp":"fdc74de099","hinh/wpd.webp":"6ba232fdb3","hinh/wri.webp":"1d5cd3e8a8","hinh/xr.webp":"607774bff6","icon-180.png":"e4a46a42a1","icon-192.png":"e8e409c1ca","icon-512.png":"c6d8f0205e","index.html":"c9042216af","kienthuc.js":"3175968197","logo.webp":"4b4a895d59","manifest.webmanifest":"980716d1d4","mau3d.js":"e92d2b16bf","nguoi.js":"513ffa9bc0","plan.js":"d5447508d7","pwa.js":"f8b7d6b069","sodo.js":"1ce159fd3d","stills.js":"02d8943f4b","ta.js":"d7a3372227","the-thao.js":"5175648ac2","video/abs.webp":"d5c5312090","video/calf.webp":"3c4ce7cc49","video/cpd.webp":"cf8c6b63ea","video/cur.webp":"5d73e0ec66","video/ext.webp":"8c51e14197","video/flat.webp":"24f1281a34","video/ham.webp":"2efe44357e","video/icurl.webp":"bfa5b34251","video/inc.webp":"db77f41855","video/kel.webp":"8cf644ae58","video/lat.webp":"11ec9ddf1a","video/lp.webp":"02529d61e6","video/ohp.webp":"24c53b3baf","video/over.webp":"c3faccf57b","video/pec.webp":"682930dcf7","video/push.webp":"16a21ffb73","video/rdl.webp":"d42ed1e2ac","video/rev.webp":"5343fe4395","video/row.webp":"c9e648ce63","video/wpd.webp":"0827ee2240","xuong.js":"267119bc79"}, LOI = ["alt.js","app.css","app.js","data.js","dongho.js","fonts/archivo-vietnamese-wdth-normal.woff2","fonts/be-vietnam-pro-latin-400-normal.woff2","fonts/be-vietnam-pro-latin-600-normal.woff2","fonts/be-vietnam-pro-latin-700-normal.woff2","fonts/be-vietnam-pro-vietnamese-400-normal.woff2","fonts/be-vietnam-pro-vietnamese-600-normal.woff2","fonts/be-vietnam-pro-vietnamese-700-normal.woff2","giang.js","index.html","kienthuc.js","logo.webp","manifest.webmanifest","plan.js","pwa.js","sodo.js","stills.js","ta.js","the-thao.js","./"], KHO = 'gym60-kho', GOC = self.registration.scope;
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
