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
import { installAudioMeter, measureFrames, measurePeak } from './measure.mjs';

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
  await mkdir(path.join(lab,'experiments'));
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

export async function writeReport(lab, report) {
  await writeFile(path.join(lab, 'report.json'), JSON.stringify(report, null, 2) + '\n');
}

function collectErrors(page, errors) {
  function record(message) {
    const detail = message.slice(0, 1600);
    if (errors.length < 20 && !errors.includes(detail)) errors.push(detail);
  }
  page.on('console', message => {
    if (message.type() !== 'error') return;
    const { url, lineNumber } = message.location();
    if (url?.endsWith('/favicon.ico') && message.text().startsWith('Failed to load resource')) return;
    record('Console: ' + message.text() + (url ? ' at ' + url + ':' + (lineNumber + 1) : ''));
  });
  page.on('pageerror', error => record(error.stack || error.message));
  page.on('requestfailed', request => {
    const error = request.failure()?.errorText;
    if (error && !error.includes('ERR_ABORTED')) record(error + ' ' + request.url());
  });
  page.on('response', response => {
    if (response.status() >= 400) record(response.status() + ' ' + response.url());
  });
}

async function checkSound(page, viewer, audio) {
  const body = viewer.locator('body');
  const sound = viewer.getByRole('button', {name: /sound|audio|mute/i}).first();
  const state = () => sound.evaluate(el =>
    [el.textContent, el.getAttribute('aria-label'), el.getAttribute('aria-pressed'), el.title].join('|'));
  await sound.waitFor();
  const initial = await state();
  audio.initialPeak = await measurePeak(body, 350);
  await sound.click();
  audio.enabledPeak = await measurePeak(body, 2000);
  const enabled = await state();
  await sound.click();
  // Allow a fade-out and the analyser's sample window to clear.
  await page.waitForTimeout(1000);
  audio.mutedPeak = await measurePeak(body, 500);
  assert.notEqual(enabled, initial, 'Audio control did not indicate a change');
  assert.equal(await state(), initial, 'Audio control did not return to initial state');
  const silence = 0.0001; // -80 dBFS
  assert.ok(audio.initialPeak < silence, 'Audio was playing before the sound toggle');
  assert.ok(audio.enabledPeak >= silence, 'No audio signal detected with sound enabled');
  assert.ok(audio.mutedPeak < silence, 'Audio continued after sound was turned off');
}

export async function check(lab, slug, model, authoring = {}) {
  const report = { authoring: 'not_run', ...authoring, slug, model, checks: [], browserErrors: [] };
  try {
    await checkRide(lab, report);
    assert.equal(report.browserErrors.length, 0, 'Browser errors during playback');
    report.validation = 'passed';
    return report;
  } catch (error) {
    report.validation = 'failed';
    report.error = error.message;
    if (report.browserErrors.length) {
      throw new Error([error.message, ...report.browserErrors].join('\n'));
    }
    throw error;
  } finally {
    await writeReport(lab, report);
  }
}

async function checkRide(lab, report) {
  const { slug, checks } = report;
  const relative = slug.startsWith('experiments/') ? slug : 'versions/' + slug;
  const folder = path.join(lab, relative);
  const json = await readFile(path.join(folder, 'version.json'), 'utf8');
  const meta = JSON.parse(json.replace(/^\uFEFF/, ''));
  report.title = meta.title;
  report.model ??= meta.model;
  assert.equal(meta.model, report.model, 'Incorrect model credit');
  assert.ok(meta.title && meta.description, 'Missing gallery title or description');
  assert.equal(meta.entry ?? 'index.html', 'index.html');
  const { proc, url } = await startServer(lab);
  let browser;
  try {
    browser = await launchBrowser();
    const page = await browser.newPage({viewport: {width: 900, height: 900}});
    page.setDefaultTimeout(15000);
    collectErrors(page, report.browserErrors);
    await page.addInitScript(installAudioMeter);
    await page.goto(url + '/' + relative + '/index.html?preview=1');
    await page.waitForTimeout(1500);
    const before = await page.screenshot({path: path.join(lab, 'frame-before.png')});
    await page.waitForTimeout(1000);
    const after = await page.screenshot({path: path.join(lab, 'frame-after.png')});
    const motion = changedPixels(before, after);
    report.previewMotionPercent = +(motion * 100).toFixed(2);
    assert.ok(motion > 0.002, 'Preview appears static (' + report.previewMotionPercent + '% changed pixels)');
    checks.push('moving square preview');
    await page.screenshot({path: path.join(folder, 'preview.jpg'), type: 'jpeg', quality: 90});
    meta.preview = 'preview.jpg';
    await writeFile(path.join(folder, 'version.json'), JSON.stringify(meta, null, 2) + '\n');
    const { versions } = await readCatalog(lab);
    const entry = versions.find(version => version.id === slug);
    assert.ok(entry, 'Journey missing from catalog');
    await page.goto(entry.experiment ? url + '/experiments/' : url);
    const card = page.locator('[data-version="' + slug + '"]');
    await card.locator('.cover-image').evaluate(img => img.decode());
    checks.push('gallery image');
    await page.getByRole('switch', {name: 'Live previews'}).check();
    const live = card.locator('iframe.is-ready');
    await live.waitFor({state: 'visible'});
    await page.waitForTimeout(500);
    const start = await live.screenshot();
    await page.waitForTimeout(1000);
    assert.ok(changedPixels(start, await live.screenshot()) > 0.002,
      'Embedded live preview appears static. The hosted iframe uses an opaque origin without CORS headers.');
    checks.push('moving embedded preview');
    await card.locator('.preview-link').click();
    const viewer = page.frameLocator('#viewerStage iframe');
    const body = viewer.locator('body');
    // Fixed-position canvases can fill the frame while the body has zero height.
    await body.waitFor({state: 'attached'});
    await page.waitForTimeout(1000);
    const first = await page.screenshot();
    report.timing = await measureFrames(page, body);
    const last = await page.screenshot({path: path.join(lab, 'full-view.png')});
    assert.ok(report.timing.displayedFrames >= 2, 'Too few displayed frames to measure playback');
    assert.ok(changedPixels(first, last) > 0.002, 'Full viewer appears static');
    checks.push('moving full viewer');
    report.audio = {};
    await checkSound(page, viewer, report.audio);
    checks.push('sound output off/on/off');
  } finally {
    try { await browser?.close(); } finally { proc.kill(); }
  }
}
