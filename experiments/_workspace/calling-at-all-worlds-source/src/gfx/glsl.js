// Shared GLSL. All positions in shaders are relative to the camera, so a ride
// that covers hundreds of thousands of units keeps full float precision.
export const PREC = /* glsl */`
precision highp float; precision highp int;
precision highp sampler2D; precision highp sampler3D; precision highp sampler2DShadow;
`;

export const NOISE = /* glsl */`
uniform sampler3D uNoise;
uniform float uTime;
vec4 nz(vec3 p){ return texture(uNoise,p); }
vec4 nzl(vec3 p,float l){ return textureLod(uNoise,p,l); }
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float sat(float x){ return clamp(x,0.,1.); }
vec3 sat(vec3 x){ return clamp(x,0.,1.); }
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`;

// One atmosphere, valid from the ground to deep space. Colours are authored as
// zenith / mid / horizon; the amount of air along the ray does the rest.
export const AIR = /* glsl */`
struct Air{ vec3 c; float R; float H; float dens; float fogK; vec3 zen; vec3 mid; vec3 hor; vec3 glow; vec3 far; vec3 sun; float glowPow; float horW; float night; float fogMax; float edge; };
vec3 airRamp(Air a,float x){ x=clamp(x,0.,1.); vec3 lo=mix(a.zen,a.mid,smoothstep(0.,.62,x)); return mix(lo,a.hor,smoothstep(.45,1.,x)); }
vec3 airGlow(Air a,vec3 rd,float x){ float s=max(dot(rd,a.sun),0.); return a.glow*(pow(s,a.glowPow)*.55+pow(s,a.glowPow*7.)*.75)*mix(.3,1.,x); }
// A ray that leaves without touching ground. rgb is premultiplied.
vec4 airRay(Air a,vec3 rd){
  vec3 o=-a.c; float r=length(o); vec3 up=o/r; float c=dot(rd,up);
  float rm=r*sqrt(max(1.-c*c,0.));
  float k=sqrt(1.5707963*r/a.H), eh=exp(-max(r-a.R,0.)/a.H), m, x;
  vec3 pc=up;
  if(c>=0.){ m=eh*k/((k-1.)*c+1.); x=pow(1.-c,a.horW)*pow(eh,.7); }
  else{
    float et=exp(-max(rm-a.R,0.)/a.H), k2=sqrt(1.5707963*max(rm,a.R*.5)/a.H);
    m=max(2.*k2*et-eh*k/((1.-k)*c+1.),0.); x=pow(et,.7); pc=normalize(o-rd*(r*c));
  }
  float op=1.-exp(-m*a.dens), day=smoothstep(-.28,.22,dot(pc,a.sun));
  vec3 col=airRamp(a,x)*mix(a.night,1.,day)+a.far*day+airGlow(a,rd,x);
  if(c<0.) col*=1.+a.edge*smoothstep(2.,9.,(r-a.R)/a.H); // the bright line of air around a night world, seen from space
  return vec4(col*op,op);
}
// Haze between the camera and a point on or near the planet
vec4 airFog(Air a,vec3 P){
  float d=length(P); vec3 rd=P/max(d,1e-4), o=-a.c; float r=length(o); vec3 up=o/r;
  vec3 q=P-a.c; float rq=length(q);
  float ha=max(r-a.R,0.)/a.H, hb=max(rq-a.R,-40.)/a.H, dh=hb-ha;
  float t=abs(dh)>1e-3?(exp(-ha)-exp(-hb))/dh:exp(-ha);
  float near=a.fogK*d*t;
  float k=sqrt(1.5707963*rq/a.H), cp=max(dot(-rd,q/rq),0.);
  float far=a.fogK*a.H*exp(-hb)*k/((k-1.)*cp+1.);
  float m=mix(near,far,smoothstep(1.2,3.5,ha));
  float op=(1.-exp(-m))*a.fogMax;
  float c=dot(rd,up), x=c>=0.?pow(1.-c,a.horW)*exp(-ha*.7):exp(-ha*.35);
  float day=smoothstep(-.28,.22,dot(q/rq,a.sun));
  vec3 col=airRamp(a,x)*mix(a.night,1.,day)+a.far*day*.7+airGlow(a,rd,x)*.8;
  return vec4(col,op);
}
`;

