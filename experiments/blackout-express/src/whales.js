import * as T from 'three';
import {Batch,PI,TAU,cos,sin,sqrt,min,max,mix,blend,random,smooth} from './shapes';
import {environment,X,ROUTE} from './line';
import {ink,rubber,iron,red,disc,ring} from './metal';
const cream=0x86c7ed,ice=0x64fff9,navy=0x1a2959,blue=0x29649a,sea=0x3676a7,amber=0xff553c;
function whale(mat){
  const b=new Batch(),r=random(5590);
  // Nose, jaw, deep chest, dorsal fin and the narrow peduncle of the tail.
  // The centre of each cross section follows the animal's arched spine.
  let sizes=[[-23,.034,.03,.13],[-22.45,2.18,1.556,.164],[-21.15,3.36,2.995,.14],[-18,4.728,4.881,.25],
    [-14,5.55,5.83,.37],[-9,5.943,6.218,.453],[-4,5.818,5.971,.53],[1,5.34,5.41,.581],[6,4.453,4.522,.57],
    [10,3.42,3.55,.423],[14,2.36,2.61,.213],[18,1.561,1.749,-.098],[21,.933,1.269,-.357],
    [23,.674,.742,-.338],[24.8,.271,.301,-.164],[25,.055,.015,-.138]];
  function section(x){
    let i=0;
    while(i<sizes.length-2&&sizes[i+1][0]<x)i++;
    const [a,l,w,h]=sizes[i],[d,o,e,v]=sizes[i+1],f=(x-a)/(d-a);
    return [mix(l,o,f),mix(w,e,f),mix(h,v,f),(e-w)/(d-a)];
  }
  const pt=(x,k,margin=0)=>{
    const [l,w,h]=section(x);
    return [x,h+(w+margin)*sin(k),(l+margin)*cos(k)];
  };
  // Inlay the light stripe in the skin, so the mouth stays attached as it bends.
  for(let j=0;j<sizes.length-1;j++){
    let x=sizes[j][0],a=sizes[j+1][0];
    for(let i=0;i<48;i++){
      const u=i*TAU/48,v=(i+1)*TAU/48;
      const start=b.v.length/10;
      for(let [g,h] of [[x,u],[a,u],[a,v],[x,v]]){
        let gill=sin(h),q=gill+.36*smooth(-22,-8,g)+.266*smooth(-9,16,g);
        let c=q<-.034?blend(cream,0x79bdd8,smooth(-.66,-.046,q)*.624):
          q<.049?navy:blend(sea,navy,smooth(-.39,.847,gill));
        let nx=.5*(section(max(-23,g-.02))[3]+section(min(25,g+.02))[3]);
        b.vertex(...pt(g,h),-nx,sin(h),cos(h),c,.496);
      }
      b.ix.push(start,start+1,start+2,start,start+2,start+3);
    }
  }
  for(const side of [-1,1]){
    const flip=t=>side>0?t:PI-t;
    const inlay=(x,dt=0)=>pt(x,flip(-.34*smooth(-22,-8,x)-.271*smooth(-9,16,x)+dt),.071);
    for(let j=0;j<42;j++){
      const a=j-22.98,c=a+1;
      b.beam(inlay(a),inlay(c),j<14?.167:.15,j<14?amber:ice,j<14?.97:.961,5);
      if(j>14&&j<40)b.beam(inlay(a,.118),inlay(c,.118),.042,ice,.77,5);
    }
    for(let i=0;i<8;i++){
      let k=-1.473+i*.132;
      for(let j=0;j<26;j++){
        const from=-21.998+j,q=x=>pt(x,flip(k-.054*smooth(-16,2,x)),.049);
        b.beam(q(from),q(from+1),.042,0x1f365a,.551,4);
      }
    }
    // Cooling ribs wrap round the body with the same bend as the skin.
    for(let j=0;j<8;j++){
      const start=-8.6+3.772*j,w=j===0?1.073:.691;
      const band=(x,u,v)=>pt(x+.73*sin(v*2.31)+u,flip(v),.174);
      for(let l=0;l<16;l++){
        const a=l*.152-.696,d=a+.152;
        const normal=[.14,sin(a),side*cos(a)];
        b.quad(band(start,0,a),band(start,w,a),band(start,w,d),band(start,0,d),j%2?iron:rubber,.29,normal);
        if(l>3&&l<11){
          b.quad(band(start,w,a),band(start,w+.342,a),band(start,w+.342,d),band(start,w,d),j<4?ice:amber,.991,normal);
        }
        if(l===4||l===9||l===12)b.oval(...band(start,.46,a),.189,.141,.116,ice,7,4,1);
      }
    }
    for(let i=0;i<18;i++){
      const x=-9.713+i*1.621;
      b.beam(pt(x,flip(.314),.37),pt(x+1.066,flip(.314),.37),.071,i%5?ice:amber,.97,4);
    }
    const e=pt(-13.143,flip(-.063),.151);
    b.push(...e,side===1?0:PI);
    disc(b,0,0,0,1.394,.461,ink,.821,12);
    ring(b,0,0,.246,1.262,.187,amber,1,16);
    disc(b,0,0,.356,.814,.346,iron,.374,10);
    disc(b,0,0,.562,.673,.241,ice,1,12);
    b.box(0,.017,.704,3.883,.146,.073,ice,1);
    b.pop();
    for(let j=0;j<3;j++){
      const start=-18.786+j*1.211;
      b.beam(pt(start,flip(.432),.152),pt(start-.618,flip(.067),.227),.176,amber,.844,5,.086);
    }
    for(let j=0;j<6;j++){
      let x=-11.42+j*4.516;
      const p=pt(x,flip(1.437),.023),q=pt(x+2.176,flip(1.437),.013);
      const h=1.121+(6-j)*.231;
      let tip=[p[0]+1.924,p[1]+h,p[2]+side*.469];
      b.tri(p,q,tip,iron,.22,[.28,.61,side]);
      b.beam(p,tip,.086,j%2?ice:red,.947,5);
    }
    for(let j=0;j<2;j++){
      // Curving tapered flippers and sweeping, notched flukes.
      const rows=j===0?[[3.8,-1.36,-6.7,2.84],[6.3,-2.02,-6.26,2.644],[8.65,-2.71,-4.527,2.339],
        [11.85,-3.49,-1.095,1.865],[13.77,-3.613,1.21,1.133],[14.49,-3.478,3.44,.063]]:
        [[0,-.364,23.471,1.521],[2,-.191,24.142,2.031],[4.58,.11,24.527,2.143],[7.38,.717,25.17,1.676],
        [9.59,1.741,26.181,1.224],[11.18,2.536,28.311,.046]];
      const p=(i,v,hi)=>{
        const [u,y,x,l]=rows[i];
        return [x+v*l,y+hi*.211*l*sqrt(1-v*v),side*u];
      };
      for(let i=1;i<rows.length;i++)for(let f of [-1,1])for(let l=0;l<6;l++){
        const a=(l-3)/3,d=(l-2)/3,col=i===rows.length-1||l===0?amber:f===-1?cream:blue;
        b.quad(p(i-1,a,f),p(i-1,d,f),p(i,d,f),p(i,a,f),col,.346,[.43*a,f,.122*side]);
      }
    }
  }
  for(let side of [-1,1]){
    b.tri([7.09,4.27,.05],[14.61,2.149,.08],[12.39,7.09,.048],blue,.16,[0,.1,side]);
    b.beam([7.09,4.27,.05],[12.39,7.09,.048],.094,amber,.67,6);
  }
  for(let j=9;j<b.v.length;j+=10)b.v[j]+=30;
  const m=b.mesh(mat);m.layers.set(2);m.frustumCulled=false;
  return m;
}
export function pilgrims(scene,mat){
  const mother=whale(mat),young=mother.clone();
  scene.add(mother,young);
  const rand=random(65),sparks=[];
  for(let i=0;i<216;i++)sparks.push(rand(),rand(-1,1),rand(),rand(-1,1));
  const dots=new T.BufferGeometry();
  dots.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(sparks.length*.75),3));
  dots.setAttribute('seed',new T.Float32BufferAttribute(sparks,4));
  const spray=new T.Points(dots,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:mat.uniforms,
    vertexShader:`
      uniform float clock;
      uniform vec2 res;
      attribute vec4 seed;
      varying float a;
      void main(){
        float f=fract(seed.x+.397*clock);
        float side=sign(seed.y);
        vec3 pos=vec3(26.+f*41.,2.+sin((clock-2.521*f)*2.018-3.523)*5.,side*10.);
        pos.yz+=seed.zw*(.433+f*5.);
        pos.z+=side*f*5.;
        vec4 q=modelViewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(res.y*(.24+.44*seed.z)/max(1.,-q.z),1.,18.);
        a=(1.-f)*(1.-f)*(.673+.327*sin(clock*4.+seed.z*43.));
      }`,
    fragmentShader:`varying float a;
      void main(){
        vec2 p=abs(gl_PointCoord-.5);
        float d=length(p);
        float ray=min(p.x,p.y)*8.+max(p.x,p.y);
        gl_FragColor=vec4(vec3(.627,.958,1.),a*(1.-smoothstep(.0,.5,ray)+.517*(1.-smoothstep(.0,.45,d))));
      }`
  }));
  spray.frustumCulled=false;spray.layers.set(3);mother.add(spray);
  return (s,time,base)=>{
    const {cycle,p}=environment(s);
    const at=p-48;
    let mid,z,speed,y,k;
    if(at<246){mid=127;z=251;speed=1.814;y=46.76;k=1.16}
    else if(at>811&&at<1076){mid=960;z=1047;speed=1.246;y=39.17;k=.937}
    else if(at>1597&&at<1891){mid=1756;z=1847;speed=1.28;y=34.6;k=.867}
    else {mother.visible=young.visible=false;return}
    let q=at-mid;
    const dx=cycle*ROUTE;
    const origin=mid===127?-22:mid===960?-24:7;
    let x=origin+X(mid+dx)-X(mid)-q*speed;
    const v=smooth(-118,-66,q)*(1-smooth(71,103,q));
    mother.visible=young.visible=v>.001;
    for(let i=0;i<2;i++){
      const w=i?young:mother;
      const t=time*.826+i*2.4;
      const h=y+sin(q*.046)*2.81+6.716*i+.906*sin(t);
      w.scale.setScalar(k*(i?.513:1)*v);
      w.position.set(x+i*27.1,h,base-(z+q*.445+dx)+i*8.46);
      w.rotation.set(.161*sin(t)+.373,-.272+.129*sin(t*.62),-.155*cos(q*.046)+.086*cos(t),'YXZ');
    }
  };
}
