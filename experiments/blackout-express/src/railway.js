import {Batch,random,PI,sin,tint} from './shapes';
import {BLOCK,frame,stretch,environment} from './line';
import {ink,iron,steel,red,rubber,ice,gold,fire,stripes} from './metal';

function trestle(b,f){
  const a=f(-6);
  b.push(a.x,a.y,-a.s,-a.t);
  b.box(0,-12.6,0,3.516,21.664,2.018,iron);
  b.box(0,-2.234,0,4.316,1.935,2.648,steel);
  b.box(0,-2.571,0,4.653,.573,2.972,ink);
  b.box(0,-8.239,0,4.236,1.649,3.039,rubber);
  b.box(0,-11.227,0,4.78,5.247,3.823,iron);
  b.box(0,-8.974,0,4.981,.469,3.972,steel);
  b.box(0,-8.552,0,4.847,.326,3.872,ink);
  for(let side of [-1,1]){
    b.box(side*1.856,-5.41,0,.487,5.702,1.263,rubber);
    b.box(side*2.129,-5.109,0,.243,4.922,.526,steel,2.22);
    b.box(side*2.26,-4.868,0,.033,3.728,.198,ice,22);
    b.box(0,-5.419,side*1.078,1.981,5.2,.328,rubber);
    for(let i of [-1,1])b.cyl(i*1.492,-5.827,side*1.136,.172,6.372,red,6,.25);
    b.push(side*2.331,-2.562,0,side*PI*.5);
    stripes(b,0,0,.026,2.397,.369,7,gold,.927);
    b.pop();
    for(let j=0;j<4;j++)b.box(0,-3.287-j*.982,side*1.227,2.003,.167,.139,steel);
  }
  b.pop();
  const shell=(x,y,u,v,w,h,d,col)=>{
    const p=f(x),q=f(u);
    const dy=q.y-p.y+v-y;
    const p0=p.at(w,y),p1=q.at(w,v);
    const v1=p1.map((n,i)=>n-p0[i]);
    b.push(...p0,-Math.atan2(v1[0],-v1[2]),Math.atan2(dy,Math.hypot(v1[0],v1[2])));
    b.box(0,0,-Math.hypot(...v1)/2,d,h,Math.hypot(...v1),col);
    b.box(0,.5*h, -Math.hypot(...v1)/2,d+.154,.144,Math.hypot(...v1),iron);
    b.pop();
  };
  for(let side of [-1,1]){
    for(let end of [-1,1]){
      shell(end*5,-5.66,end*1.07,-1.12,side*1.673,.727,.537,steel);
      b.beam(f(end*4.71).at(side*1.442,-5.81),f(end*1.2).at(side*1.511,-1.278),.218,ink,0,5);
      b.beam(f(end*4.96).at(side*1.939,-4.76),f(end*1.25).at(side*1.96,-.956),.107,red,.29,5);
    }
    const cableAt=t=>f(-6+12*t).at(side*2.012,-2.27-2.266*sin(PI*t));
    for(let j=0;j<10;j++)b.beam(cableAt(j/10),cableAt((j+1)/10),.079,ink,.811,5);
    for(let j=0;j<3;j++){
      const p=f(-6+j*4),q=f(-2+j*4);
      b.beam(p.at(side*2.24,-1.451),q.at(side*2.24,-1.451),.189,rubber,0,6);
      b.beam(p.at(side*2.284,-1.778),q.at(side*2.284,-1.778),.091,steel,2.1,6);
      if(j===1)b.beam(p.at(side*2.371,-1.799),q.at(side*2.371,-1.799),.089,fire,11,6);
    }
  }
}