export const SHADOW = /* glsl */`
uniform sampler2DShadow uShA; uniform sampler2DShadow uShB;
uniform mat4 uShMA; uniform mat4 uShMB; uniform vec4 uShP;
float shTap(sampler2DShadow s,vec3 u,vec2 o){ return texture(s,vec3(u.xy+o,u.z)); }
#ifdef SOFT
float shWide(sampler2DShadow s,vec3 u,float t){ float a=0.; for(int i=0;i<25;i++){ vec2 o=vec2(float(i%5)-2.,float(i/5)-2.); a+=shTap(s,u,o*t*1.15)*(3.-abs(o.x))*(3.-abs(o.y)); } return a/81.; } // for great walls that the sun only grazes, where the steps of the map would show as teeth
#endif
float shadowAt(vec3 P,vec3 N,float nl){
#ifdef NO_SHADOW
  return 1.;
#else
  if(uShP.z<.01) return 1.;
  float bias=1.6-nl;
  vec3 a=(uShMA*vec4(P+N*uShP.x*bias*1.6,1.)).xyz;
  vec2 e=abs(a.xy-.5);
  float m=max(e.x,e.y), sh=1.;
  if(m<.49&&a.z<1.){
    float t=uShP.w;
#ifdef SOFT
    sh=shWide(uShA,a,t*1.4);
#else
    sh=shTap(uShA,a,vec2(0))*.28;
    sh+=(shTap(uShA,a,vec2(t,t*.4))+shTap(uShA,a,vec2(-t*.4,t))+shTap(uShA,a,vec2(-t,-t*.4))+shTap(uShA,a,vec2(t*.4,-t)))*.18;
#endif
  }
  float w=smoothstep(.44,.49,m);
  if(w>0.){
    vec3 b=(uShMB*vec4(P+N*uShP.y*bias*1.6,1.)).xyz; vec2 f=abs(b.xy-.5); float n=max(f.x,f.y), s2=1.;
    if(n<.49&&b.z<1.){
      float t=uShP.w;
#ifdef SOFT
      s2=shWide(uShB,b,t);
#else
      s2=(shTap(uShB,b,vec2(t*.5,t*.2))+shTap(uShB,b,vec2(-t*.2,t*.5))+shTap(uShB,b,vec2(-t*.5,-t*.2))+shTap(uShB,b,vec2(t*.2,-t*.5)))*.25;
#endif
      s2=mix(s2,1.,smoothstep(.4,.49,n));
    }
    sh=mix(sh,s2,w);
  }
  return mix(1.,sh,uShP.z);
#endif
}
`;

