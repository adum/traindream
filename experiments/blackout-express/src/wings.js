import * as T from 'three';
import {Batch,sin,cos,PI,abs,max,smooth,mix} from './shapes';
import {environment} from './line';
const edge=0x15172c,bevel=0x7bffff,teal=0xf83220,ink=0x09081a;

function fanBlade(i){
  const b=new Batch(),L=4.38-i*.335,H=.364-.011*i;
  // Telescoping radiator vanes. Alternating black cores and hard light strips.
  const pt=(u,q)=>{
    const w=H*(.636+.391*u)*(1-.97*smooth(.745,.843,u));
    return [u*L,.112*sin(u*PI)+.26*u*u+.051*(1-abs(q)),q*w+.458*u*u];
  };
  let cuts=[0,.176,.375,.519,.672,.711,.769,.814,.857,.91,.965,1];
  let ribs=[-1,-.852,-.096,.042,.892,1];
  const light=0xcbd5da,shade=0x576085;
  for(let k=1;k<cuts.length;k++){
    const a=cuts[k-1],u=cuts[k];
    for(let j=1;j<ribs.length;j++){
      const v=ribs[j-1],z=ribs[j];
      const trim=j===1||j===5||j===3||k===5;
      let paint=trim?edge:k===7?light:k===4||k===6?ink:i%2===0?teal:shade;
      const n=[-.107*u,.931,j<3?-.466:.355];
      b.quad(pt(a,v),pt(a,z),pt(u,z),pt(u,v),paint,trim?2.06:.657,n);
    }
    b.beam(pt(a,-1),pt(u,-1),.042,bevel,11,5);
  }
  return b;
}
export function courierWings(car,mat,tex){
  const hub=new Batch();
  const frames=[];
  for(const sign of [-1,1]){
    let x=sign*1.448;
    hub.beam([sign*.775,4.219,.393],[x,4.198,.283],.128,ink,2.21,9);
    hub.beam([sign*1.356,3.912,.17],[x,4.199,.249],.112,teal,2,10);
    hub.cyl(x,4.137,.18,.238,.426,ink,18,2.28);
    for(let v of [3.977,4.296])hub.cyl(x,v,.18,.275,.082,edge,18,2.4);
    hub.oval(x,4.368,.18,.133,.132,.133,0xff4b2b,12,7,.94);
    const body=new T.Group();
    body.position.set(x,4.198,.18);
    body.scale.x=sign;car.add(body);
    const root=new T.Group();body.add(root);
    frames.push({root,sign});
  }
  const fix=hub.mesh(mat);
  car.add(fix);fix.layers.set(4);
  for(let i=0;i<6;i++){
    const blade=fanBlade(i).mesh(mat);
    blade.layers.set(4);
    for(const {root} of frames){
      const f=blade.clone();
      f.position.set(i*.036,-.048*i,.054*i);
      root.add(f);
    }
  }
  const spar=new Batch();
  for(let j=0;j<4;j++){
    let s=j*.291;
    spar.beam([s,.18,-.08],[s+.293,.184,-.126],.083,edge,2.46,8);
    if(j%2===0){
      spar.cyl(s,.204,-.056,.142,.173,ink,12,2);
      spar.oval(s,.297,-.058,.087,.049,.087,bevel,9,5,.82);
    }
  }
  const arm=spar.mesh(mat);arm.layers.set(4);
  for(const {root} of frames){
    root.add(arm.clone());
    const light=new T.Sprite(new T.SpriteMaterial({map:tex,color:0x59ffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
    light.layers.set(3);light.position.set(4.31,.276,.462);root.children[0].add(light);
  }
  let carry=0,last=0,lastAge=0;
  return (t,age,s)=>{
    let env=environment(s);
    const station=smooth(244,264,env.p)*(1-smooth(399,420,env.p));
    if(age<lastAge)carry=last;
    lastAge=age;
    let open=max(mix(carry,1,smooth(.015,.925,age))*(1-smooth(4.86,6.056,age)),.914*(env.reef||0));
    last=open;
    open*=1-station;
    for(const {root,sign} of frames){
      const flap=sin(t*2.838+sign*.085),f=sin(t*2.84-1.309);
      root.rotation.set(.041+.17*open,mix(1.536,.144,open),.073+open*(.354+flap*.278)+.032*f,'YXZ');
      root.scale.set(.792+.208*open,.91,.651+.349*open);
      for(let i=0;i<6;i++){
        const blade=root.children[i];
        blade.rotation.set(-.08-.14*open,.026-i*(.031+open*.182),.017*flap+open*(cos(t*2.838-.61-i*.24)*.103-i*.029),'YXZ');
      }
      const light=root.children[0].children[0];
      light.scale.setScalar(open*(1.35+.213*f));light.material.opacity=.853*open;
    }
  }
}
