import { copyFile, cp, mkdir, readFile, readdir, rm, writeFile, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCatalog, prepareVersionHtml, experimentsPage } from '../lib/catalog.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(root, 'dist');
if (path.dirname(dist) !== root || path.basename(dist) !== 'dist') throw new Error('Invalid output directory');
const catalog = await readCatalog(root);
await rm(dist, {recursive:true,force:true});
const client = path.join(dist,'client');
const server = path.join(dist,'server');
await mkdir(client,{recursive:true});
await mkdir(server,{recursive:true});
await cp(path.join(root,'gallery'),path.join(client,'gallery'),{recursive:true});
await cp(path.join(root,'view'),path.join(client,'view'),{recursive:true});
await cp(path.join(root,'public'),client,{recursive:true});
await copyFile(path.join(root,'index.html'),path.join(client,'index.html'));
await mkdir(path.join(client,'experiments'), {recursive:true});
await writeFile(path.join(client,'experiments','index.html'), experimentsPage(await readFile(path.join(root,'index.html'),'utf8')));
await writeFile(path.join(client,'catalog.json'),JSON.stringify(catalog,null,2));
// Static-asset hosts may serve a file before invoking the Worker.
await writeFile(path.join(client,'_headers'), '/*\n  Access-Control-Allow-Origin: *\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/catalog.json\n  Cache-Control: no-cache\n');
const vendor = path.join(client,'vendor','three-0.165.0');
await mkdir(path.join(vendor,'build'),{recursive:true});
await mkdir(path.join(vendor,'examples','jsm'),{recursive:true});
await copyFile(path.join(root,'node_modules','three','build','three.module.js'),path.join(vendor,'build','three.module.js'));
await copyFile(path.join(root,'node_modules','three','LICENSE'),path.join(vendor,'LICENSE'));
for (const directory of ['postprocessing','shaders']) {
  await cp(path.join(root,'node_modules','three','examples','jsm',directory),path.join(vendor,'examples','jsm',directory),{recursive:true});
}
const staticExtensions = new Set(['.html','.css','.js','.mjs','.json','.png','.jpg','.jpeg','.webp','.avif','.gif','.svg','.ico','.woff','.woff2','.ttf','.otf','.mp3','.ogg','.wav','.mp4','.webm','.glb','.gltf','.bin','.wasm','.hdr','.ktx2','.txt']);
async function copyStatic(source,target) {
  await mkdir(target,{recursive:true});
  for (const item of await readdir(source,{withFileTypes:true})) {
    if (item.name.startsWith('.') || ['node_modules','package.json','package-lock.json','pnpm-lock.yaml','yarn.lock'].includes(item.name)) continue;
    const src = path.join(source,item.name);
    const dest = path.join(target,item.name);
    if ((await lstat(src)).isSymbolicLink()) throw new Error('Symlink not supported in a published version: '+src);
    if (item.isDirectory()) await copyStatic(src,dest);
    else if (staticExtensions.has(path.extname(item.name).toLowerCase())) {
      if (item.name.endsWith('.html')) await writeFile(dest,prepareVersionHtml(await readFile(src,'utf8')));
      else await copyFile(src,dest);
    }
  }
}
for (const version of catalog.versions) await copyStatic(path.join(root,'versions',version.id),path.join(client,'versions',version.id));
const worker = `export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/cinematic' || url.pathname === '/cinematic/') return Response.redirect(url.origin + '/view/?version=cinematic', 302);
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.set('access-control-allow-origin','*');
    headers.set('x-content-type-options','nosniff');
    headers.set('referrer-policy','strict-origin-when-cross-origin');
    if (url.pathname.endsWith('.json') || response.headers.get('content-type')?.includes('text/html')) headers.set('cache-control','no-cache');
    return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
  }
};`;
await writeFile(path.join(server,'index.js'),worker);
console.log('Built '+catalog.versions.length+' journeys into dist/client and dist/server.');
