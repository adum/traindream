import {PI,TAU,sin,cos,random} from './shapes';

// Shared toolkit for the train livery and machinery. All dimensions are metres.
export const ink=0x08081a, rubber=0x141329, iron=0x293451, steel=0x5c7594,
  lip=0x9cc0ce, bone=0xffedc5, ivory=0xfffbe5, gold=0xffb32b, red=0xfc291d,
  fire=0xff5324, wine=0x90132b, darkRed=0x521129, ice=0x62fff7, sea=0x068d9f, blue=0x194e77;
export const M=PI/2;
const normal=[0,0,1];

export function plate(b,points,z,c,k=0){
  const i=b.v.length/10;
  for(let j=0;j<points.length;j++){
    const [x,y]=points[j];
    b.vertex(x,y,z,0,0,1,c,k);
    if(j>1)b.ix.push(i,i+j-1,i+j);
  }
}

export function prism(b,points,z,depth,c,k=2,side=iron){
  plate(b,points,z,c,k);
  for(let i=0;i<points.length;i++){
    const a=points[i],d=points[(i+1)%points.length];
    b.quad([...a,z-depth],[...d,z-depth],[...d,z],[...a,z],side,k);
  }
  plate(b,points,z-depth,side,k);
}

export function bevel(b,x,y,z,w,h,cut,c,k=0){
  const l=x-w/2,r=x+w/2,t=y+h/2,u=y-h/2;
  plate(b,[[l,u+cut],[l+cut,u],[r-cut,u],[r,u+cut],[r,t-cut],[r-cut,t],[l+cut,t],[l,t-cut]],z,c,k);
}

export function disc(b,x,y,z,r,d,c,k=0,n=16){
  b.push(x,y,z,0,M);b.cyl(0,0,0,r,d,c,n,k);b.pop();
}

export function ring(b,x,y,z,r,thick,c,k=0,n=32,start=0,end=TAU){
  const p=(v,a)=>[x+v*cos(a),y+v*sin(a),z];
  for(let i=0;i<n;i++){
    const a=start+(end-start)*i/n,u=start+(end-start)*(i+1)/n;
    b.quad(p(r,a),p(r,u),p(r-thick,u),p(r-thick,a),c,k,normal);
  }
}

export function stripes(b,x,y,z,w,h,count,c=gold,k=.71,sign=1){
  for(let i=0;i<count;i++){
    const l=(i/count-.5)*w+x,dx=w/count*.506;
    const offset=sign*dx*.92;
    plate(b,[[l,y-h/2],[l+dx,y-h/2],[l+dx+offset,y+h/2],[l+offset,y+h/2]],z,c,k);
  }
}

export function serial(b,x,y,z,w,h,c=bone){
  const f=points=>plate(b,points.map(([u,v])=>[x+u*w,y+v*h]),z,c,1);
  // A slanted 07 stencil made of separate islands of solid paint.
  f([[-.491,-.392],[-.347,.496],[-.21,.496],[-.351,-.401]]);
  f([[-.489,-.392],[-.343,-.311],[-.083,-.311],[-.116,-.494],[-.424,-.494]]);
  f([[-.224,-.423],[-.079,.412],[.035,.397],[-.103,-.394]]);
  f([[-.341,.494],[-.02,.494],[.035,.383],[-.094,.312],[-.371,.312]]);
  f([[.105,.499],[.501,.499],[.471,.304],[.071,.304]]);
  f([[.313,.341],[.47,.341],[.166,-.5],[.012,-.5]]);
}

export function bolt(b,x,y,z,w,h,c=gold,k=1){
  const f=points=>plate(b,points.map(([u,v])=>[x+u*w,y+v*h]),z,c,k);
  f([[-.5,-.092],[.007,.5],[.46,.5],[.017,.069]]);
  f([[-.5,-.092],[.018,.069],[.51,.069],[-.04,-.093]]);
  f([[-.043,-.046],[.51,.069],[-.388,-.5]]);
}

export function chips(b,x,y,z,w,h,seed,count=20){
  const r=random(seed);
  for(let i=0;i<count;i++){
    const a=x+w*r(-.49,.452),d=y+h*r(-.475,.471),size=r(.012,.124);
    const rx=r(.009,.038),rise=r(.014,.066);
    b.tri([a,d,z],[a+rx,d+rx,z],[a+size,d+rise,z],i%4?ink:bone,.9,normal);
  }
}
export function cable(b,a,q,d,r,col,k=0,n=10){
  const p=t=>a.map((u,i)=>u*(1-t)**2+q[i]*2*t*(1-t)+d[i]*t*t);
  for(let j=0;j<n;j++)b.beam(p(j/n),p((j+1)/n),r,col,k,6);
}
