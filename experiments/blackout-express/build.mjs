import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const dev = process.argv.includes('dev');
const output = dev ? '.work' : 'assets';
mkdirSync(output, {recursive: true});
await build({
  entryPoints: ['src/journey.js'],
  outfile: output + '/express.js',
  bundle: true,
  format: 'iife',
  minify: !dev,
  define: { DEVELOPMENT: String(dev) },
  legalComments: 'none',
  target: 'es2020',
  banner: { js: '/* Blackout Express | Includes Three.js, Copyright 2010-2025 three.js authors. MIT license in three-license.txt */' }
});
if (dev) {
  const html=readFileSync('index.html','utf8').replaceAll('./assets/', '../assets/').replace('../assets/express.js','./express.js').replace('./preview.jpg','../preview.jpg');
  writeFileSync('.work/index.html', html);
} else {
  copyFileSync('node_modules/three/LICENSE', 'assets/three-license.txt');
}
