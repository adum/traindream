import * as THREE from 'three';
import { hexLin } from '../lib/math.js';

// Letters five dots wide and seven high, one number a row, for signs built out of blocks and for the score.
const F = { A: '0e11111f111111', B: '1e11111e11111e', C: '0e11101010110e', D: '1e11111111111e', E: '1f10101e10101f', F: '1f10101e101010', G: '0e11101711110f', H: '1111111f111111', I: '0e04040404040e', J: '0101010111110e', K: '11121418141211', L: '1010101010101f', M: '111b1515111111', N: '11191513111111', O: '0e11111111110e', P: '1e11111e101010', Q: '0e11111115120d', R: '1e11111e141211', S: '0f10100e01011e', T: '1f040404040404', U: '1111111111110e', V: '11111111110a04', W: '111111151b1b11', X: '11110a040a1111', Y: '11110a04040404', Z: '1f01020408101f',
  0: '0e11131519110e', 1: '040c040404040e', 2: '0e11010608101f', 3: '0e11010601110e', 4: '02060a121f0202', 5: '1f101e0101110e', 6: '0608101e11110e', 7: '1f010204080808', 8: '0e11110e11110e', 9: '0e11110f01020c', '!': '04040404040004', '-': '0000001f000000', '.': '000000000c0c00', "'": '04040800000000', '?': '0e110102040004', '+': '0004041f040400', '^': '040e1504040404' };
const row = (c, r) => F[c] ? parseInt(F[c].substr(r * 2, 2), 16) : 0;
// A line of text as rows of `on` and dots, the way the figures in arcadekit.js are drawn
export const textArt = (text, on = '#') => Array.from({ length: 7 }, (_, r) => [...text].map(c => { const b = row(c, r); return [16, 8, 4, 2, 1].map(k => b & k ? on : '.').join(''); }).join('.'));

// The score, as it would be on the machine's own screen: a small picture that the last pass lays over the finished one, dot for block.
// The top 52 rows are the panel in the corner, the 12 below them a line of large letters in the middle
const EDGE = [-1, 0, 1].flatMap(x => [-1, 0, 1].map(y => [x, y, [0, 0, 12]])).filter(([x, y]) => x || y);
export const PANEL = { w: 120, h: 64, side: 56, high: 52 };
export class Board {
  constructor() { const { w, h } = PANEL; this.d = new Uint8Array(w * h * 4); this.tex = new THREE.DataTexture(this.d, w, h, THREE.RGBAFormat, THREE.UnsignedByteType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.needsUpdate = true; this.was = ''; }
  dot(x, y, c) { const { w, h } = PANEL; if (x < 0 || y < 0 || x >= w || y >= h) return; const o = ((h - 1 - y) * w + x) * 4; this.d[o] = c[0]; this.d[o + 1] = c[1]; this.d[o + 2] = c[2]; this.d[o + 3] = 255; }
  // Each letter stands on its own dark edge, so that it can be read over anything
  write(text, x, y, c, edge = true) { const art = textArt(text); for (const [dx, dy, k] of edge ? [...EDGE, [0, 0, c]] : [[0, 0, c]]) art.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') this.dot(x + i + dx, y + j + dy, k); }); }
  art(rows, x, y, pal) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (pal[r[i]]) this.dot(x + i, y + j, pal[r[i]]); }); }
  // Only drawn again when something on it has changed. lines: [text, row, colour] from the right-hand edge; big: [text, colour] or nothing
  show(lines, icons, big) {
    const key = JSON.stringify([lines, icons, big]); if (key === this.was) return; this.was = key; this.d.fill(0); const { w, side, high } = PANEL;
    for (const [text, y, c] of lines) this.write(text, side - 2 - text.length * 6, y, c); for (const [rows, x, y, pal] of icons || []) this.art(rows, x, y, pal); if (big && big[0]) this.write(big[0], Math.round((w - big[0].length * 6 + 1) / 2), high + 2, big[1]); this.tex.needsUpdate = true;
  }
}
export const ink = c => hexLin(c).map(v => Math.round(Math.pow(v, 1 / 2.2) * 255));
