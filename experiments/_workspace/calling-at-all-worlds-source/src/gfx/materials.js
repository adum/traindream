import * as THREE from 'three';
import { G } from './env.js';
import { PREC, NOISE, AIR, SHADOW, LIGHT, QUAT } from './glsl.js';

const raw = o => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, ...o });
const VS_HEAD = `${PREC}
uniform mat4 modelMatrix; uniform mat4 viewMatrix; uniform mat4 projectionMatrix;
`;
const OUT = `layout(location=0) out highp vec4 oCol;
`;
const shared = (...names) => Object.fromEntries(names.map(n => [n, G[n]]));
const LIT = ['uNoise', 'uTime', 'uShA', 'uShB', 'uShMA', 'uShMB', 'uShP', 'uUp', 'uL0a', 'uL0b', 'uL0c', 'uL1p', 'uL1c', 'uHp', 'uHd', 'uHc', 'uSeaS', 'uSeaC', 'uCaus', 'uCausX', 'uCausZ', 'uHall', 'uHallB', 'uHallL', 'uHallM', 'uHallC', 'uJam', 'uJamC', 'uJamT', 'uJamK', 'uJamA', 'uJamB'];

const BUMP = `
vec3 bumpN(vec3 P,vec3 N,float h){ vec3 dx=dFdx(P),dy=dFdy(P); float hx=dFdx(h),hy=dFdy(h); vec3 r1=cross(dy,N),r2=cross(N,dx); float det=dot(dx,r1); vec3 g=sign(det)*(hx*r1+hy*r2); return normalize(abs(det)*N-g+N*1e-9); }
`;

