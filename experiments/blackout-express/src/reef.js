import * as T from 'three';
import {ink,iron,steel,rubber,blue,disc,ring} from './metal';
import {Batch,PI,TAU,cos,sin,random,tint,blend} from './shapes';
import {frame,X} from './line';

const ember=0xfe3797,coral=0xff1d65,pink=0xd35dfc,kelp=0x16878e,green=0x43ffc2,navy=0x093555,lagoon=0x14566a,cream=0xffefab,pearl=0x72fff7;
function antlers(b,r,h,color){
  function branch(x,y,z,w,l,a,steps){
    const g=x+cos(a)*l,t=y+sin(a)*l,q=z+r(-.136,.136)*l;
    b.beam([x,y,z],[g,t,q],w,color,.55,5,w*.697);
    if(steps){
      branch(g,t,q,w*.758,l*r(.67,.966),a+r(.193,.854),steps-1);
      branch(g,t,q,w*.699,l*r(.651,.947),a-r(.194,.85),steps-1);
    }else{
      b.oval(g,t,q,w*.94,w*1.72,w*.89,blend(color,cream,.434),5,3,.769);
    }
  }
  branch(0,0,0,h*.082,h*.326,PI*.5+r(-.18,.18),3);
}
function tube(b,r,h,c){
  const w=h*r(.141,.229);
  b.lathe(0,0,0,[[0,w*1.39,0x5f2479],[h*.777,w,c],[h*.933,w*1.247,c],[h,w*1.166,cream],[h,w*.874,pink],[h*.583,w*.73,navy],[h*.58,0,navy]],c,9,.492);
}
function anemone(b,r,h){
  const c=r()>.5?kelp:green;
  for(let i=0;i<9;i++){
    b.push(0,0,0,r(0,TAU),0,r(-.568,.601));
    const a=r(0,TAU),k=r(.49,1.22);
    const point=(t,d)=>[h*(.121*t*sin(a+5*t)+d*.061*(1-t*t)),t*h*k,t*t*h*.169];
    for(let j=0;j<5;j++){
      let u=j/5,v=u+.2;
      b.quad(point(u,-1),point(u,1),point(v,1),point(v,-1),blend(0x094457,c,u),14,[.311,.443,.654],blend(c,0xb8ff34,.392*v));
    }
    b.pop();
  }
}
function bommie(b,r,x,y,z,h,far,glow){
  const w=h*r(.362,far?.546:.572);
  b.push(x,y,z,r(0,TAU));
  b.lathe(0,0,0,[[-9,w*1.4,navy],[0,w,0x1f6575],[h*.532,w*1.083,0x166776],[h*.889,w*.923,0x2a807e],[h,w*.661,0x2eb9a1],[h,.01,0x429b7e]],navy,8,.017,.886,true);
  for(let j=0;j<5;j++){
    let hh=r(.237,.85)*h,rad=w*r(.529,1.062);
    let c=r()>.5?0xff4097:0x8f28be;
    b.lathe(w*.482*cos(j*2),hh,w*.541*sin(j*2),[[0,0],[.196,rad,c],[.343,rad*.91,0x50fff1],[.347,0,c]],0xc04c4b,10,.367,.78);
  }
  if(!far){
    b.push(0,h-.056,0);
    antlers(b,r,r(1.94,4.862),r()>.5?coral:ember);
    b.pop();
    for(let j=0;j<4;j++){
      b.push(w*.457*cos(j*1.574),h-.18,w*.472*sin(j*1.574),j);
      if(j===0)anemone(b,r,r(1.98,4.571));
      else for(let k=-1;k<=1;k++){
        b.push(k*.436,0,0,0,0,-k*.317);
        tube(b,r,r(1.06,2.547),j%2?0xa356ec:coral);
        b.pop();
      }
      b.pop();
    }
    glow(x,y+h+.191,z,3.8,0x39ffc7,.442);
  }
  b.pop();
}
function rib(b,f,major,glow){
  // Each pressure gate is built in segments separated by lit joints.
  const radius=major?12.738:11.982;
  b.push(f.x,f.y,-f.s,-f.t);
  const p=(r,a,z=0)=>[r*cos(a),2.214+r*sin(a),z];
  for(let i=-2;i<34;i++){
    const a=i*PI/32,e=(i+1)*PI/32,m=(a+e)/2;
    const tint=i%8<4?pearl:0x5195ff;
    const thick=major?.729:.333;
    b.beam(p(radius,a),p(radius,e),thick,iron,2.096,8);
    b.beam(p(radius-thick,a),p(radius-thick,e),major?.161:.092,tint,11,5);
    if(major){
      b.beam(p(radius+1.471,a),p(radius+1.471,e),.241,rubber,2,5);
      b.beam(p(radius+1.471,a),p(radius,e),.149,steel,2,5);
    }
    if(i%4===0){
      const v=major?radius+.469:radius+.163;
      b.push(...p(v,m),0,0,m);
      b.box(0,0,0,major?2.719:1.156,major?1.931:.912,major?2.369:1.063,rubber);
      b.box(0,0,major?1.254:.614,major?2.453:1.113,major?1.72:.846,.242,steel,2);
      if(major){
        disc(b,0,0,1.517,.828,.373,ink,2,12);
        disc(b,0,0,1.748,.631,.111,i===16?0xff1861:pearl,11,12);
        disc(b,0,0,1.825,.393,.067,0x123479,2,12);
        disc(b,0,0,1.872,.169,.062,pearl,11,8);
        for(let sign of [-1,1])b.box(1.022*sign,0,1.396,.193,1.519,.119,tint,11);
      }else{
        b.box(0,0,.791,1.016,.741,.232,ink);
        b.box(0,0,.967,.835,.28,.166,tint,11);
      }
      b.pop();
      glow(...f.at(v*cos(m),2.214+v*sin(m),major?2.16:1.186),major?3.443:1.842,tint,.837);
    }
  }
  for(let side of [-1,1]){
    b.push(side*radius,0,0);
    b.cyl(0,-4.89,0,major?1.644:.81,12.215,iron,10,2.16,major?.916:.376);
    for(let k=-1;k<=1;k++){
      b.cyl(0,1+k*1.212,0,major?1.272:.683,.366,rubber,10,2.335);
      b.cyl(0,1+k*1.212,0,major?1.288:.711,.116,pearl,10,11);
    }
    if(major)for(let k=0;k<6;k++){
      b.push(side*(1.41+1.362*k),-2.236,0,-.123,0,-side*.121);
      const l=7.791-4.776*cos(k*.789);
      b.cyl(0,l*.5,0,.511,l,lagoon,10,2.186);
      b.cyl(0,l,0,.623,.722,steel,10,2.185);
      b.cyl(0,l+.451,0,.501,.557,pearl,10,11);
      b.cyl(0,l+.813,0,.678,.255,rubber,10,2);
      b.pop();
    }
    b.pop();
  }
  b.pop();
}

