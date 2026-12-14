import * as T from 'three';
import {common} from './light';
import {TAU,cos,sin,min,max,sqrt,random,smooth} from './shapes';

// Flow coordinates are distance along the crest and flight time. Equal travel
// times spread out toward the bottom, so the foam stretches as it accelerates.
const torrentVS=`
  attribute vec4 flow;
  varying vec3 world,orientation;
  varying vec4 stream;
  uniform float clock;
  void main(){
    stream=flow;
    vec3 p=position;
    orientation=normal;
    float u=flow.x,v=flow.y-clock;
    float swell=sin(u*2.4+v*6.3)+.52*sin(u*4.51-v*8.4+.87*sin(3.7*u+v*4.1));
    p+=normal*swell*flow.w*(.012+.084*smoothstep(0.,.79,flow.z));
    world=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`;
const torrentFS=common+`
  uniform sampler2D noiseMap;
  uniform vec3 sun;
  varying vec3 orientation;
  varying vec4 stream;
  float ripple(vec2 p){return texture2D(noiseMap,p/256.).r;}
  void main(){
    if(mirror>.5&&world.y<0.)discard;
    vec3 V=cameraPosition-world;
    float d=length(V);V/=d;
    vec3 N=normalize(orientation);
    float u=stream.x, v=stream.y-clock, t=stream.z;
    float veil=smoothstep(.14,.89,t);
    float splash=smoothstep(.78,1.03,t);
    float crest=1.-smoothstep(.035,.303,abs(t-.107));
    float wash=ripple(vec2(u*1.13,v*1.58));
    float f=u+.178*wash+.069*sin(u*2.34+v*5.04)+.029*sin(v*12.6+u*4.13);
    float broad=ripple(vec2(f*1.71,v*3.57+u*.129));
    float streak=ripple(vec2(f*4.23,v*6.49));
    float fine=ripple(vec2(f*10.59,v*12.36));
    float froth=ripple(vec2(f*3.89+17.,v*14.71));
    float beads=ripple(vec2(f*6.1+11.,v*23.6+wash));
    float flecks=smoothstep(.641,.819,.446*beads+.554*froth);
    float rim=1.-abs(dot(V,N));
    float sunward=clamp(.37+.63*dot(sun,N),0.,1.);
    float light=mirror>.5?1.:shadowAt(world+N*.056);
    float backlight=.32+.68*light;
    vec3 water=mix(vec3(.045,.444,.587),vec3(.251,.811,.839),.24+.55*broad+.2*sunward);
    water+=vec3(.151,.102,.066)*(1.-veil)*crest;
    float cream=.32*broad+.265*streak+.165*fine+.119*wash+.131*froth;
    cream+=.068*veil+.121*splash+.147*splash*froth+.106*crest+.034*rim+.123*flecks;
    cream+=(1.-stream.w)*.139+.018;
    float lace=smoothstep(.525,.672,cream);
    float whitecap=smoothstep(.637,.698,cream+.097*(fine-.5));
    water=mix(water,vec3(.715,.959,1.),lace);
    water=mix(water,vec3(1.,1.,.957),whitecap);
    water+=.093*pow(max(rim,0.),3.)+.074*(fine-.4)+.213*flecks;
    water*=mix(vec3(.702,.852,.959),vec3(1.04,1.005,.971),backlight*(.43+.57*sunward));
    water=mix(water,water*vec3(1.02,.83,.819)+vec3(.087,.007,.021),weather.z);
    water*=mix(vec3(1.),vec3(.44,.665,.81),phases.y);
    // Three hard plates in the chemical falls, each keyed to the moving
    // threads of the physical sheet rather than to screen coordinates.
    vec3 acid=mix(vec3(.019,.206,.193),vec3(.347,.839,.115),smoothstep(.417,.454,cream));
    acid=mix(acid,vec3(.757,1.,.097),smoothstep(.553,.577,cream));
    acid=mix(acid,vec3(1.,1.,.639),smoothstep(.704,.717,cream));
    acid+=vec3(.143,.178,.047)*crest;
    water=mix(water,acid,ranges.y);
    water=mix(water,mix(vec3(.686,.199,.231),vec3(1.,.852,.263),smoothstep(.43,.65,cream)),ranges.w);
    vec3 c=haze(water,d);
    gl_FragColor=vec4(c+grain(),1.);
  }`;

