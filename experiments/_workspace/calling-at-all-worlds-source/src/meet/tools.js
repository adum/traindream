import * as THREE from 'three';
export { THREE };
import { clamp, lerp, hueRows, turnHue } from '../lib/math.js';
import { raw, VS_HEAD, OUT, shared } from '../gfx/materials.js';
import { PREC } from '../gfx/glsl.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const still = o => { o.matrixAutoUpdate = false; o.frustumCulled = false; return o; };
export const group = () => still(new THREE.Group());
// The same copies of another model, for its shadow
export function like(g, geo) { const h = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'aCol', 'aMat']) h.setAttribute(k, geo.getAttribute(k)); for (const k of ['iPos', 'iRot', 'iTint', 'iMisc']) h.setAttribute(k, g.getAttribute(k)); h.setIndex(geo.index); h.instanceCount = g.instanceCount; h.free = () => { for (const k of ['position', 'normal', 'aCol', 'aMat', 'iPos', 'iRot', 'iTint', 'iMisc']) h.deleteAttribute(k); h.setIndex(null); h.dispose(); }; return h; }
export const mesh = (geo, mat, order = 0) => { const m = still(new THREE.Mesh(geo, mat)); m.renderOrder = order; return m; };

// One turn of the colour wheel for everything a meeting is drawn with, so that it can come back another time in other colours
let turned = 0, lit = 1; export const HUED = { uHue: { value: new THREE.Matrix3() } }, wheel = (deg, glow = 1) => { turned = deg; lit = glow; HUED.uHue.value.set(...hueRows(deg).map(x => x * glow * glow)); }, hued = c => turnHue(c, turned).map(x => x * lit);
export const HUE_GL = `uniform mat3 uHue; vec3 hued(vec3 c){ vec3 h=max(uHue*c,0.),w=vec3(.2126,.7152,.0722); return h*sqrt((dot(max(c,0.),w)+1e-4)/(dot(h,w)+1e-4)); }\n`;

// A set of copies of one model. put() sets one: place, size, turn, tint, glow, and what the shader sees as vI (phase, w)
export function copies(geo, n, moving) {
  const g = new THREE.InstancedBufferGeometry(); for (const a of ['position', 'normal', 'aCol', 'aMat']) g.setAttribute(a, geo.getAttribute(a)); g.setIndex(geo.index);
  const a = new Float32Array(n * 16), b = new THREE.InstancedInterleavedBuffer(a, 16, 1); if (moving) b.setUsage(THREE.DynamicDrawUsage); ['iPos', 'iRot', 'iTint', 'iMisc'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(b, 4, i * 4))); g.instanceCount = n;
  g.put = (i, p, s, q, c = [1, 1, 1], glow = 1, phase = 0, w = 0, tall = 1, seen = 1e6) => { const o = i * 16; a[o] = p.x; a[o + 1] = p.y; a[o + 2] = p.z; a[o + 3] = s; a[o + 4] = q.x; a[o + 5] = q.y; a[o + 6] = q.z; a[o + 7] = q.w; a[o + 8] = c[0]; a[o + 9] = c[1]; a[o + 10] = c[2]; a[o + 11] = glow; a[o + 12] = tall; a[o + 13] = phase; a[o + 14] = seen; a[o + 15] = w; };
  g.sent = () => { b.needsUpdate = true; }; g.free = () => { for (const k of ['position', 'normal', 'aCol', 'aMat']) g.deleteAttribute(k); g.setIndex(null); g.dispose(); }; return g;
}
// Where something is at time t, from a list of [t, x, y, z]: a smooth path through all of them, straight on beyond the ends
export function path(keys) {
  const n = keys.length; return (t, o = V()) => {
    let i = 0; while (i < n - 2 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], p = keys[i - 1] || a, q = keys[i + 2] || b, h = b[0] - a[0], x = (t - a[0]) / h, S = j => [(b[j] - p[j]) / (b[0] - p[0]) * h, (q[j] - a[j]) / (q[0] - a[0]) * h];
    const f = j => { const [m0, m1] = S(j); if (x < 0) return a[j] + m0 * x; if (x > 1) return b[j] + m1 * (x - 1); const x2 = x * x, x3 = x2 * x; return a[j] * (2 * x3 - 3 * x2 + 1) + m0 * (x3 - 2 * x2 + x) + b[j] * (3 * x2 - 2 * x3) + m1 * (x3 - x2); }; return o.set(f(1), f(2), f(3));
  };
}
const _m = new THREE.Matrix4(), _x = V(), _y = V(), _z = V();
// The turn that points a model's x axis along d, with u for up, leaning over by `roll` to the right
export function facing(d, u, roll = 0, q = new THREE.Quaternion()) { _x.copy(d).normalize(); _z.crossVectors(_x, u).normalize(); _y.crossVectors(_z, _x); if (roll) { const c = Math.cos(roll), s = Math.sin(roll), y = _y.clone(); _y.multiplyScalar(c).addScaledVector(_z, s); _z.multiplyScalar(c).addScaledVector(y, -s); } return q.setFromRotationMatrix(_m.makeBasis(_x, _y, _z)); }
// ...and the turn that stands a model's y axis along u
export function standing(u, spin = 0, q = new THREE.Quaternion()) { q.setFromUnitVectors(_x.set(0, 1, 0), _y.copy(u).normalize()); return spin ? q.multiply(new THREE.Quaternion().setFromAxisAngle(_z.set(0, 1, 0), spin)) : q; }

