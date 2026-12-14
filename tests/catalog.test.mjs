import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { readCatalog, prepareVersionHtml, experimentsPage } from '../lib/catalog.mjs';

async function fixture() {
  const root = await mkdtemp(path.join(tmpdir(), 'traindream-catalog-'));
  await mkdir(path.join(root, 'versions'));
  const dispose = async () => {
    const resolved = path.resolve(root);
    if (path.dirname(resolved) !== path.resolve(tmpdir()) || !path.basename(resolved).startsWith('traindream-catalog-')) throw new Error('Invalid test cleanup path');
    await rm(resolved, { recursive: true, force: true });
  };
  return { root, dispose, async add(name, metadata, files = ['index.html'], collection = 'versions') {
    const folder = path.join(root, collection, name);
    await mkdir(folder, { recursive: true });
    for (const file of files) {
      const destination = path.join(folder, file);
      await mkdir(path.dirname(destination), { recursive: true });
      await writeFile(destination, '<!doctype html><html><head></head><body>Journey</body></html>');
    }
    if (metadata !== undefined) await writeFile(path.join(folder, 'version.json'), JSON.stringify(metadata));
  } };
}

async function usingFixture(run) {
  const f = await fixture();
  try { await run(f); } finally { await f.dispose(); }
}

test('discovers a dropped build, reads attribution and preview, and respects display order', () => usingFixture(async f => {
  await f.add('second-model', { title: 'Second', model: 'Model B', order: 20 });
  await f.add('first-model', { title: 'First', model: 'Model A', order: 10 }, ['index.html', 'preview.jpg']);
  await f.add('_unfinished', undefined, []);
  const catalog = await readCatalog(f.root);
  assert.deepEqual(catalog.versions.map(v => v.id), ['first-model', 'second-model']);
  assert.equal(catalog.versions[0].model, 'Model A');
  assert.equal(catalog.versions[0].preview, '/versions/first-model/preview.jpg');
  assert.equal(catalog.versions[0].entry, '/versions/first-model/index.html');
}));

test('keeps experiments distinct from standard runs with the same credit', () => usingFixture(async f => {
  await f.add('original', {model: 'Model A', prompt: 'ignored'});
  await f.add('repeat', {model: 'Model A', experiment: true, experimentNote: 'Run 2', prompt: 'A train\nat night', approach: 'Fresh session'});
  await f.add('variation', {experiment: true, approach: 'Changed tools'});
  const { versions } = await readCatalog(f.root);
  assert.deepEqual(versions.filter(v => !v.experiment).map(v => v.id), ['original']);
  assert.equal(versions.find(v => v.id === 'original').prompt, undefined);
  const experiments = versions.filter(v => v.experiment);
  assert.deepEqual(experiments.map(v => v.id), ['repeat', 'variation']);
  assert.equal(experiments[0].experimentNote, 'Run 2');
  assert.equal(experiments[0].prompt, 'A train\nat night');
  assert.equal(experiments[0].approach, 'Fresh session');
  assert.equal(experiments[1].prompt, '');
  assert.equal(experiments[1].approach, 'Changed tools');
}));

test('discovers experiments by folder and separates matching slugs and assets', () => usingFixture(async f => {
  await f.add('night-train', {model: 'Model A'});
  await f.add('night-train', {
    model: 'Model A', experimentNote: 'Second run', prompt: 'Night train', approach: 'Fresh session',
    entry: 'build/index.html', preview: 'shots/night train.jpg'
  }, ['build/index.html', 'shots/night train.jpg'], 'experiments');
  await f.add('_draft', undefined, [], 'experiments');
  await f.add('.hidden', undefined, [], 'experiments');
  const { versions } = await readCatalog(f.root);
  assert.equal(versions.length, 2);
  const original = versions.find(v => !v.experiment);
  const repeat = versions.find(v => v.experiment);
  assert.equal(original.id, 'night-train');
  assert.equal(original.folderPath, 'versions/night-train');
  assert.equal(repeat.id, 'experiments/night-train');
  assert.equal(repeat.folderPath, 'experiments/night-train');
  assert.equal(repeat.entry, '/experiments/night-train/build/index.html');
  assert.equal(repeat.preview, '/experiments/night-train/shots/night%20train.jpg');
  assert.equal(repeat.experimentNote, 'Second run');
  assert.equal(repeat.prompt, 'Night train');
  assert.equal(repeat.approach, 'Fresh session');
}));