export const LIGHT = /* glsl */`
uniform vec3 uKeyDir; uniform vec3 uKeyCol; uniform vec3 uAmbSky; uniform vec3 uAmbGnd; uniform vec3 uUp;
uniform Air uAir;
uniform vec3 uL0a; uniform vec3 uL0b; uniform vec4 uL0c;   // warm strip of carriage windows (w = reach)
uniform vec3 uL1p; uniform vec4 uL1c;                      // bottled star and engines
uniform vec3 uHp; uniform vec3 uHd; uniform vec4 uHc;      // headlamp cone
struct Surf{ vec3 alb; vec3 N; float rough; float metal; vec3 emi; float ao; float trans; };
vec3 envAt(vec3 R,float rough){
  float c=dot(R,uUp);
  vec3 sky=airRamp(uAir,pow(1.-clamp(c,0.,1.),uAir.horW))*(uAir.dens>0.?1.:0.)+airGlow(uAir,R,.6)*(1.-rough*.7);
  vec3 col=mix(uAmbGnd*.75,sky,smoothstep(-.06-rough*.7,.06+rough*.7,c));
  return mix(col,mix(uAmbGnd,uAmbSky,c*.5+.5),rough*rough);
}
vec3 trainLight(vec3 P,vec3 N,float wrap){
  vec3 c=vec3(0.);
#ifndef ON_TRAIN
  vec3 ab=uL0b-uL0a; float t=clamp(dot(P-uL0a,ab)/max(dot(ab,ab),.01),0.,1.); vec3 d=uL0a+ab*t-P; float r2=dot(d,d), R2=uL0c.w*uL0c.w;
  if(r2<R2){ float f=1.-r2/R2; c+=uL0c.rgb*f*f/(1.+r2*.03)*(max(dot(N,d)/sqrt(r2+.01),0.)*(1.-wrap)+wrap); }
#endif
  vec3 e=uL1p-P; float q2=dot(e,e), S2=uL1c.w*uL1c.w;
  if(q2<S2){ float f=1.-q2/S2; c+=uL1c.rgb*f*f/(1.+q2*.02)*(max(dot(N,e)/sqrt(q2+.01),0.)*(1.-wrap)+wrap); }
#ifndef ON_TRAIN
  vec3 h=P-uHp; float hd=length(h), ca=dot(h,uHd)/max(hd,.01);
  if(ca>.8&&hd<uHc.w){ float f=1.-hd/uHc.w; c+=uHc.rgb*smoothstep(.86,.985,ca)*f*f*(max(-dot(N,h)/hd,0.)*(1.-wrap)+wrap); }
#endif
  return c;
}
uniform vec4 uCaus; uniform vec3 uCausX; uniform vec3 uCausZ; // light rippling down through water: strength, scale, offset
float caustic(vec3 P){ vec2 q=(vec2(dot(P,uCausX),dot(P,uCausZ))+uCaus.zw)*uCaus.y; float a=nz(vec3(q,uTime*.055)).x, b=nz(vec3(q*1.37+.37,.5-uTime*.047)).x; return pow(max(1.-abs(a-b)*8.,0.),3.); }
// Sunlight under the roofs of a great station. They are plain curves, three long vaults and a dome where they are crossed, so what
// gets through them can be worked out for any point at any distance: how bright the sun is there, between the shadows of the ironwork.
uniform vec4 uHall; uniform vec4 uHallB; uniform vec3 uHallL; uniform mat3 uHallM; uniform vec3 uHallC; // on, start, end, middle of the dome; bend, radius, floor
float hallBars(float x,float gap,float w,float p){ float e=abs(fract(x/gap+.5)-.5)*gap; return smoothstep(max(w-p,0.),w+p,e); }
float hallLight(vec3 P,float soft){
  vec3 q=uHallM*(P-uHallC); float r=length(q), th=atan(q.x,q.y), s=th*uHallB.y, u=asin(clamp(q.z/r,-1.,1.))*uHallB.y, h=r-uHallB.y-uHallB.z;
  if(s<uHall.y||s>uHall.z) return 1.; float len=uHall.z-uHall.y, x=(s-uHall.y)/len*3.14159265, sx=sin(x); u-=uHallB.x*sx*sx; if(abs(u)>94.) return 1.;
  vec3 v=vec3(cos(th)*uHallL.x-sin(th)*uHallL.y,sin(th)*uHallL.x+cos(th)*uHallL.y,uHallL.z); v.z-=v.x*uHallB.x*3.14159265/len*sin(2.*x); if(v.y<.05) return 0.;
  vec3 o=vec3(s-uHall.w,h-17.,u); float T,p;
  vec3 k=vec3(1./67.2,1./50.4,1./67.2), O=o*k, V=v*k; float A=dot(V,V), B=dot(O,V), D=B*B-A*(dot(O,O)-1.);
  if(D>0.){ T=(-B+sqrt(D))/A; vec3 X=o+v*T; if(T>0.&&X.y>0.&&X.z*X.z/1600.+X.y*X.y/900.>1.&&pow((abs(X.z)-67.)/27.,2.)+X.y*X.y/289.>1.){ // out through the dome
    p=T*.006+soft; float a=atan(X.z,X.x), R=length(X.xz); return .92*mix(1.,hallBars(a*R,R*.19634954,.45,p),.85)*mix(1.,hallBars(X.y,8.,.30,p),.6)*smoothstep(4.,4.+p,R); } }
  float c=abs(o.z)<40.?0.:sign(o.z)*67.;
  for(int i=0;i<3;i++){ vec2 e=c==0.?vec2(40.,30.):vec2(27.,17.); float z0=o.y<0.?o.z-v.z*o.y/v.y:o.z;
    if(abs(z0-c)<=e.x){ vec2 M=vec2(o.z-c,o.y)/e, N=v.zy/e; A=dot(N,N); B=dot(M,N); D=B*B-A*(dot(M,M)-1.); if(D<0.) return 1.; T=(-B+sqrt(D))/A; if(T<=0.) return 1.; vec3 X=o+v*T; if(X.x+uHall.w<uHall.y||X.x+uHall.w>uHall.z) return 1.; // out through the open end
      p=T*.006+soft; float w=abs(X.z-c), a=atan(X.y/e.y,(X.z-c)/e.x)*(e.x+e.y)*.5; return .92*(1.-smoothstep(e.x*.88-p,e.x*.88+p,w))*smoothstep(e.x*.035-p,e.x*.035+p,w)*mix(1.,hallBars(X.x+uHall.w-uHall.y,18.,.5,p),.86)*mix(1.,hallBars(a,5.2,.16,p),.5); }
    float g=sign(v.z); if(c==0.) c=g*67.; else if(sign(c)!=g) c=0.; else return 0.; }
  return 0.; }
vec3 shade(Surf s,vec3 P){
  vec3 V=-normalize(P); float nv=clamp(dot(s.N,V),.02,1.), raw=dot(s.N,uKeyDir), nl=max(raw,0.);
  
#ifdef THIN
  float sh=shadowAt(P+uKeyDir*.20,raw<0.?-s.N:s.N,abs(raw)); // light that comes through a petal has not been stopped by the petal
#else
  float sh=(nl>0.||s.trans>0.)?shadowAt(P,s.N,nl):0.;
#endif
#ifndef NO_HALL
  if(uHall.x>0.&&sh>0.) sh*=mix(1.,hallLight(P,0.),uHall.x);
#endif
  vec3 f0=mix(vec3(.04),s.alb,s.metal), dif=s.alb*(1.-s.metal);
  vec3 H=normalize(uKeyDir+V); float nh=max(dot(s.N,H),0.), vh=max(dot(V,H),0.);
  float a=max(s.rough*s.rough,.004), a2=a*a, dd=nh*nh*(a2-1.)+1.;
  float D=a2/(dd*dd), vis=.5/mix(2.*nl*nv,nl+nv,a);
  vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
  vec3 c=uKeyCol*sh*nl*(dif+F*min(D*vis,60.)); if(uCaus.x>0.) c+=uKeyCol*sh*(nl*.8+.2)*dif*caustic(P)*uCaus.x;
  if(s.trans>0.) c+=dif*uKeyCol*s.trans*mix(.35,1.,sh)*(max(-raw,0.)*.55+pow(max(dot(-V,uKeyDir),0.),6.)*.9);
  float hemi=dot(s.N,uUp)*.5+.5;
  c+=dif*mix(uAmbGnd,uAmbSky,hemi*hemi*(3.-2.*hemi))*s.ao;
  vec3 Fe=f0+(max(vec3(1.-s.rough),f0)-f0)*pow(1.-nv,5.);
  c+=Fe*envAt(reflect(-V,s.N),s.rough)*mix(s.ao,1.,.3);
  c+=dif*trainLight(P,s.N,s.trans*.4+.12)*mix(s.ao,1.,.4);
  return c+s.emi;
}
// Inside of something see-through that the line runs through, everything is lit in its colour, and we look at things through as much of it as there is
// on the way. Its middle, which way it lies, and in uJam: on, where it begins, where it ends, how far it reaches to the sides
uniform vec4 uJam; uniform vec3 uJamC; uniform vec3 uJamT; uniform vec4 uJamK; uniform vec4 uJamA; uniform vec3 uJamB; // see jamLook
vec3 jam(vec3 c,vec3 P){
  float x=dot(P-uJamC,uJamT), x0=-dot(uJamC,uJamT), l=length(P); vec3 d=P-uJamC-uJamT*x; float q=min(abs(x)/uJamK.w,1.), R=uJam.w*sqrt(max(1.-q*q*q,.04));
  float w=smoothstep(uJam.y-1.5,uJam.y+3.,x)*smoothstep(uJam.z+1.5,uJam.z-3.,x)*smoothstep(R+.5,R-4.5,length(d)); c*=mix(vec3(1.),uJamK.rgb,w);
  float a=clamp(x,uJam.y,uJam.z), b=clamp(x0,uJam.y,uJam.z), dx=x-x0; if(abs(dx)<.01||a==b) return c;
  vec3 m=P*clamp(((a+b)*.5-x0)/dx,0.,1.)-uJamC; m-=uJamT*dot(m,uJamT); float L=abs(a-b)/abs(dx)*l*smoothstep(uJam.w+1.,uJam.w-5.,length(m));
  return mix(c,mix(uJamA.rgb,uJamB,smoothstep(-.05,.50,dot(P,uUp)/max(l,.01))),1.-exp(-L/uJamA.w)); }
uniform vec4 uSeaS; uniform vec3 uSeaC;  // centre and radius of a sea surface seen from above
vec3 hazed(vec3 c,vec3 P){ if(uJam.x>0.) c=jam(c,P); if(uSeaS.w>0.){ float d=uSeaS.w-length(P-uSeaS.xyz); if(d>0.) c=mix(c,uSeaC,1.-exp(-d*.05)); } vec4 f=airFog(uAir,P); return mix(c,f.rgb,f.a); }
`;

