import * as THREE from 'three';
import { G, airUniform } from './env.js';
import { PREC, NOISE, AIR } from './glsl.js';
import { raw, OUT, shared } from './materials.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// Everything behind the world: stars, nebula, suns, moons, two atmospheres, and the
// underside of the cloud deck. Rendered as one full-screen pass.
export class Sky {
  constructor() {
    this.u = {
      ...shared('uNoise', 'uTime'), uInv: { value: new THREE.Matrix4() }, uA: { value: airUniform() }, uB: { value: airUniform() }, uOnB: { value: 0 }, uOnA: { value: 1 },
      uSunD: { value: V(0, 1, 0) }, uSunC: { value: new THREE.Vector4(1, 1, 1, .9995) }, uStar: { value: 1 }, uNebA: { value: V(.1, .02, .16) }, uNebB: { value: V(.01, .08, .14) }, uNebR: { value: new THREE.Matrix3() },
      uMoon: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] }, uMoonC: { value: [V(), V(), V()] }, uMoonL: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uMoonK: { value: 1 }, uHome: { value: -1 }, uEye: { value: -1 },
      uDeck: { value: new THREE.Vector4(300, .4, .2, .0004) }, uDeckOn: { value: 0 }, uDeckC: { value: V(1, 1, 1) }, uDeckK: { value: V() }, uDeckS: { value: V() }, uPri: { value: new THREE.Matrix3() }, uPx: G.uPx, uAur: { value: 0 }, uBow: { value: 0 }, uAurA: { value: V(.1, .9, .5) }, uAurB: { value: V(.5, .2, .9) }
    };
    const m = raw({
      uniforms: this.u, depthTest: false, depthWrite: false,
      vertexShader: `${PREC} in vec3 position; uniform mat4 uInv; out vec3 vR; void main(){ vec4 p=uInv*vec4(position.xy,1.,1.); vR=p.xyz/p.w; gl_Position=vec4(position.xy,1.,1.); }`,
      fragmentShader: PREC + NOISE + AIR + `
      in vec3 vR; ${OUT}
      uniform Air uA; uniform Air uB; uniform float uOnA,uOnB,uStar,uDeckOn,uPx,uMoonK; uniform vec3 uSunD; uniform vec4 uSunC; uniform vec3 uNebA,uNebB; uniform mat3 uNebR,uPri;
      uniform float uAur,uBow; uniform vec3 uAurA,uAurB; uniform vec4 uMoon[3]; uniform vec4 uMoonL[3]; uniform vec3 uMoonC[3]; uniform vec4 uDeck; uniform vec3 uDeckC,uDeckK,uDeckS;
      float deck(vec3 p){ vec3 q=p*.00115+vec3(uTime*uDeck.w,0.,uTime*uDeck.w*.6); float n=nz(q).x*.62+nz(q*2.7+.3).y*.26+nz(q*7.1).x*.14; return smoothstep(1.-uDeck.y,1.-uDeck.y+uDeck.z,n); }
      // curtains of light: a few slices through a folded sheet
      vec3 aurora(vec3 rd){ vec3 o=-uA.c; float r=length(o); vec3 up=o/r; float c=dot(rd,up); if(c<.02) return vec3(0.); vec3 sum=vec3(0.); float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.8;
        for(int i=0;i<30;i++){ float f=(float(i)+j)/30., h=mix(520.,1500.,f*f); float t=(h)/(c+.12); vec3 q=uPri*(rd*t)+vec3(0.); vec2 g=q.xz*.00042; vec4 n=nzl(vec3(g*.9+vec2(uTime*.004,0.),uTime*.006),0.); vec2 w=g+(n.xy-.5)*1.1; float a=nzl(vec3(w*.62,.3+uTime*.003),0.).x; float sh=1.-abs(a-.5)*15.; sh=max(sh,0.); float ray=.45+1.1*nzl(vec3(w*7.,uTime*.03),0.).w; vec3 cc=mix(uAurA,uAurB,smoothstep(.12,.85,f)); sum+=cc*sh*sh*ray*exp(-f*2.1)*smoothstep(0.,.06,f); }
        return sum/30.*smoothstep(.02,.2,c)*(1.-.4*smoothstep(.6,1.,c)); }
      // A rainbow stands round the point opposite the sun: the bright bow 42 degrees out with red outside, the faint one 51 degrees out the other way about, and the sky between them darker
      vec3 hues(float x){ return vec3(exp(-pow((x-.12)/.24,2.))+.30*exp(-pow((x-.98)/.13,2.)),exp(-pow((x-.44)/.21,2.)),exp(-pow((x-.80)/.20,2.)))*smoothstep(-.22,.04,x)*smoothstep(1.24,.94,x); }
      vec3 bow(vec3 rd,vec3 col){ float a=degrees(acos(clamp(dot(rd,-uSunD),-1.,1.))), e=dot(rd,normalize(-uA.c)); if(e<-.02||a>58.) return col; vec3 q=uPri*rd; float k=uBow*(.55+.75*nz(q*1.1+vec3(uTime*.002,0.,0.)).x)*smoothstep(-.02,.02,e); col*=1.-.26*k*smoothstep(42.2,43.4,a)*smoothstep(51.,49.6,a); col+=vec3(.050,.055,.062)*k*smoothstep(41.6,36.,a)*smoothstep(8.,38.,a); return col+hues((42.5-a)/2.1)*k*.46+hues((a-50.3)/3.2)*k*.13; }
      vec3 stars(vec3 d){
        vec3 a=abs(d); vec2 uv; float f; if(a.x>a.y&&a.x>a.z){ uv=d.yz/a.x; f=d.x>0.?1.:2.; } else if(a.y>a.z){ uv=d.xz/a.y; f=d.y>0.?3.:4.; } else { uv=d.xy/a.z; f=d.z>0.?5.:6.; }
        vec3 c=vec3(0.); float few=pow(min(1.,.0017/uPx),1.35); // a small window has big pixels: keep the light the same and only bright stars are left
        for(int k=0;k<3;k++){ float n=k==0?11.:(k==1?27.:64.); vec2 p=uv*n, i=floor(p), q=p-i; vec2 h=h22(i+f*57.+float(k)*131.); float b=h21(i*1.7+f*13.+float(k)*7.);
          float th=k==0?.42:(k==1?.5:.42); if(b>th){ float u=(b-th)/(1.-th), u4=u*u*u*u; vec2 o=(h*.7+.15)-q; float r=length(o)/n, e=max(uPx*(.62+.75*u4),.00038), m=u4*u4*(k==0?11.:(k==1?3.2:.9))+(k==0?.16:(k==1?.07:.035)); m*=few; float s=exp(-r*r/(e*e))*m; if(k==0&&u>.8){ vec2 w=abs(o)/n; s+=(exp(-w.x/(e*.55))*exp(-w.y/(e*7.))+exp(-w.y/(e*.55))*exp(-w.x/(e*7.)))*m*.10; } float tw=.75+.25*sin(uTime*(2.+h.x*5.)+h.y*40.);
            vec3 tc=mix(vec3(1.,.72,.48),vec3(.62,.78,1.),h.x*1.2-.1); c+=s*mix(tc,vec3(1.),.35)*mix(1.,tw,.5); } }
        return c; }
      // Not a moon but a whole world: seas, land, ice and weather, turning slowly. l is how squarely the sun shines on it, e how near the edge
      uniform int uHome; vec3 home(vec3 N,float l,float e){ float t=uTime*.010, c=cos(t), s=sin(t); vec3 n=vec3(c*N.x-s*N.z,N.y,s*N.x+c*N.z); vec4 a=nz(n*.13+.23), b=nz(n*.36+a.xyz*.10+.4), d=nz(n*1.1+b.xyz*.08); float h=a.x*.62+b.y*.30+d.x*.12, land=smoothstep(.520,.545,h), k=abs(n.y)+.14*(d.x-.5);
        vec3 g=mix(vec3(.006,.030,.135),vec3(.015,.150,.290),smoothstep(.42,.53,h)); g=mix(g,mix(vec3(.075,.170,.035),vec3(.46,.33,.15),smoothstep(.40,.60,b.z+.12*(1.-k))),land); g=mix(g,vec3(.82,.88,.94),smoothstep(.80,.86,k)); float w=smoothstep(.50,.74,nz(n*vec3(.20,.46,.20)+b.xyz*.12+uTime*.0006).w*.66+nz(n*vec3(.7,1.3,.7)+b.yzx*.2).w*.42); g=mix(g,vec3(.93,.95,1.),w*.92);
        vec3 o=g*(l*1.55+.006)+vec3(1.,.66,.28)*land*(1.-w)*smoothstep(.62,.80,d.y)*smoothstep(.10,.0,l)*.10; return mix(o,vec3(.16,.42,1.)*(l*1.5+.01),.75*pow(e,7.)); }
      // A giant planet by day, banded like marble, with one great storm on it that looks remarkably like an eye. It looks about, and now and then it blinks.
      // q: place on its disc, right and up. Returns its colour, and how much of the sky it covers
      uniform int uEye; vec4 giant(vec2 q,float lit){
        const float c=.940, s=.342; q=vec2(c*q.x+s*q.y,c*q.y-s*q.x); float z=sqrt(max(1.-dot(q,q),0.)), lat=asin(clamp(q.y,-1.,1.)), lon=atan(q.x,z)+uTime*.004; vec4 a=nz(vec3(lon*.22,lat*.30,.31)), b=nz(vec3(lon*.6+a.x*.4,lat*1.5,.67));
        vec2 e=(q-vec2(-.06,-.13))/vec2(.43,.30); float r=length(e), y=lat+(a.y-.5)*.10+(b.x-.5)*.05; y+=.10*sign(e.y)*exp(-pow(max(r-1.,0.)*2.2,2.))*(1.-min(abs(e.x)*.8,1.)); // the bands part to go round it
        float k=nz(vec3(.13,y*1.15,.42)).x*.6+nz(vec3(.71,y*3.3,.18)).y*.4; vec3 g=mix(vec3(.92,.66,.46),vec3(1.,.95,.78),smoothstep(.34,.60,k)); g=mix(g,vec3(.62,.80,.70),smoothstep(.60,.72,k)*.8); g*=.90+.22*b.w;
        float t=mod(uTime,11.), shut=smoothstep(.0,.22,t)*(1.-smoothstep(.34,.70,t)), lid=1.-shut, oy=e.y/max(lid,.02); float in1=smoothstep(1.02,.94,length(vec2(e.x,oy)));
        vec2 look=vec2(.20*sin(uTime*.23)+.10*sin(uTime*.61),.10*sin(uTime*.17)); vec2 i=(e-look)*vec2(1.43,1.); float ri=length(i), an=atan(i.y,i.x); vec4 w=nz(vec3(cos(an+ri*3.-uTime*.05)*.5,sin(an+ri*3.-uTime*.05)*.5,ri*.22));
        vec3 eye=mix(vec3(1.,.97,.88),vec3(.97,.78,.62),smoothstep(.55,1.,r)); vec3 iris=mix(vec3(.10,.46,.44),vec3(.86,.62,.18),smoothstep(.30,.62,ri+(w.x-.5)*.22)); iris*=.72+.6*w.y; eye=mix(eye,iris,smoothstep(.76,.70,ri)); eye=mix(eye,vec3(.05,.08,.12),max(smoothstep(.34,.29,ri),smoothstep(.09,.0,abs(ri-.73))*.6)); eye=mix(eye,vec3(1.),smoothstep(.12,.08,length(i-vec2(-.18,.24))));
        g=mix(g,mix(g*.80,vec3(.82,.50,.38),.5),smoothstep(1.22,1.,r)*(1.-smoothstep(1.,.9,r))*.8+shut*smoothstep(1.,.9,r)*.6); g=mix(g,eye,in1*step(.03,lid)); return vec4(g*(.55+.5*lit),.42+.44*lit); }
      void main(){ vec4 late=vec4(0.);
        vec3 rd=normalize(vR), nd=uNebR*rd, col=vec3(0.);
        vec4 a=uOnA>.001?airRay(uA,rd)*uOnA:vec4(0.), b=uOnB>.001?airRay(uB,rd)*uOnB:vec4(0.); float T=(1.-a.a)*(1.-b.a);
        if(T*uStar>.004){
          vec4 n1=nz(nd*.55+.1), n2=nz(nd*1.35+n1.xyz*.35), n3=nz(nd*3.4+n2.yxz*.3); float band=exp(-pow(nd.y*1.9+(n1.x-.5)*1.4,2.));
          float d1=smoothstep(.40,.86,n1.x*.55+n2.y*.45), d2=smoothstep(.42,.9,n2.x*.6+n3.x*.4), dust=smoothstep(.45,.75,n3.y*.6+n2.w*.2+n1.y*.3);
          float glow=band*(.35+.9*d2); col=uNebA*(d1*d1*.55+glow*.8)+uNebB*(d2*d2*.35+glow*.55)+vec3(.006,.007,.016); col*=mix(1.,.16,dust*smoothstep(.1,.7,band)); col+=vec3(.75,.7,.85)*pow(max(n3.w*.6+n3.x*.5-.42,0.),2.)*band*.35;
          col+=stars(nd)*(1.+band*.7)*mix(1.,.5,dust*band);
          col*=uStar*T*T*T;
        }
        for(int i=0;i<3;i++){ vec4 m=uMoon[i]; if(m.w<=0.) continue; vec3 md=normalize(m.xyz); float c=dot(rd,md); if(c<=0.) continue; float s2=1.-c*c, r=sin(m.w); if(s2>r*r*1.2) continue; float e=sqrt(s2)/r; float z=sqrt(max(1.-e*e,0.)); vec3 pr=normalize(rd-md*c+1e-6)*e; vec3 N=normalize(pr-md*z); float edge=smoothstep(1.,1.-uPx*2.5/r,e);
          if(i==uEye){ vec3 hi=normalize(-uA.c), rx=normalize(cross(md,hi)), ry=cross(rx,md); late=giant(vec2(dot(pr,rx),dot(pr,ry)),smoothstep(-.35,.75,dot(N,uSunD))); late.a*=edge*uMoonK*smoothstep(-.03,.09,dot(rd,hi)); continue; }
          vec4 q=nz(N*.45+float(i)*.37), q2=nz(N*1.6+float(i)); float tex=.62+.5*q.x+.25*(q2.z-.4)-.18*smoothstep(.5,.62,q.y); float l=max(dot(N,uMoonL[i].xyz),0.); vec3 mc=uMoonC[i]*tex*(l*1.25+.03); if(uMoonL[i].w>0.){ late=vec4(uMoonC[i]*(.72+.28*tex)*(.55+.6*l),edge*uMoonK*smoothstep(.0,.05,l)*smoothstep(-.01,.05,dot(rd,normalize(-uA.c)))); continue; } if(i==uHome){ mc=home(N,l,min(e,1.)); if(e>.98) col+=vec3(.10,.30,.95)*exp(-max(e-1.,0.)*34.)*(.03+max(dot(normalize(pr),uSunD)+.35,0.))*uMoonK*.75; } col=mix(col,mc*uMoonK,edge*(1.-min(a.a,b.a+a.a)*.35)); }
        float sc=dot(rd,uSunD); float disc=smoothstep(uSunC.w-.00006-uPx*uPx*2.,uSunC.w+uPx*.02,sc); vec3 sun=uSunC.rgb*(disc*26.+pow(max(sc,0.),900.)*.8+pow(max(sc,0.),120.)*.10);
        col+=sun*T;
        col=col*(1.-b.a)+b.rgb; col=col*(1.-a.a)+a.rgb+b.rgb*a.a*.22; col+=sun*(1.-T)*.42; col=mix(col,late.rgb,late.a);
        if(uAur>.004) col+=aurora(rd)*uAur*9.;
        if(uDeckOn>.01){ // cloud deck from beneath
          vec3 o=-uA.c; float bq=dot(o,rd), rr=uA.R+uDeck.x, q=bq*bq-dot(o,o)+rr*rr; if(q>0.&&length(o)<rr){ float t=-bq+sqrt(q); vec3 w=o+rd*t, l=uPri*w; float d=deck(l); if(d>.003){ vec3 up=normalize(o); float el=dot(rd,up); float d2=deck(l+uPri*uSunD*55.); float lit=mix(1.15,.42,d2*d), sil=pow(max(dot(rd,uSunD),0.),10.)*(1.-d*.75);
            vec3 cc=uDeckC*(uDeckK*(lit*.62+sil*1.6)+uDeckS*.8); float hz=smoothstep(.42,.05,el); vec3 sky=airRamp(uA,pow(1.-clamp(el,0.,1.),uA.horW))+airGlow(uA,rd,1.); cc=mix(cc,sky,hz*.92); col=mix(col,cc,d*uDeckOn*mix(.95,.5,hz)*smoothstep(-.01,.05,el)); } } }
        if(uBow>.004) col=bow(rd,col);
        oCol=vec4(col,1.); }`
    });
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), m); this.mesh.frustumCulled = false; this.mesh.renderOrder = -100; this.mesh.matrixAutoUpdate = false;
  }
}
