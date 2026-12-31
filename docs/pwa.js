// Bản chạy trên trình duyệt: tự lên bản mới, dùng được khi mất mạng, giữ màn hình sáng trong lúc nghỉ
(() => {
  const $ = i => document.getElementById(i), nho = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v) } catch { return null } };
  const SW = navigator.serviceWorker, LUC = window.BAN || '', app = navigator.standalone || matchMedia('(display-mode: standalone)').matches, ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  let reg = null, cu = !!SW?.controller, moi = false, lan = 0, cham = 0, tt = 'kiem', kho = null, sua = false;

  // ---- Mục Phiên bản trong Hồ sơ
  const TT = { kiem: 'Đang kiểm tra bản mới…', nhat: 'Đang dùng bản mới nhất.', tai: 'Có bản mới, đang tải…', san: 'Bản mới đã sẵn sàng.', mang: 'Không có mạng nên chưa kiểm tra được. App vẫn dùng bình thường.', hong: 'Tải bản mới chưa xong, app sẽ tự thử lại.', khong: 'Trình duyệt này không lưu được app để dùng khi mất mạng.' };
  const ve = () => { const h = $('banapp'); if (!h) return; h.hidden = false;
    h.innerHTML = `<h2>Phiên bản</h2><p style="margin-top:8px"><b>Bản ${LUC}.</b> ${TT[tt]}</p><p class="note">${kho ? kho[0] >= kho[1] ? 'Đã lưu đủ, mất mạng vẫn dùng được mọi thứ.' : `Đã lưu ${kho[0]}/${kho[1]} tệp để dùng khi mất mạng.` : ''}</p><div class="row2">${tt === 'san' ? '<button class="act main" data-ba="doi">Cập nhật ngay</button>' : '<button class="act" data-ba="kiem">Kiểm tra bản mới</button>'}<button class="act" data-ba="gui">Gửi app cho bạn bè</button><button class="act" data-ba="sach">Tải lại app từ đầu</button></div><p class="note" style="margin-top:10px">Tải lại từ đầu không xoá hồ sơ và nhật ký tạ.</p>` };
  const dat = x => { tt = x; ve() };

  // ---- Đổi bản: đang rảnh thì tự đổi, đang tập hoặc đang nhập thì chỉ báo
  const ranh = () => !sua && !document.querySelector('#tap:not([hidden]),#theo:not([hidden]),dialog[open]');
  const doi = () => { nho('gym60-vualen', '1'); location.reload() };
  const bao = () => { if ($('capnhat')) return; const d = document.createElement('div'); d.id = 'capnhat'; d.setAttribute('role', 'status'); d.innerHTML = '<span><b>Có bản mới.</b> Hồ sơ và nhật ký giữ nguyên.</span><button type="button">Cập nhật</button>'; d.querySelector('button').onclick = doi; document.body.append(d) };
  const xong = () => { moi = true; dat('san'); if (document.hidden || ranh() && (performance.now() < 25000 || Date.now() - cham > 45000)) doi(); else bao() };
  const kiem = async tay => {
    if (!reg || !tay && Date.now() - lan < 30000) return; lan = Date.now(); if (moi) return dat('san'); dat('kiem');
    try { await reg.update() } catch { return dat(navigator.onLine ? 'hong' : 'mang') }
    const w = reg.installing || reg.waiting; if (!w) return dat(moi ? 'san' : 'nhat');
    dat('tai'); w.addEventListener('statechange', () => { if (w.state === 'redundant' && !moi) { dat('hong'); setTimeout(() => kiem(1), 20000) } });
  };
  const gui = async () => { const url = location.origin + location.pathname; try { if (navigator.share) await navigator.share({ title: 'Gà Đen', url }); else { await navigator.clipboard.writeText(url); alert('Đã sao chép đường dẫn: ' + url) } } catch {} };
  const sach = async () => { try { for (const r of await SW.getRegistrations()) await r.unregister(); for (const k of await caches.keys()) if (k.startsWith('gym60-') && k !== 'gym60-dulieu') await caches.delete(k) } catch {} doi() };
  if (SW) {
    SW.addEventListener('controllerchange', () => { SW.controller?.postMessage({ chao: 1 }); if (!cu) { cu = true; dat('nhat'); return } xong() });
    SW.addEventListener('message', e => { if (e.data?.kho) { kho = e.data.kho; ve() } });
    SW.controller?.postMessage({ chao: 1 });
    SW.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; if (cu) kiem(1); else dat('nhat') }).catch(() => dat('khong'));
    // Tải phần còn lại để dùng khi mất mạng, chờ app mở xong mới tải
    SW.ready.then(() => { SW.controller?.postMessage({ dem: 1 }); setTimeout(() => SW.controller?.postMessage({ tai: 1 }), 5000) });
    addEventListener('online', () => { kiem(1); SW.controller?.postMessage({ tai: 1 }) });
    addEventListener('pageshow', e => { if (e.persisted) kiem() });
    setInterval(() => { if (!document.hidden) kiem() }, 15 * 60e3);
  } else tt = 'khong';
  for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => { cham = Date.now() }, true);
  addEventListener('input', e => { if (e.target.closest?.('#fm')) sua = true }, true); addEventListener('submit', () => { sua = false }, true);
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-ba]'); if (b) ({ doi, sach, gui, kiem: () => kiem(1) })[b.dataset.ba]() });

  // ---- Giữ màn hình sáng trong lúc nghỉ
  let khoa = null, can = false, hen;
  const giu = async () => { try { if (can && !khoa && document.visibilityState === 'visible') { khoa = await navigator.wakeLock.request('screen'); khoa.addEventListener('release', () => khoa = null); if (!can) khoa?.release() } } catch {} };
  document.addEventListener('visibilitychange', () => { giu(); if (document.hidden) { if (moi && ranh()) doi() } else kiem() });
  window.NGHI = giay => { can = giay > 0; clearTimeout(hen); if (can) { giu(); hen = setTimeout(() => window.NGHI(0), (giay + 60) * 1000) } else khoa?.release() };

  addEventListener('DOMContentLoaded', () => {
    ve();
    if (nho('gym60-vualen')) { try { sessionStorage.removeItem('gym60-vualen') } catch {} const t = document.createElement('div'); t.id = 'vualen'; t.setAttribute('role', 'status'); t.textContent = 'Đang dùng bản mới ' + LUC; document.body.append(t); setTimeout(() => t.remove(), 4500) }
  });
  window.GAAPP = { app, ios };
})();