function signal(b,f,side){
  b.push(...f.at(2.36*side,-.676),-f.t);
  b.box(0,.164,0,.46,.41,.48,ink);
  b.cyl(0,1.926,0,.088,3.57,iron,9,2,.072);
  for(let i=0;i<5;i++)b.cyl(0,1.04+i*.285,0,.095,.139,gold,9);
  b.box(0,3.241,0,.498,1.196,.362,ink);
  b.oval(0,3.86,0,.25,.202,.18,ink,9,4);
  for(let i=0;i<3;i++){
    b.push(0,3.665-.383*i,.211,0,PI/2);
    b.cyl(0,0,0,.166,.096,0x112539);
    b.cyl(0,.063,0,.12,.04,i===0?0xff3011:i===2?0x47ffa6:0x283441,12,i===1?.05:17+i);
    b.pop();
  }
  b.pop();
}
function lamp(b,f,side){
  b.push(...f.at(2.419*side,-.759),-f.t);
  b.box(0,1.811,0,.192,3.649,.227,ink);
  b.box(0,.607,0,.353,.976,.349,iron);
  b.box(0,2.794,0,.217,.812,.263,steel);
  b.push(-side*.271,3.877,0,0,0,side*.721);
  b.box(0,0,0,.351,1.312,.314,rubber);
  b.box(-side*.177,.019,0,.072,1.003,.313,ice,22);
  b.box(0,.056,.184,.112,1.085,.052,ice,22);
  b.pop();
  for(let j=0;j<3;j++)b.box(0,1.336+j*.259,0,.236,.121,.275,gold,.81);
  b.pop();
}
export function* track(start,mat){
  let b=new Batch(),rnd=random(9593+start);
  const frames=Array.from({length:65},(_,i)=>frame(start+i*BLOCK/64)),env=environment(start+24);
  b.push(0,0,start);
  for(let i=0;i<4;i++)trestle(b,t=>frame(start+6+i*12+t));
  yield;
  const band=(a,y,h,q,c,k=0,side=0)=>{
    b.strip(frames.map(f=>f.at(a,y)),frames.map(f=>f.at(h,q)),c,k,side?frames.map(f=>[side*f.r,0,side*f.v]):[0,1,0]);
  };
  band(-2.576,-.442,2.576,-.442,iron);
  band(-1.54,-.388,1.54,-.388,0x242338);
  for(let side of [-1,1]){
    let u=side*2.46;
    band(u,-1.24,u,-.502,iron,0,side);
    band(side*2.577,-.654,side*2.577,-.333,steel,0,side);
    band(side*1.557,-.246,side*2.577,-.246,env.snow>.69?0x88a4c9:0x455776);
    band(side*1.557,-.435,side*1.557,-.246,ink,0,-side);
    band(side*2.208,-.237,side*2.354,-.237,0x8fbdcc,.76);
    band(side*2.58,-.556,side*2.58,-.477,ice,22,side);
    for(let k of [.124,.453]){
      const x=2.439*side;
      band(x-.045,k,x+.045,k,k>.3?steel:rubber,.651);
      band(x-.048*side,k-.067,x-.048*side,k,ink,0,-side);
      band(x+.048*side,k-.067,x+.048*side,k,ink,0,side);
    }
    const x=.89*side;
    band(x-.137,-.177,x+.137,-.177,ink);
    band(x-.078,0,x+.078,0,0xbde0f3,.74);
    for(let s of [-1,1])band(x+.073*s,-.182,x+.073*s,0,steel,2,s);
  }
  for(let i=0;i<16;i++){
    if(i===0)yield;
    let f=frame(start+3*i);
    b.push(f.x,f.y,-f.s,-f.t);
    for(let side of [-1,1]){
      let x=2.433*side;
      b.box(x,.124,0,.135,.772,.131,iron);
      b.box(x,.481,0,.199,.167,.209,ink);
      b.box(x,.571,0,.184,.074,.194,i%4?steel:gold,i%4?2:11);
      if(i%2===0){
        b.box(side*2.418,-.682,0,.454,.968,1.911,ink);
        b.box(side*2.624,-.667,0,.149,.732,1.646,iron);
        b.push(side*2.716,-.691,0,side*PI*.5);
        stripes(b,0,.164,0,1.446,.23,5,fire,.898);
        b.box(0,-.157,.016,.96,.104,.047,ice,22);
        b.pop();
      }else{
        b.box(1.906*side,-.202,0,.315,.056,1.168,ink);
        b.box(1.906*side,-.171,0,.162,.031,.914,ice,22);
      }
      b.box(x,-.152,0,.245,.21,.25,ink);
    }
    b.pop();
  }
  const count=Math.round(BLOCK*stretch(start+24)/.79);
  for(let i=0;i<count;i++){
    if(i%16===0)yield;
    let f=frame(start+(i+.5)*BLOCK/count);
    b.push(f.x,f.y,-f.s,-f.t);
    b.box(0,-.281,0,2.84,.194,.33,tint(0x564451,rnd(.78,1.07)));
    for(let s of [-1,1]){
      b.box(s*.907,-.174,0,.464,.046,.314,ink);
      b.box(s*1.075,-.126,0,.074,.08,.098,steel);
    }
    b.pop();
  }
  for(let i=0;i<12;i++){
    const f=frame(start+i*4+2);
    b.push(f.x,f.y,-f.s,-f.t);
    for(let s of [-1,1])b.box(s*2.03,-.241,0,.898,.028,.034,ink);
    b.pop();
  }
  const id=start/BLOCK;
  if(id%3===1)signal(b,frame(start+30),-1);
  else if(id%2===0)lamp(b,frame(start+33),-1);
  if(env.bloom>.3||env.field>.61)lamp(b,frame(start+9),-1);
  b.pop();
  yield;
  return b.mesh(mat);
}