// A skin over a grid of points: row i, column j, columns closing on themselves. Normals come from the neighbours.
export function skin(rows, cols, pts, col, mat, flip) { // pts: Float64Array rows*(cols+1)*3
  const w = cols + 1, n = rows * w, P = new Float32Array(pts), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), M = new Uint8Array(n * 4), I = new Uint32Array((rows - 1) * cols * 6), a = V(), b = V(), at = (i, j) => (clamp(i, 0, rows - 1) * w + ((j % cols) + cols) % cols) * 3, s = flip ? -1 : 1; let k = 0;
  for (let i = 0; i < rows; i++) for (let j = 0; j <= cols; j++) {
    const o = i * w + j, i0 = at(i - 1, j), i1 = at(i + 1, j), j0 = at(i, j - 1), j1 = at(i, j + 1); a.set(P[i1] - P[i0], P[i1 + 1] - P[i0 + 1], P[i1 + 2] - P[i0 + 2]); b.set(P[j1] - P[j0], P[j1 + 1] - P[j0 + 1], P[j1 + 2] - P[j0 + 2]); a.cross(b).normalize().multiplyScalar(127 * s); N[o * 4] = a.x; N[o * 4 + 1] = a.y; N[o * 4 + 2] = a.z;
    const c = col(i, j % cols), m = mat(i, j % cols); for (let q = 0; q < 4; q++) { C[o * 4 + q] = Math.sqrt(clamp(c[q] ?? 1)) * 255; M[o * 4 + q] = clamp(m[q] ?? 0) * 255; } C[o * 4 + 3] = clamp(c[3] ?? 1) * 255;
    if (i && j) { const A = (i - 1) * w + j - 1, B = A + 1, D = i * w + j - 1, E = D + 1; if (flip) { I[k++] = A; I[k++] = B; I[k++] = E; I[k++] = A; I[k++] = E; I[k++] = D; } else { I[k++] = A; I[k++] = E; I[k++] = B; I[k++] = A; I[k++] = D; I[k++] = E; } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('aMat', new THREE.BufferAttribute(M, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
}
export { lerp, clamp };

// Soft points of light, fixed in the axes of the group they belong to. put(i, x, y, z, size, colour, twinkle)
export function specks(n, o = {}) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('iA', a); g.setAttribute('iB', b); g.instanceCount = n; if (o.moving) { a.setUsage(THREE.DynamicDrawUsage); b.setUsage(THREE.DynamicDrawUsage); }
  const u = { uK: { value: 1 }, uStreak: { value: V() }, ...(o.uniforms || {}) }, m = mesh(g, raw({ uniforms: { ...shared('uTime', 'uPx'), ...u }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, defines: o.anim ? { ANIM: 1 } : {},
    vertexShader: VS_HEAD + `in vec3 position; in vec4 iA; in vec4 iB; uniform float uTime,uPx,uK; uniform vec3 uStreak; out vec2 vQ; out vec3 vC; ${o.anim || ''}
      void main(){ vec3 p=iA.xyz;
      #ifdef ANIM
        anim(p,iB.w);
      #endif
        vec3 w=(modelMatrix*vec4(p,1.)).xyz; float d=length(w), s=max(iA.w,d*uPx*1.1); vec3 f=w/d, r=normalize(cross(f,vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]))), u=cross(r,f); float l=length(uStreak); if(l>.001){ vec3 t=uStreak-f*dot(uStreak,f); float k=length(t); u=t/max(k,1e-4); r=normalize(cross(f,u)); w+=u*position.y*k; }
        vQ=position.xy; float tw=iB.w<0.?1.:.62+.38*sin(uTime*(2.+3.*fract(iB.w*7.3))+iB.w*40.); vC=iB.rgb*uK*tw*min(1.,iA.w*iA.w/(s*s)*1.4)*smoothstep(1.,6.,d); gl_Position=projectionMatrix*viewMatrix*vec4(w+(r*position.x+u*position.y)*s,1.); }`,
    fragmentShader: PREC + `in vec2 vQ; in vec3 vC; ${OUT} void main(){ float r=length(vQ); if(r>1.) discard; float g=pow(1.-r,${(o.soft ?? 3).toFixed(1)})*.8+pow(max(1.-r*2.8,0.),2.)*${(o.core ?? 1.6).toFixed(1)}; oCol=vec4(vC*g,1.); }` }), 47);
  m.put = (i, x, y, z, s, c, t = -1) => { a.setXYZW(i, x, y, z, s); b.setXYZW(i, c[0], c[1], c[2], t); }; m.sent = () => { a.needsUpdate = b.needsUpdate = true; }; m.u = u; m.free = () => { g.dispose(); m.material.dispose(); }; return m;
}
// Glowing threads between pairs of points, always facing the viewer. put(i, a, b, width, colour); points are seen from the camera
export function threads(n) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const A = ['iA', 'iB', 'iC'].map(k => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }); g.instanceCount = n;
  const m = mesh(g, raw({ uniforms: { ...shared('uTime', 'uPx') }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: VS_HEAD + `in vec3 position; in vec4 iA; in vec4 iB; in vec4 iC; uniform float uPx; out vec2 vQ; out vec3 vC; void main(){ vec3 a=iA.xyz,b=iB.xyz,p=mix(a,b,position.x),d=normalize(b-a+1e-5),f=normalize(p),r=normalize(cross(f,d)); float w=max(iA.w,length(p)*uPx*1.3); vQ=vec2(position.x,position.y); vC=iC.rgb*min(1.,iA.w/w*1.3); gl_Position=projectionMatrix*viewMatrix*vec4(p+r*position.y*w,1.); if(iB.w<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: PREC + `in vec2 vQ; in vec3 vC; ${OUT} void main(){ float y=abs(vQ.y), g=pow(1.-y,3.)*.5+smoothstep(.34,.05,y); oCol=vec4(vC*g,1.); }` }), 46);
  m.put = (i, a, b, w, c, k = 1) => { A[0].setXYZW(i, a.x, a.y, a.z, w); A[1].setXYZW(i, b.x, b.y, b.z, k > 0 ? 1 : 0); A[2].setXYZW(i, c[0] * k, c[1] * k, c[2] * k, 0); }; m.sent = () => { for (const a of A) a.needsUpdate = true; }; m.free = () => { g.dispose(); m.material.dispose(); }; return m;
}
// Puts a group in the train's own axes: x ahead, y up, z to the right, measured from the middle of the train
export function aboard(o, R, C, ahead = 0, k = 1) { const { t, u, b } = R.midF; o.matrix.makeBasis(t, u, b); if (k !== 1) o.matrix.scale(_x.set(1, 1, k)); return o.matrix.setPosition(_y.copy(R.mid).sub(C).addScaledVector(t, ahead)); }
