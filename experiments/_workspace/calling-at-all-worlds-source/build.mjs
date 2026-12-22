import { build, context } from 'esbuild';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
const dev = process.argv.includes('--dev'), out = '../../calling-at-all-worlds';
const opts = { entryPoints: ['src/main.js'], bundle: true, format: 'iife', target: ['es2021'], outfile: `${out}/assets/journey.js`, minify: !dev, legalComments: 'none', logLevel: 'info', define: { __DEV__: String(dev) } };
const licence = (await readFile('node_modules/three/LICENSE', 'utf8')).trim(); opts.banner = { js: `/*! Calling at All Worlds. This file includes three.js, which is used under the following licence.\n\n${licence}\n*/` };
await mkdir(`${out}/assets`, { recursive: true });
await copyFile('src/index.html', `${out}/index.html`);
if (process.argv.includes('--watch')) { const c = await context(opts); await c.watch(); } else await build(opts);
