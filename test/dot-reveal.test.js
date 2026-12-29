import test from 'node:test';
import assert from 'node:assert/strict';
import { dotReveal } from '../src/dot-reveal.js';

test('dotReveal samples whole and partial cells in CSS pixels', (t) => {
  const bounds = { width: 40, height: 20 };
  const context = {
    clearRect() {},
    getImageData(x, y, w, h) { return { data: new Uint8ClampedArray(w * h * 4) }; },
  };
  const canvas = { getContext: () => context, getBoundingClientRect: () => bounds };
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  globalThis.devicePixelRatio = 1;
  globalThis.addEventListener = () => {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.devicePixelRatio;
    delete globalThis.addEventListener;
  });

  const samples = [];
  const reveal = dotReveal(canvas, { cell: 10, draw: (_, w, h) => samples.push([w, h]) });
  bounds.width = 41;
  bounds.height = 29;
  reveal.resample();
  globalThis.devicePixelRatio = 3;
  reveal.resample();

  assert.deepEqual(samples, [[4, 2], [5, 3], [5, 3]]);
  assert.deepEqual([canvas.width, canvas.height], [82, 58]);
});
