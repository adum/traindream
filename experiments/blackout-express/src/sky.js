import * as T from 'three';
import {random,TAU,floor} from './shapes';
import {inkUniforms} from './palette';

// A panorama of brushwork, not colour. Red and green hold the lightness
// and coverage of the clouds. Blue is the value of the far mountain plate.
export function paintSky(preview){
  const c=document.createElement('canvas'),W=6144;
  c.width=preview?4096:W;c.height=c.width*3/16;
  const g=c.getContext('2d',{alpha:false}),r=random(871);
  g.scale(c.width/W,c.width/W);
  const cloud=(u,a=1)=>'rgba('+u+',255,0,'+a+')',ridge=t=>'rgb(0,0,'+t+')';
  function fill(points,paint){
    g.beginPath();
    for(let p of points)g.lineTo(...p);
    g.closePath();g.fillStyle=paint;g.fill();
  }
  function blow(x,y,length,h,paint){
    g.beginPath();g.moveTo(x,y);
    g.bezierCurveTo(x+length*.36,y-.13*h,x+length*.56,y-1.27*h,x+length,y-h);
    g.bezierCurveTo(x+length*.7,y-.83*h,x+length*.44,y+h*.197,x,y);
    g.fillStyle=paint;g.fill();
  }
  for(let j=0;j<214;j++){
    const w=r(52,359);
    blow(r(2,5790),r(400,909),w,w*r(.028,.107),cloud(167,.231));
  }
  // Build banks out of connected arcs. Broken highlights on the undersides
  // of the banks let the district's coloured light catch each scallop.
  function bank(x,y,s){
    g.save();g.translate(x,y);g.scale(s,s);
    const banks=[];
    for(let i=0;i<10;i++){
      const w=r(26,64),u=(i-4.5)*39;
      const v=-r(8,26)-r(.56,1.37)*52*Math.exp(-((u/97)**2));
      banks.push([u,v,w]);
    }
    function blob(a,b,w,f){
      g.beginPath();g.ellipse(a,b,w,w*.69,0,0,TAU);g.fillStyle=f;g.fill();
    }
    for(let [u,v,w] of banks)blob(u,v+2,w+3,cloud(12));
    for(let [u,v,w] of banks){
      blob(u,v,w+1,cloud(198));
      blob(u+4,v-1,w,cloud(66));
      blob(u-2,v+8,w*.861,cloud(41));
      for(let i=0;i<4;i++){
        const a=u+r(-.63,.411)*w,h=v+w*r(.017,.299),l=r(14,70);
        blow(a,h,l,l*.094,cloud(i===0?119:25));
      }
    }
    for(let i=0;i<7;i++){
      let u=i*51-166,v=-r(0,9),w=r(33,51);
      blob(u,v,w,cloud(60));blob(u-4,v+3,w*.883,cloud(26));
    }
    for(let i=0;i<19;i++){
      const a=r(-321,166),l=r(94,318),v=r(-4,35);
      fill([[a,v],[a+l*.33,v-l*.046],[a+l*.51,v-l*.052-r(1,8)],[a+l,v-l*.074],
        [a+l*.724,v-l*.049],[a+l*.71,v-l*.056],[a+l*.417,v-l*.021]],cloud(i%4?27:172));
    }
    g.restore();
  }
  for(let j=0;j<48;j++)bank(r(100,W-130),r(808,890),r(.14,.48));
  for(let j=0;j<17;j++){
    let x=j*365+r(-56,58);
    if(x>2220&&x<3680)continue;
    bank(x,r(630,822),r(.56,1.3));
  }
  for(const tuple of [[2180,760,.69],[2320,848,.81],[2489,632,.91],[2616,648,.42],[2723,851,.36],
    [2861,841,.45],[2993,734,.38],[3095,774,.434],[3235,842,.29],[3379,705,.45],[3511,573,1.267],[3697,761,.56]])bank(...tuple);
  for(let i=0;i<136;i++){
    const x=r(0,W),y=r(486,898);
    for(let j=0;j<5;j++){
      const w=r(27,291);
      blow(x+r(-54,112),y+j*3.9,w,w*.047,cloud(j%3?78:216,r(.228,.79)));
    }
  }
  function erode(x,y,u,v,jitter,n,a){
    if(n<=0){a.push([x,y]);return}
    const dx=(x+u)*.5+r(-1,1)*jitter*.42,dy=(y+v)*.5+r(-jitter,jitter);
    erode(x,y,dx,dy,jitter*.54,n-1,a);erode(dx,dy,u,v,jitter*.54,n-1,a);
  }
  for(let k=0;k<2;k++)for(let j=0;j<41;j++){
    const x=j*162+r(-71,55),y=r(718,881)+k*83,left=r(105,282),right=r(139,371);
    const a=[],b=[],spine=[];
    erode(x-left,955,x,y,22,6,a);erode(x,y,x+right,955,21,6,b);
    erode(x,y,x-right*.17,990,37,5,spine);
    const shade=k===0?151:89;
    fill([...a,...b,[x+right,1100],[x-left,1100]],ridge(shade));
    fill([...spine,...b.slice().reverse()],ridge(shade+54));
    for(let side of [a,b])for(let i=0;i<61;){
      const n=floor(r(1,6)),[u,v]=side[i];
      fill([...side.slice(i,i+n+1),[u-r(6,61),v+r(12,66)]],ridge(shade+floor(r(-14,side===a?9:69))));
      i+=n;
    }
  }
  const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.anisotropy=2;
  return t;
}