function jelly(b,r,x,y,z,w,glow){
  const c=r()>.546?0xff2173:0x8042ff,rim=c===0xff2173?0xff6db0:pearl;
  const shell=16,glowShell=16.25,lamp=16.75;
  b.push(x,y,z);
  b.lathe(0,0,0,[[0,0],[0,w*.992],[w*.332,w*.92],[w*.784,w*.617],[w*.988,.01]],steel,12,shell,1,true);
  b.lathe(0,0,0,[[.268*w,w*.981,c],[w*.607,w*.832,c],[w*.83,w*.556,rim],[w*.994,w*.201,rim],[w*.994,0,rim]],c,12,glowShell,1,true);
  b.lathe(0,0,0,[[-.051*w,w*.95],[.056*w,1.014*w]],rim,12,lamp);
  b.lathe(0,0,0,[[.061*w,1.036*w],[.291*w,w*.99]],ink,12,shell);
  b.oval(0,-.035*w,0,.618*w,.373*w,.618*w,rim,8,4,lamp);
  for(let j=0;j<6;j++){
    b.push(0,0,0,TAU*j/6);
    b.box(0,w*.183,w*1.022,w*.511,w*.073,w*.055,rim,lamp);
    b.beam([0,.262*w,w],[0,.811*w,.62*w],.066*w,iron,shell,4);
    b.beam([0,.811*w,.62*w],[0,1.013*w,.22*w],.062*w,rubber,shell,4);
    b.pop();
  }
  b.cyl(0,w,0,w*.318,w*.119,ink,10,shell);
  b.cyl(0,1.072*w,0,w*.229,w*.071,rim,10,lamp);
  for(let j=0;j<8;j++){
    const a=j*TAU/8,R=r(.41,.871)*w,len=r(1.53,3.619)*w;
    const pos=t=>[cos(a+t*1.054)*R+t*sin(10*t+a)*.247*w,-len*t+.057*w,sin(a+t)*R];
    for(let k=0;k<8;k++){
      const lit=k===3&&j%2===0||j%3===1&&k>4;
      b.beam(pos(k/8),pos((k+1)/8),.043*w,lit?rim:k%2?iron:navy,lit?lamp:shell,4,.033*w);
    }
    if(j%2)b.oval(...pos(1),w*.074,w*.179,w*.077,rim,5,3,lamp);
  }
  b.pop();
  glow(x,y+.21*w,z,3.639*w,c,.823);
}

