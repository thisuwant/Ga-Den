// Đóng gói bộ vẽ 3D và tư thế từ src/3d vào web/. Chỉ cần chạy khi sửa src/3d
import fs from 'node:fs';
import {build, transform} from 'esbuild';
await build({entryPoints: ['src/3d/engine/idx.js'], bundle: true, minify: true, format: 'iife', outfile: 'web/mau3d.js', logLevel: 'error'});
let t = '// Tư thế các động tác 3D, tạo từ src/3d/dong-tac\n';
for (const f of ['dt1', 'dt2', 'dt3', 'dt5', 'dt7', 'dt6']) t += (await transform(fs.readFileSync(`src/3d/dong-tac/${f}.js`, 'utf8'), {minify: true, charset: 'utf8'})).code;
fs.writeFileSync('web/dt3d.js', t);
console.log('mau3d.js', fs.statSync('web/mau3d.js').size, 'dt3d.js', t.length);