export const QUAT = /* glsl */`
vec3 qrot(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
`;

// Railway geometry lives on the GPU: samples of the line are kept in a texture and
// rails, sleepers, glass and lamps are bent along it in the vertex shader.
export const PATH = /* glsl */`
uniform highp sampler2D uPath; uniform vec4 uPathI; uniform vec3 uPathO;   // I: first s, spacing, sample count (ring), -
struct Rail{ vec3 p; vec3 t; vec3 u; vec3 b; vec3 k; };
vec4 pathTexel(int i,int row){ int n=int(uPathI.z); i=((i%n)+n)%n; return texelFetch(uPath,ivec2(i&1023,(i>>10)*3+row),0); }
Rail railAt(float s){
  float f=(s-uPathI.x)/uPathI.y; float fl=floor(f); int i=int(fl); f-=fl;
  vec4 p0=pathTexel(i,0),p1=pathTexel(i+1,0),t0=pathTexel(i,1),t1=pathTexel(i+1,1),u0=pathTexel(i,2),u1=pathTexel(i+1,2);
  float f2=f*f,f3=f2*f,L=distance(p0.xyz,p1.xyz);
  Rail r; r.p=mix(p0.xyz,p1.xyz,3.*f2-2.*f3)+((f3-2.*f2+f)*t0.xyz+(f3-f2)*t1.xyz)*L+uPathO; r.t=normalize(mix(t0.xyz,t1.xyz,f)); vec3 u=mix(u0.xyz,u1.xyz,f);
  r.b=normalize(cross(r.t,u)); r.u=cross(r.b,r.t); r.k=vec3(mix(p0.w,p1.w,f),mix(t0.w,t1.w,f),mix(u0.w,u1.w,f));
  return r;
}
`;
