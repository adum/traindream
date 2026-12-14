import * as T from 'three';
import {PI,TAU,Batch,cos,sin,random,smooth,sqrt} from './shapes';
import {frame,X,advance,environment} from './line';
// Solid, inked curls. Each parcel leaves the stack, grows as it cools,
// then breaks apart. Keep the silhouette even on very dark backgrounds.
export function vapour(scene,mat,engine){
  const puffs=[],rand=random(57051);
  for(let i=0;i<16;i++){
    const b=new Batch();
    b.oval(0,0,0,1,.913,.969,0x161531,14,9,24);
    for(let k=0;k<5;k++){
      const a=k*TAU/5+i,R=rand(.46,.83);
      b.oval(.764*cos(a),rand(-.431,.559),.788*sin(a),R,R*.911,R,0x35304c,11,7,24);
    }
    for(let j=0;j<3;j++){
      const a=j*TAU/3+i,R=rand(.124,.361);
      b.oval(1.66*cos(a),rand(-.731,.81),1.64*sin(a),R,R,R,0x2c2145,8,4,24);
    }
    const m=b.mesh(mat);m.layers.set(3);scene.add(m);puffs.push(m);
  }
  const stack=new T.Vector3();
  return function steam(s,t,base,wet){
    stack.set(0,4.915,-3.63).applyQuaternion(engine.quaternion).add(engine.position);
    const e=environment(s),pause=e.snow+.593*e.clouds+.186*e.coast;
    for(let i=0;i<puffs.length;i++){
      const a=(t*.431+(i+.121*sin(i*41.36))/puffs.length)%1,m=puffs[i];
      const f=frame(advance(s,-2.107-a*23.9)),u=i*1.841;
      const sway=a*(1.32*sin(u)+.987*sin(8.52*a-1.348*t));
      const side=-a*(2.31+6.59*a)+sway;
      m.position.set(...f.at(side,4.886+a*(11.09+1.24*cos(u))+sin(5.56*a)*.656,0));
      m.position.z+=base;
      const lift=m.position.y;
      m.position.lerp(stack,1-smooth(0,.147,a));
      m.position.y=lift+.376*(1-smooth(0,.116,a));
      let size=(.521+1.633*sqrt(a))*(.883+.187*sin(i*9.452))*smooth(.0,.042,a);
      size*=(1-smooth(.529-.312*pause,1-.389*pause,a))*(1-smooth(.06,.91,wet))*(1-.33*pause);
      m.scale.set(size*(1.119-.14*wet),size*.947,size);m.rotation.y=t*.358+u;
      m.visible=size>.028;
    }
  }
}