// One transparent mesh per active reach. The first kind of quad lies on the
// pool, the other two turn toward the viewer as drifting mist and flying spray.
const sprayVS=`
  attribute vec2 corner;
  attribute vec4 launch;
  attribute vec3 size;
  varying vec3 world;
  varying vec2 uvp;
  varying vec3 style;
  uniform float clock;
  void main(){
    float kind=size.z,seed=launch.w;
    float life=fract(seed+clock*size.y);
    vec3 p=position;
    float radius=size.x;
    float alpha=1.;
    if(kind<.5){
      p+=launch.xyz*corner.x+vec3(-launch.z,0.,launch.x)*corner.y*radius;
    }else if(kind<1.5){
      p+=life*launch.xyz;
      radius*=.65+.86*life;
      alpha=smoothstep(0.,.21,life)*(1.-smoothstep(.25,1.,life));
    }else if(kind>2.5){
      // Beads separating from the sheet follow the same accelerated arc.
      p.xz+=life*(1.24-.24*life)*launch.xz;
      p.y-=life*life*launch.y;
      alpha=smoothstep(.073,.296,life)*(1.-smoothstep(.85,1.,life));
    }else{
      p+=life*launch.xyz;
      p.y-=life*life*launch.y;
      alpha=smoothstep(0.,.097,life)*(1.-smoothstep(.73,1.,life));
    }
    world=(modelMatrix*vec4(p,1.)).xyz;
    vec4 v=viewMatrix*vec4(world,1.);
    if(kind>.5){
      v.xy+=corner*radius*(kind>2.5?vec2(.72,.83+2.57*life):kind>1.5?vec2(.77,1.28):vec2(1.16,.97));
    }
    gl_Position=projectionMatrix*v;
    uvp=corner;
    style=vec3(kind,alpha,seed);
  }`;
const sprayFS=common+`
  uniform sampler2D noiseMap;
  varying vec3 style;
  varying vec2 uvp;
  float r(vec2 p){return texture2D(noiseMap,p/256.).r;}
  void main(){
    float rad=length(uvp);
    if(rad>1.)discard;
    float d=length(cameraPosition-world);
    float seed=style.z;
    float alpha=style.y;
    vec3 white=vec3(.909,1.01,1.);
    if(style.x<.5){
      if(mirror>.5)discard;
      vec2 p=uvp*vec2(13.,6.7);
      float a=r(p+clock*.939);
      float b=r(2.35*p-clock*1.31);
      float c=r(p*.421+.232*clock);
      float ring=length(uvp*vec2(1.,1.173))+.078*(c-.5)+.039*(a-.5);
      float ripple=sin(ring*37.-clock*5.87+seed);
      float froth=1.-smoothstep(.22,.62,ring+.34*(a-.5)+.18*(b-.5));
      float band=smoothstep(.72,.99,ripple)*smoothstep(.279,.711,.64*b+.36*c);
      float wake=max(froth,band);
      white=mix(vec3(.235,.878,.89),white,.851*wake+.133*b);
      alpha=(1.-smoothstep(.565,.983,rad))*(.319+.678*wake);
    }else if(style.x<1.5){
      float vapor=r(uvp*2.68+seed+vec2(clock*.23,-clock*.42));
      float curl=r(uvp*6.32-seed+clock*.319);
      alpha*=.594*(1.-smoothstep(.01,.97,rad+.198*(vapor-.5)+.136*(curl-.5)));
      white=mix(vec3(.591,.887,.954),white,.478+.52*vapor);
    }else{
      alpha*=1.-smoothstep(.48,1.,rad);
    }
    white*=mix(vec3(1.),vec3(.489,.704,.831),phases.y);
    white*=mix(vec3(1.),vec3(.669,1.,.123),ranges.y);
    white*=mix(vec3(1.),vec3(1.,.546,.203),ranges.w);
    gl_FragColor=vec4(haze(white,d),alpha*(1.-smoothstep(102.,221.,d)));
  }`;
export function waterMaterials(uniforms){
  return [
    new T.ShaderMaterial({vertexShader:torrentVS,fragmentShader:torrentFS,uniforms,side:T.DoubleSide}),
    new T.ShaderMaterial({vertexShader:sprayVS,fragmentShader:sprayFS,uniforms,side:T.DoubleSide,depthWrite:false,transparent:true,forceSinglePass:true})
  ];
}

