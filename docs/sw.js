// Phần chạy nền của app Gà Đen. scripts/build.mjs điền số bản, mã từng tệp và danh sách tệp lõi.
// Bản mới chỉ cần phần lõi là thay ngay. Phần còn lại tải dần phía sau, đứt giữa chừng thì lần sau tải tiếp.
const V = 'gym60-2ae727a1c3d0', F = {"./":"08292d8de8","GaDenSoDo.shortcut":"dbfd8d0c80","alt.js":"683c67a99d","app.css":"b5c8cd3ab6","app.js":"33276c7363","data.js":"3db71b80df","dong/abs.mp4":"46c92ba15b","dong/calf.mp4":"d29f90f043","dong/cpd.mp4":"5f57db59bc","dong/cur.mp4":"2bfffb13ba","dong/ext.mp4":"5a18678afb","dong/flat.mp4":"51d0c01be9","dong/ham.mp4":"15a5b322e9","dong/icurl.mp4":"1d624b39ca","dong/inc.mp4":"c20bbc0a19","dong/kel.mp4":"ea1618c82c","dong/lat.mp4":"da18804f9d","dong/lp.mp4":"69da39264e","dong/lun.mp4":"9b78f61027","dong/ohp.mp4":"5788faf5e8","dong/over.mp4":"735a5c2ead","dong/pec.mp4":"7982409440","dong/push.mp4":"84a624caf5","dong/rdl.mp4":"b55aa81bcd","dong/rev.mp4":"baf0201604","dong/row.mp4":"11bb5368f1","dong/wpd.mp4":"da517ea38c","dong/wri.mp4":"413810d31a","dong/xr.mp4":"a267f9746f","dongho.js":"28359d5798","dt3d.js":"25d696a9e4","fonts/archivo-latin-wdth-normal.woff2":"39e5ac09cb","fonts/archivo-vietnamese-wdth-normal.woff2":"bb91f36157","fonts/be-vietnam-pro-latin-400-normal.woff2":"c8b8062da2","fonts/be-vietnam-pro-latin-600-normal.woff2":"f180fe1d31","fonts/be-vietnam-pro-latin-700-normal.woff2":"df84eba086","fonts/be-vietnam-pro-vietnamese-400-normal.woff2":"14e414d604","fonts/be-vietnam-pro-vietnamese-600-normal.woff2":"b9ecd7ebb5","fonts/be-vietnam-pro-vietnamese-700-normal.woff2":"58b50f517a","giang.js":"8d28fe4bb4","hinh/abs.webp":"d907e9a1e4","hinh/assisted-pull-ups.webp":"0ef097570d","hinh/back-extension.webp":"061f4479fa","hinh/ball-leg-curl.webp":"9730201cd4","hinh/band-pull-apart.webp":"6ad29a032e","hinh/banded-lateral-walk.webp":"5261e856a7","hinh/banded-standing-row.webp":"62eb8a25eb","hinh/bicep-curl.webp":"86b91cbdd6","hinh/bird-dog.webp":"050cfe8f8e","hinh/bodyweight-lateral-raise.webp":"80af4b08b9","hinh/bodyweight-squat.webp":"644eb94027","hinh/bulgarian-split-squat.webp":"61f1ea15a7","hinh/c_add.webp":"710f763ff4","hinh/c_calfst.webp":"036a074d4e","hinh/c_cross.webp":"e3f9b1b84c","hinh/c_dep.webp":"0315d1d256","hinh/c_doorway.webp":"b156326feb","hinh/c_dui_sau.webp":"20164b316d","hinh/c_duoitay.webp":"d753da8905","hinh/c_embe.webp":"94d3f3c594","hinh/c_gaptay.webp":"e0e1a2bb5a","hinh/c_glu.webp":"07f4b1f491","hinh/c_hams.webp":"403f4de032","hinh/c_hipf.webp":"17b02d3c0e","hinh/c_latst.webp":"f0de20e352","hinh/c_nghieng.webp":"3838448c97","hinh/c_ngucmot.webp":"4a33d82c79","hinh/c_quad.webp":"17fecdf4f8","hinh/c_taysau.webp":"be10238bc2","hinh/c_wrist.webp":"ae43f6151b","hinh/cable-chest-press.webp":"e67a67e4b5","hinh/cable-crunch.webp":"c5304c3203","hinh/cable-curl.webp":"520943205b","hinh/cable-reverse-fly.webp":"b915a90cd6","hinh/cable-rotation.webp":"3ed20d1214","hinh/cable-woodchop.webp":"170282afb8","hinh/calf.webp":"05ec39ea1d","hinh/chest-press-machine.webp":"336dc14a5d","hinh/chest-supported-db-row.webp":"c365796c8c","hinh/chest-supported-machine-row.webp":"35ad53e0a7","hinh/close-grip-bench-press.webp":"be1a72a283","hinh/cossack-squat.webp":"fb816fb8b4","hinh/cpd.webp":"596318ceff","hinh/cur.webp":"8003691e24","hinh/day-dia.webp":"e7a37b7f9a","hinh/day-doc-dia.webp":"6abdeb3a4f","hinh/db-bench-press.webp":"c83e24a002","hinh/db-goblet-squat.webp":"552e750488","hinh/db-reverse-curl.webp":"00191a82dc","hinh/dead-bug.webp":"5f4953a46a","hinh/diamond-push-ups.webp":"0bce0e829d","hinh/dumbbell-romanian-deadlift.webp":"49324046d1","hinh/dumbbell-split-squat.webp":"da4859d18a","hinh/ext.webp":"faea9914b3","hinh/ez-bar-curl.webp":"a2ea683814","hinh/ez-bar-lying-tricep-extension.webp":"ec683bad07","hinh/face-pull.webp":"51a0ba6631","hinh/flat.webp":"237b5735e3","hinh/glute-bridge.webp":"bc9813084f","hinh/hack-squat.webp":"beeca9f1e8","hinh/ham.webp":"1bf17b9d3b","hinh/hammer-curl.webp":"f5879334d9","hinh/hanging-knee-raise.webp":"c7e4652154","hinh/hip-thrust.webp":"44a9b0270b","hinh/icurl.webp":"bf5b3221a5","hinh/inc.webp":"11cf32cae2","hinh/incline-bench-press.webp":"7230bedc32","hinh/inverted-row.webp":"6b91a6b0e8","hinh/kel.webp":"d641eb6d20","hinh/keo-dia.webp":"5ee3ef2963","hinh/knee.webp":"ae7abaeca7","hinh/landmine-press.webp":"0979721158","hinh/lat.webp":"4b60d8c43a","hinh/lateral-raise.webp":"6bb02cf807","hinh/lp.webp":"1fc09e6ad4","hinh/lun.webp":"417e11106c","hinh/machine-bicep-curl.webp":"ab4924f260","hinh/machine-calf-raise.webp":"1c30dc9d59","hinh/machine-reverse-fly.webp":"4d4692fb81","hinh/machine-seated-crunch.webp":"8ceb00a458","hinh/machine-shoulder-press.webp":"e57f42201e","hinh/machine-triceps-extension.webp":"c7205e3674","hinh/medicine-ball-slam.webp":"cb5d82c08c","hinh/neutral-grip-pull-ups.webp":"819c5d1801","hinh/ohp.webp":"4f15929736","hinh/one-arm-lat-pulldown.webp":"ef678f412b","hinh/over.webp":"cca71f996b","hinh/pal.webp":"38643c730c","hinh/pec.webp":"8b319800c9","hinh/pike-push-ups.webp":"e0f28b8309","hinh/plank.webp":"e13fe6b31a","hinh/plate-loaded-lateral-raise.webp":"d92104beb9","hinh/pull-up.webp":"13eb85250a","hinh/push-up.webp":"83e0539081","hinh/push.webp":"190c6384d6","hinh/rdl.webp":"edebd8a4a2","hinh/rev.webp":"50ddfc8c82","hinh/reverse-crunches.webp":"b19a8e0ee3","hinh/reverse-grip-lat-pulldown.webp":"2f5ca4363f","hinh/reverse-lunge.webp":"061062b2fc","hinh/row.webp":"d9a16a70f6","hinh/russian-twist.webp":"4c6f775c8c","hinh/san-c_add.webp":"8e0c45b0a5","hinh/san-c_calfst.webp":"dec0e31bb8","hinh/san-c_cross.webp":"2ec1a9b91d","hinh/san-c_glu.webp":"ce6b7b15a6","hinh/san-c_hipf.webp":"5b263b99be","hinh/san-c_quad.webp":"df2d36d5f2","hinh/san-w_er.webp":"adf4f974a0","hinh/san-w_swf.webp":"8ad3aa1bee","hinh/san-w_sws.webp":"a4dee566fd","hinh/san-w_wg.webp":"3001d72717","hinh/seated-calf-raise.webp":"9cb1bce97e","hinh/seated-leg-curl.webp":"7930f3baa1","hinh/seated-smith-machine-shoulder-press.webp":"fa9a8827dd","hinh/side-plank.webp":"79cde637bc","hinh/single-arm-db-row.webp":"a095490feb","hinh/single-leg-calf-raise.webp":"f9b9f3205d","hinh/single-leg-extension.webp":"2f7aa26073","hinh/single-leg-rdl.webp":"23a369911d","hinh/smith-machine-bench-press.webp":"f9193c4b54","hinh/smith-machine-incline-bench-press.webp":"7062cd1ade","hinh/smith-machine-rdl.webp":"0d4b9fbb75","hinh/smith-machine-squat.webp":"9917e989ec","hinh/step-up.webp":"ef7eadf862","hinh/suitcase-carry.webp":"7af56275aa","hinh/superman.webp":"9375a2ce52","hinh/t-bar-row.webp":"6cbad9e891","hinh/thr.webp":"129f2cc453","hinh/v-bar-tricep-pushdown.webp":"6e26a80eaa","hinh/w_battach.webp":"46cf594916","hinh/w_bw.webp":"5261e856a7","hinh/w_chay.webp":"6ac37cf2b9","hinh/w_cheo.webp":"a2db8301bc","hinh/w_chimen.webp":"919e06e008","hinh/w_cochan.webp":"33769219c8","hinh/w_cotay.webp":"c72c7de8e4","hinh/w_er.webp":"9dae8c4daf","hinh/w_hk.webp":"44f477fcbe","hinh/w_jj.webp":"afa658c198","hinh/w_nhun.webp":"cdaf2bf1be","hinh/w_omgoi.webp":"a135e116e5","hinh/w_omvai.webp":"e704bb41fb","hinh/w_saudo.webp":"3f03edc0e7","hinh/w_sp.webp":"731fff00be","hinh/w_sq.webp":"644eb94027","hinh/w_swf.webp":"cfbaa389ca","hinh/w_sws.webp":"61cc85cbea","hinh/w_truot.webp":"c0667046ef","hinh/w_vongtay.webp":"b5de9a97c8","hinh/w_wg.webp":"8b81bd65b0","hinh/w_wl.webp":"d644ef64a9","hinh/w_xoaythan.webp":"ab521b815a","hinh/wpd.webp":"8b417ff2a9","hinh/wri.webp":"f2980d3850","hinh/xr.webp":"9dae8c4daf","icon-180.png":"e4a46a42a1","icon-192.png":"e8e409c1ca","icon-512.png":"c6d8f0205e","index.html":"08292d8de8","kienthuc.js":"3175968197","logo.webp":"4b4a895d59","manifest.webmanifest":"980716d1d4","mau3d.js":"e92d2b16bf","nguoi.js":"0549032856","plan.js":"d5447508d7","pwa.js":"f8b7d6b069","sodo.js":"1ce159fd3d","stills.js":"02d8943f4b","ta.js":"d7a3372227","the-thao.js":"5175648ac2","video/abs.webp":"d5c5312090","video/calf.webp":"3c4ce7cc49","video/cpd.webp":"cf8c6b63ea","video/cur.webp":"5d73e0ec66","video/ext.webp":"8c51e14197","video/flat.webp":"24f1281a34","video/ham.webp":"2efe44357e","video/icurl.webp":"bfa5b34251","video/inc.webp":"db77f41855","video/kel.webp":"8cf644ae58","video/lat.webp":"11ec9ddf1a","video/lp.webp":"02529d61e6","video/ohp.webp":"24c53b3baf","video/over.webp":"c3faccf57b","video/pec.webp":"682930dcf7","video/push.webp":"16a21ffb73","video/rdl.webp":"d42ed1e2ac","video/rev.webp":"5343fe4395","video/row.webp":"c9e648ce63","video/wpd.webp":"0827ee2240","xuong.js":"267119bc79"}, LOI = ["alt.js","app.css","app.js","data.js","dongho.js","fonts/archivo-vietnamese-wdth-normal.woff2","fonts/be-vietnam-pro-latin-400-normal.woff2","fonts/be-vietnam-pro-latin-600-normal.woff2","fonts/be-vietnam-pro-latin-700-normal.woff2","fonts/be-vietnam-pro-vietnamese-400-normal.woff2","fonts/be-vietnam-pro-vietnamese-600-normal.woff2","fonts/be-vietnam-pro-vietnamese-700-normal.woff2","giang.js","index.html","kienthuc.js","logo.webp","manifest.webmanifest","plan.js","pwa.js","sodo.js","stills.js","ta.js","the-thao.js","./"], KHO = 'gym60-kho', GOC = self.registration.scope;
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
