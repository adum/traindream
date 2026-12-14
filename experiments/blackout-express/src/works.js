import {TAU,cos,sin,floor} from './shapes';
import {frame,X,height,stretch,BLOCK} from './line';
import {ink,rubber,iron,steel,red,ice,gold,M} from './metal';
import {poster} from './posters';
import {mast,gantry} from './city';
import {welcome} from './station';

const rust=0x9f3830,ash=0x57424a,slate=0x312634,hot=0xff5728;
function plume(b,r,x,y,z,size,n,col=0x635573){
  // k=26 is a warm drifting factory plume.
  for(let j=0;j<n;j++){
    const u=j/n,h=size*(.87+u*1.31);
    const a=x-size*(j*.66+u*u*6.426),d=y+size*j*.689,g=z+r(-.27,.27)*h;
    b.oval(a,d,g,1.62*h,h,h,col,8,6,26);
    b.oval(a-h*.824,d+h*.267,g+h*.453,h*.747,h*.778,h*.724,col,7,5,26);
  }
}
function chimney(b,r,x,z,height,w,smoke){
  b.push(x,0,z);
  b.cyl(0,.226*height,0,w*1.673,.458*height,slate,9,0,w*1.271);
  b.cyl(0,.698*height,0,w*1.207,.572*height,ash,9,0,w*.891);
  for(let i=0;i<4;i++){
    const y=height*(.64+i*.099),v=w*(1.16-i*.069);
    b.cyl(0,y,0,v,.047*height,i%2?rust:rubber,9);
    b.cyl(0,y+.011*height,0,v*1.063,.012*height,i===3?red:slate,9, i===3?11:.22);
  }
  b.cyl(0,height,0,w*1.128,.029*height,iron,10);
  b.cyl(0,.985*height,0,w*1.151,.012*height,gold,10,11);
  b.cyl(0,height*.44,0,w*1.651,.017*height,iron,9);
  if(smoke)plume(b,r,0,height,0,w*1.061,8);
  b.pop();
}

function stack(b,r,x,z,h,w,glow){
  // Hyperboloid steam towers. The ribs follow the curved shell.
  b.push(x,0,z);
  const p=[[0,1.13,iron],[.411,1.13,iron],[.451,1.078,ash],[.572,.836,0x875651],[.684,.72,0xa36b53],[.804,.679,0x9f5b46],[.907,.714,0xcb8554],[.981,.811,ash],[1,.832,iron],[1,.719,rubber],[.728,.64,rubber]];
  b.lathe(0,0,0,p.map(([t,v,c])=>[t*h,v*w,c]),iron,18,0,1,true);
  for(let i=0;i<18;i++){
    const a=TAU*i/18;
    for(let j=2;j<8;j++){
      const pt=([t,v])=>[cos(a)*v*w,t*h,sin(a)*v*w];
      b.beam(pt(p[j]),pt(p[j+1]),.091,rubber,.31,4);
    }
    if(i%3===0)b.oval(cos(a)*w*.812,h+.181,sin(a)*w*.812,.172,.231,.172,red,7,4,11);
  }
  b.cyl(0,h*.959,0,.812*w,.031*h,rust,18);
  b.cyl(0,h*.981,0,.81*w,.012*h,hot,18,11);
  b.cyl(0,h*.426,0,w*1.137,.033*h,slate,18);
  b.cyl(0,h*.475,0,w*1.065,.012*h,gold,18,11);
  plume(b,r,0,h,0,w*.618,7,0xa97665);
  b.pop();
  glow(x,h,z,13,hot,.327);
}
function plant(b,r,x,z,w,h,facing){
  b.push(x,0,z,facing);
  b.box(0,h*.5,0,w,h,w*.787,slate,21);
  b.box(0,h-.189,0,w*1.084,.659,w*.851,ink);
  b.box(0,h+.186,0,w*1.084,.177,w*.851,gold,11);
  for(let j=0;j<3;j++){
    const v=w*(j-1)*.289;
    b.box(v,h*.763,w*.423,w*.186,h*.367,w*.115,ash);
    b.box(v,h*.769,w*.486,w*.151,h*.302,.162,ink);
    for(let k=0;k<4;k++)b.box(v,h*(.66+k*.064),w*.504,w*.136,.363,.127,hot,11);
    b.cyl(v,h+.511,-.241*w,.117*w,2.339,iron,8);
    b.cyl(v,h+1.633,-.241*w,.127*w,.229,hot,8,11);
    b.beam([v,h*.62,w*.476],[v,h*.428,w*.624],w*.057,steel,2.13,8);
    b.cyl(v,h*.28,w*.624,w*.057,h*.306,steel,8,2.13);
  }
  for(let side of [-1,1]){
    b.box(side*w*.447,h*.447,w*.436,.436,h*.874,.489,red,.26);
    b.box(side*w*.517,h*.846,0,.257,h*.274,w*.788,rubber);
  }
  b.box(0,h*.548,w*.51,w*1.061,.614,w*.178,ink);
  b.box(0,h*.561,w*.601,w*.816,.151,.135,gold,11);
  b.pop();
}

