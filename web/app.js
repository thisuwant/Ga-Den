// Giao diện app Gà Đen. Dữ liệu bài: data.js, tính lịch và khẩu phần: plan.js, kiến thức: kienthuc.js, the-thao.js
// Mô phỏng 3D: dt3d.js (tư thế), nguoi.js (tượng giải phẫu và bản đồ cơ), mau3d.js (bộ vẽ)
{
const $ = i => document.getElementById(i), all = (q, r = document) => [...r.querySelectorAll(q)];
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const put = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const vn = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/, '.'), so = n => String(Math.round(n * 100) / 100).replace('.', ',');
const mm = s => s < 60 ? s + ' giây' : s % 60 ? `${Math.floor(s / 60)} phút ${s % 60}` : `${s / 60} phút`;
const num = (v, m) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return n >= 0 && n <= m ? Math.round(n * 100) / 100 : null };
const p2 = n => String(n).padStart(2, '0'), iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), dm = d => d.slice(8) + '/' + d.slice(5, 7);
const back = n => { const d = new Date(d0); d.setDate(d.getDate() - n); return iso(d) };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const IC = { tick: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' };

// ---- Trạng thái
const d0 = new Date(), today = iso(d0), key = 'gym60-' + [d0.getFullYear(), d0.getMonth() + 1, d0.getDate()].join('-');
const mon = new Date(d0); mon.setDate(d0.getDate() - (d0.getDay() + 6) % 7);
const wkey = 'gym60-tuan-' + [mon.getFullYear(), mon.getMonth() + 1, mon.getDate()].join('-');
const done = get(key, {});
const PLAY = ['c', 's', 'h', 'n'], LK = 'gym60-nhatky';
function cleanP(p) {
  if (!p || typeof p !== 'object') return null;
  const o = { ten: String(p.ten ?? '').slice(0, 30), benh: !!p.benh, adj: Math.max(-600, Math.min(600, +p.adj || 0)) };
  const R = { tuoi: [14, 90], cao: [130, 220], nang: [35, 200], di: [1.2, 1.7], g: [3, 6], dur: [45, 60], sh: [1, 3] };
  for (const k in R) { o[k] = +p[k]; if (!(o[k] >= R[k][0] && o[k] <= R[k][1])) return null }
  const S = { gt: ['nam', 'nu'], mt: ['tang', 'giu', 'giam'], kn: ['moi', 'cu'], gio: ['s', 't'], sport: Object.keys(SPORT), cd: ['nhe', 'vua', 'nang'] };
  p = { cd: 'vua', ...p };
  for (const k in S) { if (!S[k].includes(p[k])) return null; o[k] = p[k] }
  if (!Array.isArray(p.t) || p.t.length !== 7 || p.t.some(x => !PLAY.includes(x))) return null;
  o.t = [...p.t]; o.dau = (p.dau || []).filter(x => AVOID[x]); o.kieng = (p.kieng || []).filter(x => ['bo', 'sua', 'trung', 'hat', 'chay'].includes(x));
  o.tran = p.tran == null ? 2500 : [2200, 2500, 2800, 3200].includes(+p.tran) ? +p.tran : 0; o.nhau = Array.isArray(p.nhau) && o.tuoi >= 18 ? p.nhau.map(String).filter(x => /^[0-6]$/.test(x)) : [];
  o.tang = ['kho', 'vua', 'de'].includes(p.tang) ? p.tang : 'vua'; o.bung = +p.bung >= 50 && +p.bung <= 160 ? +p.bung : '';
  // Hồ sơ cũ chưa có mục này: cuối tuần không chơi thể thao thì coi là hai ngày nghỉ
  o.nghi = Array.isArray(p.nghi) ? p.nghi.map(String).filter(x => /^[0-6]$/.test(x)) : o.t[5] === 'n' && o.t[6] === 'n' && o.g >= 5 ? ['5', '6'] : [];
  o.tb = Array.isArray(p.tb) ? p.tb.filter(x => EQN[x] && x !== 'khong') : ['may', 'cap', 'don', 'thanh', 'xa'];
  if (/^\d{4}-\d\d-\d\d$/.test(p.adjD)) o.adjD = p.adjD;
  return o;
}
const cleanL = o => { const L = {}; for (const c in EX) if (Array.isArray(o?.[c])) L[c] = o[c].filter(x => /^\d{4}-\d\d-\d\d$/.test(x?.d) && Array.isArray(x.s)).map(x => ({ d: x.d, s: x.s.slice(0, 10).map(y => [num(y?.[0], 999), num(y?.[1], 200)]) })).sort((a, b) => a.d < b.d ? -1 : 1).slice(-90); return L };
const cleanD = (o, a, b) => Object.fromEntries(Object.entries(o || {}).filter(([d, v]) => /^\d{4}-\d\d-\d\d$/.test(d) && +v >= a && +v <= b).map(([d, v]) => [d, +v]));
const cleanN = o => Object.fromEntries(Object.entries(o || {}).filter(([c]) => EX[c]).map(([c, v]) => [c, String(v).slice(0, 200)]));
let P = cleanP(get('gym60-hoso', null)), LOG = cleanL(get(LK, {})), KG = cleanD(get('gym60-cannang', {}), 30, 250), DI = cleanD(get('gym60-diem', {}), 1, 5), NOTE = cleanN(get('gym60-ghichu', {}));
let W = get(wkey, {}); // {t:[7 kiểu chơi], nhe:tuần tập nhẹ}
if (W.m2 || W.m6) { const t = [...P0.t]; if (W.m2) t[0] = W.m2; if (W.m6) t[4] = W.m6; W = { t } }
if (!Array.isArray(W.t) || W.t.length !== 7 || W.t.some(x => !PLAY.includes(x))) delete W.t;
const ses = W.ses && typeof W.ses === 'object' ? W.ses : (W.ses = {}), len = W.len && typeof W.len === 'object' ? W.len : (W.len = {}), nhW = W.nh && typeof W.nh === 'object' ? W.nh : (W.nh = {});
let BIA = get('gym60-bia', {}); BIA = Object.fromEntries(Object.entries(BIA || {}).filter(([d, v]) => /^\d{4}-\d\d-\d\d$/.test(d) && v).map(([d, v]) => [d, { b: Math.min(60, Math.max(0, v.b | 0)), r: Math.min(60, Math.max(0, v.r | 0)), s: v.s | 0 }]));
const me = () => ({ ...(P || P0), nhe: !!W.nhe }), sport = () => SPORT[me().sport][0], play = () => W.t || me().t, Cap = s => s[0].toUpperCase() + s.slice(1), choi = () => /^(bơi|chạy)/.test(sport()) ? sport() : 'chơi ' + sport();
let DAYS, cur, page = 0, S;
const ix = () => DAYS.indexOf(cur), usual = i => (P?.nhau || []).includes(String(i)), nhau = i => nhW[i] ?? usual(i), dur = () => { const v = +len[ix()] || +me().dur; return me().kn === 'moi' ? Math.min(60, v) : v };
const plan = id => { DAYS = schedule(play(), +me().g, (P?.nhau || []).map(Number), (me().nghi || []).map(Number)); DAYS.forEach((d, i) => { if (ses[i] !== undefined && (ses[i] === '' || SS[ses[i]])) d[2] = ses[i] }); cur = DAYS.find(d => d[0] === (id || cur?.[0])) || DAYS[(d0.getDay() + 6) % 7]; S = cur[2] ? fit(session(cur[2], { ...me(), dur: dur() }, cur[3])) : null };
// Đổi bài: hôm nay (lưu trong done) thắng lựa chọn lâu dài (DOI). x[5] là bài gốc
let DOI = Object.fromEntries(Object.entries(get('gym60-doi', {})).filter(([b, v]) => THAY[b]?.some(i => MA(i) === v)));
let KO = get('gym60-khong', []); KO = Array.isArray(KO) ? KO.filter(c => EX[c]) : [];
const has = c => { const t = P?.tb; if (KO.includes(c)) return false; return !t || EQ[c] === 'khong' || t.includes(EQ[c]) }, DOIKHIDAU = { lung: ['rdl', 'knee', 'abs'], goi: ['lun'] };
const safe = c => !(P?.dau || []).some(d => DOIKHIDAU[d]?.includes(c)) && !(P?.dau || []).some(d => (ALTS[c.slice(2)]?.[4] || '').split(' ').includes(d));
const GIAY = { 'a_side-plank': '20–40', a_plank: '30–60' };
const alts = b => (THAY[b] || []).map(MA).filter(c => has(c) && safe(c));
function fit(s) {
  const used = new Set(), thieu = [];
  s.x = s.x.map(x => {
    const b = x[0], hom = done['doi-' + cur[0] + '-' + b], ok = c => c && EX[c] && !used.has(c) && (c === b || THAY[b]?.some(i => MA(i) === c));
    let c = [hom, DOI[b], b].find(c => ok(c) && has(c) && safe(c)); if (!c) c = alts(b).find(c => !used.has(c)); if (!c) { thieu.push(EX[b].n); return null }
    used.add(c); const y = [c, ...x.slice(1), b];
    if (GIAY[c]) y[2] = GIAY[c] + ' giây'; else if (c !== b && EQ[c] === 'khong' && !/bên/.test(y[2])) y[2] = '10–20';
    return y;
  }).filter(Boolean);
  const sau = done['sau-' + cur[0]] || []; s.x.sort((p, q) => sau.indexOf(p[5]) - sau.indexOf(q[5])); s.thieu = thieu; s.cut = s.cut.filter(t => s.x.some(x => t.includes(EX[x[5]].n))); return s;
}
const isToday = () => DAYS.indexOf(cur) === (d0.getDay() + 6) % 7;

// ---- Nhật ký tạ
const now = c => LOG[c]?.find(x => x.d === today), last = c => LOG[c]?.filter(x => x.d < today && x.s.some(y => y[1])).at(-1);
const one = y => y?.[1] ? (y[0] ? so(y[0]) + ' kg × ' : '') + so(y[1]) : '–', topKg = x => Math.max(0, ...x.s.map(y => y[1] ? y[0] || 0 : 0));
const more = c => +done['more-' + cur[0] + '-' + c] || 0, sets = x => x[1] + more(x[0]), dk = (c, i) => cur[0] + '-' + c + '-' + i, okEx = x => Array.from({ length: sets(x) }, (_, i) => done[dk(x[0], i)]).every(Boolean);
function hint(c, r) {
  const l = last(c); if (W.nhe) return 'Tuần tập nhẹ: giữ tạ cũ hoặc giảm 10%.'; if (!l) return GIAY[c] ? 'Lần đầu: ghi số giây giữ được.' : EQ[c] === 'khong' ? 'Lần đầu: ghi số rep làm được, ô kg để trống.' : 'Lần đầu: chọn tạ nhẹ, ghi lại để lần sau so.';
  const n = r.match(/\d+/g).map(Number), lo = n[0], hi = n.at(-1), v = l.s.filter(y => y[1]).map(y => y[1]), kg = l.s.some(y => y[0]);
  if (c === 'a_assisted-pull-ups') return v.every(x => x >= hi) ? 'Lần trước đủ rep: giảm một nấc trợ lực.' : v.some(x => x < lo) ? 'Lần trước hụt rep: tăng một nấc trợ lực.' : 'Giữ mức trợ lực, cố thêm 1 rep.';
  if (GIAY[c]) return v.every(x => x >= hi) ? 'Lần trước giữ đủ giây: chọn bài khó hơn hoặc thêm 5 giây.' : 'Cố giữ thêm vài giây so với lần trước.';
  return v.every(x => x >= hi) ? kg ? 'Lần trước đủ rep: tăng một nấc tạ nhỏ nhất.' : 'Lần trước đủ rep: làm chậm hơn hoặc thêm tạ.' : v.some(x => x < lo) ? kg ? 'Lần trước hụt rep: giảm tạ 5–10%.' : 'Lần trước hụt rep: cố làm đủ ' + lo + ' rep.' : 'Giữ mức cũ, cố thêm 1 rep.';
}
function save(c, i, j, v) { const L = LOG[c] = LOG[c] || []; let t = now(c); if (!t) L.push(t = { d: today, s: [] }); while (t.s.length <= i) t.s.push([null, null]); t.s[i][j] = num(v, j ? 200 : 999); if (t.s.every(y => y[0] === null && y[1] === null)) L.splice(L.indexOf(t), 1); put(LK, LOG) }

// ---- Hình chuyển động
const W_ = window.KD, k3 = c => c.startsWith('a_') ? c.slice(2) : c, hinh = k => `url(hinh/${k}.webp)`;
const im = k => `<i class="hi" style="background-image:${hinh(k)}"></i>`;
const the = (k, n, t) => `<button class="the" data-xem="${k}"><i class="hi" style="background-image:${hinh(k)}"></i><b>${n}</b><span>${t}</span></button>`;
const wu = w => the('w_' + w, W_[w][0], W_[w][1]), st = c => the('c_' + c, C[c][0], C[c][1]);
const GOCN = [['cheo', 'Chéo'], ['truoc', 'Trước'], ['ngang', 'Ngang'], ['sau', 'Sau'], ['tren', 'Trên']];
let D3 = null, xemclip = '';
const tai = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = no; document.head.append(s) });
// Mỗi tệp chỉ tải một lần
const nap = () => D3 ||= Promise.all(['nguoi.js', 'dt3d.js', 'mau3d.js'].map(tai)).then(() => GA3D.cho()).then(() => document.body.classList.add('coco')).catch(e => { D3 = null; throw e });
const IP = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>', IC2 = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>', IT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>', IN = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
const m3 = (k, ten, cl, nen) => `<div class="m3" data-k="${k}"${nen ? ' data-nen="1"' : ''} data-ten="${esc(ten)}"><div class="khung"><i class="cho" style="background-image:${hinh(nen && ANHSAN.has(k) ? 'san-' + k : k)}"></i><span class="pha" hidden></span><div class="cong"><button data-gk="1" aria-pressed="false" aria-label="Đo góc khớp, đường đi và đường lưng" hidden>Đo</button><button data-to="1" aria-label="Xem toàn màn hình">${IT}</button></div><button class="tron" data-chay="1" aria-label="Dừng hoặc chạy mô phỏng"></button></div><div class="vis" role="status" hidden><p></p><button data-loi="-1">Xem lại cách đúng</button></div>
<div class="goc" role="group" aria-label="Góc nhìn">${GOCN.map(g => `<button data-goc="${g[0]}">${g[1]}</button>`).join('')}</div>
<div class="keo"><button data-cham="1" aria-pressed="false">Chậm ½</button><input type="range" class="tua" min="0" max="100" value="0" aria-label="Kéo để xem từng điểm của động tác">${cl ? `<button data-kx="${cl}">Clip thật</button>` : ''}</div></div>`;
const m3b = '<div class="phu3"><div class="dungsai"></div><div class="chu"></div></div>', cha3 = b => b.closest('.m3') || b.closest('.phu3')?.parentNode.closest('#than,#xem')?.querySelector('.m3');
function gan(b) {
  const k = b.dataset.k, san = 'san' in b.dataset, kh = san ? b : b.querySelector('.khung');
  nap().then(() => {
    if (!b.isConnected || b.api?.song()) return; const X = DT3D[k]; if (!X) return;
    const a = b.api = GA3D.mount(kh, X, { chay: !calm && k !== 'tuan', t: k === 'tuan' ? .3 : 0, san: 'nen' in b.dataset ? 'tennis' : 0, sach: san, gan: san ? 1.04 : 1, nang: san ? .06 : 0, lech: san ? 0 : 20, nhan: 'Mô phỏng 3D: ' + b.dataset.ten }); b.classList.add('co'); kh.classList.toggle('troi', !!X.san || 'nen' in b.dataset);
    if (san) return;
    const Z = b.closest('#than,#xem') || b, nut = b.querySelector('.tron'), pha = b.querySelector('.pha'), tua = b.querySelector('.tua'), gc = X.kieu === 'gian', L0 = X.loi || [];
    const N = gc ? ['Vào tư thế', 'Giữ, thở đều', 'Thả ra', 'Nghỉ'] : ['Dùng sức', 'Giữ', 'Về chậm', 'Sẵn sàng'];
    const ve = () => { nut.innerHTML = a.dang() ? IP : IC2 }; b.ve = ve; ve();
    const d = Array.isArray(X.goc) ? '' : X.goc || 'cheo'; all('[data-goc]', b).forEach(q => q.setAttribute('aria-pressed', q.dataset.goc === d));
    b.querySelector('[data-gk]').hidden = !X.do_goc && !X.lung;
    let cu = -1; a.pha = (p, t, c) => { tua.value = t * 100; if (p !== cu) { cu = p; const s = X.khoa ? c : N[p]; pha.hidden = !s; pha.textContent = s || ''; pha.dataset.p = X.khoa ? 'k' : p } };
    a.xoay = () => all('[data-goc]', b).forEach(q => q.setAttribute('aria-pressed', false));
    let sau = 0; const co = lo => { const G = new Map(); for (const [c, v] of Object.entries(X.co || {})) if (gc || (lo ? v >= .75 : v < .75)) { let [t, d] = GA3D.coten(c).replace(' (brachialis)', '').split(', '); if (GA3D.cosau(c)) sau = 1; if (!G.has(t)) G.set(t, new Set()); if (d) G.get(t).add(d) } return Cap([...G].map(([t, d]) => t + (d.size ? ` (${[...d].join(', ')})` : '')).join(', ')) };
    const c1 = co(1), c2 = gc ? '' : co(0);
    if (!Z.querySelector('.phu3')) return; Z.querySelector('.dungsai').innerHTML = !L0.length ? '' : `<h3>So đúng và sai</h3><div class="chon" role="group" aria-label="So đúng và sai"><button data-loi="-1" aria-pressed="true">Làm đúng</button>${L0.map((x, i) => `<button data-loi="${i}" aria-pressed="false">${x.t}</button>`).join('')}</div>`;
    Z.querySelector('.chu').innerHTML = `${c1 ? `<p class="cx"><i class="${gc ? 'gian' : 'chinh'}"></i><span><b>${gc ? 'Chỗ đang căng' : 'Cơ chính'}:</b> ${c1}</span></p>` : ''}${c2 ? `<p class="cx"><i class="phu"></i><span><b>Cơ phụ:</b> ${c2}</span></p>` : ''}${sau ? `<p class="cx"><i class="${gc ? 'gian' : 'chinh'} gach"></i><span>Gạch chéo: cơ nằm sâu, dưới lớp cơ ngoài.</span></p>` : ''}${(X.y || []).map((y, i) => `<button class="cy" data-ghim="${i}" aria-pressed="false"><i class="so">${i + 1}</i><span>${y[1]}</span></button>`).join('')}`;
  }).catch(() => { b.classList.add('hong') });
}
// Người 3D tô đậm nhạt theo số set trong tuần
function xemtuan() {
  const V = demco(baituan()), co = {}; for (const k in V) if (V[k]) for (const c of MUC[k][3].split(' ')) co[c] = Math.max(co[c] || 0, .08 + .92 * Math.min(1, V[k] / 10) ** 1.4);
  nap().then(() => { DT3D.tuan = { ...DT3D['lateral-raise'], do: [], co, kieu: 'nhiet', y: [], loi: [], do_goc: '', lung: 0, goc: 'truoc', nhip: [9, 9, 9, 9], om: [[-.45, 0, -.2], [.45, 1.8, .2]] } }).then(() => {
    $('xn').textContent = 'Bản đồ cơ trong tuần'; $('xt').textContent = 'Càng đỏ là càng nhiều set. Cơ xám không có set trực tiếp. Vuốt ngang để xoay.'; $('xb').innerHTML = m3('tuan', 'bản đồ cơ trong tuần', '').replace('class="m3"', 'class="m3 yen"').replace(/<i class="cho"[^>]*><\/i>/, ''); $('xc').innerHTML = `<div class="pad" style="padding-top:12px;padding-bottom:0"><div class="thang"><span>Ít</span><i></i><span>10 set trở lên</span></div></div>`; $('xem').showModal(); $('xem').scrollTop = 0; lap();
  }).catch(() => {});
}
// Chỉ có một khung vẽ, luôn nằm ở màn đang mở trên cùng
function lap() { if (DA) return; const b = $('xem').open ? $('xem').querySelector('.m3') : !$('tap').hidden ? $('than').querySelector('.m3') : !$('v-nay').hidden ? $('v-nay').querySelector('.san') : null; if (b && !b.api?.song()) gan(b) }
const giuNut = (g, q, f) => { const o = g.querySelector(q), c = g.querySelector('.phu3'); f(); const n = g.querySelector(q), m = g.querySelector('.phu3'); if (o && n && o.dataset.k === n.dataset.k && o.api?.song()) { n.replaceWith(o); if (c && m) m.replaceWith(c) } };
function xem(k, nen) { const w = k.slice(2), v = k[0] === 'w' ? W_[w] : C[w]; $('xn').textContent = v[0]; $('xt').innerHTML = `${v[1]}.${LY[k] ? ` <b>Để làm gì:</b> ${LY[k][0].toLowerCase() + LY[k].slice(1)}.` : ''}`; $('xb').innerHTML = m3(k, v[0], '', nen); $('xc').innerHTML = m3b; $('xem').showModal(); $('xem').scrollTop = 0; lap() }

