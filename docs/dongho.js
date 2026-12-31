// Tạo file bài tập (.workout) cho app Bài tập có sẵn trên Apple Watch. Cấu trúc file lấy từ chính WorkoutKit của Apple
// Mỗi bước là [tên, số giây]; không có số giây thì là bước mở, tập xong tự bấm sang bước sau
const DONGHO = (() => {
  const G = () => {
    const o = [], so = n => { while (n > 127) { o.push(n % 128 | 128); n = Math.floor(n / 128) } o.push(n) };
    const A = { o, v: (f, n) => (so(f * 8), so(n), A), b: (f, x) => { so(f * 8 + 2); so(x.length); for (const c of x) o.push(c); return A }, s: (f, t) => A.b(f, new TextEncoder().encode(t)), d: (f, n) => { so(f * 8 + 1); const b = new DataView(new ArrayBuffer(8)); b.setFloat64(0, n, true); for (let i = 0; i < 8; i++) o.push(b.getUint8(i)); return A } }; return A;
  };
  const buoc = ([ten, giay]) => { const x = G().b(1, giay ? G().v(1, 1).b(2, G().v(1, 1).d(2, giay).o).o : G().v(1, 4).o); if (ten) x.s(3, ten); return x.o };
  // khối: {n: số lần lặp, b: [[1 tập | 2 nghỉ, tên, số giây], …]}
  const khoi = k => { const x = G(); for (const [loai, ...b] of k.b) x.b(1, G().v(1, loai).b(2, buoc(b)).o); return x.v(2, k.n).o };
  const file = ({ id, ten, loai = 50, noi = 2, dau, khoi: K, cuoi }) => {
    const w = G().v(1, loai).v(2, noi).s(3, ten); if (dau) w.b(4, buoc(dau)); for (const k of K) w.b(5, khoi(k)); if (cuoi) w.b(6, buoc(cuoi));
    return new Uint8Array(G().s(9, id).b(11, w.o).v(1000, 1).v(1002, 5).o);
  };
  return { file };
})();
if (typeof module !== 'undefined') module.exports = DONGHO;
