import * as THREE from 'three';
import { PREC, NOISE, AIR } from './glsl.js';
import { raw, VS_HEAD, OUT, shared } from './materials.js';

// A planet's ring: one flat annulus, banded by noise, dimmed by the planet's shadow
// and paled by whatever air the viewer is standing in.
export function ringMesh(planet, o) {
  const R = planet.R, r0 = o.r0 * R, r1 = o.r1 * R, n = 160, p = [], I = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; p.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * r1, 0, Math.sin(a) * r1); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 3, k, k + 3, k + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(I); g.applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')));
  const m = raw({
    uniforms: { ...shared('uNoise', 'uTime'), ...planet.env.u, uRR: { value: new THREE.Vector4(r0, r1, R, 0) }, uCa: { value: new THREE.Vector3(...o.a) }, uCb: { value: new THREE.Vector3(...o.b) }, uLift: { value: o.lift ?? .5 }, uShow: planet.uShow },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: VS_HEAD + `in vec3 position; out vec3 vP; out vec3 vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vL=position; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: PREC + NOISE + AIR + `uniform Air uAir; uniform vec3 uKeyDir,uKeyCol; uniform vec4 uRR; uniform vec3 uCa,uCb; uniform float uLift,uShow; in vec3 vP; in vec3 vL; ${OUT}
      void main(){ float r=length(vL), x=(r-uRR.x)/(uRR.y-uRR.x); if(x<0.||x>1.) discard; float b=nz(vec3(x*1.1,.31,.7)).x*.55+nz(vec3(x*3.3,.6,.2)).y*.3+nz(vec3(x*9.,.1,.5)).x*.25; float d=smoothstep(.30,.66,b)*smoothstep(0.,.03,x)*smoothstep(1.,.93,x); d*=1.-.85*smoothstep(.018,.0,abs(x-.62)); d*=.88+.24*nz(vL*.0014).w;
        vec3 c=mix(uCa,uCb,smoothstep(.3,.7,nz(vec3(x*2.3,.9,.4)).y)); vec3 w=vP-uAir.c; float along=dot(w,uAir.sun); float off=length(w-uAir.sun*along); float sh=along<0.?smoothstep(uRR.z*.94,uRR.z*1.03,off):1.; c*=uKeyCol*.42*mix(.05,1.,sh);
        vec4 f=airRay(uAir,normalize(vP)); float a=clamp(d*.92,0.,1.); c=mix(c,f.rgb+c*uLift,f.a*.75); oCol=vec4(c,a*mix(1.,.62,f.a)*uShow); }`
  });
  const x = new THREE.Mesh(g, m); x.matrixAutoUpdate = false; x.frustumCulled = false; x.renderOrder = 4; (planet.extras ||= []).push(x); return x;
}
