import test from 'node:test';
import assert from 'node:assert/strict';
import { availableSlug } from '../tools/journey-runner/slug.mjs';

test('keeps an available slug even when a numbered variant exists', () => {
  assert.equal(availableSlug('emberline-express', ['emberline-express-2']), 'emberline-express');
});

test('selects the first free suffix, including case-insensitive folder collisions', () => {
  const slug = 'emberline-express';
  assert.equal(availableSlug(slug, [slug]), 'emberline-express-2');
  assert.equal(availableSlug(slug, [slug, 'Emberline-Express-2', slug + '-4']), 'emberline-express-3');
});

test('rejects invalid names before choosing a folder', () => {
  for (const invalid of ['', '../express', 'my train', 'train-', 'UPPER']) {
    assert.throws(() => availableSlug(invalid, []), /lowercase journey slug/);
  }
});