// ---- Tập theo hình: tự chuyển động tác, đếm giờ, đọc tên
let DA = null, tieng = get('gym60-tieng', true) !== false, khoaman = null;
const bip = (f = 880, d = .16) => { try { ac = ac || new AudioContext(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.18, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d) } catch {} };
const noi = t => { const s = window.speechSynthesis; if (!tieng || !s) return; try { const v = s.getVoices(), vi = v.find(x => /^vi/i.test(x.lang)); if (v.length && !vi) return; s.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'vi-VN'; if (vi) u.voice = vi; s.speak(u) } catch {} };
const giuman = async on => { try { if (on) khoaman = await navigator.wakeLock?.request('screen'); else { khoaman?.release(); khoaman = null } } catch {} };
const tong = L => L.reduce((t, [, g, h]) => t + g * (h || 1) + (h ? 3 : 0), (L.length - 1) * 5), phutg = s => Math.round(s / 60) + ' phút';
function dan(L, ten, xong, nen) {
  const B = L.flatMap(([k, g, h]) => h ? [{ k, g, b: 1 }, { k, g, b: 2 }] : [{ k, g, b: 0 }]);
  $('than').querySelector('.m3')?.api?.stop(); DA = { B, i: 0, ten, xong, n: L.length, h: location.hash, nen }; $('dkhung').classList.toggle('troi', !!nen); try { speechSynthesis.getVoices() } catch {}
  $('theo').hidden = false; $('app').inert = $('tap').inert = true; document.body.style.overflow = 'hidden'; $('dxong').hidden = true; $('dlam').hidden = false; giuman(true); db(0); $('dd').focus({ preventScroll: true });
}
const tenb = x => x.k[0] === 'w' ? W_[x.k.slice(2)] : C[x.k.slice(2)], benb = x => x.b ? (BEN[x.k] || ['Bên thứ nhất', 'Đổi bên'])[x.b - 1] : '';
function db(i) {
  const B = DA.B, x = B[DA.i = i], v = tenb(x), t = B[i + 1], doi = x.b === 2; DA.pha = 0; DA.dai = doi ? 3 : 5; DA.het = Date.now() + DA.dai * 1e3; DA.dung = 0;
  $('dbuoc').textContent = `${1 + new Set(B.slice(0, i).map(y => y.k)).size - (doi ? 1 : 0)}/${DA.n}`; $('dvach').innerHTML = B.map((_, j) => `<i class="${j < i ? 'on' : j === i ? 'nay' : ''}"></i>`).join('');
  $('dten').textContent = v[0]; $('dben').textContent = benb(x); $('dben').hidden = !x.b; $('dmeo').textContent = v[1] + '.'; $('dtiep').textContent = t ? 'Tiếp theo: ' + (t.k === x.k ? benb(t).toLowerCase() : tenb(t)[0]) : 'Động tác cuối cùng';
  $('dtr').disabled = i === 0; $('dng').textContent = 'Tạm dừng'; noi(doi ? benb(x) : v[0] + (x.b ? ', ' + benb(x) : '')); clearInterval(DA.tm); DA.tm = setInterval(dt, 200); dt();
  const k = $('dkhung'), cu = DA.a; k.style.setProperty('--h', hinh(x.k));
  nap().then(() => { if (!DA || DA.i !== i) return; if (cu?.song() && DA.k === x.k) cu.lat(doi); else { k.classList.add('co'); DA.a = GA3D.mount(k, DT3D[x.k], { chay: !calm, san: DA.nen ? 'tennis' : 0, giutu: 1, dao: calm ? 0 : .5, nhan: 'Mô phỏng 3D: ' + v[0] }); DA.k = x.k; if (doi) DA.a.lat(true) } }).catch(() => k.classList.add('hong'));
}
function dt() {
  if (!DA || DA.dung) return; const x = DA.B[DA.i], s = Math.max(0, (DA.het - Date.now()) / 1000), l = Math.ceil(s);
  $('dso').textContent = l; $('dvong').style.strokeDashoffset = 100 - Math.min(100, s / DA.dai * 100); $('theo').dataset.pha = DA.pha; $('dnh').textContent = DA.pha ? x.k[0] === 'c' ? 'Giữ' : 'Làm' : 'Chuẩn bị';
  if (DA.pha && l <= 3 && l > 0 && DA.keu !== l) { DA.keu = l; bip(660, .1) }
  if (s > 0) return;
  if (!DA.pha) { DA.pha = 1; DA.keu = 0; DA.dai = x.g; DA.het = Date.now() + x.g * 1e3; bip(990, .22); return dt() }
  try { navigator.vibrate?.(200) } catch {} if (DA.i + 1 < DA.B.length) return db(DA.i + 1);
  clearInterval(DA.tm); DA.a?.stop(); $('dlam').hidden = true; $('dxong').hidden = false; $('dxt').textContent = `${DA.n} động tác, khoảng ${phutg(DA.B.reduce((t, y) => t + y.g + 5, 0))}. ${DA.ten[1] || ''}`; $('dxh').textContent = 'Xong ' + DA.ten[0]; $('dvach').innerHTML = DA.B.map(() => '<i class="on"></i>').join(''); noi('Xong ' + DA.ten[0]); giuman(false); done['lam-' + DA.ten[2]] = 1; put(key, done); DA.roi = 1;
}
function dong() { if (!DA) return; const { a, tm, xong, roi } = DA; clearInterval(tm); a?.stop(); DA = null; try { speechSynthesis.cancel() } catch {} giuman(false); $('theo').hidden = true; $('dkhung').className = 'khung'; const t = !$('tap').hidden; $('tap').inert = false; $('app').inert = t; document.body.style.overflow = t ? 'hidden' : ''; monve(); lap(); if (roi) xong?.() }
$('dd').onclick = $('dve').onclick = dong; $('dtr').onclick = () => db(Math.max(0, DA.i - 1)); $('dsau').onclick = () => { if (DA.i + 1 < DA.B.length) db(DA.i + 1); else { DA.pha = 1; DA.dung = 0; DA.het = 0; dt() } };
$('dng').onclick = () => { if (DA.dung) { DA.het = Date.now() + DA.dung; DA.dung = 0; DA.a?.chay(!calm); $('dng').textContent = 'Tạm dừng'; dt() } else { DA.dung = Math.max(1, DA.het - Date.now()); DA.a?.chay(false); $('dng').textContent = 'Tiếp tục' } };
const tnut = () => { $('dt3').setAttribute('aria-pressed', tieng); $('dt3').textContent = tieng ? 'Đọc: bật' : 'Đọc: tắt' }; tnut(); $('dt3').onclick = () => { tieng = !tieng; put('gym60-tieng', tieng); tnut(); if (!tieng) try { speechSynthesis.cancel() } catch {} };

