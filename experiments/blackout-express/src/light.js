import * as T from 'three';
import {lens} from './lens';
import {paintSky,skyVertex,skyFrag} from './sky';
import {random,min,max,round,sin} from './shapes';

import {posters} from './posters';
import {inks,inkUniforms} from './palette';

export const common=inkUniforms+`
uniform highp sampler2DShadow shadowTex;
uniform vec3 weather;
uniform vec4 phases;
uniform vec3 lamp;
uniform vec3 aim;
uniform vec3 heart;
uniform float base;
uniform mat4 sunMatrix;
uniform float pixel;
uniform float mirror;
uniform vec2 magic;
uniform float clock;
float dapple(vec2 p){
  vec2 q=vec2(dot(p,vec2(.76,.65)),dot(p,vec2(.65,-.76)));
  vec2 r=sin(q*1.3+clock*.927)+sin(p*.84-clock*.711)+sin(q.yx*1.94-clock*.57);
  float c=min(abs(r.x+.623*r.y),abs(r.y-.412*r.x));
  return .46*exp(-c*6.1)+.54*exp(-c*33.);
}
varying vec3 world;
float shadowAt(vec3 p){
  vec3 s=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
  float edge=max(abs(s.x-.5),abs(s.y-.5));
  if(edge>.497||s.z<0.||s.z>1.)return 1.;
  s.z-=.00037;
  vec2 a=vec2(.38,.76)*pixel,b=vec2(-.76,.38)*pixel;
  float v=texture(shadowTex,vec3(s.xy+a,s.z))+texture(shadowTex,vec3(s.xy+b,s.z))+
          texture(shadowTex,vec3(s.xy-a,s.z))+texture(shadowTex,vec3(s.xy-b,s.z));
  return mix(v*.25,1.,smoothstep(.435,.498,edge));
}
vec3 haze(vec3 rgb,float dist){
  float near=1.-exp(-max(dist-18.,0.)*(.0064+.0031*magic.x));
  vec3 fog=mix(hazeInk,horizon,.156*smoothstep(15.,96.,world.y));
  float mist=smoothstep(37.,309.,dist);
  vec3 c=mix(rgb,fog,near*.714);
  c=mix(c,mix(fog,horizon,.55),mist*.939);
  c=mix(c,mix(hazeInk,horizon,.184),magic.y*(1.-smoothstep(-8.,9.,world.y))*.583);
  return c;
}
float grain(){
  return (fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.009;
}
`;
const worldVS=`
attribute vec4 ink;
varying vec3 local;
varying float whale;
varying vec3 world;
varying vec3 n;
varying vec4 color;
uniform float tailZ;
uniform vec2 magic;
uniform float clock;
void main(){
  local=position;
  vec4 v = modelMatrix*vec4(position,1.);
  vec3 nn=mat3(modelMatrix)*normal;
  float k=ink.a;
  // At altitude the drowned city is still far below the rail line.
  #ifndef ROLLING
    v.y-=magic.y*smoothstep(132.,269.,abs(cameraPosition.z-v.z))*137.;
  #endif
  whale=step(29.5,k);
  if(k>=30.){
    k-=30.;
    float scale=length(modelMatrix[0].xyz);
    float pulse=(1.-scale)*3.617;
    float sway=clock*2.018-position.x*.135+pulse;
    float stroke=sin(sway);
    float strength=smoothstep(-13.,27.,position.x);
    float flap=sin(clock*1.906+1.413+pulse)*smoothstep(5.23,15.,abs(position.z))*(1.-smoothstep(13.,22.,position.x));
    v.y+=scale*(strength*stroke*5.15+flap*3.37);
    nn=normalize(nn);
    nn.x+=nn.y*strength*.496*cos(sway);
  }
  if(k>=7.&&k<8.){
    k-=7.;
    float phase=modelMatrix[3].y*1.131+clock*2.1;
    float flap=sin(clock*6.22+phase*.38)*smoothstep(.17,.69,sin(clock*1.29+phase*.17));
    v.y+=max(abs(position.x)-.08,0.)*flap*.53;
  }
  if(k==26.){
    float t=clock*.697+position.y*.187+position.z*.11;
    v.y+=.533*sin(t);v.x+=.836*cos(t*.936);
  }
  if(k==12.){
    float u=(position.z-2.91)/1.61;
    float f=u*6.8-9.1*clock+position.x;
    v.y+=u*(.23*sin(f)+.117*cos(4.81*clock+position.x));
    v.x+=u*(.197*cos(f*1.247)+.115*cos(7.*clock));
    k=.31;
  }
  if(k==17.||k==19.){
    bool stop=v.z>tailZ-24.;
    bool lit=stop==(k==17.);
    k=lit?1.:0.;
    if(!lit)nn=vec3(0.,0.,1.);
    color=ink;
    color.rgb=lit?ink.rgb:vec3(.139,.185,.201);
    n=nn;color.a=k;world=v.xyz;
    gl_Position=projectionMatrix*viewMatrix*v;
    return;
  }
  if(k==14.){
    v.x+=.079*position.y*sin(clock*1.599+position.z*.387);
    k=.167;
  }
  if(k>=15.&&k<16.){
    v.y+=.334*sin(clock*2.84+position.x*.992+position.z*.45);
    v.z+=.317*cos(clock*5.71+position.x*1.831);
    k=k>15.25?11.:.355;
  }
  if(k>=16.&&k<17.){
    v.y+=1.36*sin(clock*1.324+position.z*.083);
    v.x+=.261*cos(position.y*.917+position.z*.429-clock*2.094);
    k=k>16.65?10.:k>16.15?.872:2.06;
  }
  if(k==13.){
    v.y+=1.696*sin(clock*.525+position.z*.116);
    v.x+=2.1*sin(clock*.426+position.z*.062);
    k=.997;
  }
  n=nn;
  color=ink;
  color.a=k;
  world=v.xyz;
  gl_Position=projectionMatrix*viewMatrix*v;
}`;
const worldFS=common+`
varying vec3 n;
varying vec4 color;
varying vec3 local;
varying float whale;
uniform vec3 sun;
uniform sampler2D noiseMap;
uniform sampler2D posterInk;
float hash12(vec2 p){
  vec3 m=fract(vec3(p.xyx)*vec3(.1031,.1141,.1378));
  m+=dot(m,m.zxy+31.33);
  return fract((m.x+m.y)*m.z);
}
// High-rise windows are cut directly into the wall in metres. At long range
// they collapse into quieter bands instead of sparkling as the camera moves.
vec3 windows(vec3 c,vec3 N,vec3 p,float d,float mode){
  if(abs(N.y)>.32)return c;
  float across=dot(p.xz,vec2(N.z,-N.x));
  vec2 uv=vec2(across,p.y)*vec2(.61,.49);
  if(mode>20.5)uv*=vec2(.74,.82);
  vec2 q=floor(uv);
  float f=hash12(q);
  vec2 a=abs(fract(uv)-.5);
  vec2 footprint=max(fwidth(uv),vec2(.022));
  vec2 rect=1.-smoothstep(vec2(.34,.151)-footprint*.5,vec2(.34,.151)+footprint*.5,a);
  float slit=rect.x*rect.y;
  float block=hash12(floor(q*vec2(.18,.31)));
  vec3 bulb=block<.36?vec3(1.,.506,.192):block<.67?vec3(.974,.172,.368):signalInk;
  if(mode>20.5)bulb=block<.61?discInk:signalInk;
  float lit=smoothstep(.74-block*.22,.766-block*.22,f);
  float dim=.697+.193*f+.076*sin(clock*.781+q.y);
  c*=.741+.321*step(.166,a.y);
  return mix(c,mix(vec3(.025,.026,.083),bulb*dim*1.284,lit),slit);
}
void main(){
  if(mirror>.5 && world.y<-.015)discard;
  vec3 N=normalize(n);
  vec3 V=cameraPosition-world;
  float d=length(V);V/=d;
  float k=color.a;
  float spec=k>1.5&&k<3.?k-1.6:0.;
  float unlit=k<1.5?k:0.;
  float shadow=1.;
  if(d<106.&&mirror<.5&&k<9.5)shadow=shadowAt(world+N*.049);
  float energy=dot(N,sun);
  float cut=energy-.57*(1.-shadow);
  float rim=1.-abs(dot(N,V));
  float top=N.y;
  vec3 pig=color.rgb;
  vec3 c;
  float pen=1.;
  #ifdef ROLLING
    // Separate flats and cold reflected light keep vermilion paint readable
    // even while the train is travelling below the waterline.
    float light=smoothstep(-.13,-.06,cut)*.346+smoothstep(.277,.336,cut)*.318+smoothstep(.697,.741,cut)*.151;
    vec3 baseLight=vec3(.344,.237,.393)+light*vec3(.91,.994,.97);
    baseLight+=.20*keyInk*max(.0,energy);
    c=pig*baseLight+vec3(.015,.019,.041);
    c+=smoothstep(.48,.531,-energy)*pig*vec3(.013,.34,.51);
    c+=smoothstep(.576,.612,rim)*(.124+.24*spec)*mix(fillInk,vec3(.254,.84,1.),.624);
    c+=smoothstep(.855,.921,rim)*vec3(.114,.283,.328);
    if(spec>0.){
      vec3 R=reflect(-V,N);
      float sheen=smoothstep(.182,.202,R.y)*(1.-smoothstep(.387,.409,R.y));
      float gloss=smoothstep(.971,.985,max(0.,dot(N,normalize(sun+V))));
      c+=spec*(.26*sheen*vec3(.513,.847,1.)+.71*gloss*shadow*vec3(1.,.87,.683));
      // Streaks of missing paint, fixed to the original sheet metal.
      vec2 uv=vec2(local.x+local.y*1.733,local.z+local.y*2.125);
      float chip=texture2D(noiseMap,uv*vec2(.058,.016)).x;
      float worn=texture2D(noiseMap,uv*.0098).x;
      c=mix(c,vec3(.048,.045,.112),.67*smoothstep(.759,.84,.66*chip+.34*worn));
    }
    float aura=length((heart-world)*vec3(.91,1.,.916));
    c+=vec3(.015,.256,.32)*(1.-smoothstep(.45,2.97,aura))*max(.0,dot(N,normalize(heart-world)));
    c=mix(c,pig,clamp(unlit,0.,1.));
    if(k>9.6||k>3.5&&k<4.5)c=pig;
    pen=k>9.6?.18:.486;
  #else
    // The scenery uses three broad ink washes. One extra band of light
    // follows the ridgeline, leaving large uninterrupted masses of shadow.
    float step1=smoothstep(-.168,-.105,cut+.186*top);
    float step2=smoothstep(.236,.302,cut);
    float step3=smoothstep(.712,.786,cut);
    vec3 blue=fillInk*(.164+.303*step1)+vec3(.066,.044,.106);
    vec3 light=keyInk*(.154*step1+.344*step2+.168*step3);
    c=pig*(blue+light+vec3(.087,.051,.11)*step2)+blue*.083;
    c+=fillInk*(.051+.106*spec)*step1;
    c+=keyInk*(.059+.221*spec)*smoothstep(.754,.81,rim)*step2;
    if(k>6.5&&k<6.8){
      vec2 p=vec2(world.x,world.z-base);
      float chip=texture2D(noiseMap,p*vec2(.016,.024)).x;
      float wash=texture2D(noiseMap,p*vec2(.002,.0045)).x;
      float shade=step(.567,chip*.32+wash*.68);
      c*=.846+.223*shade;
      c=mix(c,tideInk,.59*(1.-smoothstep(.11,1.27,world.y)));
      c+=signalInk*.39*(1.-smoothstep(.035,.198,world.y));
    }
    if(k>19.5&&k<21.5)c=windows(c,N,local,d,k);
    float bar=k>3.5&&k<4.5?1.:0.;
    float shine=.44+.56*unlit;
    c=mix(c,pig*shine,clamp(.828*unlit+bar,0.,1.));
    if(k>9.65&&k<11.3){
      float pulse=.927+.072*sin(clock*1.94+world.y*.72+world.x*.31);
      c=pig*(k>10.5?1.297:pulse*1.149);
    }
    if(k>24.5&&k<25.5){
      float i=floor(color.b*255.+.5);
      vec2 uv=(vec2(mod(i,4.),1.-floor(i*.25))+mix(vec2(.012),vec2(.988),color.rg))/vec2(4.,2.);
      float flicker=.968+.03*sin(7.*clock+i);
      float bar=smoothstep(.869,.995,fract(color.g*.561-clock*.24+i*.39));
      c=texture2D(posterInk,uv).rgb*(1.261*flicker+.143*bar);
    }
    if(k>25.5&&k<26.5){
      float side=dot(N,vec3(-.56,.631,.433));
      c=mix(pig*vec3(.459,.36,.46),pig*vec3(.79,.585,.597),smoothstep(.22,.27,side));
      c+=keyInk*.23*smoothstep(.78,.86,side);
    }
    if(k>26.5&&k<27.5){
      float height=.743*N.y+.526*N.x-.242*N.z;
      c=mix(vec3(.086,.049,.178),vec3(.199,.112,.309),smoothstep(.042,.083,height));
      c=mix(c,vec3(.513,.211,.431),smoothstep(.562,.611,height));
      c=mix(c,vec3(1.,.507,.231),smoothstep(.794,.831,height));
      c+=smoothstep(.84,.91,rim)*vec3(.185,.103,.097);
    }
    if(k>23.5&&k<24.5){
      float band=.66*N.y-.52*N.x+.35*N.z;
      c=mix(vec3(.063,.051,.124),vec3(.211,.194,.327),smoothstep(.076,.139,band));
      c=mix(c,mix(hazeInk,keyInk,.421),smoothstep(.751,.791,band));
      c=mix(c,keyInk,smoothstep(.876,.97,rim)*step(.11,band)*.911);
    }
    if(k>21.5&&k<22.5)c=signalInk;
    if(k>22.5&&k<23.5)c=discInk;
    if(k>5.9&&k<6.1)c+=vec3(.26,.075,.025)*(.81+.19*sin(clock*1.85+world.z*3.));
    if(magic.x>.001&&d<112.){
      vec2 p=(world.xz-vec2(0.,base)+world.y*vec2(.478,.387))*.913;
      c+=smoothstep(.145,.32,dapple(p))*vec3(.04,.406,.391)*magic.x*max(0.,energy)*shadow;
    }
    vec3 v=world-lamp;
    float forward=dot(v,aim);
    if(forward>0.&&forward<42.){
      float rad=length(v-forward*aim);
      float beam=(1.-smoothstep(.97+forward*.097,1.25+forward*.187,rad))*(1.-smoothstep(6.,42.,forward));
      c+=vec3(.431,.87,1.)*beam*(pig*.573+.127);
    }
  #endif
  if(whale>.5&&k>.8)c=pig*1.247;
  vec3 result=haze(c,mix(d,d*.46,whale));
  if(k>9.65&&k<11.3||k>24.5&&k<25.5)result=mix(result,c,.299*(1.-smoothstep(51.,178.,d)));
  gl_FragColor=vec4(result+grain(),pen);
}`;
const waterVS=`
varying vec3 world;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`;
const waterFS=common+`
uniform sampler2D noiseMap;
uniform sampler2D reflection;
uniform vec2 res;
float r(vec2 p){return texture2D(noiseMap,p*.00390625).r;}
void main(){
  vec3 V=cameraPosition-world;
  float d=length(V);V/=d;
  vec2 st=vec2(world.x,world.z-base);
  vec2 uv=gl_FragCoord.xy/res;
  float t=clock;
  float a=r(st*vec2(.38,3.62)+vec2(t*.79,t*.62));
  float b=r(st*vec2(.87,6.27)-vec2(.45*t,t*1.12));
  float c=r(st*vec2(.114,.195)+t*.046);
  float chop=a*.71+b*.29;
  float s=shadowAt(world);
  vec3 deep=mix(tideInk*.36,tideInk,smoothstep(.39,.49,c))*(.61+.39*s);
  vec2 distort=vec2((a-b)*.017,(chop-.5)*.126)*(1.-smoothstep(60.,240.,d));
  vec3 refl=texture2D(reflection,clamp(vec2(uv.x,1.-uv.y)+distort,.002,.998)).rgb;
  float fresnel=pow(1.-abs(V.y),2.);
  vec3 rgb=mix(deep,refl,(.51+.351*fresnel)*(.69+s*.31));
  float wave=smoothstep(.678,.721,chop);
  float spark=smoothstep(.76,.805,chop);
  rgb*=.347+.653*smoothstep(.239,.29,chop);
  rgb+=(.151*wave+.51*spark)*(.31+.69*s)*(1.-smoothstep(31.,144.,d))*mix(signalInk,discInk,smoothstep(.46,.49,c));
  if(magic.x>.002)rgb=mix(rgb,vec3(.016,.132,.238)+vec3(.028,.338,.37)*smoothstep(.13,.17,dapple(st*.613)),magic.x);
  if(magic.y>.002){
    float f=r(st*.129+clock*.036)+.41*r(st*.299-clock*.041)+.179*r(st*.7);
    vec3 cloud=mix(zenith,hazeInk,.29+.408*step(.51,f)+.27*step(.79,f));
    cloud+=keyInk*.278*step(1.01,f);
    rgb=mix(rgb,cloud,magic.y);
  }
  gl_FragColor=vec4(haze(rgb,d)+grain(),1.);
}`;
function noiseTex(){
  const d=new Uint8Array(256*256),rand=random(797);
  for(let i=0;i<d.length;i++)d[i]=rand(0,256);
  const t=new T.DataTexture(d,256,256,T.RedFormat);t.needsUpdate=true;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;return t;
}
function glowTex(){
  const c=document.createElement('canvas');c.width=c.height=128;
  const g=c.getContext('2d'),p=g.createRadialGradient(64,64,1,64,64,64);
  p.addColorStop(0,'rgba(255,205,91,.95)');p.addColorStop(.19,'rgba(255,53,14,.61)');
  p.addColorStop(.45,'rgba(255,51,8,.2)');p.addColorStop(1,'rgba(255,10,2,0)');
  g.fillStyle=p;g.fillRect(0,0,128,128);return new T.CanvasTexture(c);
}
export function lighting(canvas,gl,preview){
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true,powerPreference:'low-power'});
  renderer.info.autoReset=false;renderer.autoClear=true;
  const film=lens(renderer,preview);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(52,1,.3,560);
  const reflected=new T.PerspectiveCamera(), mirrorRT=new T.WebGLRenderTarget(400,300);
  const dim=preview?1024:2048,depth=new T.DepthTexture(dim,dim,T.UnsignedIntType);
  depth.magFilter=depth.minFilter=T.LinearFilter;depth.compareFunction=T.LessEqualCompare;
  const sunRT=new T.WebGLRenderTarget(dim,dim,{depthTexture:depth});
  const sunCam=new T.OrthographicCamera(-52,52,52,-52,1,216);
  sunCam.layers.enable(4);
  const blank=new T.ShaderMaterial({vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(1.);}',colorWrite:false,side:T.DoubleSide});
  let sun=new T.Vector3(.68,.94,.37).normalize();
  const palette=inks();
  const uniforms={...palette.u,shadowTex:{value:depth},sun:{value:sun},clock:{value:0},mirror:{value:0},pixel:{value:1/dim},
    tailZ:{value:0},magic:{value:new T.Vector2()},phases:{value:new T.Vector4()},lamp:{value:new T.Vector3()},aim:{value:new T.Vector3()},heart:{value:new T.Vector3()},
    sunMatrix:{value:new T.Matrix4()},res:{value:new T.Vector2()},weather:{value:new T.Vector3()},base:{value:0},
    posterInk:{value:posters()},noiseMap:{value:noiseTex()},reflection:{value:mirrorRT.texture},panorama:{value:paintSky(preview)}};
  const material=new T.ShaderMaterial({vertexShader:worldVS,fragmentShader:worldFS,uniforms,side:T.DoubleSide});
  const trainMat=new T.ShaderMaterial({vertexShader:worldVS,fragmentShader:worldFS,uniforms,side:T.DoubleSide,defines:{ROLLING:1}});
  const glow=new T.SpriteMaterial({map:glowTex(),depthWrite:false,transparent:true,blending:T.AdditiveBlending});
  const sea=new T.Mesh(new T.PlaneGeometry(1040,1040),new T.ShaderMaterial({vertexShader:waterVS,fragmentShader:waterFS,uniforms,side:T.DoubleSide}));
  sea.rotation.x=-Math.PI/2;sea.renderOrder=1;sea.layers.set(1);scene.add(sea);
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:skyVertex,fragmentShader:skyFrag,uniforms,depthWrite:false}));
  sky.frustumCulled=false;sky.renderOrder=3;sky.layers.set(2);scene.add(sky);
  camera.layers.enableAll();
  const delta=new T.Vector3(),focal=new T.Vector3(),look=new T.Vector3();
  function resize(width,height,scale){
    camera.aspect=width/height;
    const k=min(scale,Math.sqrt((preview?900000:3150000)/(width*height)));
    const outW=max(1,round(width*k)),outH=max(1,round(height*k));
    // Extra samples at small display sizes. Never exceed the same GPU budget
    // as the native high-DPI view. Gallery thumbnails use the cheaper pass.
    const factor=preview?1:min(1.65,Math.sqrt(2630000/(outW*outH)),1380/outH);
    const extra=factor<1.08?1:factor;
    const w=round(outW*extra),h=round(outH*extra);
    renderer.setSize(outW,outH,false);film.size(w,h,extra);
    uniforms.res.value.set(w,h);
    mirrorRT.setSize(max(1,round(w*.48)),max(1,round(h*.42)));
  }
  function render(time,climate,base,engine,rear){
    renderer.info.reset();
    palette.set(climate.s);
    uniforms.tailZ.value=rear.position.z;
    uniforms.clock.value=time;
    uniforms.magic.value.set(climate.reef,climate.clouds);
    uniforms.weather.value.set(climate.warm,climate.morning,climate.eve);uniforms.base.value=base%65536;
    uniforms.phases.value.set(climate.copper,climate.night,climate.aurora,climate.dusk);
    uniforms.lamp.value.set(0,2.44,-4.93).applyQuaternion(engine.quaternion).add(engine.position);
    uniforms.heart.value.set(0,5.35,1.027).applyQuaternion(rear.quaternion).add(rear.position);
    uniforms.aim.value.set(0,-.124,-1).normalize().applyQuaternion(engine.quaternion);
    sun.set(.76-.477*climate.copper+.086*sin(time*.076),.817-.42*climate.copper,.411-1.139*climate.copper-.494*climate.night).normalize();
    camera.getWorldDirection(look);
    focal.copy(camera.position).addScaledVector(look,34);focal.y=6;
    // Lock the directional projection to whole texels as the train moves.
    sunCam.position.copy(focal).addScaledVector(sun,108);sunCam.lookAt(focal);
    delta.copy(focal).applyQuaternion(sunCam.quaternion.clone().invert());
    const tex=104/dim;
    delta.set(round(delta.x/tex)*tex-delta.x,round(delta.y/tex)*tex-delta.y,0).applyQuaternion(sunCam.quaternion);
    sunCam.position.add(delta);
    renderer.setRenderTarget(sunRT);scene.overrideMaterial=blank;renderer.render(scene,sunCam);
    uniforms.sunMatrix.value.multiplyMatrices(sunCam.projectionMatrix,sunCam.matrixWorldInverse);
    scene.overrideMaterial=null;
    sea.position.set(camera.position.x,0,camera.position.z);
    reflected.copy(camera);reflected.layers.set(0);reflected.layers.enable(2);
    reflected.position.y*=-1;look.y*=-1;reflected.lookAt(look.add(reflected.position));
    uniforms.mirror.value=1;
    if(climate.reef<.999&&climate.clouds<.999){
      renderer.setRenderTarget(mirrorRT);renderer.render(scene,reflected);
    }
    uniforms.mirror.value=0;
    climate.scroll=time*.089;
    film.show(scene,camera,climate);
  }
  return {scene,camera,material,trainMat,glow,renderer,resize,render};
}
