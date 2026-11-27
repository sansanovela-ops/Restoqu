// Build: bundel klien menjadi assets/app.js (IIFE) + assets/app.css + assets/printer.js (untuk halaman PHP). Hasil build ikut di-zip; Node hanya perlu saat mengubah src/.
import { build } from 'esbuild';
import fs from 'node:fs';

fs.mkdirSync('assets', { recursive: true });
const watch = process.argv.includes('--watch');
const common = { bundle: true, minify: !watch, logLevel: 'info', legalComments: 'none' };

await build({ ...common, entryPoints: ['src/client/main.js'], outfile: 'assets/app.js', format: 'iife', target: ['es2020', 'chrome90', 'safari14'] });
await build({ ...common, entryPoints: ['src/printer/global.js'], outfile: 'assets/printer.js', format: 'iife', target: ['es2020', 'chrome90', 'safari14'] });
await build({ ...common, entryPoints: ['src/map/global.js'], outfile: 'assets/peta.js', format: 'iife', target: ['es2020', 'chrome90', 'safari14'] });
await build({ ...common, entryPoints: ['src/map/peta.css'], outfile: 'assets/peta.css', target: ['chrome90', 'safari14'], loader: { '.png': 'dataurl', '.svg': 'dataurl' } });
await build({ ...common, entryPoints: ['src/client/styles.css'], outfile: 'assets/app.css', target: ['chrome90', 'safari14'] });
fs.copyFileSync('node_modules/flowbite/dist/flowbite.min.js', 'assets/flowbite.min.js'); // komponen UI (drawer, dropdown, modal) untuk halaman PHP
console.log('Build selesai → assets/');
