// Chọn tạ và rep cho từng set từ nhật ký. Cách làm: tăng dần hai bậc, đủ rep mới lên tạ, chưa đủ thì thêm rep.
// Mỗi set trong nhật ký là [kg, rep, cảm giác], cảm giác: 1 còn dễ, 2 vừa sức, 3 đuối
const MUCTA = (() => {
  const TRO = 'a_assisted-pull-ups'; // máy đỡ bớt: số kg càng nhỏ càng khó
  // Bài dùng thanh đòn 20 kg, tính được số đĩa mỗi bên
  const DON20 = ['flat', 'rdl', 'a_incline-bench-press', 'a_close-grip-bench-press', 'a_hip-thrust'], MOTQUA = ['a_db-goblet-squat', 'a_single-arm-db-row', 'a_suitcase-carry'];
  const s1 = n => String(Math.round(n * 100) / 100).replace('.', ','), co = s => s.filter(y => y && y[1] > 0), kep = (x, a, b) => Math.max(a, Math.min(b, x));
  const e1 = (kg, r) => kg * (1 + Math.min(r, 15) / 30), doan = (e, kg) => Math.floor(30 * (e / kg - 1) + .001);
  const ngay = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  // Nấc tạ nhỏ nhất: học từ chính các mức tạ đã ghi, chưa có thì lấy mức thường gặp
  function buoc(c, L, eq) {
    const k = [...new Set((L || []).slice(-30).flatMap(x => co(x.s).map(y => y[0] || 0)))].filter(Boolean).sort((a, b) => a - b), d = k.slice(1).map((x, i) => Math.round((x - k[i]) * 100) / 100).filter(x => x >= 1);
    if (d.length) return Math.min(...d); const z = k.at(-1);
    return eq === 'may' ? 5 : eq === 'don' && z && z % 2.5 ? (z % 2 ? 1 : 2) : 2.5;
  }
  function goiy({ c, r, n, L, nay, nhe, eq, giay }) {
    const q = r.match(/\d+/g).map(Number), lo = q[0], hi = q.at(-1), cu = (L || []).filter(x => x.d < nay && co(x.s).length), l = cu.at(-1), H = (L || []).find(x => x.d === nay)?.s || [], b = buoc(c, L, eq), dau = c === TRO ? -1 : 1, dv = giay ? 'giây' : 'rep';
    const lui = (k, p) => Math.max(b, k - dau * Math.max(1, Math.round(k * p / b)) * b);
    let kieu = 'dau', ly, ds = Array.from({ length: n }, () => [null, null]);
    if (!l) ds = ds.map(() => [null, giay || eq === 'khong' || eq === 'xa' ? lo : hi]);
    if (!l) ly = giay ? c === 'a_suitcase-carry' ? 'Lần đầu: đi tới khi người bắt đầu nghiêng, ghi lại số giây.' : `Lần đầu: giữ tới khi lưng bắt đầu võng, ghi lại số giây.` : eq === 'khong' || eq === 'xa' ? `Lần đầu: làm tới khi còn dư 2 cái, ghi lại số rep.` : `Lần đầu: chọn mức làm được ${hi} rep mà còn dư 2–3 cái.`;
    else {
      // Mức làm việc: tạ nặng nhất mà vẫn đủ rep, để ai tăng dần trong buổi không bị kéo về set đầu
      const mucta = v => { const k = v.filter(y => y[0] > 0 && y[1] >= lo).map(y => y[0]); return k.length ? dau < 0 ? Math.min(...k) : Math.max(...k) : v[0][0] || 0 };
      const diem = v => v.reduce((a, y) => a + (dau < 0 ? 9 + y[1] / 30 - (y[0] || 0) / 100 : y[0] > 0 ? y[0] * (1 + y[1] / 30) : y[1]), 0) / v.length;
      const v0 = co(l.s), coKg = v0.some(y => y[0] > 0), k0 = coKg ? mucta(v0) : 0, v1 = coKg ? v0.filter(y => (y[0] || 0) === k0) : v0, v = v1.length ? v1 : v0, tu = i => v[Math.min(i, v.length - 1)];
      const d = ngay(l.d, nay), het = v.every(y => y[1] >= hi) && v.length >= Math.min(2, n), duoi = v.filter(y => y[2] === 3).length > v.length / 2, de = v.every(y => y[2] === 1);
      const dat = (f, g) => ds = ds.map((_, i) => { const x = tu(i)[1], k2 = coKg ? f(k0) : null; return [k2, Math.round(kep(g(x, k0, k2), 1, 200))] });
      // Vừa lên tạ, hoặc đang nhích dần: hụt vài rep là bình thường, chưa lùi. Ba buổi cùng tạ mà không nhích mới là đứng
      const T = cu.slice(-3).map(x => co(x.s)), K = T.map(mucta), E = T.map(diem), dangLen = T.length > 1 && (dau * (K.at(-1) - K.at(-2)) > 0 || K.at(-1) === K.at(-2) && E.at(-1) > E.at(-2) * 1.003), ket = T.length === 3 && T.every(t => (t[0][0] || 0) === K[2]) && K[0] === K[1] && K[1] === K[2] && E[1] <= E[0] * 1.003 && E[2] <= E[0] * 1.003, tho = b > k0 * .2;
      if (nhe) { kieu = 'nhe'; dat(k => k, x => Math.max(lo, Math.min(x, hi) - 2)); ly = coKg ? 'Tuần tập nhẹ: giữ tạ, dừng khi còn dư 3 cái.' : 'Tuần tập nhẹ: dừng khi còn dư 3 cái.' }
      else if (giay) { const nang = het && coKg; kieu = het ? 'tang' : 'giu'; dat(k => nang ? k + b : k, x => nang ? lo : het ? x + 5 : Math.min(hi, x + 5)); ly = nang ? 'Lần trước đủ giây: cầm nặng hơn một nấc.' : het ? 'Lần trước giữ đủ giây: thêm 5 giây, hoặc chọn bài khó hơn.' : 'Cố giữ thêm 5 giây so với lần trước.' }
      else if (d > 13) { kieu = 'nghi'; const p = d > 28 ? .2 : .1; dat(k => tho ? k : lui(k, p), x => coKg && !tho ? kep(x, lo, hi) : Math.max(lo, Math.min(x, hi) * (1 - p))); ly = `Nghỉ ${d} ngày rồi: bắt đầu lại nhẹ hơn, vài buổi là lên lại mức cũ.` }
      else if (!coKg) { kieu = het ? 'tang' : 'giu'; dat(() => null, x => het ? x + 1 : Math.min(hi, x + 1)); ly = het ? 'Đủ rep rồi: làm chậm hơn, cầm thêm tạ, hoặc đổi bài khó hơn.' : v[0][1] < lo ? `Cố làm đủ ${lo} rep mỗi set.` : 'Cố thêm 1 rep so với lần trước.' }
      else if (het || de && v.every(y => y[1] >= (lo + hi) / 2)) {
        // Lên một nấc mà rep tụt quá xa thì giữ tạ, làm thêm rep trước đã. Hay gặp ở tạ đơn và bài tay, vai
        const len = k => Math.max(dau < 0 ? b : 0, k + dau * b), can = dau < 0 ? hi : Math.min(hi + 8, Math.ceil(30 * (len(k0) / k0 * (1 + (lo - 2) / 30) - 1) - .001)), nhieu = Math.round(b / k0 * 100);
        if (duoi) { kieu = 'giu'; dat(k => k, x => Math.min(x, hi)); ly = 'Lần trước đủ rep nhưng đuối: giữ tạ thêm một buổi.' }
        else if (dau > 0 && can > hi && !v.every(y => y[1] >= can)) { kieu = 'rep'; dat(k => k, x => Math.min(can, x + 1)); ly = `Nấc sau nặng hơn ${nhieu}%: giữ ${s1(k0)} kg, làm tới ${can} rep rồi hãy lên.` }
        else if (dau < 0 && k0 <= b) { kieu = 'tang'; dat(k => k, x => x + 1); ly = 'Gần như tự hít được rồi: thử Hít xà không trợ lực.' }
        else { kieu = 'tang'; dat(len, (x, k, k2) => dau < 0 ? lo : kep(doan(e1(k, x), k2), lo - 2, hi)); ly = dau < 0 ? `Lần trước đủ rep: giảm trợ lực còn ${s1(ds[0][0])} kg.` : `Lần trước ${de && !het ? 'còn dễ' : 'đủ rep'}: hôm nay lên ${s1(ds[0][0])} kg${dau > 0 && ds[0][1] < lo ? `, được ${ds[0][1]} rep là ổn` : ''}.` }
      }
      else if (!dangLen && (v[0][1] < lo || v.filter(y => y[1] < lo).length > v.length / 2)) { kieu = 'giam'; dat(k => lui(k, .075), x => Math.round((lo + hi) / 2)); ly = dau < 0 ? `Lần trước hụt rep: tăng trợ lực lên ${s1(ds[0][0])} kg.` : `Lần trước hụt rep: xuống ${s1(ds[0][0])} kg cho đủ ${lo} rep.` }
      else if (ket && tho) { kieu = 'dung'; dat(k => k, x => Math.max(lo, x - 1)); ly = '3 buổi chưa nhích: giữ tạ, hạ xuống thật chậm trong 4 giây.' }
      else if (ket) { kieu = 'dung'; dat(k => lui(k, .1), () => hi); ly = `3 buổi chưa nhích: hôm nay ${s1(ds[0][0])} kg, làm chậm và đủ biên độ, rồi tăng lại.` }
      else { kieu = 'giu'; dat(k => k, x => Math.min(hi, x + 1)); ly = `Giữ ${s1(k0)} kg, cố thêm 1 rep ở set nào còn sức.` }
    }
    // Chỉnh ngay trong buổi theo set vừa làm
    const lydo = Array(n).fill(ly); let theo = false;
    for (let i = 1; i < n; i++) {
      const a = H[i - 1], p = ds[i], tr = ds[i - 1]; if (!a || !(a[1] > 0)) { if (theo) { ds[i] = [tr[0], Math.min(p[1] ?? tr[1], tr[1])]; lydo[i] = lydo[i - 1] } continue }
      theo = true; const [k, x, f] = a; if (giay) { if (!l) ds[i] = [null, x]; continue }
      if (!(k > 0)) { ds[i] = [null, !l ? Math.max(1, f === 1 ? x + 1 : x - 1) : f === 3 ? Math.min(p[1], x) : p[1]]; continue }
      if (nhe) { ds[i] = [k, Math.max(lo, x)]; continue } if (kieu === 'dung' && x >= lo) { ds[i] = [k, Math.min(hi, x)]; continue }
      if (x < lo - (l && dau > 0 && k > Math.max(...co(l.s).map(y => y[0] || 0)) ? 2 : 0) || f === 3 && x <= lo) { const m = lui(k, .06), y = dau < 0 ? lo : kep(doan(e1(k, x), m) - 1, lo, hi); ds[i] = [m, y]; lydo[i] = dau < 0 ? `Set trước nặng quá: tăng trợ lực lên ${s1(m)} kg.` : m < k ? `Set trước nặng quá: xuống ${s1(m)} kg.` : 'Set trước nặng quá: nghỉ thêm 1 phút rồi hãy vào.' }
      else if (f === 3) { ds[i] = [k, Math.max(lo, x - 1)]; lydo[i] = 'Set trước đuối: nghỉ thêm 1 phút, giữ tạ, dừng sớm 1 rep.' }
      else if (f === 1 && x >= (lo + hi) / 2 || x >= hi + 3) { const m = Math.max(b, k + dau * b), y = dau < 0 ? lo : doan(e1(k, x + (f === 1 ? 3 : 0)), m) - 1; if (dau > 0 && y < lo) { ds[i] = [k, Math.min(hi + 8, x + 1)]; lydo[i] = `Set trước còn dễ: giữ ${s1(k)} kg, làm thêm rep.` } else { ds[i] = [m, kep(y, lo, hi)]; lydo[i] = dau < 0 ? `Set trước còn dễ: giảm trợ lực còn ${s1(m)} kg.` : `Set trước còn dễ: lên ${s1(m)} kg.` } }
      else if (f === 1) { ds[i] = [k, Math.min(hi, x + 2)]; lydo[i] = `Set trước còn dễ: giữ ${s1(k)} kg, làm thêm ${Math.min(hi, x + 2) - x} rep.` }
      else ds[i] = [k, !l ? kep(x, Math.min(lo, x), hi) : k === p[0] ? Math.max(Math.min(lo, x), Math.min(p[1], x + 1)) : kep(x, Math.min(lo, x), Math.max(hi, x))];
    }
    return { ds, lydo, kieu, buoc: b, lo, hi, dv };
  }
  // Kỷ lục: khoẻ hơn mọi buổi trước, tính gộp cả tạ và rep. Cần ít nhất hai buổi trước đó để so
  function kyluc(c, L, nay, y) {
    if (c === TRO || !(y?.[1] > 0)) return false; const cu = (L || []).filter(x => x.d < nay && co(x.s).length); if (cu.length < 2) return false;
    const S = cu.flatMap(x => co(x.s)); return y[0] > 0 ? e1(y[0], y[1]) > Math.max(0, ...S.map(z => e1(z[0] || 0, z[1]))) * 1.004 : !S.some(z => z[0] > 0) && y[1] > Math.max(...S.map(z => z[1]));
  }
  // Đĩa mỗi bên cho thanh đòn 20 kg
  function dia(c, kg) {
    if (!DON20.includes(c) || !(kg > 0)) return ''; let m = Math.round((kg - 20) / 2 * 100) / 100; if (m < 0) return ''; if (!m) return 'Chỉ thanh đòn, không lắp đĩa.';
    const g = m, o = []; for (const d of [20, 15, 10, 5, 2.5, 1.25]) while (m >= d - .001) { o.push(s1(d)); m = Math.round((m - d) * 100) / 100 } return m ? `Mỗi bên ${s1(g)} kg.` : `Mỗi bên lắp ${o.join(' + ')}.`;
  }
  // Tạ cho set làm nóng: [tỉ lệ, rep] của tạ chính
  function lamnong(c, eq, kg, [p, r], b = 2.5) {
    const th = DON20.includes(c); if (!p) return [eq === 'thanh' ? 'Thanh không tạ' : 'Mức nhẹ nhất', r]; if (!(kg > 0)) return [Math.round(p * 100) + '% tạ chính', r];
    const k = Math.max(th ? 20 : b, Math.round(kg * p / b) * b); return [th && k <= 20 ? 'Thanh không tạ' : s1(k) + ' kg', r];
  }
  const donvi = (c, eq) => eq === 'don' ? MOTQUA.includes(c) ? 'kg' : 'kg mỗi tay' : DON20.includes(c) ? 'kg cả thanh' : c === TRO ? 'kg trợ lực' : 'kg';
  return { goiy, buoc, kyluc, dia, lamnong, donvi, e1, co };
})();
if (typeof module !== 'undefined') module.exports = MUCTA;