function fish(b,r,w,c){
  const h=w*.422,d=w*.249;
  // Armoured lanternfish. Fold a black shell around the glowing lateral line.
  const origin=[-w,0,0],nose=[-.438*w,h,0],back=[.513*w,.676*h,0],tail=[.915*w,0,0];
  for(let side of [-1,1]){
    const fin=[-.287*w,h*.037,side*d],end=[.51*w,.014*h,side*d*.66];
    const n=[0,.491,side];
    b.tri(origin,nose,fin,steel,15,n);
    b.quad(nose,back,end,fin,r()>.46?navy:blue,15,n);
    b.tri(end,back,tail,iron,15,n);
    b.quad(origin,fin,[.046*w,-.77*h,0],[-.573*w,-.618*h,0],ink,15,n);
    b.quad(fin,end,tail,[.046*w,-.77*h,0],lagoon,15,n);
    b.tri([-.43*w,h*.13,d*1.08*side],[.848*w,h*.039,d*.196*side],[.064*w,-.323*h,d*1.02*side],c,15.5,n);
    b.tri([-.348*w,.711*h,0],[.39*w,.414*h,0],[.633*w,1.73*h,0],c,15.5,n);
    b.tri([.69*w,0,0],[1.443*w,side*1.246*h,0],[1.194*w,.004*h*side,0],c,15.5,n);
    b.oval(-w*.639,h*.114,d*.512*side,w*.141,w*.125,w*.051,ink,6,3,15);
    b.oval(-w*.667,h*.182,d*.631*side,w*.067,w*.059,w*.037,pearl,6,3,15.5);
    b.tri([-.23*w,-.082*h,d*side],[.307*w,-1.036*h,d*1.629*side],[.26*w,-h*.196,d*side],blue,15,n);
  }
}