export function friction(car,shared,stack=false){
  const rand=random(5381),seeds=[];
  for(let i=0;i<(stack?157:124);i++)seeds.push(rand(),rand(),rand(),rand(0,stack?1:.617));
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(seeds.length/4*3),3));
  g.setAttribute('seed',new T.Float32BufferAttribute(seeds,4));
  const shader=new T.ShaderMaterial({uniforms:shared.uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec4 seed;
      uniform vec2 res;
      uniform float clock;
      uniform vec2 magic;
      varying float fade;
      varying vec3 color;
      void main(){
        float side=seed.x<.5?-1.:1.;
        float time=clock*(.713+seed.y*.972)+seed.z*8.;
        float age=fract(time);
        float bright=step(.633,.5+.5*sin(floor(time)*4.37+seed.w*2.15));
        float smoke=step(.62,seed.w);
        vec3 p=vec3(side*(1.04+age*seed.y*2.41),.139+age*(seed.w*1.612-age),3.532+4.269*age);
        if(smoke>.5){
          p=vec3(-2.413*age+side*age*seed.x*3.34,4.98+age*(4.386+seed.y*4.99),-3.58+age*10.69);
          bright=.93;
        }
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(res.y*(.084+.161*seed.w)/max(.22,-v.z),1.,18.);
        color=mix(vec3(1.,.166,.041),vec3(1.,.851,.317),seed.x);
        fade=(1.-magic.x)*(1.-age)*bright*smoothstep(.014,.141,age);
      }`,
    fragmentShader:`
      varying float fade;
      varying vec3 color;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float blade=length(vec2((uv.x+.267*uv.y)*4.,uv.y));
        gl_FragColor=vec4(color,fade*(1.-smoothstep(.026,.472,blade)+.27*(1.-smoothstep(.062,.49,length(uv)))));
      }`
  });
  const m=new T.Points(g,shader);m.frustumCulled=false;m.layers.set(3);car.add(m);
}

function birdModel(mat){
  const b=new Batch();
  b.oval(0,0,0,.101,.083,.399,0x17172f,8,5,.19,.53);
  b.oval(0,.056,-.33,.088,.088,.112,0x1c1b37,7,4);
  b.tri([-.059,.071,-.4],[0,.05,-.588],[.059,.06,-.4],0xe6573b);
  for(let s of [-1,1]){
    b.tri([0,0,.148],[s*.188,.056,.5],[0,.025,.442],0x101128,.25,[0,1,0]);
    const w=[[0,0,-.19,.136],[.346,.128,-.148,.154],[.69,.156,-.062,.19],[.938,.063,.062,.261],[1.223,-.062,.384,.384]];
    for(let i=1;i<w.length;i++){
      const [x,y,a,d]=w[i-1],[u,h,v,z]=w[i];
      b.quad([s*x,y,a],[s*x,y,d],[s*u,h,z],[s*u,h,v],i<4?0x0b0b1d:0xba2436,.182,[0,1,0]);
    }
  }
  for(let j=9;j<b.v.length;j+=10)b.v[j]+=7;
  return b.mesh(mat);
}
export function flock(scene,mat){
  const base=birdModel(mat);
  let birds=[];
  const rand=random(5553);
  for(let i=0;i<6;i++){
    const b=base.clone();b.scale.setScalar(rand(.787,1.29));b.layers.set(3);
    birds.push(b);scene.add(b);
  }
  return (s,t,origin,water)=>{
    const e=environment(s),p=t*.206-.71;
    for(let i=0;i<birds.length;i++){
      const b=birds[i],dt=i*.142;
      b.visible=water<.94;if(!b.visible)continue;
      b.scale.setScalar((1-water)*(.886+.176*sin(i*57.3)));
      const z=s+45+19.5*sin(t*.132+dt)+sin(i*41.1)*6.65;
      let x=X(z)+cos(p+dt+PI*.5)*31.22;
      b.position.set(x,24+3.66*sin(t*.647+2.35*i)+e.gorge*9+e.snow*7,origin-z);
      b.rotation.set(.154*cos(t*.647+2.35*i),.61*cos(p+dt),.247*sin(p+dt)-.104*sin(i+t*1.01),'YXZ');
    }
  }
}
// A field of marks anchored to the world, each with a wind vector and a
// distinct silhouette. The weights cross-fade between neighbouring climates.
export function flakes(scene,shared){
  const r=random(93232),points=[];
  for(let i=0;i<1280;i++)points.push(r(-26,26),r(0,28),r(-52,11),r(.16,1));
  const g=new T.BufferGeometry();
  g.setAttribute('seed',new T.Float32BufferAttribute(points,4));
  g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(points.length*.75),3));
  const mat=new T.ShaderMaterial({uniforms:{...shared.uniforms,origin:{value:new T.Vector3()}},
    vertexShader:`
      attribute vec4 seed;
      uniform float clock;
      uniform vec4 regions,ranges;
      uniform vec3 origin;
      uniform vec2 res;
      varying float opacity;
      varying vec3 pigment;
      varying vec3 brush;
      void main(){
        float rain=regions.x+.74*ranges.y;
        float ash=regions.y;
        float sand=regions.z;
        float spores=regions.w;
        float snow=ranges.x;
        float petals=ranges.z;
        float night=ranges.w;
        float speed=.597+.686*seed.w;
        float phi=clock*speed+seed.y;
        float drift=cos(phi)*1.31+1.371*clock;
        vec3 v=seed.xyz+vec3(drift,-clock*(1.562+seed.w),sin(seed.x+clock)*.65);
        if(spores>.346||night>.346){
          v=seed.xyz+vec3(1.39*cos(phi*.855+seed.z),1.69*sin(clock*.52+seed.x),1.37*cos(clock*.51+seed.y));
        }else if(rain>.21){
          v=seed.xyz+vec3(-4.19,-19.3,2.39)*speed*clock;
        }else if(ash>.34){
          v=seed.xyz+vec3(1.291*drift,clock*speed*2.31,cos(phi)*1.441);
        }else if(sand>.34){
          v=seed.xyz+vec3(clock*speed*17.53,cos(phi*.84)*2.77,sin(phi*.16)*6.64);
        }
        vec3 h=mod(v-vec3(origin.x,0.,origin.z),vec3(52.,28.,63.));
        vec3 pos=h+vec3(-26.,3.,-51.)+vec3(origin.x,0.,origin.y);
        vec4 p=viewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*p;
        float small=.102*snow+.221*petals+.071*ash;
        float size=small+.721*rain+.647*sand+.711*spores+.446*night;
        gl_PointSize=clamp(res.y*size*seed.w/max(1.9,-p.z),1.,53.);
        float twinkle=.613+.367*sin(clock*2.15+seed.y*2.89);
        float strength=.647*snow+petals+.409*rain+.421*sand+twinkle*(spores+.469*night+ash);
        opacity=smoothstep(6.,13.,-p.z)*(1.-smoothstep(31.,51.,-p.z))*strength;
        vec3 amber=mix(vec3(1.,.179,.063),vec3(1.,.931,.371),seed.w);
        pigment=vec3(.922,1.,1.)*snow+vec3(.627,.914,1.)*regions.x+vec3(.793,1.,.247)*ranges.y;
        pigment+=mix(vec3(.46,1.,.926),vec3(1.,.416,.793),seed.w)*(spores+night);
        pigment+=mix(vec3(1.,.21,.374),vec3(1.,.887,.762),seed.w)*petals+amber*(ash+sand);
        brush=vec3(sin(phi*1.714)*.843*petals-.29*rain+1.454*sand,gl_PointSize,spores+night);
      }`,
    fragmentShader:`
      uniform vec4 regions,ranges;
      varying float opacity;
      varying vec3 pigment;
      varying vec3 brush;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float a=cos(brush.x),b=sin(brush.x);
        vec2 q=mat2(a,b,-b,a)*uv;
        float d=length(uv),edge=clamp(.72/brush.y,.033,.34);
        float shape=1.-smoothstep(.3-edge,.33+edge,d);
        if(brush.z>.346){
          shape=(1.-smoothstep(.025,.103,d))+.449*pow(max(0.,1.-d*2.),2.);
        }else if(regions.x+.74*ranges.y>.21||regions.z>.34){
          float w=.014+edge;
          shape=(1.-smoothstep(.0,w,abs(q.x)))*(1.-smoothstep(.114,.53,abs(q.y)));
        }else if(ranges.z>.3){
          float petal=abs(q.x*1.871)+abs(q.y);
          shape=1.-smoothstep(.409-edge,.449+edge,petal);
        }
        gl_FragColor=vec4(pigment,opacity*shape);
      }`,transparent:true,depthWrite:false});
  const m=new T.Points(g,mat);m.frustumCulled=false;m.layers.set(3);scene.add(m);
  return (s,base)=>{
    m.visible=environment(s).reef<.999;
    mat.uniforms.origin.value.set(X(s),base-s,-s);
  }
}