export const skyVertex=`
varying vec3 ray;
void main(){
  ray=(vec4(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.,0.)*viewMatrix).xyz;
  gl_Position=vec4(position.xy,1.,1.);
}`;

export const skyFrag=inkUniforms+`
uniform sampler2D panorama;
uniform vec2 magic;
uniform float clock;
varying vec3 ray;
vec2 hash(vec2 p){
  vec3 d=fract(vec3(p.xyx)*vec3(.1231,.1277,.1114));
  d+=dot(d,d.yzx+19.19);
  return fract((d.xx+d.yz)*d.zy);
}
float stars(vec2 p,float freq,float t) {
  vec2 cell=floor(p*freq),id=hash(cell);
  vec2 dp=abs(fract(p*freq)-.8*id-.1);
  float r=length(dp);
  float size=.024+.058*pow(id.x,5.);
  float flicker=.72+.28*sin(t*2.7+id.y*210.);
  float ray=(1.-smoothstep(.056,.201,max(dp.x,dp.y)+min(dp.x,dp.y)*10.))*step(.956,id.x);
  return ((1.-smoothstep(.36*size,size+.029,r))+ray)*flicker;
}
vec3 curtains(float a,float h,float t){
  vec3 col=vec3(0.);
  for(int j=0;j<3;j++){
    float n=float(j);
    float u=a*4.1+t*.138+n*7.6;
    float fold=sin(u+sin(u*1.46-t*.25))*.047+.021*sin(2.2*u+t*.31);
    float base=.124+.067*n+fold+.009*sin(u*5.64);
    float y=h-base;
    float filament=.598+.144*sin(u*27.1+fold*167.+t*.461)+.101*sin(u*45.+n+t*.63);
    float glow=exp(-max(0.,y)*12.)*smoothstep(-.018,.007,y);
    glow+=.209*(1.-smoothstep(.001,.006,abs(y)));
    float v=.44+.41*sin(u*1.54+.6*t);
    col+=mix(vec3(.017,1.,.66),vec3(.561,.22,.989),clamp(n*.261+y*2.,0.,1.))
            *glow*filament*(.5+.68*v);
  }
  return col;
}
float hole(float r,float w){return 1.-smoothstep(w-.0012,w+.0012,r);}
vec3 body(vec3 sky,vec2 v,vec2 center,float scale,float kind){
  vec2 q=v-center;
  float d=length(q);
  vec3 c=sky+discInk*exp(-max(0.,d-scale)*12.)*.347;
  vec3 light=mix(discInk,horizon,clamp(.2-.41*q.y/scale,0.,1.));
  float mask=hole(d,scale);
  if(kind==1.){
    // Black sun, two very fine arcs outside the corona.
    c+=discInk*(hole(d,scale*1.162)-hole(d,scale*1.146))*.673;
    c+=discInk*(hole(d,scale*1.324)-hole(d,scale*1.317))*.55;
    light=mix(discInk,zenith*.54,hole(length(q-vec2(.001,.003)),scale*.912));
  }else if(kind==2.){
    mask*=1.-hole(length(q-vec2(.034,.021)),scale*.968);
    c+=vec3(.16,.11,.26)*exp(-d*11.);
  }else if(kind==3.){
    // A ring shadow, curved bands on the atmosphere, then the near ring.
    vec2 uv=mat2(.94,-.342,.342,.94)*q/scale;
    float r=length(uv*vec2(1.,4.1));
    float z=sqrt(max(0.,1.-dot(q,q)/(scale*scale)));
    float lat=uv.y+.226*z+.026*sin(12.*uv.x+uv.y*4.);
    float band=floor((.58+.21*sin(lat*24.)+.08*sin(lat*97.)+.166*sin(17.*lat))*6.)/6.;
    float ring=step(1.27,r)*(1.-step(1.73,r))+.717*step(1.781,r)*(1.-step(1.826,r));
    vec3 rock=mix(discInk,signalInk,step(1.43,r));
    light=mix(hazeInk,keyInk,band)*(.436+.512*smoothstep(-.627,-.616,uv.y-uv.x*.52));
    light=mix(light,discInk,hole(z,.126));
    c=mix(c,rock,ring*.67);
    c=mix(c,light,mask);
    return mix(c,rock,ring*step(uv.y,0.));
  }else if(kind==4.){
    light=mix(discInk,horizon,smoothstep(-scale*.22,scale,q.y)*.37);
    float scratches=step(.74,fract(q.y*89.))*(1.-smoothstep(-.05,.035,q.y));
    light=mix(light,horizon,scratches*.89);
  }
  return mix(c,light,mask);
}
void main(){
  vec3 d=normalize(ray);
  float h=asin(d.y),a=atan(d.x,-d.z);
  vec2 v=vec2(a,h);
  float dusk=smoothstep(-.029,.381-.217*ranges.w,h);
  vec3 sky=mix(horizon,zenith,pow(dusk,.817));
  float dust=stars(v,26.,clock)+.529*stars(v,49.,clock*.86);
  sky+=dust*vec3(.861,.941,1.)*smoothstep(.091-.044*ranges.w,.221-.119*ranges.w,h)*(.29+min(1.,ranges.x+ranges.w+regions.w));
  if(ranges.x>.001)sky+=curtains(a,h,clock)*ranges.x*.827;
  if(regions.x>.001)sky=mix(sky,body(sky,v,vec2(-.317,.17),.132,4.),regions.x);
  if(regions.y>.001)sky=mix(sky,body(sky,v,vec2(-.71,.211),.119,0.),regions.y);
  if(regions.z>.001)sky=mix(sky,body(sky,v,vec2(-.388,.139),.117,1.),regions.z);
  if(regions.w>.001)sky=mix(sky,body(sky,v,vec2(-.498,.176),.089,2.),regions.w);
  if(ranges.x>.001)sky=mix(sky,body(sky,v,vec2(-.362,.237),.071,2.),ranges.x);
  if(ranges.y>.001)sky=mix(sky,body(sky,v,vec2(.269,.192),.161,1.),ranges.y);
  if(ranges.z>.001)sky=mix(sky,body(sky,v,vec2(-.229,.169),.131,0.),ranges.z);
  if(ranges.w>.001)sky=mix(sky,body(sky,v,vec2(-.031,.17),.139,3.),ranges.w);
  vec2 p=vec2(.5+a/6.2831853,.20138889+h*.84882636);
  vec3 hills=texture2D(panorama,p).rgb;
  vec3 cloud=texture2D(panorama,p+vec2(clock*.000456,0.)).rgb;
  vec3 bank=mix(zenith*.76,horizon,cloud.r)+keyInk*cloud.r*.146;
  float coverage=cloud.g*clamp(1.-.523*ranges.x-.438*regions.w-.886*ranges.w,0.,1.);
  sky=mix(sky,bank,coverage);
  if(regions.w>.001)hills=texture2D(panorama,p+vec2(0.,.081*regions.w)).rgb;
  vec3 ridge=mix(hazeInk*.458,horizon,.761*hills.b);
  float skyline=step(.11,hills.b)*(1.-ranges.w);
  sky=mix(sky,ridge,skyline);
  sky=mix(sky,mix(hazeInk,horizon,.55),1.-smoothstep(-.052,.036,h));
  if(magic.x>.001){
    vec2 g=vec2(a*7.,h*11.);
    float mesh=sin(g.x*4.+clock*.39+sin(g.y*9.+g.x*2.))*.5+.5;
    vec3 roof=mix(vec3(.016,.084,.216),vec3(.074,.667,.749),smoothstep(.054,.438,h));
    roof+=smoothstep(.121,.446,h)*(.171*step(.79,mesh)+.061*sin(h*122.+clock*.875+a*17.));
    sky=mix(sky,roof,magic.x);
  }
  gl_FragColor=vec4(sky,1.);
}`;
