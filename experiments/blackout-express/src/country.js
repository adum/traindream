import * as T from 'three';
import {Batch,sin,cos,abs,sqrt,sat,mix,min,max,smooth,face,floor,tint,blend,random} from './shapes';
import {X,height,environment,BLOCK,stretch} from './line';
import {floodline} from './city';
import {tree,bush} from './objects';
import {track} from './railway';
import {Waterfalls,waterMaterials} from './waterfalls';
import {gorge,basin} from './gorge';
import {plants,landmarks} from './districts';

const cuts=[0,2.85,4.5,6.8,9.8,13.6,17.8,22.9,29,36,44,54,66,80,97,117,141,168,202,246,298,362];
// Three scales of ridges, kept clear of the railway and the chase camera.
function relief(d,s,side,env){
  const {field,gorge,snow,bloom,coast,desert,grove,reef,clouds}=env;
  const x=d*side,a=sin(s*.041+x*.051)+.54*cos(s*.098-x*.089)+.27*sin(s*.19+x*.133);
  const valley=sin(s*.015+side*1.91)+.47*cos(x*.135+s*.059);
  const bank=smooth(2.8,16,d);
  const near=field+snow+bloom;
  let y=-5.7*coast+field*(height(s)-1.12+bank*(a*1.79+valley*1.08))
            +gorge*(-2.45+bank*.74*a)
            +snow*(height(s)-1.66+bank*(a*2.98+valley*1.49))
            +bloom*(height(s)-2.17+bank*(a*1.92+valley*1.764))
            +grove*(height(s)-2.817+bank*(a*2.61+valley*1.354)+smooth(14,41,d)*6)
            +clouds*(-24+bank*a*6.)
            +reef*(height(s)-7.146+bank*(a*1.86+valley*1.487)+smooth(14,47,d)*(11.73+5.913*valley))
            +desert*(height(s)-3.14+bank*(a*2.546+valley*2.752)-smooth(39,67,d)*3);
  y+=smooth(7,38,d)*(field*4+snow*8+bloom*3);
  y+=smooth(16+valley*6,39+valley*5,d)*gorge*(25+a*3.99+valley*8.19);
  if(d>37){
    const m=smooth(37,123,d);
    const ridge=sin(.016*s+.018*x)+.42*cos(.029*x-.061*s)+.227*sin(.079*x-.078*s);
    y+=m*(18.7+13.6*ridge+4.1*a)*(1+gorge*.63+snow*1.02-desert*.706);
    y+=m*(coast*6.6*valley+field*5.2);
  }
  return env.gorge>0?basin(y,s,d,side,env.p):y;
}
function landColor(s,u,y,e,side,r){
  let f=sin(s*.121+side*u*.37)+sin(s*.038-u*.172)*.78+.4*sin(s*.213+u*.13);
  let grass=blend(0x253a4d,0x496266,sat(.51+f*.27));
  if(e.field>.02)grass=blend(grass,blend(0x422343,0xb66438,sat(.467+f*.274)),e.field);
  if(e.gorge>.01)grass=blend(grass,blend(0x153f47,0x49874a,sat(f*.32+.55)),e.gorge);
  if(e.bloom>.01)grass=blend(grass,blend(0x241939,0x7e2236,sat(.44+.4*f)),e.bloom);
  let cliff=blend(0x517378,0x8ba595,sat(.32+.31*f));
  if(e.coast>.1){
    cliff=blend(cliff,0x589b89,e.coast);
    grass=blend(grass,0x35766c,e.coast*.75);
  }
  grass=blend(grass,cliff,smooth(24,42,y));
  let ice=blend(0xa3c3de,0xdee6eb,sat(.66+.235*f));
  grass=blend(grass,ice,max(smooth(.22,.76,e.snow+.096*f),smooth(53,68,y)));
  if(e.desert>.01)grass=blend(grass,blend(0xc85432,0xffbb68,sat(.53+.297*f)),e.desert);
  if(e.reef>.01)grass=blend(grass,blend(0x124967,0x70d3be,sat(.36+.36*f)),e.reef);
  if(e.grove>.01)grass=blend(grass,blend(0x18204e,0x683369,sat(.41+.392*f)),e.grove);
  return tint(grass,r(.954,1.041));
}
function* terrain(b,detail,start,side,r,group,mat,moves,glow,water){
  const profile=[];
  for(let j=-1;j<=17;j++){
    const s=start+j*3,e=environment(s);
    const jitter=random(s*7+side*499);
    profile[j]=cuts.map((u,i)=>{
      let delta=u>5?jitter(-.21,.21)*min(3,u-cuts[i-1]):0;
      let h=s+(u>5?jitter(-.65,.65):0);
      let p=[X(h)+(u+delta)*side,relief(u+delta,h,side,environment(h)),-h];
      p.color=landColor(h,u,p[1],e,side,jitter);
      return p
    });
  }
  for(let j=0;j<=16;j++)for(let i=1;i<cuts.length-1;i++){
    let p=profile[j][i],x=profile[j][i-1],y=profile[j][i+1];
    let u=profile[j-1][i],v=profile[j+1][i];
    const a=(x[1]-y[1])/(x[0]-y[0]),c=(u[1]-v[1]-a*(u[0]-v[0]))/(u[2]-v[2]);
    let f=1/sqrt(1+a*a+c*c);p.n=[-a*f,f,-c*f];
  }
  yield;
  for(let i=1;i<cuts.length;i++)for(let j=0;j<16;j++){
    if((j%8)===0)yield;
    const s=start+j*3,u=cuts[i],e=environment(s+1.5);
    const [a,c,d,f]=[profile[j][i-1],profile[j][i],profile[j+1][i],profile[j+1][i-1]];
    let y=(a[1]+c[1]+d[1]+f[1])*.25;
    if(max(a[1],c[1],d[1],f[1])<-.1)continue;
    function patch(q,v,w){
      let n=side===1?face(q,v,w):face(q,w,v);
      const j=b.v.length/10,shade=r(.978,1.026),weight=.54+.36*smooth(13,83,u);
      for(let p of [q,v,w]){
        const t=p.n||n;
        let col=tint(p.color,shade);
        if(n[1]<.66)col=blend(col,n[1]<.4?0x476171:0x718989,smooth(.66,.25,n[1])*.68);
        b.vertex(...p,mix(n[0],t[0],weight),mix(n[1],t[1],weight),mix(n[2],t[2],weight),col,6.65);
      }
      b.ix.push(j,j+1,j+2);
    }
    patch(a,c,d);patch(a,d,f);
    if(i<3||u>130||y<.55)continue;
    // Match the local triangle under each trunk or wildflower clump.
    function surface(m,v){
      const m0=1-max(m,v),m1=min(m,v),m2=abs(m-v),q=m>v?c:f;
      return [0,1,2].map(i=>a[i]*m0+d[i]*m1+q[i]*m2);
    }
    const [x,ground,z]=surface(r(.15,.85),r(.1,.9));
    const near=u<13,dist=u>44,alpine=e.snow+e.gorge;
    const roll=r(),clump=.5+.28*sin(x*.108+s*.141)+.25*cos(s*.083-x*.33);
    if(side===-1&&environment(s).p>329&&environment(s).p<398&&u<16)continue;
    if(e.reef>.289||e.clouds>.412||e.coast>.64)continue;
    if(plants(u<10?detail:b,r,e,u,x,ground,z,clump,glow))continue;
    if(u>7.5&&(!dist||u<117)&&roll<(.046+(alpine*.295+e.coast*.368+e.bloom*.257+e.field*.118)*clump)*(near?.35:1)&&ground>.53){
      const h=r(near?2.1:3.66,near?4.3:dist?12.9:9.68);
      const type=alpine>.39?(e.snow>.27&&r()>.85?4:1):e.bloom>.37?3:e.field>.42&&r()>.491?2:0;
      if(u>53){
        for(let l=0;l<4;l++){
          let [dx,dy,dz]=surface(r(.1,.88),r(.1,.93)),hh=h*r(.52,1.08);
          b.lathe(dx,dy-1.5,dz,[[0,hh*.27,0x144446],[hh*.47,hh*.21,0x205957],[hh+1,.032,e.snow>.5?0xeaf7ff:0x51995a]],0x367c64,5,0,1,true);
        }
      }else {
        const off=(x-X(-z))/stretch(-z);
        const size=side>0&&off<14.621?min(h,max(2.624,3.1+(off-8.3)*1.13)):h;
        tree(u>29?b:detail,r,x,ground-.347,z,size,type,e.snow);
      }
    }else if(u>4&&u<28&&r()<.148&&ground>.33){
      bush(detail,r,x,ground,z,r(.37,1.18),e.snow>.49?0xeefbff:e.bloom>.4?0xed8491:e.field>.3?0x96ac31:0x457d48);
    }
    if(u<15&&e.snow+e.bloom>.42){
      const col=e.snow>.57?0xb0cfd8:e.field>.4?0x91a931:0xa16465;
      const clusters=e.snow>.7?1:floor(r(1,7));
      for(let cluster=0;cluster<clusters;cluster++){
        const [px,py,pz]=surface(r(.068,.94),r(.057,.95));
        const h=r(.15,.59),size=r(.038,.089);
        for(let k=-2;k<=2;k++){
          let u=px+k*.102,v=pz+r(-.16,.16),top=py+h*r(.612,1.214);
          detail.tri([u-.084,py-.166,v],[u+.084,py-.166,v],[u+k*.123,top,v],tint(col,r(.686,1.14)),.19,[0,1,0]);
          if(e.snow<.46&&r()>.62){
            u+=k*.123;
            const fc=e.bloom>.35?0xffddc1:r()>.45?0xfffddb:0xf64825;
            detail.quad([u-size,top,v],[u,top-size,v],[u+size,top,v],[u,top+size*1.24,v],fc,.44,[0,.73,.69]);
          }
        }
      }
    }
  }
  const s=start+22,env=environment(s);
  if(env.gorge>.61&&Math.abs(start/BLOCK)%2===(side>0?1:0)){
    yield* gorge(b,start,side,water);
  }
}