const point=new T.Vector3(),dir=new T.Vector3();
class Layer{
  constructor(){
    this.data=[];this.index=[];
  }
  add(group,mat,attrs,margin){
    if(!this.data.length)return;
    const geo=new T.BufferGeometry(),stride=attrs.reduce((sum,[,size])=>sum+size,0);
    const buf=new T.InterleavedBuffer(new Float32Array(this.data),stride);
    let offset=0;
    for(const [name,size] of attrs){
      geo.setAttribute(name,new T.InterleavedBufferAttribute(buf,size,offset));
      offset+=size;
    }
    geo.setIndex(this.index);
    geo.computeBoundingSphere();geo.boundingSphere.radius+=margin;
    const mesh=new T.Mesh(geo,mat);
    // Reflected in the river, but no opaque cast shadow from the water or spray.
    mesh.layers.set(2);
    group.add(mesh);
  }
}
export class Waterfalls{
  constructor(start){
    this.flow=new Layer();this.spray=new Layer();
    this.r=random(start*59+4871);
    this.drops=random(start*431+71);
  }
  attach(group,[flow,spray]){
    this.flow.add(group,flow,[['position',3],['normal',3],['flow',4]],.21);
    this.spray.add(group,spray,[['position',3],['corner',2],['launch',4],['size',3]],14);
  }
  // In the local cliff frame, +Z is downstream and x runs along the lip.
  // A short feeder passes into free flight with a continuous tangent.
  pour(m,x,y,z,width,drop,reach,drift=0,feed=3){
    const {r,flow}=this;
    const phase=r(1,118),slender=width<.66,depth=min(.517,width*.197);
    const segments=slender?18:28,slices=slender?6:width<2?10:18;
    const time=sqrt(2*drop/10.6),weight=smooth(.23,1.06,width)*.64+.36;
    const flare=r(.127,.316),asym=r(-.103,.103);
    const rate=reach*1.24;
    const arclength=Math.hypot(rate,drift);
    const across=rate/arclength,along=-drift/arclength;
    for(let j=-4;j<=segments;j++){
      const t=j<0?j*feed/(4*rate):j/segments;
      const a=max(0,t),opening=smooth(-.34,0,t);
      const descent=drop*a*a;
      const zc=z+reach*t*(1.24-.24*a);
      const yc=y-descent-.11*t;
      const xc=x+drift*t;
      const dy=2*drop*a+.11,dz=reach*(1.24-.48*a);
      const inv=1/Math.hypot(dy,dz);
      const ny=dz*inv,nz=dy*inv;
      const widen=1.-.166*smooth(0,.46,a)+flare*smooth(.32,1,a);
      const row=flow.data.length/10;
      for(let i=0;i<slices;i++){
        const theta=TAU*i/slices;
        const u=sin(theta),v=cos(theta);
        const l=u*width*.5*widen;
        const flute=sin(phase+u*5.76+a*1.41)+.47*cos(u*11.2-1.67*a+phase);
        const thickness=depth*(1.-.527*smooth(.08,.631,a)+.433*a*a);
        const bend=depth*(flute*.237+asym*u*3.3)*opening;
        const front=thickness*v+bend+(.29*flute+.48*asym*u)*a*weight;
        const q=zc+along*l+nz*front+opening*.151*flute*weight;
        point.set(xc+l*across,yc+ny*front,q).applyMatrix4(m);
        const lean=u*(min(.96,thickness*2/width)+.035)+.126*cos(phase+u*5.76)*v*weight;
        dir.set(lean*across,ny*v,nz*v+lean*along).transformDirection(m);
        flow.data.push(point.x,point.y,point.z,dir.x,dir.y,dir.z,
          phase+u*width*.523+v*.179,t*time+phase*.253,t,weight);
        if(j>-4){
          const c=row+i,n=row+(i+1)%slices;
          flow.index.push(c-slices,n-slices,c,c,n-slices,n);
        }
      }
    }
    if(width>1){
      const next=this.drops;
      for(let i=0;i<width*6;i++){
        const side=i%2===0?1:-1;
        const off=i%3?next(.36,.51)*side:next(-.46,.46);
        this.quad(m,x+off*width,y,z+.129,
          drift+side*next(.067,.988),drop,reach*next(.925,1.127)+.264,
          next(.022,.081),next(.927,1.083)/time,3,next);
      }
    }
  }
  quad(m,x,y,z,vx,vy,vz,width,rate,kind,r=this.r){
    const {spray}=this,seed=r(0,52);
    point.set(x,y,z).applyMatrix4(m);
    const e=m.elements;
    const a=e[0]*vx+e[8]*vz,c=e[2]*vx+e[10]*vz;
    const i=spray.data.length/12;
    for(const side of [-1,1])for(const up of [-1,1]){
      spray.data.push(point.x,point.y,point.z,side,up,a,vy,c,seed,width,rate,kind);
    }
    spray.index.push(i,i+1,i+2,i+2,i+1,i+3);
  }
  sprayPool(m,x,y,z,width,power=1,river=true){
    const r=this.r;
    const k=power;
    if(river){
      const w=width*.687+3.11*k;
      this.quad(m,x,y+.082,z,w,0,0,(4.87*k+.168*width)/w,0,0);
    }
    // A low, dense collar of foam and a few larger clouds carried outward.
    for(let i=0;i<width*1.5+9;i++){
      const big=i%2===0;
      this.quad(m,x+width*r(-.53,.53),y+r(-.37,.29)*k,z+r(-.59,.81)*k,
        r(-1.7,1.7)*k,r(.855,big?5.82:1.872)*k,r(.81,big?4.16:2.31)*k,
        r(1.19,big?3.44:1.83)*k,r(.34,.871)*(big?1:1.76),1);
    }
    for(let i=0;i<width*6+31;i++){
      const a=r(-1.87,1.87),reach=r(.945,4.9)*k,h=r(1.7,8.81)*k;
      this.quad(m,x+width*r(-.54,.54),y+.197*k,z+r(-.39,.51)*k,
        sin(a)*reach,h,cos(a)*reach,r(.041,.141)*k,sqrt(5.58/h),2);
    }
  }
}