// ---- Màn thể thao
let GP = 'truoc', GN = get('gym60-lamnong', 'du') === 'nhanh' ? 'nhanh' : 'du';
const lieu = ([k, g, h]) => `${g} giây${h ? ' mỗi bên' : ''}`;
function monve() {
  const M = monhoc(me().sport), L = M[GP][GN], t = GP === 'truoc', da = done['lam-' + GP];
  $('mon').innerHTML = `<h2>${t ? 'Làm nóng trước khi ' + choi() : 'Giãn cơ sau khi ' + choi()}</h2>
<div class="hai" role="group" aria-label="Trước hay sau khi chơi"><button data-gp="truoc" aria-pressed="${t}">Trước giờ chơi</button><button data-gp="sau" aria-pressed="${!t}">Sau giờ chơi</button></div>
<div class="hai nho" role="group" aria-label="Độ dài"><button data-gn="du" aria-pressed="${GN === 'du'}">Đủ bài, ${phutg(tong(M[GP].du))}</button><button data-gn="nhanh" aria-pressed="${GN === 'nhanh'}">Trễ giờ, ${phutg(tong(M[GP].nhanh))}</button></div>
<button class="go" data-dan="${GP}">Bắt đầu, tập theo hình</button><p class="note" style="margin:12px 0 4px">${da ? 'Hôm nay đã làm. ' : ''}${t ? 'Chỉ dùng động tác di chuyển. Giữ lâu một tư thế ngay trước khi chơi có thể làm giảm sức bật.' : 'Đi bộ 2 phút trước. Căng vừa phải, thở đều, không nhún.'}</p>
<ul class="list">${L.map(x => `<li><button data-xem="${x[0]}" data-nen>${im(ANHSAN.has(x[0]) ? 'san-' + x[0] : x[0])}<div><b>${tenb({ k: x[0] })[0]}</b><span>${lieu(x)}${LY[x[0]] ? '. ' + LY[x[0]] : ''}</span></div><i class="xem3">3D</i></button></li>`).join('')}</ul>${t ? `<p class="tip gap"><b>Rồi vào sân:</b> ${M.vao}</p>` : ''}`;
  $('kt').innerHTML = M.kt.map(g => `<h3 class="gap" style="margin-bottom:10px">${g[0]}</h3>${g[1].map(x => `<details><summary>${x[0]}</summary><div class="kt">${x[1]}${x[2].length ? `<ul class="err">${x[2].map(e => `<li><b>${e[0]}</b>${e[1]}</li>`).join('')}</ul>` : ''}${x[3] ? `<p class="tip"><b>Tập thử:</b> ${x[3]}</p>` : ''}</div></details>`).join('')}`).join('');
}

// ---- Màn Hôm nay
const SHORT = { push: 'Ngực', pull: 'Lưng', light: 'Chân nhẹ', heavy: 'Chân nặng', mix: 'Vai tay', gop: 'Ngực lưng', '': 'Nghỉ' };
// Vì sao từng buổi xếp như vậy
const LYDO = {
  push: 'Đẩy ngực và đẩy dốc nặng nhất nên làm trước. Máy ép ngực tập nốt phần ngực khi tay sau đã mỏi. Ba bài cuối đều ở dàn cáp, đỡ phải chạy qua chạy lại.',
  pull: 'Kéo từ trên xuống rồi kéo ngang, lưng được tập cả hai hướng. Vai sau và tay trước làm sau vì đã được dùng ké lúc kéo. Xoay vai ngoài để gần cuối, vì cơ này nhỏ, mỏi sớm thì các bài kéo mất vững.',
  light: 'Ném bóng đứng đầu vì cần nhanh, mệt rồi thì mất tác dụng. Mỗi bài chân chỉ 2 set để còn sức chạy.',
  mix: 'Đẩy vai làm trước vì nặng nhất. Dang vai và kéo cáp về mặt bù đúng hai chỗ mà đẩy ngực không tập tới. Tay để sau, vì bài đẩy và bài kéo đã dùng tay rồi.',
  gop: 'Xen kẽ một bài đẩy, một bài kéo: nhóm này làm thì nhóm kia được nghỉ.',
  heavy: 'Đạp đùi và RDL nặng nhất nên làm lúc còn khoẻ. Máy đá đùi và gập đùi tập nốt phần còn lại mà lưng không phải gánh.' }, NHANH = ['thr'];
