import * as THREE from 'three';
import { PREC, NOISE, AIR } from './glsl.js';
import { raw, VS_HEAD, OUT, shared } from './materials.js';

// The surface of a sea, seen from below: a curved sheet that follows the camera.
export class SeaCeiling {
  constructor() {
    const p = [], I = [], N = 72, M = 26; for (let j = 0; j <= M; j++) { const r = 1500 * Math.pow(j / M, 2.1); for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; p.push(Math.cos(a) * r, 0, Math.sin(a) * r); if (j < M) { const A = j * N + i, B = j * N + (i + 1) % N, C = A + N, D = B + N; I.push(A, B, D, A, D, C); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(I);
    this.u = { uC: { value: new THREE.Vector3() }, uR: { value: 3000 }, uX: { value: new THREE.Vector3(1, 0, 0) }, uY: { value: new THREE.Vector3(0, 1, 0) }, uZ: { value: new THREE.Vector3(0, 0, 1) }, uOff: { value: new THREE.Vector2() }, uAir: { value: null } };
    this.mesh = new THREE.Mesh(g, raw({ uniforms: { ...shared('uNoise', 'uTime'), ...this.u }, side: THREE.DoubleSide,
      vertexShader: VS_HEAD + `in vec3 position; uniform vec3 uC,uX,uY,uZ; uniform float uR; out vec3 vP; out vec2 vQ; void main(){ vec3 n=normalize(uY*uR+uX*position.x+uZ*position.z); vP=uC+n*uR; vQ=position.xz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: PREC + NOISE + AIR + `uniform Air uAir; uniform vec3 uC; uniform vec2 uOff; in vec3 vP; in vec2 vQ; ${OUT}
        void main(){ vec3 rd=normalize(vP), up=normalize(vP-uC); vec2 q=vQ+uOff; float t=uTime; vec4 a=nz(vec3(q*.017,t*.035)), b=nz(vec3(q*.041+.3,-t*.05)), c=nz(vec3(q*.006,t*.01+.5));
          vec3 N=normalize(up+(a.xyw-.5)*.5+(b.yxw-.5)*.35); float cc=dot(rd,N), win=smoothstep(.55,.86,cc); vec3 col=mix(uAir.mid*.75+uAir.hor*.35,uAir.zen*1.5,win); float l=1.-abs(a.x-b.x)*6.5; col+=(uAir.zen+.25)*pow(max(l,0.),4.)*(.35+.9*c.x);
          vec4 f=airFog(uAir,vP); oCol=vec4(mix(col,f.rgb,f.a),1.); }` }));
    this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.visible = false; this.mesh.renderOrder = 2;
  }
}