function platform(b,start,group,mat,moves,r){
  const frames=Array.from({length:13},(_,i)=>frame(start+4*i));
  const floor=(u,v,y,c)=>b.strip(frames.map(f=>f.at(u,y)),frames.map(f=>f.at(v,y)),c);
  floor(-2.631,-10.126,.356,iron);
  floor(-2.653,-2.953,.37,gold);
  b.strip(frames.map(f=>f.at(-2.65,.341)),frames.map(f=>f.at(-2.65,-3.417)),slate,0,frames.map(f=>[f.r,0,f.v]));
  for(let i=0;i<12;i++){
    const f=frames[i],q=frames[i+1];
    b.push(...f.at(0,0),-f.t);
    b.box(-5.361,2.9,0,.297,5.114,.337,ink);
    b.box(-5.361,1.649,0,.483,1.966,.431,iron);
    b.beam([-5.329,4.066,0],[-3.121,5.587,0],.171,slate);
    b.box(-8.478,2.586,0,1.26,6.228,4.454,iron,21);
    b.box(-7.77,2.532,0,.187,3.326,3.472,ink);
    b.box(-7.643,3.634,0,.084,.274,3.11,ice,11);
    b.box(-4.01,5.18,0,2.38,.139,.231,gold,11);
    b.push(-7.674,2.427,0,M);
    if(i===1||i===7||i===11)poster(b,0,0,.266,1.272,2.672,i===7?0:4,gold);
    b.pop();
    b.pop();
    b.quad(f.at(-2.907,5.51),q.at(-2.907,5.51),q.at(-9.586,6.131),f.at(-9.586,6.131),steel,0,[.13,.99,0]);
    b.beam(f.at(-2.986,5.517),q.at(-2.986,5.517),.234,ink,0,6);
    b.beam(f.at(-2.873,5.447),q.at(-2.873,5.447),.113,hot,11,6);
  }
  const f=frame(start+27);
  b.push(...f.at(-11.816,-7.557),.411-f.t);
  b.box(0,11,0,6.426,22,6.437,iron,21);
  b.box(0,21.624,0,7.442,.851,7.291,ink);
  b.box(0,22.186,0,7.431,.185,7.249,gold,11);
  poster(b,0,16.52,3.519,4.729,9.72,4,gold);
  mast(b,1,22.34,-.468,5.627,red);
  b.pop();
  welcome(b,start,r,group,mat,moves);
}

export function* works(b,start,id,r,group,mat,moves,glow){
  if(id<4||id>8)return;
  if(id===6)platform(b,start,group,mat,moves,r);
  for(let side of [-1,1]){
    for(let j=0;j<8;j++){
      const s=start+r(0,BLOCK),d=r(43,133);
      const x=X(s)+d*side;
      if(j<5)chimney(b,r,x,-s,r(29.1,61.2),r(.946,2.169),j%2===1);
      else plant(b,r,x,-s,r(12,33),r(19.52,36),-side*r(.176,.751));
      if(j===4)yield;
    }
    const near=start+r(9,37),x=X(near);
    if((side===1&&id%2===0)||(side===-1&&id%2===1)){
      const off=side*r(34.111,44.713);
      stack(b,r,x+off,-near,r(32,45),r(8.14,12.62),glow);
    }else{
      plant(b,r,x+side*r(24,34)*stretch(near),-near,r(12,19),r(15,25),-side*.733);
      for(let i=0;i<2;i++)chimney(b,r,x+side*(41+i*6),-near+8,r(27.33,45.392),r(1.16,2.16),i===1);
    }
    // Pipes follow the embankment and duck below the station platform.
    if(id!==6||side===1){
      for(let j=0;j<6;j++){
        const f=frame(start+8*j),q=frame(start+8*(j+1));
        for(let i=0;i<2;i++){
          const x=side*(6.056+i*1.36),y=-.021-i*.26;
          b.beam(f.at(x,y),q.at(x,y),.597,i?ash:rust,2.133,9);
          b.beam(f.at(x,y,-.134),f.at(x,y,.147),.759,ink,0,10);
          if(j%2===0)b.beam(f.at(x,y,.142),f.at(x,y,.266),.75,gold,11,10);
          b.beam(f.at(x,y-.22),f.at(x,-6),.363,rubber);
        }
      }
    }
    yield;
  }
  if(id===7)gantry(b,start+19,14,13.219,hot);
}