const nhombai = x => BUNG.includes(x[5]) ? 'Bụng cuối buổi' : NHANH.includes(x[5]) ? 'Làm nhanh, lúc còn tươi' : CHINH.includes(x[5]) ? 'Bài chính' : 'Bài phụ';
const count = () => { let n = 0, k = 0, kg = 0; for (const x of S.x) for (let i = 0; i < sets(x); i++) { n++; if (done[dk(x[0], i)]) { k++; const y = now(x[0])?.s[i]; if (y && x[0] !== 'a_assisted-pull-ups') kg += (y[0] || 0) * (y[1] || 0) } } return { n, k, kg } };
const q0 = () => S.x.some(x => Array.from({ length: sets(x) }, (_, i) => done[dk(x[0], i)]).some(Boolean));
function home() {
  const [id, name, k, ten] = cur, idx = (d0.getDay() + 6) % 7;
  $('week').innerHTML = DAYS.map((d, i) => `<button data-d="${d[0]}" class="${d[3] !== 'n' ? 'play' : ''} ${i === idx ? 'now' : ''}" aria-pressed="${d[0] === id}" aria-label="${d[1]}: ${d[2] ? SS[d[2]].n : 'nghỉ gym'}${d[3] !== 'n' ? ', có ' + sport() : ''}"><b>${i < 6 ? 'T' + (i + 2) : 'CN'}</b><span>${SHORT[d[2]]}</span><i></i></button>`).join('');
  const opt = (L, v) => L.map(o => `<option value="${o[0]}"${o[0] === v ? ' selected' : ''}>${o[1]}</option>`).join('');
  const long = S ? `<div class="dai" role="group" aria-label="Thời gian tập">${(me().kn === 'moi' ? [45, 60] : [45, 60, 90, 120]).map(m => `<button data-len="${m}" aria-pressed="${dur() === m}">${m} phút</button>`).join('')}</div>` : '';
  const sel = `<details class="doi"><summary>Đổi lịch ${isToday() ? 'hôm nay' : name.toLowerCase()}</summary><div><label>Buổi tập<select data-ses>${opt([['auto', 'Theo lịch'], ['push', 'Ngực: thêm vai giữa, tay sau'], ['pull', 'Lưng: thêm vai sau, tay trước'], ['mix', 'Vai, tay'], ['gop', 'Ngực và lưng'], ['light', 'Chân nhẹ'], ['heavy', 'Chân nặng'], ['', 'Nghỉ gym']], ses[ix()] ?? 'auto')}</select></label>${can18() ? `<label class="ck"><input type="checkbox" data-nh ${nhau(ix()) ? 'checked' : ''}>Tối có kèo nhậu</label>` : ''}<label>${Cap(choi())} lúc nào?<select data-play>${[['n', 'Không chơi'], ['c', 'Buổi chiều'], ['s', 'Buổi sáng'], ['h', 'Cả hai buổi']].map(o => `<option value="${o[0]}"${o[0] === ten ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></label><p style="margin-top:10px">Chỉ đổi trong tuần này.</p></div></details>`;
  const bai = S ? S.x.find(x => !okEx(x)) || S.x[0] : null, kk = S ? k3(bai[0]) : 'c_hipf';
  let top, body = '';
  if (S) {
    const q = count(), t = minutes(S), xepl = (done['sau-' + id] || []).length;
    top = `<h2>${isToday() ? 'Hôm nay' : name}: ${S.n}</h2><p>${S.vi}${W.nhe ? '. Tuần tập nhẹ' : ''}</p><div class="meta"><div><b>${t}</b>phút</div><div><b>${S.x.length}</b>bài</div><div><b>${q.k}/${q.n}</b>set</div></div>
<button class="go" data-tap="${q.k ? 1 + Math.max(0, S.x.findIndex(x => !okEx(x))) : 0}">${q.k === 0 ? 'Bắt đầu tập' : q.k < q.n ? 'Tập tiếp' : 'Xem lại buổi tập'}</button><progress max="${q.n}" value="${q.k}" aria-label="Tiến độ">${q.k}/${q.n}</progress>${long}${sel}`;
    body = `<ul class="list"><li><button data-tap="0">${im('w_' + S.w[0])}<div><b>Khởi động</b><span>${S.wm} phút, ${S.w.length} động tác</span></div></button></li>${S.x.map((x, i) => { const l = last(x[0]), n = xepl ? '' : nhombai(x); return `${n && n !== (i && nhombai(S.x[i - 1])) ? `<li class="muc">${n}</li>` : ''}<li><button data-tap="${i + 1}">${im(k3(x[0]))}<div><b>${EX[x[0]].n}</b><span>${sets(x)} set × ${x[2]}${GIAY[x[0]] ? '' : ' rep'}${l ? '. Lần trước ' + one(l.s.find(y => y[1])) : ''}</span></div><i class="tick ${okEx(x) ? 'on' : ''}">${okEx(x) ? IC.tick : ''}</i></button></li>` }).join('')}<li><button data-tap="${S.x.length + 1}">${im('c_' + S.c[0])}<div><b>Giãn cơ</b><span>${S.cm} phút, xem tổng kết buổi</span></div></button></li></ul>
<div class="tip gap"><p><b>Vì sao xếp vậy:</b> ${LYDO[k]} Bụng để cuối, vì bụng phải giữ lưng trong các bài nặng.</p><p><b>Mức cố gắng:</b> ${S.rir}.</p>${S.cut.length ? `<p><b>Trễ giờ thì bỏ lần lượt:</b> ${S.cut.join(', ')}.</p>` : ''}${S.off.length ? `<p><b>Đã bỏ vì chỗ đau:</b> ${S.off.join(', ')}.</p>` : ''}${S.thieu.length ? `<p><b>Đã bỏ vì thiếu dụng cụ:</b> ${S.thieu.join(', ')}.</p>` : ''}${ten === 's' ? `<p><b>Sáng đã ${choi()}:</b> gym khoảng 14h30–16h30, cách buổi chơi ít nhất 5 tiếng. Phòng gym thường đông nhất 17h–19h. Tạ thấy nặng hơn mọi khi thì giảm 5–10%.</p>` : ''}</div>`;
  } else {
    top = `<h2>${isToday() ? 'Hôm nay' : name}: ${ten === 'n' ? 'nghỉ hẳn' : 'nghỉ gym'}</h2><p style="margin-top:8px">${ten === 'h' ? 'Hai buổi chơi đã đủ nặng. Giãn cơ sau mỗi buổi, trưa ngủ 20–30 phút, uống nước đều.' : ten === 'n' ? 'Cơ lớn lên trong lúc nghỉ. Đi bộ nhẹ 20–30 phút rồi giãn cơ khoảng 12 phút.' : 'Hôm nay chỉ ' + choi() + '. Nhớ khởi động và giãn cơ.'}</p>${sel}`;
    body = `<h3>Giãn cơ toàn thân</h3><div class="grid">${['calfst', 'quad', 'hams', 'hipf', 'add', 'glu', 'latst', 'doorway', 'cross', 'wrist'].map(st).join('')}</div>`;
  }
  const two = Object.keys(DI).filter(d => d >= back(10)).sort().slice(-2), tired = two.length === 2 && two.every(d => DI[d] <= 2);
  const score = isToday() && ten !== 'n' ? `<div class="gap"><h3>Hôm nay ${choi()} thấy sao?</h3><p class="note">1 là tay nặng, chân chậm. 5 là rất sung.</p><div class="diem">${[1, 2, 3, 4, 5].map(n => `<button data-diem="${n}" aria-pressed="${DI[today] === n}">${n}</button>`).join('')}</div></div>` : '';
  const light = W.nhe ? `<div class="warnb gap"><p><b>Đang tập nhẹ tuần này:</b> mỗi bài 1 set.</p><div class="row2"><button class="act" data-nhe="0">Tập lại bình thường</button></div></div>` : tired ? `<div class="warnb gap"><p><b>Hai buổi ${sport()} gần nhất đều kém.</b> Giảm mỗi bài còn 1 set tới hết tuần để hồi sức.</p><div class="row2"><button class="act main" data-nhe="1">Tập nhẹ tuần này</button></div></div>` : '';
  const ease = !W.nhe && !tired && S ? '<div class="gap"><button class="act" data-nhe="1">Mệt? Tập nhẹ tuần này</button></div>' : '';
  const first = P ? '' : `<div class="tip gap"><p><b>Đây là lịch mẫu.</b> Điền hồ sơ để có lịch và khẩu phần riêng.</p><div class="row2"><a class="act main" href="#hoso" style="display:inline-flex;align-items:center;min-height:44px;text-decoration:none">Điền hồ sơ</a></div></div>`;
  const long2 = S && dur() >= 90 && !W.nhe ? `<div class="tip" style="margin-bottom:16px"><p><b>Buổi dài ${dur()} phút:</b> thêm bài phụ, không tăng tạ. ${ten !== 'n' ? 'Hôm nay còn ' + choi() + ', thấy tay chân nặng thì dừng ở phút 60.' : 'Mang nước và một quả chuối ăn giữa buổi.'}</p></div>` : '';
  const nang = S && k === 'heavy' && ten !== 'n' ? `<div class="tip" style="margin-bottom:16px"><p><b>Tối còn ${choi()}:</b> sau buổi chân nặng bước chạy sẽ chậm hơn. Có trận quan trọng thì chọn 45 phút hoặc đổi sang Chân nhẹ.</p></div>` : '';
  const vai = S && k === 'mix' && (ten === 'c') && SPORT[me().sport][2] ? `<div class="tip" style="margin-bottom:16px"><p><b>Sáng tập vai, chiều ${choi()}:</b> 15 phút đầu giao bóng nhẹ thôi, khi vai nóng hẳn mới đánh hết lực. Vai nhói thì bỏ bài Đẩy vai.</p></div>` : '';
  const doimoi = (P || Object.keys(LOG).length) && get('gym60-ban', 0) < 3 ? `<div class="tip" style="margin-bottom:16px"><p><b>Giáo án vừa được sắp lại.</b> Trước đây vai giữa, vai sau, bắp chân và lưng dưới chưa đủ set. Nay đã đủ, và buổi nào cũng kết thúc bằng bụng.</p><p>Tổng số set nhiều hơn trước khoảng 30%. Tuần đầu cứ bỏ set cuối của các bài phụ, tuần sau hãy tập đủ.</p><div class="row2"><button class="act main" data-ban="3">Đã hiểu</button></div></div>` : '';
  const mo = ten !== 'n' && !W.nhe ? `<div class="gap"><h3>${ten === 's' ? 'Sáng' : ten === 'h' ? 'Hôm nay' : 'Chiều'} ${choi()}</h3><div class="row2"><button class="act main" data-mon="truoc">Làm nóng trước khi chơi</button><button class="act" data-mon="sau">Giãn cơ sau khi chơi</button></div></div>` : '';
  giuNut($('v-nay'), '.san', () => $('v-nay').innerHTML = `<div class="san" data-k="${kk}" data-san data-ten="${esc(S ? EX[bai[0]].n : C.hipf[0])}"><span class="dang">${S ? (q0() ? 'Tiếp theo: ' : 'Bài đầu: ') + EX[bai[0]].n : 'Giãn gập hông'}</span></div><div class="hero"><div class="in pad">${top}</div></div><div class="in pad than2">${doimoi}${nang}${vai}${morning()}${light}${long2}${body}${canbang()}${mo}${tonight()}${score}${ease}${first}</div>`); lap();
}

// ---- Cân bằng cơ trong tuần: cộng set của mọi buổi theo lịch đang dùng, kể cả bài đã đổi
let nhomchon = '';
const VUNG = [['Thân trên', 'nguc xo lg vt vg vs cx tt ts ct'], ['Thân giữa', 'bt bn ld'], ['Chân', 'mg dt ds dtr bc']], XEP = { thieu: 'Thiếu', it: 'Hơi ít', tot: 'Đủ', du: 'Nhiều' };
const baituan = () => DAYS.flatMap((d, i) => d[2] ? session(d[2], { ...me(), dur: me().kn === 'moi' ? Math.min(60, +len[i] || +me().dur) : +len[i] || +me().dur }, d[3]).x.map(x => [(DOI[x[0]] && has(DOI[x[0]]) && DOI[x[0]]) || x[0], ...x.slice(1, 5), x[0]]) : []);
function canbang() {
  const L = baituan(); if (!L.length) return ''; const V = demco(L), n = DAYS.filter(d => d[2]).length, G = Object.fromEntries(Object.keys(MUC).map(k => [k, danhgia(k, V[k], n)])), co = t => Object.keys(G).filter(k => G[k] === t).map(k => MUC[k][0].toLowerCase());
  const thieu = [...co('thieu'), ...co('it')], du = co('du'), kl = !thieu.length && !du.length ? 'Đủ cả ' + Object.keys(MUC).length + ' nhóm cơ' : [thieu.length ? 'Còn ít: ' + thieu.join(', ') : '', du.length ? 'Nhiều: ' + du.join(', ') : ''].filter(Boolean).join('. ');
  const pt = v => Math.min(100, v / 16 * 100).toFixed(1), hang = k => {
    const [ten, lo, hi] = MUC[k], l = Math.max(Math.min(lo, 3), lo * Math.min(1, n / 5)), mo = nhomchon === k, tu = {}; if (mo) for (const x of L) { const m = (NHOM[x[0]] || NHOM[x[5]] || {})[k]; if (m) tu[x[0]] = (tu[x[0]] || 0) + m * x[1] }
    return `<li><button data-nhom="${k}" aria-expanded="${mo}"><span>${ten}</span><i class="tk"><i class="dich" style="left:${pt(l)}%;width:${(pt(hi) - pt(l)).toFixed(1)}%"></i><i class="cot" style="width:${pt(V[k])}%"></i></i><b>${so(V[k])}</b><em data-g="${G[k]}">${XEP[G[k]]}</em></button>${mo ? `<p>${Object.entries(tu).sort((a, b) => b[1] - a[1]).map(([c, v]) => `${EX[c].n} ${so(v)}`).join(', ') || 'Chưa có bài nào'}. Mức nên có: ${so(Math.round(l * 2) / 2)}–${hi} set.</p>` : ''}</li>`
  };
  return `<details class="cb gap" ${cbmo ? 'open' : ''}><summary>Tuần này đủ cơ chưa?<small>${kl}</small></summary><div><p class="note">Số set mỗi tuần theo lịch của bạn. Cơ phụ tính nửa set. Vạch nhạt là vùng nên có. Bấm vào từng dòng để xem đến từ bài nào.</p><button class="act" data-tuan="1" style="margin-top:12px">Xem trên người 3D</button>${VUNG.map(([t, ks]) => `<h3>${t}</h3><ul>${ks.split(' ').map(hang).join('')}</ul>`).join('')}${SPORT[me().sport][3] !== 0 && play().some(t => t !== 'n') ? `<p class="note" style="margin-top:12px">Chân còn chạy thêm khi ${choi()}, nên không cần nhiều set hơn.</p>` : ''}</div></details>`;
}
let cbmo = false;

// ---- Kèo nhậu
const can18 = () => !P || P.tuoi >= 18, units = v => (v?.b || 0) * 1.3 + (v?.r || 0), y1 = () => back(1);
function tonight() {
  if (!can18() || !nhau(ix())) return '';
  if (P?.benh) return '<div class="tip gap"><p><b>Tối nay có kèo:</b> với tình trạng sức khoẻ đã khai, bạn nên tránh bia rượu và hỏi bác sĩ.</p></div>';
  const v = BIA[today] || { b: 0, r: 0 }, u = units(v), n = isToday();
  const dem = (k, t) => `<div class="dem"><span>${t}</span><button data-bia="${k}" data-v="-1" aria-label="Bớt ${t}">−</button><b>${v[k]}</b><button data-bia="${k}" data-v="1" aria-label="Thêm ${t}">+</button></div>`;
  return `<div class="gap"><h3>${n ? 'Tối nay có kèo nhậu' : 'Tối có kèo nhậu'}</h3>${n ? dem('b', 'Lon bia 330ml') + dem('r', 'Chén rượu mạnh 30ml') + `<p class="note">${u ? 'Khoảng ' + so(Math.round(u * 10) / 10) + ' đơn vị cồn, ' + vn(v.b * 140 + v.r * 66) + ' kcal.' + (u > 5 ? ' Tới đây nên chuyển sang nước lọc.' : '') : 'Bấm đếm mỗi lần khui, sáng mai app biết đường nhắc.'}</p>` : ''}
<ul style="margin-top:10px"><li><b>Trước:</b> uống 500ml nước, ăn món có đạm rồi mới nâng ly.</li><li><b>Trong bàn:</b> một lon một ly nước lọc. Chọn món nướng, luộc, lẩu, bớt chiên và nội tạng.</li><li><b>Về:</b> đã uống thì không lái xe. Uống 500ml nước rồi ngủ.</li><li>Đừng uống paracetamol khi trong người còn cồn, hại gan.</li></ul>
<div class="tip" style="margin-top:12px"><b>Gọi 115 ngay</b> khi có người lay không tỉnh, thở chậm hoặc ngắt quãng, da tím lạnh, co giật, hay nhìn mờ sau khi uống rượu. Cho nằm nghiêng, không để một mình.</div></div>`;
}
function morning() {
  const i = ix(), v = BIA[y1()], had = units(v) > 0 || (i > 0 ? nhau(i - 1) : usual(6)); if (!isToday() || !can18() || !had) return '';
  const s = BIA[today]?.s || 0, k = S ? '' : '<div class="row2"><button class="act main" data-them2="light">Tập Chân nhẹ 45 phút</button><button class="act" data-them2="mix">Tập Vai, tay 45 phút</button></div>';
  return `<div class="tip" style="margin-bottom:20px"><p><b>Hôm qua có kèo${units(v) ? ', khoảng ' + so(Math.round(units(v) * 10) / 10) + ' đơn vị cồn' : ''}. Sáng nay thấy sao?</b></p><div class="diem ba">${['Khoẻ', 'Mệt', 'Còn say, nhức đầu'].map((t, j) => `<button data-sang="${j + 1}" aria-pressed="${s === j + 1}">${t}</button>`).join('')}</div>${s === 1 ? '<p style="margin-top:12px">Uống 500ml nước và ăn sáng rồi hãy tập. Hôm nay đừng thử tạ mới.</p>' + (S ? '<div class="row2"><button class="act main" data-len="45">Rút còn 45 phút</button></div>' : k) : s === 2 ? '<p style="margin-top:12px">Bỏ tạ hôm nay. Đi bộ 20–30 phút, giãn cơ, uống nước đều, ăn đủ bữa có đạm. Tối ngủ sớm.</p>' : s === 3 ? '<p style="margin-top:12px">Không tập, không chơi thể thao, không lái xe vì có thể vẫn còn cồn. Uống nước từng ngụm, ăn cháo hoặc cơm mềm. Nôn liên tục, lơ mơ hoặc nhìn mờ thì đi cấp cứu.</p>' : ''}</div>`;
}

// ---- Chế độ tập từng bài
const total = () => S.x.length + 2;
function warm(c, b) {
  const w = NONG[cur[2]]?.[b]; if (done[dk(c, 0)]) return ''; if (!w) return ''; const k = last(c) ? topKg(last(c)) : 0;
  return w.map(([p, r]) => `<b class="w">W</b><span class="w">Làm nóng</span><span class="wr">${p ? k ? so(Math.round(k * p / 2.5) * 2.5) + ' kg' : Math.round(p * 100) + '% tạ chính' : EQ[c] === 'thanh' ? 'Thanh không tạ' : 'Rất nhẹ'} × ${r}</span>`).join('');
}
function table(x) {
  const [c, , , rest] = x, l = last(c), t = now(c);
  return `<div class="log"><span class="h">Set</span><span class="h">Lần trước${l ? ' ' + dm(l.d) : ''}</span><span class="h">kg</span><span class="h">${GIAY[c] ? 'Giây' : 'Rep'}</span><span></span>${warm(c, x[5])}${Array.from({ length: sets(x) }, (_, i) => `<b>${i + 1}</b><span>${one(l?.s[i])}</span>${[0, 1].map(j => `<input id="lg-${c}-${i}-${j}" data-l="${c}" data-i="${i}" data-j="${j}" type="text" inputmode="${j ? 'numeric' : 'decimal'}" autocomplete="off" maxlength="6" aria-label="Set ${i + 1}, ${j ? 'số rep' : 'số kg'}" value="${t?.s[i]?.[j] != null ? so(t.s[i][j]) : ''}" placeholder="${l?.s[i]?.[j] != null ? so(l.s[i][j]) : ''}">`).join('')}<button data-set="${i}" data-c="${c}" data-r="${rest}" aria-label="Xong set ${i + 1}" aria-pressed="${!!done[dk(c, i)]}">${IC.tick}</button>`).join('')}</div>${more(c) < 2 ? `<button class="them" data-them="${c}">+ Thêm set ${sets(x) + 1}, khi còn sức và còn giờ</button>` : ''}`;
}
function tap(keep) {
  if (!S) return; const n = total(); page = Math.max(0, Math.min(n - 1, page)); try { sessionStorage.setItem('gym60-trang', cur[0] + ' ' + page) } catch {}
  const y = $('than').scrollTop, q = count();
  $('buoc').textContent = page === 0 ? 'Khởi động' : page === n - 1 ? 'Giãn cơ' : `Bài ${page}/${S.x.length}`;
  $('vach').innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i === page ? 'nay' : i > 0 && i < n - 1 ? okEx(S.x[i - 1]) ? 'on' : '' : i < page ? 'on' : ''}"></i>`).join('');
  let b;
  if (page === 0) b = `<div class="in pad"><h2>Khởi động ${S.wm} phút</h2><p style="margin-top:8px">Làm lần lượt, rồi vào set làm nóng của bài đầu tiên.</p><button class="go" data-dan="gymw" style="margin-top:16px">Tập theo hình</button><div class="grid">${S.w.map(wu).join('')}</div></div>`;
  else if (page === n - 1) b = `<div class="in pad"><h2>${q.k === q.n ? 'Buổi tập hoàn thành' : 'Còn ' + (q.n - q.k) + ' set chưa xong'}</h2><div class="sum"><div><b>${q.k}/${q.n}</b>set</div><div><b>${vn(q.kg)} kg</b>tổng khối lượng</div></div>${S.tim ? `<h3 class="gap">Tim mạch ${S.tim} phút</h3><p>Đi bộ dốc hoặc đạp xe nhẹ, vẫn nói chuyện được.</p>` : ''}<h3 class="gap">Giãn cơ ${S.cm} phút</h3><button class="go" data-dan="gymc" style="margin-top:12px">Giãn theo hình</button><div class="grid">${S.c.map(st).join('')}</div><p class="gap">Ăn trong vòng 1 tiếng sau buổi tập.</p></div>`;
  else {
    const x = S.x[page - 1], [c, , r, rest] = x, g = x[5], e = EX[c], A = ST[c]?.map((q, i) => [...q.slice(0, 2), i, q[2]]).filter(q => !q[3]), al = ST[c]?.length, KQ = kt(c) || { v: EX[g].m, c: [] };
    b = `<div class="in"><div class="tenb"><h2>${e.n}</h2><p>${sets(x)} set × ${r}${GIAY[c] ? '' : ' rep'}, nghỉ ${Math.floor(rest / 60)}:${p2(rest % 60)}</p></div>${xemclip === c ? `<video src="dong/${c}.mp4" muted loop playsinline ${calm ? 'controls preload="metadata"' : 'autoplay'} aria-label="Động tác ${e.n}"></video><div class="keo"><button data-kx="">Xem mô phỏng 3D</button></div>` : m3(k3(c), e.n, DONG.includes(c) ? c : '')}<div class="pad" style="padding-top:6px"><div class="nutdoi"><button class="act" data-mo="${g}">${c === g ? 'Máy bận? Đổi bài' : 'Đổi bài khác'}</button>${page < S.x.length ? `<button class="act" data-sau="${g}">Để tập sau</button>` : ''}</div>${c !== g ? `<p class="note" style="margin-top:8px">Thay cho ${EX[g].n}.</p>` : ''}<p class="goi">${hint(c, r)}</p>${table(x)}
</div>${xemclip === c ? '' : m3b}<div class="pad" style="padding-top:0">
<label for="gc" style="display:block;margin:18px 0 20px">Ghi chú của bạn<input id="gc" data-gc="${c}" maxlength="200" autocomplete="off" value="${esc(NOTE[c] || '')}" placeholder="Ví dụ: ghế nấc 4, chốt máy nấc 2"></label>
<details open><summary>Cách làm</summary><div>${c === g ? `<p class="note" style="margin-bottom:8px">Tên tiếng Anh: ${e.vi}</p>` : ''}<ol>${e.s.map(t => `<li>${t}</li>`).join('')}</ol>${KQ.n ? `<p style="margin-top:10px"><b>Nhịp và hơi thở:</b> ${KQ.n}</p>` : ''}${e.f ? `<p style="margin-top:10px"><b>Cảm giác đúng:</b> ${e.f}</p>` : ''}<div class="tip" style="margin-top:12px"><b>Lưu ý:</b> ${e.t}</div>${e.k ? `<p class="note" style="margin-top:12px"><b>Khác với chữ trên clip:</b> ${e.k}</p>` : ''}</div></details>
<details open><summary>Hiểu sâu bài này</summary><div><p>${KQ.v}</p>${KQ.q ? `<p class="note">Nguồn: <a href="${KQ.q[1]}">${KQ.q[0]}</a></p>` : ''}<ul style="margin-top:8px">${KQ.c.map(t => `<li>${t}</li>`).join('')}</ul>${KQ.l ? `<p style="margin-top:10px"><b>Lên trình:</b> ${KQ.l}</p>` : ''}</div></details>
${e.e ? `<details><summary>Lỗi hay gặp và cách sửa</summary><div><ul class="err">${e.e.map(t => `<li><b>${t[0]}</b>${t[1]}</li>`).join('')}</ul></div></details>` : ''}
${A ? `<details><summary>Ảnh từng bước</summary><div class="vid"><div class="strip" tabindex="0" aria-label="Ảnh từng bước">${A.map((q, j) => `<figure><i role="img" aria-label="${q[1]}" style="background-image:url(video/${c}.webp);background-size:${al * 100}% 100%;background-position:${q[2] / (al - 1) * 100}% 0"></i><figcaption>${j + 1}/${A.length}. ${q[1]}</figcaption></figure>`).join('')}</div><div class="row2"><button class="act" data-go="-1">Ảnh trước</button><button class="act" data-go="1">Ảnh sau</button></div></div></details>` : ''}
<details><summary>Cơ chính</summary><div><p>${EX[g].m}.</p>${GIUP[g] && SPORT[me().sport][2] ? `<p><b>Giúp ${choi()}:</b> ${GIUP[g]}</p>` : ''}${e.v ? `<p><a href="${V(e.v)}">Xem video mẫu đầy đủ</a> (cần mạng)</p>` : ''}${CLIPAI.includes(c) ? '<p class="note">Clip bài này tạo bằng AI.</p>' : ''}</div></details></div></div>`;
  }
  const open = keep ? all('#than details').map(d => d.open) : null;
  const f = () => $('than').innerHTML = b; keep ? giuNut($('than'), '.m3', f) : f(); lap(); if (open) all('#than details').forEach((d, i) => d.open = open[i]);
  $('than').scrollTop = keep ? y : 0; $('truoc').disabled = page === 0; $('sau').textContent = page === n - 1 ? 'Xong buổi' : page === 0 ? 'Vào bài' : 'Bài tiếp';
  $('nghin').hidden = page === 0 || page === n - 1; $('nghin').textContent = $('nghin').hidden ? '' : 'Nghỉ ' + (r => Math.floor(r / 60) + ':' + p2(r % 60))(S.x[page - 1][3]);
}