// ------------------------------------------------------------------ props
const PROP_VS = `
in vec3 position; in vec4 normal; in vec4 aCol; in vec4 aMat;
#ifdef INST
in vec4 iPos; in vec4 iRot; in vec4 iTint; in vec4 iMisc;
#endif
uniform float uTime; uniform vec4 uWind;
uniform vec4 uProp;   // sway amount, -, -, -
out vec3 vP; out vec3 vN; out vec3 vO; out vec4 vC; out vec4 vM; out vec2 vI;
#ifdef INSIDE
flat out vec3 vE; // where the viewer is, in the axes and the measure of this copy: what is inside it can be drawn on its skin
#endif
${QUAT}
USERVS
void main(){
  vec3 p=position,n=normal.xyz; vec3 tint=vec3(1.); float glow=1.,phase=0.; vI=vec2(0.);
  vO=position;
#ifdef INST
  phase=iMisc.y; tint=iTint.rgb; glow=iTint.a; vI=vec2(phase,iMisc.w);
  #ifdef ANIM
  anim(p,n,phase);
  #endif
  p.y*=iMisc.x; n.y/=iMisc.x;
  float dist=length((modelMatrix*vec4(iPos.xyz,1.)).xyz);
  float keep=1.-smoothstep(iMisc.z*.78,iMisc.z,dist);
  p=qrot(iRot,p*iPos.w*keep); n=qrot(iRot,n);
#ifdef INSIDE
  vE=qrot(vec4(-iRot.xyz,iRot.w),-(transpose(mat3(modelMatrix))*(modelMatrix*vec4(iPos.xyz,1.)).xyz))/max(iPos.w,1e-4); vE.y/=iMisc.x;
#endif
  float f=aMat.w*uProp.x*iPos.w;
  if(f>0.){ float g=uTime*uWind.w; vec3 q=iPos.xyz+p; float a=sin(g*1.3+dot(q,vec3(.043,.031,.051))+phase*.35)+.5*sin(g*2.9+phase+dot(q,vec3(.13,.11,.17))); p+=uWind.xyz*f*(a*.5+.35); }
  p+=iPos.xyz;
#else
  #ifdef ANIM
  anim(p,n,0.);
  #endif
#endif
  vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=mat3(modelMatrix)*n;
  vC=vec4(aCol.rgb*aCol.rgb*tint,aCol.a); vM=vec4(aMat.rgb,glow);
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const PROP_FS = `
in vec3 vP; in vec3 vN; in vec3 vO; in vec4 vC; in vec4 vM; in vec2 vI;
#ifdef INSIDE
flat in vec3 vE;
#endif
uniform vec4 uLook;  // grain amount, grain scale, rim, glow gain
#ifdef SHOW
uniform float uShow;
#endif
${OUT}
#ifdef GLAZE
float gAl=1.; // how much of what is behind a pane it hides
#endif
USERFS
void main(){
#ifdef SHOW
  if(uShow<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>uShow) discard; // something big far off comes in as a stipple
#endif
  Surf s; vec3 N=normalize(vN);
#ifdef DOUBLE
  if(!gl_FrontFacing) N=-N;
#endif
#ifdef RUNS
  vec4 g=nz(vO*uLook.y); // the phase is how far this has rolled, and paint must not change with every metre
#else
  vec4 g=nz(vO*uLook.y+vI.x*3.7);
#endif
  float k=(g.x-.5)*.9+(g.w-.5)*.5;
  s.alb=vC.rgb*(1.+k*uLook.x); s.N=N; s.rough=clamp(vM.x+k*.12,.04,1.); s.metal=vM.y; s.ao=vC.a; s.trans=vI.y;
  float e=vM.z*vM.z*12.*vM.w*uLook.w; s.emi=vC.rgb*e;
#ifdef USER
  user(s);
#endif
  vec3 c=shade(s,vP);
#ifdef RIM
  vec3 V=-normalize(vP); float r=pow(1.-max(dot(N,V),0.),3.); c+=r*uLook.z*uAmbSky*(.4+s.alb)*s.ao;
#endif
#ifdef GLAZE
  vec3 c0=uJam.x>0.?jam(c,vP):c;
#endif
#ifdef ADD
  c*=1.-airFog(uAir,vP).a;
#else
  #ifndef NO_HAZE
  c=hazed(c,vP);
  #endif
#endif
  #ifdef GLAZE
  vec4 gf=airFog(uAir,vP); oCol=vec4(c0*gAl*(1.-gf.a)+gf.rgb*gf.a,1.-(1.-gAl)*(1.-gf.a)); return; // the haze this side of the pane covers what is seen through it as well
  #endif
  oCol=vec4(c,1.);
}`;

// The flex value says how far a point gives in the wind. A model whose own movement reads the same value as something else (which axle a wheel
// is on, which limb this is, which sail) must not be blown about by it as well: wheels would leave their axles, and arms their shoulders.
const windOn = o => o.sway ?? (/aMat\.w/.test(o.anim || '') ? 0 : 1);

export function propMaterial(env, o = {}) {
  const d = {}; if (o.inst) d.INST = 1; if (o.double) d.DOUBLE = 1; if (o.onTrain) d.ON_TRAIN = 1; if (o.noShadow) d.NO_SHADOW = 1; if (o.anim) d.ANIM = 1; if (o.user) d.USER = 1; if (o.noHaze) d.NO_HAZE = 1; if (o.rim !== 0) d.RIM = 1; if (o.additive) d.ADD = 1; if (o.show) d.SHOW = 1; if (o.glaze) d.GLAZE = 1; if (o.noHall) d.NO_HALL = 1; if (o.runs) d.RUNS = 1; if (o.thin) d.THIN = 1; if (o.inside) d.INSIDE = 1; if (o.soft) d.SOFT = 1;
  const m = raw({
    defines: d,
    uniforms: { ...shared(...LIT, 'uWind'), ...env.u, uProp: { value: new THREE.Vector4(windOn(o), 0, 0, 0) }, uLook: { value: new THREE.Vector4(o.grain ?? 0.22, o.grainScale ?? 0.17, o.rim ?? 0.5, o.glowGain ?? 1) }, ...(o.show ? { uShow: o.show } : {}), ...(o.uniforms || {}) },
    vertexShader: VS_HEAD + PROP_VS.replace('USERVS', o.anim || ''),
    fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + PROP_FS.replace('USERFS', o.user || ''),
    side: o.double ? THREE.DoubleSide : THREE.FrontSide
  });
  if (o.additive) { m.transparent = true; m.blending = THREE.AdditiveBlending; m.depthWrite = false; } if (o.glaze) { m.transparent = true; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; }
  return m;
}
const depthCache = new Map();
export function propDepth(inst, o = {}) {
  const key = (inst ? 1 : 0) + '|' + (o.kind || '') + '|' + (o.anim ? o.anim.length : 0) + '|' + windOn(o);
  if (depthCache.has(key)) return depthCache.get(key);
  const d = {}; if (inst) d.INST = 1; if (o.anim) d.ANIM = 1;
  const m = raw({ defines: d, uniforms: { ...shared('uTime', 'uWind'), uProp: { value: new THREE.Vector4(windOn(o), 0, 0, 0) }, ...(o.uniforms || {}) }, vertexShader: VS_HEAD + PROP_VS.replace('USERVS', o.anim || ''), fragmentShader: PREC + 'void main(){}', side: THREE.DoubleSide, colorWrite: false });
  depthCache.set(key, m); return m;
}

// ------------------------------------------------------------------ terrain
const GND_VS = `
in vec3 position; in vec4 normal; in vec4 aMask; in vec4 aSt;
uniform Air uAir; uniform mat3 uPri;
out vec3 vP; out vec3 vL; out vec3 vN; out vec4 vMask; out vec4 vSt;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vL=uPri*(w.xyz-uAir.c); vN=normal.xyz; vMask=aMask; vSt=aSt; gl_Position=projectionMatrix*viewMatrix*w; }`;
const GND_FS = `
in vec3 vP; in vec3 vL; in vec3 vN; in vec4 vMask; in vec4 vSt;
uniform mat3 uPrf; uniform vec3 uOff; uniform vec4 uCloud; uniform vec3 uCloudCol;
#ifdef FAR
uniform Air uFore; uniform float uForeOn; uniform float uShow;
#endif
${OUT}
${BUMP}
// Broken cloud deck: x altitude, y cover, z softness, w drift
float deck(vec3 p){ vec3 q=p*.00115+vec3(uTime*uCloud.w,0.,uTime*uCloud.w*.6); float n=nz(q).x*.62+nz(q*2.7+.3).y*.26+nz(q*7.1).x*.14; return smoothstep(1.-uCloud.y,1.-uCloud.y+uCloud.z,n); }
struct Gnd{ vec3 alb; float rough; float metal; vec3 emi; float bump; float ao; float trans; vec3 nrm; };
uniform vec4 uSea; uniform vec3 uSeaA; uniform vec3 uSeaB; uniform vec3 uSeaE;
GROUND
void main(){
#ifdef FAR
  if(uShow<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>uShow) discard; // a new planet fades in as a stipple
#endif
  vec3 up=normalize(vL), n=normalize(vN); float slope=1.-dot(n,up), dist=length(vP);
  Gnd g; g.alb=vec3(.4); g.rough=.95; g.metal=0.; g.emi=vec3(0.); g.bump=0.; g.ao=1.; g.trans=0.; g.nrm=vec3(0.);
  ground(vL+uOff,vSt,vMask,n,up,slope,dist,g);
  Surf s; s.alb=g.alb; s.rough=g.rough; s.metal=g.metal; s.emi=g.emi; s.ao=g.ao; s.trans=g.trans;
#ifdef RELIEF
  s.N=normalize(uPrf*normalize(n+g.nrm));
#else
  s.N=normalize(uPrf*normalize(n+g.nrm*(1.-smoothstep(140.,420.,dist))));
#endif
  // from high up the sea is painted on the ground, near and far alike, so the detailed strip leaves no edge
  if(uSea.x>.5){ float dp=uSea.y-vSt.w; float w=smoothstep(-.6,1.2,dp);
#ifndef FAR
    w*=smoothstep(350.,1100.,dist);
#endif
    if(w>0.){ vec4 wn=nz(vL*.012+uTime*.01); s.alb=mix(s.alb,mix(uSeaA,uSeaB,smoothstep(0.,16.,dp)),w); s.rough=mix(s.rough,.30,w); s.N=normalize(mix(s.N,uPrf*normalize(up+(wn.xyw-.5)*.05),w)); s.emi=mix(s.emi,uSeaE*(.22+1.5*exp(-max(dp,0.)*.20)+.9*smoothstep(.44,.70,nz(vL*.0030+vec3(uTime*.003,0.,0.)).x*.65+nz(vL*.0011).y*.35)),w); } }
  vec3 c=shade(s,vP);
  c=hazed(c,vP);
#if CLOUDS
  float hc=length(uAir.c)-uAir.R;
  if(hc>uCloud.x*.8){ // looking down through the deck
    vec3 o=-uAir.c, rd=normalize(vP); float b=dot(o,rd), rr=uAir.R+uCloud.x, q=b*b-dot(o,o)+rr*rr;
    if(q>0.){ float t=-b-sqrt(q); if(t>0.&&t<dist){ vec3 w=o+rd*t; vec3 l=transpose(uPrf)*w; float d=deck(l); vec3 cu=normalize(w); float lit=max(dot(cu,uKeyDir),0.);
      vec3 cc=uCloudCol*(uKeyCol*(.25+.75*lit)*.8+uAmbSky*.9); cc*=.8+.3*deck(l+uPri_dir()*40.); vec4 f=airFog(uAir,rd*t); cc=mix(cc,f.rgb,f.a); c=mix(c,cc,d*.94*smoothstep(uCloud.x*.8,uCloud.x*1.15,hc)); } }
  }
#endif
#ifdef FAR
  if(uForeOn>.001){ vec4 f=airRay(uFore,normalize(vP)); float th=1.-f.a*uForeOn, el=dot(normalize(vP),normalize(-uFore.c)), k=.40*smoothstep(.10,.42,el)*f.a*uForeOn; vec3 thin=c*th+f.rgb*uForeOn; c=mix(thin,f.rgb*.62+c*.85,k); }
#endif
  oCol=vec4(c,1.);
}`;
export function groundMaterial(planet, far) {
  const W = planet.world, u = planet.env.u, d = { CLOUDS: W.clouds ? 1 : 0 }; if (far) { d.FAR = 1; d.NO_SHADOW = 1; if (W.relief) d.RELIEF = 1; }
  const c = W.clouds || {};
  const m = raw({
    defines: d,
    uniforms: { ...shared(...LIT), ...u, uPri: { value: new THREE.Matrix3() }, uPrf: { value: new THREE.Matrix3() }, uOff: { value: new THREE.Vector3(...planet.off) }, uCloud: { value: new THREE.Vector4(c.alt ?? 300, c.above ?? c.cover ?? 0.4, c.soft ?? 0.2, c.drift ?? 0.0004) }, uCloudCol: { value: new THREE.Vector3(...(c.col || [1, 1, 1])) }, ...(far ? { uFore: { value: null }, uForeOn: { value: 0 }, uShow: planet.uShow } : {}), uSea: { value: new THREE.Vector4(W.water !== undefined && !W.ownSea ? 1 : 0, W.water ?? 0, 0, 0) }, uSeaE: { value: new THREE.Vector3(...(W.waterLook?.farGlow || [0, 0, 0])) }, uSeaA: { value: new THREE.Vector3(...(W.waterLook?.farA || W.waterLook?.shallow || [.1, .3, .3])) }, uSeaB: { value: new THREE.Vector3(...(W.waterLook?.farB || W.waterLook?.deep || [.01, .08, .14])) }, ...(W.uniforms ? W.uniforms(planet) : {}) },
    vertexShader: VS_HEAD + AIR + GND_VS,
    fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `uniform mat3 uPri; vec3 uPri_dir(){ return normalize(uPri*uKeyDir); }\n` + GND_FS.replace('GROUND', W.ground),
    side: far ? THREE.FrontSide : THREE.FrontSide
  });
  return m;
}

// ------------------------------------------------------------------ water
const WATER_VS = `
in vec3 position; in vec4 aSt; uniform Air uAir; uniform mat3 uPri;
out vec3 vP; out vec3 vL; out vec4 vSt;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vL=uPri*(w.xyz-uAir.c); vSt=aSt; gl_Position=projectionMatrix*viewMatrix*w; }`;
const WATER_FS = `
in vec3 vP; in vec3 vL; in vec4 vSt;
uniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uSeaA; uniform vec3 uSeaB; uniform vec4 uWater; // clarity, ripple, foam, glow
uniform mat3 uPrf; uniform vec3 uGlow; uniform sampler2D uMirror; uniform vec4 uMir; // on, strength, distortion
uniform vec2 uRes;
${OUT}
${BUMP}
void main(){
  vec3 up=normalize(uPrf*vL); float dist=length(vP), dep=max(vSt.z,0.);
  vec3 q=vL*.11; float t=uTime;
  vec4 a=nz(q+vec3(t*.022,0.,t*.015)), b=nz(q*2.3-vec3(t*.03,t*.01,0.)), c2=nz(q*.23+vec3(0.,0.,t*.006));
  vec3 g=(vec3(a.x,a.y,a.w)-.5)*1.1+(vec3(b.y,b.x,b.w)-.5)*.7+(vec3(c2.y,c2.w,c2.x)-.5)*.6;
  float amp=uWater.y*mix(1.,.25,smoothstep(40.,420.,dist));
  vec3 N=normalize(up+(g-up*dot(g,up))*amp);
  vec3 V=-normalize(vP); float nv=max(dot(N,V),.02), F=.02+.98*pow(1.-nv,5.);
  vec3 R=reflect(-V,N); float cr=max(dot(R,up),.02); R=normalize(R+up*(cr-dot(R,up)));
  vec3 sky=airRamp(uAir,pow(1.-clamp(dot(R,up),0.,1.),uAir.horW))+airGlow(uAir,R,.8);
  F=max(F,uMir.w*mix(.6,1.,F)); if(uMir.x>.5){ vec2 uv=gl_FragCoord.xy/uRes; vec2 d=vec2(dot(g,vec3(1.,.3,0.)),dot(g,vec3(0.,.4,1.)))*uMir.z*mix(1.,.25,smoothstep(10.,300.,dist)); uv.x=1.-uv.x; vec4 m=texture(uMirror,clamp(uv+d,.001,.999)); sky=mix(sky,m.rgb,uMir.y); }
  float sh=shadowAt(vP,up,1.);
  vec3 H=normalize(uKeyDir+V); float nh=max(dot(N,H),0.); float sp=pow(nh,420.)*22.+pow(nh,60.)*.6;
  float k=1.-exp(-dep*uWater.x); vec3 body=mix(uShallow,uDeep,k);
  vec3 col=body*(uAmbSky*.75+uKeyCol*max(dot(up,uKeyDir),0.)*.55*mix(.55,1.,sh)+trainLight(vP,up,.5));
  col=mix(col,sky,F)+uKeyCol*sp*sh*step(0.,dot(up,uKeyDir));
  col+=uGlow*uWater.w*(pow(smoothstep(.52,.86,a.x*.6+c2.y*.5),2.)*.35+smoothstep(1.7,0.,dep)*.75);
#ifdef ICE
  { vec4 i1=nz(vL*.031),i2=nz(vL*.10+i1.xyz*.2),i3=nz(vL*.7); float cr=smoothstep(.020,.0,abs(i1.x-.5))+smoothstep(.016,.0,abs(i2.x-.5))*.7+smoothstep(.02,.0,abs(i2.y-.5))*.35; float fr=smoothstep(.50,.72,i1.y*.6+i2.w*.5); float dl=max(dot(up,uKeyDir),0.); col=mix(col,vec3(.62,.80,.92)*(uAmbSky+uKeyCol*dl*sh),clamp(cr*.55*smoothstep(300.,60.,dist)+fr*.55+i3.w*.06,0.,.9)); }
#endif
  float foam=uWater.z*smoothstep(.55,.0,dep-.25*sin(t*1.1+a.x*9.)-.1)*smoothstep(.35,.62,b.x+a.w*.2);
  col=mix(col,uAmbSky*.9+uKeyCol*.7*sh,foam*.8);
  col=hazed(col,vP);
  float al=clamp(mix(k*1.05+.12,1.,F)+foam,0.,1.)*smoothstep(-.25,.12,vSt.z)*(1.-smoothstep(350.,1100.,dist));
  oCol=vec4(col,al);
}`;
export function waterMaterial(planet) {
  const w = planet.world.waterLook || {};
  const v = (c, d) => new THREE.Vector3(...(c || d));
  return raw({
    defines: w.ice ? { ICE: 1 } : {}, transparent: true, depthWrite: false,
    uniforms: { ...shared(...LIT, 'uRes'), ...planet.env.u, uPri: { value: new THREE.Matrix3() }, uPrf: { value: new THREE.Matrix3() }, uShallow: { value: v(w.shallow, [0.1, 0.35, 0.35]) }, uDeep: { value: v(w.deep, [0.01, 0.07, 0.12]) }, uWater: { value: new THREE.Vector4(w.clarity ?? 0.35, w.ripple ?? 0.16, w.foam ?? 0.6, w.glow ?? 0) }, uGlow: { value: v(w.glowCol, [0, 0, 0]) }, uSeaA: { value: v(w.farA || w.shallow, [.1, .3, .3]) }, uSeaB: { value: v(w.farB || w.deep, [.01, .08, .14]) }, uMirror: { value: null }, uMir: { value: new THREE.Vector4(0, w.mirror ?? 0.9, w.bend ?? 0.02, w.base ?? 0) } },
    vertexShader: VS_HEAD + AIR + WATER_VS, fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + WATER_FS
  });
}
export { raw, VS_HEAD, OUT, shared, LIT, BUMP };
