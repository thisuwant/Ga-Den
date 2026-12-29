// Lấy trang web trong web/ và tạo bản chạy không cần mạng trong www/
import fs from 'node:fs';
import {build} from 'esbuild';
fs.rmSync('www', {recursive: true, force: true});
fs.cpSync('web', 'www', {recursive: true});
fs.mkdirSync('www/fonts');
const dir = 'node_modules/@fontsource/be-vietnam-pro/files/';
let css = '';
for (const w of [400, 600, 700]) for (const s of ['latin', 'vietnamese']) {
  const f = `be-vietnam-pro-${s}-${w}-normal.woff2`;
  fs.copyFileSync(dir + f, 'www/fonts/' + f);
  const range = s === 'vietnamese' ? 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB' : 'U+0000-00FF,U+0131,U+2000-206F,U+2122,U+2212';
  css += `@font-face{font-family:"Be Vietnam Pro";font-weight:${w};src:url(fonts/${f}) format("woff2");unicode-range:${range}}\n`;
}
const ar = 'node_modules/@fontsource-variable/archivo/files/';
for (const s of ['latin', 'vietnamese']) {
  const f = `archivo-${s}-wdth-normal.woff2`; fs.copyFileSync(ar + f, 'www/fonts/' + f);
  css += `@font-face{font-family:"Archivo";font-weight:100 900;font-stretch:62% 125%;src:url(fonts/${f}) format("woff2");unicode-range:${s === 'vietnamese' ? 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB' : 'U+0000-00FF,U+0131,U+2000-206F,U+2122,U+2212'}}\n`;
}
let h = fs.readFileSync('www/index.html', 'utf8');
const sub = (a, b) => { if (!(a instanceof RegExp ? a.test(h) : h.includes(a))) throw new Error('Không thấy: ' + a); h = h.replace(a, () => b); };
sub(/<link href="https:\/\/fonts\.googleapis[^>]*>/, '');
sub('initial-scale=1"', 'initial-scale=1,viewport-fit=cover"');
fs.appendFileSync('www/app.css', css + 'body{-webkit-text-size-adjust:100%}\n');
sub('<script src="data.js">', '<script src="native.js"></script><script src="data.js">');
fs.writeFileSync('www/index.html', h);
await build({entryPoints: ['src/native.js'], bundle: true, minify: true, format: 'iife', outfile: 'www/native.js'});
console.log('Đã tạo www/');

// ---- Bản cài từ Safari, đưa lên GitHub Pages từ thư mục docs/
import crypto from 'node:crypto';
fs.rmSync('docs', {recursive: true, force: true});
fs.cpSync('www', 'docs', {recursive: true});
fs.rmSync('docs/native.js');
fs.writeFileSync('docs/.nojekyll', '');
for (const n of [180, 192, 512]) fs.copyFileSync(`icons/${n}.png`, `docs/icon-${n}.png`);
fs.writeFileSync('docs/manifest.webmanifest', JSON.stringify({name: 'Gà Đen', short_name: 'Gà Đen', lang: 'vi', start_url: './', scope: './', display: 'standalone', background_color: '#0f3f7d', theme_color: '#0f3f7d', icons: [192, 512].map(n => ({src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png'}))}, null, 1));
h = h.replace('<script src="native.js"></script>', '<script src="pwa.js"></script>');
sub('</head>', `<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Gà Đen"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#0f3f7d"><style>.caidat{background:#dff03c;color:#10253a;padding:calc(12px + env(safe-area-inset-top,0px)) 16px 12px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}.caidat p{flex:1 1 240px;font-size:15px}.caidat button{border:2px solid #10253a;background:none;padding:4px 14px}</style></head>`);
fs.writeFileSync('docs/index.html', h);
fs.copyFileSync('src/pwa.js', 'docs/pwa.js');
const files = fs.readdirSync('docs', {recursive: true}).map(f => String(f).replaceAll('\\', '/')).filter(f => fs.statSync('docs/' + f).isFile() && f !== '.nojekyll').sort();
const bam = f => crypto.createHash('sha256').update(fs.readFileSync('docs/' + f)).digest('hex').slice(0, 10), F = Object.fromEntries([['./', bam('index.html')], ...files.map(f => [f, bam(f)])]);
const ver = crypto.createHash('sha256').update(JSON.stringify(F));
fs.writeFileSync('docs/sw.js', `// Tạo tự động. Lưu cả app vào máy; có bản mới thì chỉ tải tệp đã đổi, tải xong mới thay.
const V = 'gym60-${ver.digest('hex').slice(0, 12)}', F = ${JSON.stringify(F)};
// Safari chỉ phát video khi máy chủ trả đúng đoạn được xin (206)
async function cut(q, r) {
  const m = /^bytes=(\\d+)-(\\d*)$/.exec(q.headers.get('range') || '');
  if (!m) return r;
  const b = await r.blob(), a = +m[1], z = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  if (a > z) return new Response(null, {status: 416, headers: {'content-range': 'bytes */' + b.size}});
  return new Response(b.slice(a, z + 1), {status: 206, headers: {'content-type': r.headers.get('content-type') || 'video/mp4', 'accept-ranges': 'bytes', 'content-length': String(z - a + 1), 'content-range': 'bytes ' + a + '-' + z + '/' + b.size}});
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V), ds = Object.keys(F); let cu = null, m = {}, i = 0;
  for (const k of (await caches.keys()).filter(k => k.startsWith('gym60-') && k !== V).reverse()) { const o = await caches.open(k), r = await o.match('__tep'); if (r) { cu = o; m = await r.json(); break } }
  await Promise.all([...Array(6)].map(async () => { while (i < ds.length) { const f = ds[i++], r = m[f] === F[f] ? await cu.match(f) : null; if (r) { await c.put(f, r); continue } const q = await fetch(new Request(f, {cache: 'reload'})); if (!q.ok) throw new Error(f); await c.put(f, q) } }));
  await c.put('__tep', new Response(JSON.stringify(F)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gym60-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, {ignoreSearch: true}).then(r => (r && cut(e.request, r)) || (e.request.mode === 'navigate' ? c.match('./') : null) || fetch(e.request))));
});
`);
console.log('Đã tạo docs/ gồm', files.length + 1, 'file');