function ruins(b,r,x,z,side,h){
  b.push(x,-4,z,-side*r(.385,.821),r(-.183,.274),-side*r(.128,.402));
  b.box(0,h*.486,0,10.17,h,9.973,navy,21);
  b.box(0,h-.59,0,11.127,.88,10.644,rubber);
  b.box(.841,h+.979,-1,6.94,2.369,7.634,iron);
  for(let j=0;j<4;j++){
    const v=h*(.499+.117*j);
    b.box(0,v,0,11.14,.576,10.71,ink);
    b.box(0,v+.266,0,11.348,.147,10.956,j===3?pearl:blue,j===3?11:2);
  }
  for(let j=0;j<8;j++){
    const u=r(-4.7,4.7),q=r(-4,4),v=r(1.549,9.676);
    b.box(u,h+v*.5,q,.354,v,.417,iron);
    b.box(u,h+v,q,.533,.367,.536,j%3===0?coral:steel,j%3===0?10:2);
  }
  b.push(0,h*.721,5.481);
  disc(b,0,0,.211,3.374,.587,iron,2,12);
  disc(b,0,0,.546,2.921,.181,ink,0,12);
  ring(b,0,0,.682,2.717,.231,pearl,10,20,0,5.301);
  disc(b,0,0,.687,1.21,.051,0x13436a,2,10);
  disc(b,0,0,.769,.567,.079,coral,11,10);
  b.pop();
  b.pop();
}
function school(mat,seed,n){
  const b=new Batch(),r=random(seed);
  const palette=[0x4effff,0xf83497,0x26f5de,0xff548f];
  for(let i=0;i<n;i++){
    const a=i/n;
    b.push(r(-3,3)+a*8,sin(a*5.91)*1.26+r(-1.718,1.729),r(-3.92,3.92),r(-.254,.274),r(-.191,.191),r(-.2,.2));
    fish(b,r,r(.447,.978),palette[(seed+i%2)%4]);
    b.pop();
  }
  const m=b.mesh(mat);m.layers.set(3);return m;
}
export function shoals(scene,mat){
  const fish=[];
  for(let i=0;i<5;i++){
    let m=school(mat,116+i,i<3?14:8);scene.add(m);fish.push(m);
  }
  const r=random(4967),seeds=[];
  for(let i=0;i<781;i++)seeds.push(r(),r(),r(),r());
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(seeds.length*.75),3));
  g.setAttribute('data',new T.Float32BufferAttribute(seeds,4));
  const ink=new T.ShaderMaterial({uniforms:{...mat.uniforms,along:{value:new T.Vector3()}},transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec4 data;
      uniform vec3 along;
      uniform vec2 res;
      uniform float clock;
      uniform vec2 magic;
      varying float a;
      void main(){
        vec3 cell=vec3(63.,39.,88.);
        vec3 v=data.xyz*cell+vec3(.512*cos(clock*2.71+data.z*17.),clock*(1.781+data.w*3.231),0.);
        vec3 pos=mod(v-vec3(along.x,0.,along.z),cell)+vec3(along.x-31.5,1.,along.y-76.);
        vec4 vx=viewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*vx;
        gl_PointSize=clamp(res.y*(.045+.44*pow(data.w,5.))/max(1.,-vx.z),1.,74.);
        a=.69*magic.x*smoothstep(3.,13.,-vx.z)*(1.-smoothstep(42.,76.,-vx.z));
      }`,
    fragmentShader:`
      varying float a;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float d=length(uv);
        float edge=smoothstep(.28,.481,d)*(1.-smoothstep(.437,.5,d));
        float spec=1.-smoothstep(.042,.127,length(uv+vec2(.184,.217)));
        gl_FragColor=vec4(.767,.988,1.,a*(edge+spec+.032));
      }`
  });
  const m=new T.Points(g,ink);m.layers.set(3);m.frustumCulled=false;scene.add(m);
  return (s,t,origin,wet)=>{
    m.visible=wet>.003;
    ink.uniforms.along.value.set(X(s),origin-s,-s);
    fish.forEach((school,i)=>{
      school.visible=m.visible;
      if(!m.visible)return;
      const phase=.27*t+i*5.51;
      const along=s+12.72+13.437*i+sin(phase*.813)*6.228;
      const rise=i===0?17:21+i*1.716;
      let x=X(along)+(i===0?-14:i===1?18:0)+(i<2?4.56:36.876)*sin(phase);
      school.position.set(x,rise+2.734*cos(phase*1.523),origin-along);
      school.rotation.set(.112,cos(phase)*1.399-1.575,.184*cos(phase*2.),'YXZ');
      school.scale.setScalar(wet);
    });
  }
}
export function* seascape(b,start,id,r,glow){
  if(id<34||id>40)return;
  const portal=id===34||id===40;
  if(portal)rib(b,frame(start),true,glow);
  if(id===40)return;
  if(!portal&&id!==37)rib(b,frame(start),false,glow);
  for(const side of [-1,1]){
    const rng=random(id*198+side);
    const s=start+rng(4,42);
    ruins(b,rng,X(s)+side*rng(34,49),-s,side,rng(24,44));
    for(let i=0;i<8;i++){
      const s=start+6*i,f=frame(s);
      const x=X(s)+side*r(side>0?23.36:18.637,28);
      if(i%2===0)bommie(b,r,x,f.y-7.43,-s,r(3.12,10.02),false,glow);
      if(i%3===0)bommie(b,r,X(s)+side*r(49,73),0,-s,r(14,35),true,glow);
      if(i%2!==0)jelly(b,r,X(s)+side*r(side>0?21.5:12.3,31),r(16,32),-s,r(1.09,3.012),glow);
      if(i%2===1)yield;
      let near=X(s)+side*r(6.26,10.432);
      b.push(near,f.y-7.72,-s,r(-1.31,1.31));
      if(r()>.392)anemone(b,r,r(3.9,8.153));
      else antlers(b,r,r(3.16,7.931),i%2?ember:pink);
      b.pop();
    }
    yield;
  }
}