function* chunk(id,mat,aura,waterMat){
  const start=id*BLOCK,group=new T.Group(),r=random(18431+id*1627);
  let ground=new Batch(),decoration=new Batch(),moves=[];
  const halos=[],water=new Waterfalls(start);
  const glow=(x,y,z,size,c,a)=>halos.push(x,y,z+start,size,(c>>16)/255,(c>>8&255)/255,(c&255)/255,a);
  for(let b of [ground,decoration])b.push(0,0,start);
  yield* floodline(ground,r,start,group,mat,moves,glow);
  yield;
  for(let side of [-1,1])yield* terrain(ground,decoration,start,side,r,group,mat,moves,glow,water);
  yield* landmarks(ground,start,random(772+id*1701),glow,group,mat,moves,water);
  water.attach(group,waterMat);
  if(halos.length){
    const g=new T.BufferGeometry(),buffer=new T.InterleavedBuffer(new Float32Array(halos),8);
    g.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0));
    g.setAttribute('radius',new T.InterleavedBufferAttribute(buffer,1,3));
    g.setAttribute('hue',new T.InterleavedBufferAttribute(buffer,4,4));
    const lights=new T.Points(g,aura);lights.layers.set(3);group.add(lights);
  }
  yield;
  const world=ground.mesh(mat);
  const zone=environment(start+24);
  const mirrored=zone.grove+zone.reef+zone.clouds<.299;
  group.add(world);
  yield;
  let near=decoration.v.length?decoration.mesh(mat):null;
  if(near){near.layers.set(4);group.add(near)}
  const railway=yield* track(start,mat);group.add(railway);
  yield;
  return {group,start,animate(t,base,at){
    group.position.z=base-start;
    const dz=start-at;
    world.visible=dz>-239;
    const shadow=dz<(zone.desert>.3?203:137)&&dz>-106;
    world.layers.set(mirrored?(shadow?0:2):(shadow?4:5));
    if(near)near.visible=start-at<160&&start-at>-87;
    railway.visible=dz<286&&dz>-226;
    railway.layers.set(shadow?0:2);
    for(let f of moves)f(t);
  },dispose(){group.removeFromParent();group.traverse(o=>{
      if(o.isSprite){o.material.map?.dispose();o.material.dispose()}
      else o.geometry?.dispose();
      if(o.userData.ownMaterial)o.material.dispose()
    })}};
}
export function countryside(scene,material){
  const live=new Map(),waterMat=waterMaterials(material.uniforms);
  const aura=new T.ShaderMaterial({uniforms:material.uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec4 hue;
      attribute float radius;
      varying vec4 tint;
      uniform vec2 res;
      uniform float clock;
      void main(){
        vec3 pos=position;
        if(hue.a<0.){
          pos.y+=1.696*sin(clock*.525+position.z*.116);
          pos.x+=2.1*sin(clock*.426+position.z*.062);
        }
        vec4 p=modelViewMatrix*vec4(pos,1.);
        float d=length(p.xyz);
        p.z+=radius*.67;
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(radius*res.y*1.78/max(1.,d),1.,312.);
        tint=abs(hue)*(1.-smoothstep(61.,142.,d))*(.924+.076*sin(clock*2.6+position.x));
      }`,
    fragmentShader:`
      varying vec4 tint;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(tint.rgb,tint.a*pow(max(0.,1.-r),2.51));
      }`});
  let staging;
  return function tick(at,base,time,reverse=false){
    const id=floor(at/BLOCK),behind=reverse?4:2;
    for(let [i,c] of live)if(i<id-behind||i>id+7){c.dispose();live.delete(i)}
    for(let i=id-behind;i<=id+7;i++){
      let c=live.get(i);
      if(!c){
        const work=staging?.id===i?staging:{build:chunk(i,material,aura,waterMat)};
        while(!work.result){
          const stage=work.build.next();
          if(stage.done)work.result=stage.value;
        }
        c=work.result;
        if(staging?.id===i)staging=null;
        live.set(i,c);scene.add(c.group);
      }
      c.animate(time,base,at);
    }
    // The next block has nearly four seconds to come together. Generate a
    // little each animation frame so the active set changes without a hitch.
    const pending=id+8;
    if(staging?.id!==pending)staging={id:pending,build:chunk(pending,material,aura,waterMat)};
    if(!staging.result){
      const deadline=performance.now()+1.18;
      do{
        const step=staging.build.next();
        if(step.done)staging.result=step.value;
      }while(!staging.result&&performance.now()<deadline);
    }
  }
}
