import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCatalog, prepareVersionHtml, experimentsPage } from './lib/catalog.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const host = '127.0.0.1';
const port = Number(process.env.PORT || 5173);
const mimeTypes = new Map([
  ['.html','text/html; charset=utf-8'],['.js','text/javascript; charset=utf-8'],['.mjs','text/javascript; charset=utf-8'],
  ['.css','text/css; charset=utf-8'],['.json','application/json; charset=utf-8'],['.png','image/png'],['.jpg','image/jpeg'],
  ['.jpeg','image/jpeg'],['.webp','image/webp'],['.avif','image/avif'],['.svg','image/svg+xml'],['.ico','image/x-icon'],
  ['.wasm','application/wasm'],['.woff2','font/woff2'],['.glb','model/gltf-binary'],['.mp3','audio/mpeg'],['.ogg','audio/ogg']
]);
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url || '/', 'http://' + host);
    const pathname = decodeURIComponent(url.pathname);
    const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
    if (process.env.TRAINDREAM_HOSTED_ASSETS !== '1') headers['Access-Control-Allow-Origin'] = '*';
    if (pathname === '/experiments' || pathname === '/experiments/' || pathname === '/experiments/index.html') {
      const html = await readFile(path.join(root, 'index.html'), 'utf8');
      response.writeHead(200, {...headers,'Content-Type': mimeTypes.get('.html')});
      response.end(experimentsPage(html)); return;
    }
    if (pathname === '/catalog.json') {
      const catalog = await readCatalog(root);
      response.writeHead(200, {...headers,'Content-Type':'application/json; charset=utf-8'});
      response.end(JSON.stringify(catalog)); return;
    }
    if (pathname === '/cinematic' || pathname === '/cinematic/') {
      response.writeHead(302, {Location:'/view/?version=cinematic'}); response.end(); return;
    }
    if (pathname.split('/').some(segment => segment.startsWith('.') || segment === 'node_modules')) {
      response.writeHead(403); response.end('Forbidden'); return;
    }
    let relative = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (relative.startsWith('vendor/three-0.165.0/')) relative = relative.replace('vendor/three-0.165.0/', 'node_modules/three/');
    let resolved = path.resolve(root, relative);
    if (!resolved.startsWith(root + path.sep)) { response.writeHead(403); response.end('Forbidden'); return; }
    const info = await stat(resolved);
    if (info.isDirectory()) {
      if (!pathname.endsWith('/')) { response.writeHead(302,{Location:pathname+'/'+url.search}); response.end(); return; }
      resolved = path.join(resolved,'index.html');
    }
    await stat(resolved);
    const extension = path.extname(resolved).toLowerCase();
    response.writeHead(200,{...headers,'Content-Type':mimeTypes.get(extension)||'application/octet-stream'});
    if (/^\/(versions|experiments)\//.test(pathname) && extension === '.html') {
      response.end(prepareVersionHtml(await readFile(resolved,'utf8')));
    } else createReadStream(resolved).on('error', () => response.destroy()).pipe(response);
  } catch (error) {
    if (!response.headersSent) response.writeHead(error.code === 'ENOENT' ? 404 : 500, {'Content-Type':'text/plain; charset=utf-8'});
    response.end(error.code === 'ENOENT' ? 'Not found' : 'Unable to serve this page. Check the terminal for details.');
    if (error.code !== 'ENOENT') console.error(error.message);
  }
});
server.listen(port, host, () => console.log('Traindream gallery running at http://' + host + ':' + server.address().port));