test('the experiments folder works with missing metadata or a copied false flag', () => usingFixture(async f => {
  await f.add('plain', undefined, ['index.html', 'preview.jpg'], 'experiments');
  await f.add('copy', {experiment: false}, ['index.html'], 'experiments');
  const { versions } = await readCatalog(f.root);
  assert.equal(versions.length, 2);
  assert.ok(versions.every(v => v.experiment));
  assert.equal(versions.find(v => v.title === 'Plain').preview, '/experiments/plain/preview.jpg');
}));

test('experiments use the shared gallery with a dedicated heading and title', async () => {
  const home = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(home, /href="\/experiments\/"/);
  const html = experimentsPage(home);
  assert.match(html, /<body data-experiments>/);
  assert.match(html, /<title>Experiments — Traindream<\/title>/);
  assert.match(html, /<h1 id="collectionTitle">Experiments<\/h1>/);
});

test('sorts by model release newest first, ahead of undated journeys', () => usingFixture(async f => {
  await f.add('undated', {order: 0});
  await f.add('older', {modelReleased: '2025-12-31', order: 1});
  await f.add('newer', {modelReleased: '2026-01-01', order: 2});
  const { versions } = await readCatalog(f.root);
  assert.deepEqual(versions.map(v => v.id), ['newer', 'older', 'undated']);
}));

test('works without metadata or a preview and never invents a model name', () => usingFixture(async f => {
  await f.add('new-journey');
  const { versions: [version] } = await readCatalog(f.root);
  assert.equal(version.title, 'New Journey');
  assert.equal(version.model, null);
  assert.equal(version.preview, null);
}));

test('supports a nested static entry and encoded image filenames', () => usingFixture(async f => {
  await f.add('nested', { entry: 'build/index.html', preview: 'shots/train ride.png' }, ['build/index.html', 'shots/train ride.png']);
  const { versions: [version] } = await readCatalog(f.root);
  assert.equal(version.entry, '/versions/nested/build/index.html');
  assert.equal(version.preview, '/versions/nested/shots/train%20ride.png');
}));

test('rejects missing entries, invalid metadata, missing previews, and unsafe asset paths', async t => {
  for (const [metadata, pattern] of [
    [{ entry: '../index.html' }, /relative path/],
    [{ entry: 'C:\\secret.html' }, /relative path/],
    [{ entry: 'https://example.com/' }, /relative path/],
    [{ entry: 'missing.html' }, /missing HTML entry/],
    [{ preview: 'missing.jpg' }, /existing PNG/],
    [{ modelReleased: '2026-02-30' }, /calendar date/],
    [{ experiment: 'false' }, /experiment must be true or false/],
    [{ experiment: true, prompt: {} }, /prompt must be text/],
    [{ experiment: true, approach: 42 }, /approach must be text/],
    [[], /must contain an object/]
  ]) {
    await t.test(JSON.stringify(metadata), () => usingFixture(async f => {
      await f.add('invalid', metadata);
      await assert.rejects(readCatalog(f.root), pattern);
    }));
  }
});

test('inserts preview support ahead of version scripts while preserving their contents', () => {
  const original = '<!DOCTYPE html><html><HEAD data-test="1"><script src="./main.js"></script></HEAD></html>';
  const prepared = prepareVersionHtml(original);
  assert.equal(prepared.replace('<script src="/gallery/embed.js"></script>', ''), original);
  assert.ok(prepared.indexOf('/gallery/embed.js') < prepared.indexOf('./main.js'));
});
