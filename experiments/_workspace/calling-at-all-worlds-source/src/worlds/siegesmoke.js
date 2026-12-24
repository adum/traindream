import * as THREE from 'three';
import { raw, VS_HEAD, OUT, shared, LIT } from '../gfx/materials.js';
import { PREC, NOISE, AIR, SHADOW, LIGHT } from '../gfx/glsl.js';

// All the smoke, dust, spray and sparks of the siege: soft round clouds that fly by themselves in the vertex program, so that nothing is sent to the graphics card once they
// are made. Those with a period come again and again by the clock, like the smoke of a chimney; the others have their one moment on the battle's own clock.
// Each is { p: where, v: how fast at first, at: when, life, size: [at first, at the end], col: [r, g, b, how thick], drag, fall: metres a second squared, every: period, blow: how much the wind takes it, own: with a period, but by the battle's clock }
// with a thickness below nothing it is fire and gives light of its own
export class Smoke {
  constructor(P, foot, list, wind) {
    const n = Math.max(1, list.length), a = new Float32Array(n * 20), g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    list.forEach((o, i) => a.set([o.p.x, o.p.y, o.p.z, o.at, o.v.x, o.v.y, o.v.z, o.life, ...o.col, o.size[0], o.size[1], o.drag ?? 1, (i * 2.39996) % 6.283, o.fall || 0, o.every || 0, o.blow || 0, o.own ? 1 : 0], i * 20)); if (!list.length) a.fill(-1e6);
    const b = new THREE.InstancedInterleavedBuffer(a, 20, 1); ['iP', 'iV', 'iC', 'iD', 'iE'].forEach((k, j) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(b, 4, j * 4))); g.instanceCount = n; this.u = { uNow: { value: -1e6 }, uFoot: { value: foot.clone() }, uBlow: { value: wind.clone() } };
    const m = raw({
      uniforms: { ...shared(...LIT), ...P.env.u, ...this.u }, transparent: true, depthWrite: false, defines: { NO_SHADOW: 1 }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: VS_HEAD + `in vec3 position; in vec4 iP; in vec4 iV; in vec4 iC; in vec4 iD; in vec4 iE; uniform float uNow,uTime; uniform vec3 uFoot,uBlow; out vec2 vQ; out vec4 vC; out vec4 vK; out vec3 vP; out vec3 vR; out vec3 vU; out vec3 vF;
        void main(){ float age=iE.y>0.?mod((iE.w>.5?uNow:uTime)-iP.w,iE.y):uNow-iP.w, t=age/iV.w; if(t<0.||t>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec3 up=normalize(uFoot+iP.xyz), l=iP.xyz+iV.xyz*(1.-exp(-age*iD.z))/iD.z-up*.5*iE.x*age*age+uBlow*iE.z*age*age/(age+1.5);
          vec3 c=(modelMatrix*vec4(l,1.)).xyz; float sz=mix(iD.x,iD.y,1.-pow(1.-t,2.2)); vec3 f=normalize(c), r=normalize(cross(f,vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]))), u=cross(r,f); float a=iD.w+age*.22*sin(iD.w*7.), ca=cos(a), sa=sin(a); vec2 q=position.xy, w=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca);
          vP=c+(r*w.x+u*w.y)*sz; vQ=q; vR=r*ca+u*sa; vU=u*ca-r*sa; vF=f; vC=iC; vK=vec4(t,iD.w,smoothstep(1.5,9.,length(c)-sz*.5),sz); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `in vec2 vQ; in vec4 vC; in vec4 vK; in vec3 vP; in vec3 vR; in vec3 vU; in vec3 vF; ${OUT}
        void main(){ float r2=dot(vQ,vQ); if(r2>1.) discard; vec3 q=vec3(vQ*.42,vK.y*3.1+vK.x*.35); vec4 n=nz(q), m=nz(q*2.6+n.xyz*.2); float d=1.-sqrt(r2), a=smoothstep(.02,.62,d+(n.x-.5)*1.05+(m.y-.5)*.45-.06)*smoothstep(0.,.07,vK.x)*pow(1.-vK.x,1.25)*min(abs(vC.a),1.)*vK.z; if(a<.004) discard;
          float z=sqrt(max(1.-r2,0.)); vec3 N=normalize(vR*(vQ.x+(n.y-.5)*1.1)+vU*(vQ.y+(n.w-.5)*1.1)-vF*z*.9), c; float w=clamp(dot(N,uKeyDir)*.55+.45,0.,1.); if(vC.a>=0.) c=vC.rgb*(uKeyCol*w*w*.9+mix(uAmbGnd,uAmbSky,dot(N,uUp)*.5+.5)*1.15+trainLight(vP,N,.6)*1.2); else c=vC.rgb*(.4+m.x*1.4);
          vec4 f=airFog(uAir,vP); c=mix(c,f.rgb,f.a); oCol=vec4(c*a,vC.a<0.?a*.35:a); }`
    });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.renderOrder = 44;
  }
  dispose() { this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