// ---- Đồng hồ nghỉ
let end = 0, tm, ac, span = 1, big = get('gym60-nghi', 'to') !== 'nho', what = '';
function tick() {
  const l = Math.max(0, Math.ceil((end - Date.now()) / 1000)), t = Math.floor(l / 60) + ':' + p2(l % 60);
  $('to').textContent = $('clock').textContent = t; $('vong').style.strokeDashoffset = 100 - Math.max(0, Math.min(100, (end - Date.now()) / span / 10));
  if (l) return; clearInterval(tm); $('nt').textContent = $('what').textContent = 'Hết giờ nghỉ, vào set tiếp';
  try { navigator.vibrate?.(300); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.value = .2; o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .6) } catch {}
}
const ghinghi = () => { try { sessionStorage.setItem('gym60-nghiden', [end, span, what].join('|')) } catch {} };
function run() { ghinghi(); clearInterval(tm); tm = setInterval(tick, 250); tick() }
function tieptucnghi(e, s, w) { end = e; span = s; what = w; $('nt').textContent = 'Nghỉ giữa set'; $('tiep').textContent = 'Tiếp theo: ' + w; $('what').textContent = 'Tiếp: ' + w; window.NGHI?.(Math.ceil((e - Date.now()) / 1000), w); $('bar').hidden = false; if (big) $('nghi').showModal(); run() }
function rest(sec) {
  try { ac = ac || new AudioContext(); ac.resume() } catch {}
  span = sec; end = Date.now() + sec * 1000; $('nt').textContent = 'Nghỉ giữa set';
  let nx = null; for (const x of [...S.x.slice(page - 1), ...S.x.slice(0, page - 1)]) { for (let i = 0; i < sets(x) && !nx; i++) if (!done[dk(x[0], i)]) nx = [x, i]; if (nx) break }
  const y = nx && (now(nx[0][0])?.s[nx[1]] || last(nx[0][0])?.s[nx[1]]); what = nx ? EX[nx[0][0]].n + ', set ' + (nx[1] + 1) : 'giãn cơ';
  $('tiep').textContent = 'Tiếp theo: ' + what + (y?.[1] ? '. Lần trước ' + one(y) : ''); $('what').textContent = 'Tiếp: ' + what;
  window.NGHI?.(sec, what); $('bar').hidden = false; if (big && !$('nghi').open) $('nghi').showModal(); run();
}
function stop() { try { sessionStorage.removeItem('gym60-nghiden') } catch {} clearInterval(tm); if ($('nghi').open) $('nghi').close(); $('bar').hidden = true; window.NGHI?.(0) }
const size = v => { big = v; put('gym60-nghi', v ? 'to' : 'nho'); v ? $('nghi').showModal() : $('nghi').close() };
$('nho').onclick = () => size(false); $('mn').onclick = () => size(true); $('stop').onclick = stop;
$('bo').onclick = () => { stop(); if (page > 0 && page <= S.x.length && okEx(S.x[page - 1])) { const i = S.x.findIndex((x, j) => j >= page && !okEx(x)); page = i >= 0 ? i + 1 : S.x.every(okEx) ? total() - 1 : 1 + S.x.findIndex(x => !okEx(x)); tap() } };
$('cong').onclick = () => { const l = Math.max(0, end - Date.now()) + 15000; end = Date.now() + l; span = Math.max(span, l / 1000); $('nt').textContent = 'Nghỉ giữa set'; $('what').textContent = 'Tiếp: ' + what; window.NGHI?.(Math.ceil(l / 1000), what); run() };

