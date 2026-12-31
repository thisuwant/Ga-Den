// Phần giảng giải quanh khung 3D: bốn vai trò của cơ, chạm để biết tên cơ, đoạn nào nặng nhất, nghe đọc cách làm
const TAOGIANG = ({ all, Cap, calm, EX }) => {
  const VT = { chinh: 'Cơ chính', phu: 'Cơ phụ', on: 'Giữ khớp', doi: 'Làm ngược lại', gian: 'Chỗ đang căng' };
  // Hai hàng giữ khớp và làm ngược lại có nhiều cơ: gộp thành nhóm cho dễ đọc
  const GOM = [['duoi_gai tron_be tren_gai duoi_vai', 'bốn cơ chóp xoay vai'], ['duoi_gai tron_be duoi_vai', 'chóp xoay vai'], ['thang_bung cheo_ngoai cheo_trong ngang_bung', 'cả vùng bụng'], ['thang_bung cheo_ngoai cheo_trong', 'cả vùng bụng'], ['cheo_ngoai cheo_trong', 'bụng chéo'], ['dui_sau_dai ban_gan ban_mac dui_sau_ngan', 'đùi sau'], ['dui_sau_dai ban_gan ban_mac', 'đùi sau'], ['thang_dui rong_ngoai rong_trong rong_giua', 'đùi trước'], ['rong_ngoai rong_trong rong_giua', 'đùi trước'], ['gap_co_tay duoi_co_tay', 'cẳng tay'], ['bada_dai bada_ngoai bada_trong', 'tay sau'], ['bada_ngoai bada_trong', 'tay sau (đầu ngoài, đầu trong)'], ['nhidau_dai nhidau_ngan canh_tay canh_tay_quay', 'tay trước'], ['nhidau_dai nhidau_ngan canh_tay', 'tay trước'], ['nhidau_dai nhidau_ngan', 'nhị đầu'], ['nguc_giua nguc_tren nguc_duoi', 'ngực'], ['nguc_giua nguc_duoi', 'ngực giữa, ngực dưới'], ['khep_dai khep_ngan khep_lon luoc thon', 'nhóm khép háng'], ['xo tron_lon', 'xô, tròn lớn'], ['mong_nho mong_be', 'mông nhỡ, mông bé']].map(g => [g[0].split(' '), g[1]]);
  const goc = m => m.replace(/[<>]$/, ''), ten = m => GA3D.coten(m).replace(' (brachialis)', '');
  const gop = L => { const s = new Set(L.map(goc)), R = []; for (const [k, t] of GOM) if (k.every(m => s.has(m))) { R.push(t); k.forEach(m => s.delete(m)) } return Cap([...R, ...[...s].map(ten)].join(', ')) };
  // cơ chính, cơ phụ: giữ tên chi tiết, gộp các đầu của cùng một cơ
  const chitiet = L => { const G = new Map(); for (const m of L) { const [t, d] = ten(m).split(', '); if (!G.has(t)) G.set(t, new Set()); if (d) G.get(t).add(d) } return Cap([...G].map(([t, d]) => t + (d.size ? ` (${[...d].join(', ')})` : '')).join(', ')) };
  const chia = X => { const c = Object.entries(X.co || {}), g = X.kieu === 'gian'; return g ? { gian: c.map(x => x[0]) } : { chinh: c.filter(x => x[1] >= .75).map(x => x[0]), phu: c.filter(x => x[1] < .75).map(x => x[0]), on: X.on || [], doi: X.doi || [] } };

  const hang = X => {
    const R = chia(X), nut = !!X.on, sau = Object.keys(X.co || {}).some(m => GA3D.cosau(m));
    return Object.keys(R).filter(k => R[k].length).map(k => { const t = `<i class="${k}"></i><span><b>${VT[k]}:</b> ${k === 'on' || k === 'doi' ? gop(R[k]) : chitiet(R[k])}</span>`; return nut ? `<button class="cx" data-vt="${k}" aria-pressed="false">${t}</button>` : `<p class="cx">${t}</p>` }).join('')
      + (sau ? `<p class="cx gachd"><i class="${X.kieu === 'gian' ? 'gian' : 'chinh'} gach"></i><span>Gạch chéo: cơ nằm sâu, dưới lớp cơ ngoài.</span></p>` : '') + (nut ? '<p class="note mach">Chạm một dòng để chỉ tô nhóm đó. Chạm vào cơ trên hình để xem tên.</p>' : '');
  };

  // Đường cong độ nặng: từ lúc bắt đầu dùng sức tới hết đường đi
  const nang = (X, a) => {
    const q = a.nang(); if (!q) return ''; const v = q.v, n = v.length - 1, D = v.map((y, i) => `${(i / n * 100).toFixed(1)} ${(38 - y * 33).toFixed(1)}`).join('L'), dx = q.t * 100, [d0, d1] = X.nang[3] || ['Bắt đầu dùng sức', 'Hết đường đi'];
    return `<div class="nangb"><h3>Nặng nhất ở đâu</h3><p>${X.nang[2]}</p><div class="nangd"><svg viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="Đường cong độ nặng dọc đường đi. ${esc0(X.nang[2])}"><path class="v" d="M0 40L${D}L100 40Z"/><path class="n" d="M${D}"/></svg>${q.deu ? '' : `<i style="left:${dx}%;top:${(38 - 33) / 40 * 100}%"></i>`}<b style="left:0;top:${(38 - v[0] * 33) / 40 * 100}%"></b></div><p class="nangt"><span>${d0}</span><span>${d1}</span></p></div>`;
  };
  const esc0 = s => s.replace(/"/g, '&quot;');
  const chamnang = (Z, a, t) => { const b = Z.querySelector('.nangd b'); if (!b) return; const q = Z.nangq ||= a.nang(); if (!q) return; const i = t * (q.v.length - 1), k = Math.min(q.v.length - 2, Math.floor(i)), y = q.v[k] + (q.v[k + 1] - q.v[k]) * (i - k); b.style.left = t * 100 + '%'; b.style.top = (38 - y * 33) / 40 * 100 + '%' };

  // Chạm vào cơ trên hình
  const cham = (b, X) => (m, x, y, v) => {
    const kh = b.querySelector('.khung'); let e = kh.querySelector('.tenco'); if (!e) { e = document.createElement('div'); e.className = 'tenco'; e.setAttribute('role', 'status'); kh.append(e) }
    clearTimeout(b.tt); if (!m) { e.hidden = true; return } e.innerHTML = `<b>${Cap(ten(m[0]))}</b><span>${v ? `<i class="${v}"></i>${VT[v]}` : 'Không phải cơ của bài này'}</span>`; e.hidden = false;
    const w = kh.clientWidth, r = e.offsetWidth / 2 + 8; e.style.left = Math.min(w - r, Math.max(r, x)) + 'px'; e.classList.toggle('duoi', y < e.offsetHeight + 26); e.style.top = y + 'px'; b.tt = setTimeout(() => { e.hidden = true }, 3500);
  };

  // ---- Nghe cách làm: giọng có sẵn của máy đọc từng bước, chữ chạy dưới khung. Tới lỗi sai thì hình cũng làm sai cho xem. Máy không có giọng tiếng Việt thì chỉ chạy chữ
  let D = null;
  const docro = t => t.replace(/<[^>]+>/g, '').replace(/(\d)\s*[–-]\s*(\d)/g, '$1 đến $2').replace(/°/g, ' độ').replace(/(\d)\s?kg\b/g, '$1 ki lô').replace(/\bRDL\b/g, 'a đi eo').replace(/\bset\b/g, 'hiệp').replace(/\bsquat\b/gi, 'sờ quát').replace(/\bplank\b/gi, 'pờ lanh').replace(/\bsmith\b/gi, 'xờ mít').replace(/\breps?\b/g, 'lần').replace(/\bcm\b/g, 'xăng ti mét');
  const dung = () => { if (!D) return; const o = D; D = null; clearTimeout(o.t); try { speechSynthesis.cancel() } catch {} o.nut.setAttribute('aria-pressed', false); o.nut.setAttribute('aria-label', 'Nghe đọc cách làm'); o.p.hidden = true; if (o.sai) o.Z.querySelector('.chon [data-loi="-1"]')?.click() };
  const doc = (b, Z) => {
    const nut = b.querySelector('.loa'), cu = D?.nut; dung(); if (cu === nut) return; const k = b.dataset.k, e = EX[k] || EX['a_' + k], X = DT3D[k]; if (!e) return;
    const B = [[e.n + '. Cơ chính: ' + chitiet(chia(X).chinh || []).toLowerCase() + '.'], ...e.s.map((t, i) => [`Bước ${i + 1}. ${t}`]), ...(X.nang ? [[X.nang[2]]] : []), ...(X.loi || []).map((l, i) => [`Lỗi hay gặp: ${l.t}. ${l.s}`, i]), ['Lưu ý. ' + e.t]];
    const me = D = { nut, Z, p: b.querySelector('.phude'), sai: 0 }; nut.setAttribute('aria-pressed', true); nut.setAttribute('aria-label', 'Dừng đọc'); if (!calm && !b.api.dang()) { b.api.chay(true); b.ve?.() }
    const buoc = i => {
      if (D !== me) return; if (i >= B.length || !nut.isConnected) return dung(); const [t, l] = B[i];
      if (l !== undefined) { me.sai = 1; Z.querySelector(`.chon [data-loi="${l}"]`)?.click(); me.p.hidden = true } else { if (me.sai) { me.sai = 0; Z.querySelector('.chon [data-loi="-1"]')?.click() } me.p.textContent = t; me.p.hidden = false }
      let xong = 0; const toi = () => { if (!xong) { xong = 1; me.t = setTimeout(() => buoc(i + 1), 380) } }, cho = () => { me.t = setTimeout(toi, 900 + t.length * 62) };
      try { const s = window.speechSynthesis, v = s.getVoices(), vi = v.find(x => /^vi/i.test(x.lang)); if (v.length && !vi) return cho(); const u = new SpeechSynthesisUtterance(docro(t)); u.lang = 'vi-VN'; if (vi) u.voice = vi; let noi = 0; u.onstart = () => { noi = 1 }; u.onend = toi; u.onerror = () => { if (D === me && !noi) cho(); else toi() }; me.u = u; s.speak(u);
        // có máy nhận lệnh đọc rồi im: chờ 4 giây không thấy tiếng thì chạy chữ
        setTimeout(() => { if (D === me && !noi && !xong && !s.speaking) cho() }, 4e3) } catch { cho() }
    }; buoc(0);
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) dung() });
  return { hang, nang, chamnang, cham, doc, dung };
};
