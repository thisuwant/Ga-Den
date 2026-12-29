// Bản cài từ Safari: chạy không cần mạng và giữ màn hình sáng trong lúc nghỉ
if ('serviceWorker' in navigator) {
  const cu = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r => document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') r.update().catch(() => {}); })).catch(e => console.warn('Chưa lưu được để dùng không mạng', e));
  // Bản mới đã tải xong: mời đổi, không tự tải lại giữa buổi tập
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!cu || document.querySelector('.capnhat')) return;
    const d = document.createElement('div'); d.className = 'caidat capnhat';
    d.innerHTML = '<p><b>Có bản Gà Đen mới.</b> Dữ liệu của bạn vẫn giữ nguyên.</p><button type="button">Cập nhật</button>';
    d.querySelector('button').onclick = () => location.reload(); document.body.prepend(d);
  });
}
let khoa = null, can = false, hen;
const giu = async () => { try { if (can && !khoa && document.visibilityState === 'visible') { khoa = await navigator.wakeLock.request('screen'); khoa.addEventListener('release', () => khoa = null); if (!can) khoa?.release(); } } catch {} };
document.addEventListener('visibilitychange', giu);
window.NGHI = giay => { can = giay > 0; clearTimeout(hen); if (can) { giu(); hen = setTimeout(() => window.NGHI(0), (giay + 60) * 1000); } else khoa?.release(); };
addEventListener('DOMContentLoaded', () => {
  const app = navigator.standalone || matchMedia('(display-mode: standalone)').matches, ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  let an; try { an = localStorage.getItem('gym60-caidat'); } catch {}
  if (app || !ios || an) return;
  const d = document.createElement('div'); d.className = 'caidat';
  d.innerHTML = '<p><b>Cài thành app:</b> mở trang này bằng Safari, bấm nút Chia sẻ, chọn "Thêm vào MH chính". Cài xong hãy điền hồ sơ trong app, vì app và Safari lưu riêng.</p><button type="button">Đã hiểu</button>';
  d.querySelector('button').onclick = () => { d.remove(); try { localStorage.setItem('gym60-caidat', '1'); } catch {} };
  document.body.prepend(d);
});