// ---- Ăn uống
function eat() {
  const m = menu(me(), cur[3], DAYS.filter(d => d[2]).length, !!cur[2], can18() && !P?.benh && nhau(ix()));
  $('mh').textContent = 'Thực đơn ' + (isToday() ? 'hôm nay' : cur[1].toLowerCase()) + (P ? '' : ' (mẫu)'); $('k1').textContent = vn(m.K) + ' kcal'; $('k3').textContent = m.D + 'g'; $('k4').textContent = m.T + 'g'; $('k5').textContent = m.B + 'g';
  $('rieng').textContent = P ? `Tính riêng cho ${P.ten || 'bạn'}: ${P.gt === 'nu' ? 'nữ' : 'nam'}, ${so(P.tuoi)} tuổi, ${so(P.cao)} cm, ${so(P.nang)} kg, theo số đo của người Việt.` : 'Đây là khẩu phần mẫu. Điền Hồ sơ để app tính theo tuổi, chiều cao, cân nặng và tạng người của bạn.';
  const kk = [m.D * 4, m.T * 4, m.B * 9], tk = kk[0] + kk[1] + kk[2]; $('tile').innerHTML = kk.map((x, i) => `<i style="flex:${x}" data-i="${i}"></i>`).join('');
  $('gao').textContent = `Cơm cả ngày: ${m.com}g cơm chín, tức khoảng ${so(Math.round(m.com / 75) / 2)} chén, nấu từ ${Math.round(m.com / 25) * 10}g gạo.${m.A ? ` Trong ${m.D}g đạm có ${m.A}g từ thịt, trứng, sữa.` : ''} Thịt cân lúc đã chín. Ăn quán thì rau xào thường nhiều dầu hơn, nên chọn rau luộc.${can18() && !P?.benh && nhau(ix()) ? ' Chưa tính bia rượu: mỗi lon khoảng 140 kcal. Đừng nhịn ăn để bù.' : ''}`;
  $('meals').innerHTML = m.rows.map(r => `<div class="meal"><b>${r.gio}</b><div><b>${r.ten}</b><br>${r.it.join(', ')}<small>${r.note}</small></div><div class="k">${r.k} kcal<small>${r.d}g đạm</small></div></div>`).join('');
}

