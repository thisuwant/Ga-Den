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
const luc = new Intl.DateTimeFormat('vi-VN', {timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false}).formatToParts(new Date()).reduce((o, p) => ({...o, [p.type]: p.value}), {});
const ban = `${luc.day}/${luc.month}/${luc.year}, ${luc.hour}:${luc.minute}`;
h = h.replace('<script src="native.js"></script>', `<script>window.BAN='${ban}'</script><script src="pwa.js"></script>`);
sub('</head>', `<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Gà Đen"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#0f3f7d"></head>`);
fs.writeFileSync('docs/index.html', h);
fs.copyFileSync('src/pwa.js', 'docs/pwa.js');
const files = fs.readdirSync('docs', {recursive: true}).map(f => String(f).replaceAll('\\', '/')).filter(f => fs.statSync('docs/' + f).isFile() && f !== '.nojekyll').sort();
const bam = f => crypto.createHash('sha256').update(fs.readFileSync('docs/' + f)).digest('hex').slice(0, 10), F = Object.fromEntries([['./', bam('index.html')], ...files.map(f => [f, bam(f)])]);
// Lõi: đủ để mở app và ghi tạ. Bản mới chỉ cần tải phần này là thay được ngay
const loi = files.filter(f => /^(index\.html|app\.css|(data|plan|stills|alt|ta|dongho|sodo|giang|the-thao|kienthuc|app|pwa)\.js|logo\.webp|manifest\.webmanifest|fonts\/be-vietnam-pro-.*|fonts\/archivo-vietnamese.*)$/.test(f)).concat('./');
for (const [, f] of h.matchAll(/<script src="([^"]+)"/g)) if (!loi.includes(f)) throw new Error('Thiếu trong phần lõi: ' + f);
const ver = crypto.createHash('sha256').update(JSON.stringify(F)).digest('hex').slice(0, 12), dien = {__V__: 'gym60-' + ver, __F__: JSON.stringify(F), __LOI__: JSON.stringify(loi)};
fs.writeFileSync('docs/sw.js', fs.readFileSync('src/sw.js', 'utf8').replace(/__(V|F|LOI)__/g, m => dien[m]));
console.log('Đã tạo docs/ gồm', files.length + 1, 'file, bản', ban, 'gym60-' + ver, 'phần lõi', Math.round(loi.reduce((t, f) => t + (f === './' ? 0 : fs.statSync('docs/' + f).size), 0) / 1024), 'KB');
