import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { cp, mkdir, mkdtemp, readFile, symlink, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { chromium } from 'playwright';
import pngjs from 'pngjs';
import { readCatalog } from '../../lib/catalog.mjs';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export async function copyGallery(target) {
  for (const file of ['gallery', 'view', 'index.html', 'server.mjs', 'lib/catalog.mjs']) {
    await cp(path.join(root,file), path.join(target,file), {recursive:true});
  }
}

export async function makeLab(parent = tmpdir()) {
  const lab = await mkdtemp(path.join(parent, 'traindream-lab-'));
  await copyGallery(lab);
  await mkdir(path.join(lab,'versions'));
  const vendor=path.join(root,'node_modules','three');
  if(existsSync(vendor)) {
    await mkdir(path.join(lab,'node_modules'));
    await symlink(vendor,path.join(lab,'node_modules','three'),process.platform==='win32'?'junction':'dir');
  }
  return lab;
}

async function startServer(lab) {
  const proc = spawn(process.execPath,['server.mjs'],{cwd:lab, env:{...process.env,PORT:'0',TRAINDREAM_HOSTED_ASSETS:'1'}, stdio:['ignore','pipe','inherit']});
  try {
    for await (const line of createInterface({input:proc.stdout})) {
      const url = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (url) return {proc,url};
    }
    throw Error('Gallery server exited before listening.');
  } catch (e) { proc.kill(); throw e; }
}

async function launchBrowser() {
  const options = {headless:true};
  if (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe')) options.channel='chrome';
  else if (existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')) options.channel='msedge';
  else if (!existsSync(chromium.executablePath())) {
    const cli = path.join(path.dirname(createRequire(import.meta.url).resolve('playwright/package.json')), 'cli.js');
    execFileSync(process.execPath,[cli,'install','chromium'],{stdio:'inherit'});
  }
  return chromium.launch(options);
}

function changedPixels(before, after) {
  const a=pngjs.PNG.sync.read(before), b=pngjs.PNG.sync.read(after);
  assert.equal(a.data.length,b.data.length,'Scene size changed during sampling');
  let changed=0;
  for(let i=0;i<a.data.length;i+=4) {
    const diff=Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2]);
    if(diff>30) changed++;
  }
  return changed/(a.width*a.height);
}

export async function check(lab, slug, model) {
  const folder=path.join(lab,'versions',slug);
  const json=await readFile(path.join(folder,'version.json'),'utf8');
  const meta=JSON.parse(json.replace(/^\uFEFF/,''));
  assert.equal(meta.model,model,'Incorrect model credit');
  assert.ok(meta.title && meta.description,'Missing gallery title or description');
  assert.equal(meta.entry ?? 'index.html','index.html');
  const {proc,url}=await startServer(lab);
  let browser;
  try {
    browser=await launchBrowser();
    const page=await browser.newPage({viewport:{width:900,height:900}});
    page.setDefaultTimeout(15000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('requestfailed',r=>{
      const error=r.failure()?.errorText;
      if(error && !error.includes('ERR_ABORTED')) errors.push(error+' '+r.url());
    });
    page.on('response',r=>{if(r.status()>=400) errors.push(r.status()+' '+r.url());});
    const entry='/versions/'+slug+'/index.html';
    await page.goto(url+entry+'?preview=1');
    await page.waitForTimeout(1500);
    const before=await page.screenshot({path:path.join(lab,'frame-before.png')});
    await page.waitForTimeout(1000);
    const after=await page.screenshot({path:path.join(lab,'frame-after.png')});
    const motion=changedPixels(before,after);
    assert.ok(motion>0.002,'Preview appears static ('+(motion*100).toFixed(2)+'% changed pixels)');
    await page.screenshot({path:path.join(folder,'preview.jpg'),type:'jpeg',quality:90});
    meta.preview='preview.jpg';
    await writeFile(path.join(folder,'version.json'),JSON.stringify(meta,null,2)+'\n');
    await readCatalog(lab);
    await page.goto(url);
    const card=page.locator('[data-version="'+slug+'"]');
    await card.locator('.cover-image').evaluate(img=>img.decode());
    await page.getByRole('switch',{name:'Live previews'}).check();
    const live=card.locator('iframe.is-ready');
    await live.waitFor({state:'visible'});
    await page.waitForTimeout(500);
    const start=await live.screenshot();
    await page.waitForTimeout(1000);
    assert.ok(changedPixels(start,await live.screenshot())>0.002,'Embedded live preview appears static. The hosted iframe uses an opaque origin and static assets have no CORS headers. Bundle module imports into a classic script and check for browser errors: '+errors.join('; '));
    await card.locator('.preview-link').click();
    const viewer=page.frameLocator('#viewerStage iframe');
    const sound=viewer.getByRole('button',{name:/sound|audio|mute/i}).first();
    await sound.waitFor();
    const state=()=>sound.evaluate(el=>[el.textContent,el.getAttribute('aria-label'),el.getAttribute('aria-pressed'),el.title].join('|'));
    const initial=await state();
    await sound.click();
    assert.notEqual(await state(),initial,'Audio control did not indicate a change');
    await sound.click();
    assert.equal(await state(),initial,'Audio control did not return to initial state');
    const timing=await page.frameLocator('#viewerStage iframe').locator('body').evaluate(async () => {
      const frames=[];
      const begin=performance.now();
      let previous=begin;
      await new Promise(resolve => {
        function sample(now) {
          frames.push(now-previous);
          previous=now;
          if(now-begin<2000) requestAnimationFrame(sample);
          else resolve();
        }
        requestAnimationFrame(sample);
      });
      frames.sort((a,b)=>a-b);
      return {viewport:[innerWidth,innerHeight], sampleSeconds:(previous-begin)/1000,
        animationFrameHz:Math.round(1000*frames.length/(previous-begin)),
        p95FrameIntervalMs:+frames[Math.floor(frames.length*0.95)].toFixed(1)};
    });
    await page.screenshot({path:path.join(lab,'full-view.png')});
    assert.deepEqual(errors,[],'Browser reported '+errors.join('; '));
    return {title:meta.title,model,timing,previewMotionPercent:+(motion*100).toFixed(1),checks:['gallery image','moving square preview','moving embedded preview','full viewer','sound control on/off']};
  } finally { try { await browser?.close(); } finally { proc.kill(); } }
}