// ---- Cân nặng: so trung bình 7 ngày với 7 ngày trước
const line = (v, w, h) => { if (v.length < 2) return ''; const a = Math.min(...v), b = Math.max(...v), r = b - a || 1; return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true" style="height:${h}px"><polyline class="duong" points="${v.map((x, i) => (i / (v.length - 1) * w).toFixed(1) + ',' + (h - 3 - (x - a) / r * (h - 6)).toFixed(1)).join(' ')}"/></svg>` };
function weigh() {
  const ds = Object.keys(KG).sort(), avg = (a, b) => { const v = ds.filter(d => d > a && d <= b).map(d => KG[d]); return v.length >= 3 ? v.reduce((x, y) => x + y) / v.length : null };
  const A = avg(back(7), today), B = avg(back(14), back(7)); let t = 'Cân mỗi sáng sau khi đi vệ sinh. Cần ít nhất 3 lần cân mỗi tuần, trong 2 tuần, để so được.', btn = '';
  if (A && B) {
    const c = A - B, s = (c >= 0 ? '+' : '−') + so(Math.abs(c)) + ' kg/tuần'; t = `Trung bình tuần này ${so(A)} kg, ${s}.`;
    if (P?.benh) t += ' Bạn có bệnh nền: hỏi bác sĩ trước khi đổi mức ăn.';
    else if (P) {
      const mt = body(P).mt, [lo, hi] = { tang: [.15, .35], giu: [-.2, .2], giam: [-.6, -.3] }[mt], wait = P.adjD && P.adjD > back(14);
      const step = c < lo ? 150 : c > hi ? -150 : 0;
      t += !step ? ' Đúng tốc độ mục tiêu, giữ mức ăn.' : wait ? ' Vừa chỉnh mức ăn gần đây, chờ đủ 2 tuần rồi xét tiếp.' : step > 0 ? ' Thấp hơn mục tiêu, nên ăn thêm 150 kcal mỗi ngày.' : ' Cao hơn mục tiêu, nên bớt 150 kcal mỗi ngày.';
      if (step && !wait && Math.abs((P.adj || 0) + step) <= 600) btn = `<div class="row2"><button class="act main" data-adj="${step}">${step > 0 ? 'Thêm' : 'Bớt'} 150 kcal vào thực đơn</button></div>`;
    } else t += ' Điền hồ sơ để biết nên ăn thêm hay bớt.';
  }
  let u7 = 0, n7 = 0; for (let i = 0; i < 7; i++) { const u = units(BIA[back(i)]); u7 += u; if (u) n7++ }
  $('biatuan').innerHTML = u7 ? `<h2 class="gap">Bia rượu 7 ngày qua</h2><div class="sum"><div><b>${so(Math.round(u7 * 10) / 10)}</b>đơn vị cồn</div><div><b>${n7}</b>tối</div></div>` : '';
  const v = ds.slice(-30).map(d => KG[d]);
  $('cando').innerHTML = `<p>${t}</p>${btn}${v.length > 1 ? `<div style="margin-top:14px">${line(v, 300, 70)}<p class="note">${dm(ds.slice(-30)[0])} tới ${dm(ds.at(-1))}: ${so(v[0])} → ${so(v.at(-1))} kg</p></div>` : ''}`;
  $('can').value = KG[today] ? so(KG[today]) : '';
}

// ---- Nhật ký
let mth = new Date(d0.getFullYear(), d0.getMonth(), 1), sel = today;
const onDay = d => Object.keys(LOG).map(c => [c, LOG[c].find(x => x.d === d && x.s.some(y => y[1]))]).filter(x => x[1]);
function diary() {
  const y = mth.getFullYear(), m = mth.getMonth(), n = new Date(y, m + 1, 0).getDate(), D = i => y + '-' + p2(m + 1) + '-' + p2(i), has = Array.from({ length: n }, (_, i) => onDay(D(i + 1)).length);
  $('lich').innerHTML = `<div class="t"><button data-m="-1" aria-label="Tháng trước">‹</button><b>Tháng ${m + 1}, ${y}: ${has.filter(Boolean).length} buổi</b><button data-m="1" aria-label="Tháng sau">›</button></div><div class="o">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<span>${x}</span>`).join('')}${'<i></i>'.repeat((mth.getDay() + 6) % 7)}${has.map((c, i) => `<button data-n="${D(i + 1)}" class="${c ? 'co ' : ''}${D(i + 1) === today ? 'nay' : ''}" aria-pressed="${D(i + 1) === sel}" aria-label="Ngày ${i + 1}${c ? ', có tập' : ''}">${i + 1}</button>`).join('')}</div>`;
  const L = onDay(sel); $('ngay').innerHTML = `<h3>Ngày ${dm(sel)}</h3>` + (L.length ? L.map(([c, x]) => `<div class="rw" style="grid-template-columns:1fr 1fr"><div>${EX[c].n}</div><span>${x.s.filter(z => z[1]).map(one).join(', ')}</span></div>`).join('') : '<p class="note">Chưa ghi bài nào.</p>');
  const a = Object.keys(LOG).filter(c => LOG[c].some(x => x.s.some(z => z[1])));
  $('nk').innerHTML = a.length ? a.map(c => { const v = LOG[c].filter(x => x.s.some(z => z[1])), z = v.at(-1), k = v.map(topKg), up = k.at(-1) - k[0]; return `<div class="rw"><div><b>${EX[c].n}</b><span>${dm(z.d)}: ${z.s.filter(w => w[1]).map(one).join(', ')}</span></div>${line(k.slice(-12), 92, 34) || '<i></i>'}<b>${v.length < 2 ? 'Buổi đầu' : up > 0 ? '+' + so(up) + ' kg' : up < 0 ? '−' + so(-up) + ' kg' : v.length + ' buổi'}</b></div>` }).join('') : '<p class="note">Ghi kg và rep khi tập, bảng này sẽ cho thấy tạ tăng ra sao.</p>';
}

// ---- Hồ sơ
const IDS = ['ten', 'gt', 'tuoi', 'cao', 'nang', 'mt', 'di', 'kn', 'g', 'dur', 'gio', 'sport', 'sh', 'cd', 'tran', 'tang', 'bung'];
function fill() { if (!P) return; IDS.forEach(i => $(i).value = P[i]); P.t.forEach((v, i) => $('sp' + i).value = v); for (const g of ['dau', 'kieng', 'tb', 'nhau', 'nghi']) all('[id^=' + g + '-]').forEach(c => c.checked = P[g].includes(c.value)); $('benh').checked = P.benh }
function result() {
  $('kq').hidden = !P; $('chao').textContent = P?.ten ? 'Chào ' + P.ten : 'Giáo án gym 60 phút'; if (!P) return;
  const b = body(P), n = DAYS.filter(d => d[2]).length, ty = [...new Set(DAYS.map(d => d[3]))].filter((t, i, a) => !(t === 's' && a.includes('c'))), L = { c: 'ngày ' + choi(), s: 'ngày ' + choi(), h: 'ngày chơi hai buổi', n: 'ngày không chơi' };
  $('kq').innerHTML = `<h2>Giáo án của ${P.ten ? esc(P.ten) : 'bạn'}</h2><div class="sum">${ty.map(t => `<div><b>${vn(kcal(P, t, n))}</b>kcal, ${L[t]}</div>`).join('')}<div><b>${Math.round(b.ref * 1.6)}–${Math.round(b.ref * 2.2)}g</b>đạm mỗi ngày</div><div><b>${n} buổi</b>gym tuần này</div></div><p><b>BMI ${so(Math.round(b.bmi * 10) / 10)}: ${b.loai}</b> theo mốc của người châu Á. Với chiều cao này, khoảng bình thường là ${Math.round(b.tu)}–${Math.round(b.den)} kg.</p><p>Mục tiêu: ${{ tang: 'tăng cơ, tăng 0,15–0,35 kg/tuần', giu: 'giữ cân', giam: 'giảm mỡ, giảm 0,3–0,6 kg/tuần' }[b.mt]}.${P.adj ? ` Đã chỉnh ${P.adj > 0 ? '+' : '−'}${Math.abs(P.adj)} kcal theo cân nặng.` : ''}</p>${b.w.length ? `<ul>${b.w.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}`;
}
$('fm').onsubmit = e => {
  e.preventDefault(); const p = {}; IDS.forEach(i => p[i] = $(i).value.trim()); p.t = DN.map((_, i) => $('sp' + i).value);
  for (const g of ['dau', 'kieng', 'tb', 'nhau', 'nghi']) p[g] = all('[id^=' + g + '-]:checked').map(c => c.value); p.benh = $('benh').checked;
  if (P && P.mt === p.mt && P.nang === +p.nang) { p.adj = P.adj; p.adjD = P.adjD }
  const c = cleanP(p); if (!c) { $('hsm').textContent = 'Có ô chưa đúng, kiểm tra lại tuổi, chiều cao và cân nặng.'; return }
  P = c; delete W.t; for (const o of [ses, len, nhW]) for (const k in o) delete o[k]; put('gym60-hoso', P); put(wkey, W); $('hsm').textContent = 'Đã lưu. Lịch và thực đơn đã đổi theo hồ sơ.'; plan(); draw(); scrollTo(0, 0);
};
$('xoa').onclick = () => { P = null; delete W.t; put('gym60-hoso', null); put(wkey, W); $('fm').reset(); $('hsm').textContent = 'Đã xoá hồ sơ. Nhật ký tạ vẫn giữ.'; plan(); draw() };

// ---- Sao lưu
const pack = () => JSON.stringify({ v: 2, tap: LOG, can: KG, diem: DI, ghichu: NOTE, hoso: P, doi: DOI, khong: KO, bia: BIA });
$('chep').onclick = async () => { const t = pack(); try { await navigator.clipboard.writeText(t); $('nkm').textContent = 'Đã sao chép. Dán vào ghi chú để giữ.' } catch { $('kp').hidden = false; $('dan').value = t; $('dan').select(); $('nkm').textContent = 'Giữ vào ô trên và chọn Sao chép.' } };
$('moi').onclick = () => { $('kp').hidden = !$('kp').hidden; $('moi').setAttribute('aria-expanded', !$('kp').hidden) };
$('nap').onclick = () => {
  let o; try { o = JSON.parse($('dan').value) } catch {} const v2 = o?.v === 2, L = cleanL(v2 ? o.tap : o), h = v2 ? cleanP(o.hoso) : null, k = v2 ? cleanD(o.can, 30, 250) : {}, d = v2 ? cleanD(o.diem, 1, 5) : {}, g = v2 ? cleanN(o.ghichu) : {};
  if (!h && ![L, k, d, g].some(x => Object.keys(x).length)) { $('nkm').textContent = 'Bản dán không đúng. Dữ liệu hiện tại vẫn giữ nguyên.'; return }
  for (const c in L) LOG[c] = cleanL({ [c]: [...(LOG[c] || []).filter(x => !L[c].some(y => y.d === x.d)), ...L[c]] })[c];
  KG = { ...KG, ...k }; DI = { ...DI, ...d }; NOTE = { ...NOTE, ...g }; if (h) P = h; if (v2 && Array.isArray(o.khong)) { KO = o.khong.filter(c => EX[c]); put('gym60-khong', KO) }
  if (v2 && o.bia && typeof o.bia === 'object') { for (const [d, x] of Object.entries(o.bia)) if (/^\d{4}-\d\d-\d\d$/.test(d) && x) BIA[d] = { b: Math.min(60, Math.max(0, x.b | 0)), r: Math.min(60, Math.max(0, x.r | 0)), s: x.s | 0 }; put('gym60-bia', BIA) }
  put(LK, LOG); put('gym60-cannang', KG); put('gym60-diem', DI); put('gym60-ghichu', NOTE); put('gym60-hoso', P); $('dan').value = ''; $('nkm').textContent = 'Đã khôi phục.'; fill(); plan(); draw();
};

// ---- Chuyển màn
// Đổi bài
let goc = '';
function chon(b) {
  goc = b; const nay = S.x.find(x => x[5] === b)?.[0], ban = new Set(S.x.map(x => x[0])), L = [b, ...alts(b)].filter(c => c === nay || !ban.has(c)); $('luon').checked = false; $('dn').textContent = 'Thay cho ' + EX[b].n + '. Mức tạ từng bài được nhớ riêng.';
  $('dl').innerHTML = L.map(c => `<li><button data-chon="${c}">${im(k3(c))}<div><b>${EX[c].n}</b><span>${EQN[EQ[c]]}${last(c) ? '. Lần trước ' + one(last(c).s.find(y => y[1])) : ''}</span></div><i class="tick ${c === nay ? 'on' : ''}">${c === nay ? IC.tick : ''}</i></button></li>`).join('');
  $('kobai').textContent = 'Phòng tập không có: ' + EX[nay].n; $('doi').showModal();
}
$('kobai').onclick = () => { const c = S.x.find(x => x[5] === goc)[0]; if (!alts(goc).some(a => a !== c && !S.x.some(x => x[0] === a))) { $('dn').textContent = 'Không còn bài nào khác để thay. Đóng lại và bỏ qua bài này.'; return } KO.push(c); put('gym60-khong', KO); delete done['doi-' + cur[0] + '-' + goc]; put(key, done); if (DOI[goc] === c) { delete DOI[goc]; put('gym60-doi', DOI) } $('doi').close(); plan(); draw() };
function kolist() { $('ko').innerHTML = KO.length ? '<h2>Phòng tập không có</h2><p class="note">App không xếp các bài này nữa.</p><div class="row2">' + KO.map(c => `<button class="act" data-co="${c}">${EX[c].n}: có lại rồi</button>`).join('') + '</div>' : '' }
$('dx').onclick = () => $('doi').close(); $('xx').onclick = () => $('xem').close(); $('xem').onclose = () => { $('xb').innerHTML = $('xc').innerHTML = ''; lap() };

const VIEWS = ['nay', 'tennis', 'an', 'nhatky', 'hoso'];
function draw() { kolist(); home(); monve(); eat(); diary(); weigh(); result(); if (!$('tap').hidden) tap(true) }
function route() {
  let h = location.hash.slice(1); if (h === 'tang' || h === 'dau') h = 'hoso';
  const day = DAYS.find(d => d[0] === h); if (day) { plan(h); draw(); h = 'nay' }
  const t = h === 'tap' && S; if (h === 'tap') h = 'nay'; if (!VIEWS.includes(h)) h = 'nay';
  const was = VIEWS.find(v => !$('v-' + v).hidden); VIEWS.forEach(v => $('v-' + v).hidden = v !== h); all('nav a').forEach(a => a.getAttribute('href') === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('tap').hidden = !t; $('app').inert = !!t; document.body.classList.toggle('tap', !!t); document.body.style.overflow = t ? 'hidden' : '';
  if (DA && DA.h !== location.hash) dong(); if (t) { if (DA) return; tap(); $('dong').focus({ preventScroll: true }) } else { if ($('nghi').open) $('nghi').close(); if ($('doi').open) $('doi').close(); $('than').innerHTML = ''; if ($('xem').open) $('xem').close(); if (was !== h) scrollTo(0, 0); lap() }
}
addEventListener('hashchange', route);
let into = false;
const enter = p => { page = p; into = true; location.hash = 'tap' }, leave = () => { if (into) { into = false; history.back() } else location.hash = cur[0] };
$('dong').onclick = leave; $('truoc').onclick = () => { page--; tap() }; $('sau').onclick = () => { if (page === total() - 1) { stop(); leave() } else { page++; tap() } }; $('nghin').onclick = () => rest(S.x[page - 1][3]);

const hien3 = M => M.querySelector('.khung').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  const M = cha3(b);
  if (d.xem) xem(d.xem, 'nen' in d);
  else if (d.gp) { GP = d.gp; monve() } else if (d.gn) { GN = d.gn; put('gym60-lamnong', GN); monve() }
  else if (d.mon) { GP = d.mon; monve(); location.hash = 'tennis' }
  else if (d.dan) { bip(1, .01); const m = monhoc(me().sport); d.dan === 'gymw' ? dan(S.w.map(w => ['w_' + w, ...(GD['w_' + w] || [30])]), ['khởi động', 'Vào set làm nóng của bài đầu tiên.', 'gymw'], () => { page = 1; tap() }) : d.dan === 'gymc' ? dan(S.c.map(w => ['c_' + w, ...(GD['c_' + w] || [30])]), ['giãn cơ', 'Ăn trong vòng 1 tiếng tới.', 'gymc'], () => tap(true)) : dan(m[d.dan][GN], d.dan === 'truoc' ? ['làm nóng', m.vao, 'truoc'] : ['giãn cơ', 'Uống nước và ăn trong vòng 1 tiếng tới.', 'sau'], null, 1) }
  else if ('kx' in d) { xemclip = d.kx; tap() }
  else if (M && !M.api) return;
  else if (d.goc) { M.api.goc(d.goc); all('[data-goc]', M).forEach(q => q.setAttribute('aria-pressed', q === b)); all('[data-ghim]', M.closest('#than,#xem') || M).forEach(q => q.setAttribute('aria-pressed', false)) }
  else if (d.chay) { M.api.chay(!M.api.dang()); M.ve() }
  else if (d.gk) { const c = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', c); M.api.gocdo(c) }
  else if (d.to) { const f = M.classList.toggle('full'); b.innerHTML = f ? IN : IT; b.setAttribute('aria-label', f ? 'Thu nhỏ' : 'Xem toàn màn hình'); M.api.tudo(f) }
  else if (d.ghim) { const Z = M.closest('#than,#xem') || M, c = !all(`[data-ghim="${d.ghim}"]`, Z).some(q => q.getAttribute('aria-pressed') === 'true'); all('[data-ghim]', Z).forEach(q => q.setAttribute('aria-pressed', c && q.dataset.ghim === d.ghim)); c ? M.api.toighim(+d.ghim) : M.api.vetam(); if (c && b.classList.contains('cy')) hien3(M) }
  else if (d.loi) { const i = +d.loi, L = DT3D[M.dataset.k].loi[i], p = M.querySelector('.vis'); all('.chon [data-loi]', M.closest('#than,#xem') || M).forEach(q => q.setAttribute('aria-pressed', q.dataset.loi === d.loi)); M.classList.toggle('sai', i >= 0); M.api.loi(i); p.hidden = i < 0; if (L) p.firstChild.innerHTML = `<b>Sai: ${L.t}.</b> ${L.s}`; if (i >= 0) hien3(M); i < 0 ? M.api.vetam() : M.api.toighim(L.v, L.v === 'lung' ? 1.18 : 1.4); if (!calm && !M.api.dang()) { M.api.chay(true); M.ve() } else if (calm) { const v = L && L.b && !L.a && !L.p ? 1 : 0; M.api.keo(v); M.querySelector('.tua').value = v * 100 } }
  else if (d.cham) { const c = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', c); M.api.toc(c ? .5 : 1) }
  else if (d.mo) chon(d.mo);
  else if (d.co) { KO = KO.filter(c => c !== d.co); put('gym60-khong', KO); plan(); draw() }
  else if (d.chon) { done['doi-' + cur[0] + '-' + goc] = d.chon; put(key, done); if ($('luon').checked) { d.chon === goc ? delete DOI[goc] : DOI[goc] = d.chon; put('gym60-doi', DOI) } $('doi').close(); plan(); tap(); home() }
  else if (d.sau) { const k = 'sau-' + cur[0]; done[k] = [...(done[k] || []).filter(x => x !== d.sau), d.sau]; put(key, done); plan(); tap(); home() }
  else if (d.d) location.hash = d.d; else if (d.tap) enter(+d.tap);
  else if (d.diem) { DI[today] === +d.diem ? delete DI[today] : DI[today] = +d.diem; put('gym60-diem', DI); home() }
  else if (d.len) { len[ix()] = +d.len; put(wkey, W); plan(); draw() }
  else if (d.them2) { ses[ix()] = d.them2; len[ix()] = 45; put(wkey, W); plan(); draw(); scrollTo(0, 0) }
  else if (d.bia || d.sang) { const v = BIA[today] = BIA[today] || { b: 0, r: 0, s: 0 }; if (d.bia) v[d.bia] = Math.min(60, Math.max(0, v[d.bia] + +d.v)); else v.s = v.s === +d.sang ? 0 : +d.sang; put('gym60-bia', BIA); home(); weigh() }
  else if (d.nhom) { nhomchon = nhomchon === d.nhom ? '' : d.nhom; cbmo = true; const y = scrollY; home(); scrollTo(0, y); document.querySelector(`[data-nhom="${d.nhom}"]`)?.focus({ preventScroll: true }) }
  else if (d.tuan) xemtuan();
  else if (d.ban) { put('gym60-ban', +d.ban); home() }
  else if (d.nhe) { W.nhe = d.nhe === '1'; put(wkey, W); plan(); draw() }
  else if (d.adj) { P.adj = (P.adj || 0) + +d.adj; P.adjD = today; put('gym60-hoso', P); draw() }
  else if (d.m) { mth = new Date(mth.getFullYear(), mth.getMonth() + +d.m, 1); diary() } else if (d.n) { sel = d.n; diary() }
  else if (d.them) { const k = 'more-' + cur[0] + '-' + d.them; done[k] = (+done[k] || 0) + 1; put(key, done); tap(true); home() }
  else if (d.go) { const z = b.closest('.vid').querySelector('.strip'); z.scrollBy({ left: d.go * (z.clientWidth + 8), behavior: calm ? 'auto' : 'smooth' }) }
  else if (d.set) {
    const c = d.c, i = +d.set, k = dk(c, i); done[k] = !done[k]; put(key, done); b.setAttribute('aria-pressed', done[k]);
    if (done[k]) { const l = last(c)?.s[i] || now(c)?.s[i - 1]; for (const j of [0, 1]) { const f = $('lg-' + c + '-' + i + '-' + j); if (!f.value && l?.[j] != null) { f.value = so(l[j]); save(c, i, j, f.value) } } }
    home(); diary(); all('#vach i')[page].className = 'nay';
    if (done[k]) { if (S.x.every(okEx)) { stop(); page = total() - 1; tap() } else rest(+d.r) }
  }
});
document.addEventListener('toggle', e => { if (e.target.classList?.contains('cb')) cbmo = e.target.open }, true);
document.addEventListener('input', e => { const d = e.target.dataset, M = e.target.closest('.m3'); if (M) { M.api?.keo(e.target.value / 100); M.ve?.() } else if (d.l) { save(d.l, +d.i, +d.j, e.target.value); diary() } else if (d.gc) { const v = e.target.value.trim(); v ? NOTE[d.gc] = v : delete NOTE[d.gc]; put('gym60-ghichu', NOTE) } });
document.addEventListener('change', e => { const E = e.target.dataset; if ('ses' in E) { e.target.value === 'auto' ? delete ses[ix()] : ses[ix()] = e.target.value; put(wkey, W); plan(); draw(); return } if ('nh' in E) { nhW[ix()] = e.target.checked; put(wkey, W); draw(); return } if ('play' in e.target.dataset) { const t = [...play()]; t[DAYS.indexOf(cur)] = e.target.value; W.t = t; put(wkey, W); plan(); draw() } });
$('canf').onsubmit = e => { e.preventDefault(); const k = num($('can').value, 250); if (!$('can').value.trim()) delete KG[today]; else if (k >= 30) KG[today] = k; else { $('canm').textContent = 'Số cân chưa đúng.'; return } put('gym60-cannang', KG); $('canm').textContent = 'Đã lưu.'; weigh() };
// App mở qua đêm thì tải lại để sang ngày mới
document.addEventListener('keydown', e => { const f = document.querySelector('.m3.full'); if (e.key === 'Escape' && f) { e.preventDefault(); f.querySelector('[data-to]').click() } else if (e.key === 'Escape' && DA) dong() }, true);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (DA && !DA.roi) giuman(true); if (iso(new Date()) !== today && $('tap').hidden) location.reload(); all('#than video').forEach(v => calm || v.play().catch(() => {})) } });

$('nen').innerHTML = NEN.map(x => `<details><summary>${x[0]}</summary><div>${x[1]}</div></details>`).join('');
// iPhone hay tự tải lại trang khi thoát ra vào lại: về đúng bài đang tập và chạy tiếp giờ nghỉ còn dở
const nhotam = k => { try { return sessionStorage.getItem(k) || '' } catch { return '' } };
const [ngaycu, trangcu] = nhotam('gym60-trang').split(' ');
plan(location.hash === '#tap' && /^(t[2-7]|cn)$/.test(ngaycu) ? ngaycu : undefined); if (location.hash === '#tap') page = +trangcu || 0; fill(); draw(); route();
{ const [e, s, ...w] = nhotam('gym60-nghiden').split('|'); if (location.hash === '#tap' && S && +e - Date.now() > 1500) tieptucnghi(+e, +s, w.join('|')) }
}
