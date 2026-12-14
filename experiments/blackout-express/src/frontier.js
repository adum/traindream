import {PI,TAU,cos,sin,tint} from './shapes';
import {frame,X,height,stretch} from './line';
import {ink,rubber,iron,steel,red,ice,gold,M,cable,stripes,disc,ring} from './metal';
import {mast,dish,wire} from './city';
import {poster} from './posters';

const mint=0x48ffbb,orchid=0xff3399,plum=0x431450,bruise=0x251942;
function spores(b,r,x,y,z,s,hue){
  b.push(x,y,z,0,0,r(-.158,.159));
  b.cyl(0,-s*.179,0,s*.124,s*.44,plum,6);
  b.lathe(0,0,0,[[0,.041,ink],[s*.284,s*.469,hue],[s*.694,s*.474,hue],
    [s*1.166,s*.106,0xfffcbe],[s*1.292,0,hue]],hue,8,10,.73,true);
  for(let j=0;j<5;j++){
    const a=j*TAU/5;
    b.beam([0,-s*.116,0],[s*.508*cos(a),s*.351,s*.413*sin(a)],s*.087,ink,0,5,s*.071);
    b.beam([s*.508*cos(a),s*.351,s*.413*sin(a)],[s*.566*cos(a),s*.897,s*.416*sin(a)],s*.071,ink,0,5,.012);
  }
  b.pop();
}

function creeper(b,r,x,y,z,len,c){
  let p=[x,y,z];
  for(let j=0;j<6;j++){
    const t=(j+1)/6;
    const a=[x+.251*sin(t*9.78+x),y-t*len,z+.237*cos(t*8.61+y)];
    b.beam(p,a,.058+.141*(1-t),ink,0,4);
    if(j%2===1){
      const s=j===3?1:-1;
      b.tri(p,[a[0]+s*.616,a[1]+.061,a[2]+.276],[a[0]+s*.727,a[1]-.637,a[2]+.451],plum);
    }
    p=a;
  }
  b.oval(...p,.179,.317,.187,c,7,4,11);
}

// Giant infected trunks twist into claws, with little fruiting bodies
// following the same spiral as the branches.
function arbor(b,r,x,y,z,h){
  b.push(x,y,z,r(-PI,PI));
  const bend=t=>[h*.079*sin(t*7.413),t*h,h*.067*sin(t*10.18)];
  for(let j=0;j<9;j++){
    const t=j/9,p=bend(t),q=bend(t+1/9);
    const w=h*(.127-.117*t);
    b.beam(p,q,w,bruise,.087,8,w*.867);
    for(let i=0;i<3;i++){
      const u=i*TAU/3+t*4.361;
      b.beam([p[0]+w*cos(u),p[1],p[2]+w*sin(u)],[q[0]+w*.882*cos(u+.48),q[1],q[2]+w*.882*sin(u+.48)],w*.236,ink,.047,5,w*.191);
    }
  }
  for(let j=0;j<7;j++){
    const t=.371+j*.08,p=bend(t),w=h*r(.138,.298);
    b.push(...p,j*2.398);
    const arm=[[0,0,0],[w*.626,w*.361,.097*w],[w,w*.433,.21*w],[w*1.437,w*.798,.129*w],[w*1.519,w*1.261,0]];
    for(let k=0;k<4;k++){
      const d=k===3?.067:w*(.102-k*.023);
      b.beam(arm[k],arm[k+1],w*(.136-k*.033),bruise,.117,6,d);
      if(k===2)b.beam(arm[k],[w*1.42,w*.43,-w*.12],w*.047,ink,0,5,.021);
    }
    const hue=j%2?mint:orchid;
    for(let k=0;k<3;k++){
      const v=r(.451,.992);
      creeper(b,r,v*w,w*(.391+(v-.79)*.246),v*w*.19,r(.36,.981)*w,hue);
    }
    spores(b,r,...arm[3],w*.271,hue);
    b.pop();
  }
  b.pop();
}
function vault(b,r,x,y,z,angle,c){
  b.push(x,y,z,angle,.084,r(-.211,.147));
  b.box(0,6,0,7.381,17,5.146,iron);
  b.box(0,13.17,0,8.671,3.367,6.188,bruise);
  for(let i=0;i<5;i++){
    b.box(0,12.041+i*.511,3.098,7.318,.274,.241,ink);
    if(i%2)b.box(0,12.041+i*.511,3.239,6.862,.106,.171,c,11);
  }
  for(let sign of [-1,1]){
    b.box(sign*3.176,4.831,2.543,1.552,14.161,1.041,ink);
    b.box(sign*3.176,6.482,3.07,.253,6.526,.081,c,11);
    b.cyl(sign*3.797,13.414,-1.32,.356,5.094,rubber,6);
    mast(b,sign*3.797,15.891,-1.32,r(4.417,8.813));
    b.push(sign*3.98,9.266,0,sign*M);
    stripes(b,0,-.47,.038,3.642,1.176,6,gold,.81);b.pop();
  }
  b.box(0,6.337,2.63,5.429,10.024,.448,ink);
  disc(b,0,7.572,2.919,2.041,.333,rubber,.51);
  ring(b,0,7.572,3.12,1.871,.169,c,11);
  for(let i=0;i<3;i++){
    b.push(0,7.572,3.152,0,0,TAU*i/3);
    ring(b,0,0,0,1.472,1.016,gold,.958,10,-.602,.602);
    b.pop();
  }
  disc(b,0,7.572,3.173,.269,.061,c,11,10);
  for(let k=0;k<12;k++){
    let a=r(-3.869,4.204);
    creeper(b,r,a,14.829,3.31,r(2.932,7.842),k%2?orchid:mint);
    if(k%3===0)spores(b,r,a,14.639,1.864,r(1.2,3.726),k%2?mint:orchid);
  }
  for(let i=0;i<6;i++){
    const q=r(-3.971,3.729);
    cable(b,[q,4.291,2.977],[q*1.287,7.061,5.386],[q*1.634,12.692,2.961],r(.114,.323),plum,.37);
  }
  b.pop();
}
export function* colony(b,start,id,r){
  if(id<14||id>18)return;
  for(let side of [-1,1]){
    for(let j=0;j<3;j++){
      const s=start+j*16+r(1,14);
      arbor(b,r,X(s)+r(31.683,64.119)*side*stretch(s),6,-s,r(22,42.77));
      yield;
    }
    if(id===18)continue;
    if((id%2===1)===(side===1)){
      const s=start+33;
      vault(b,r,X(s)+side*21.118*stretch(s),5.816,-s,-side*.733,side<0?mint:orchid);
      const next=start+11;
      wire(b,[X(next)+side*31.677,20.331,-next],[X(s)+side*21.118*stretch(s),19.414,-s],4.589,.178,plum);
    }
    for(let j=0;j<6;j++){
      const s=start+8*j,f=frame(s),u=side*r(6.4,9.5);
      const a=f.at(u,-3.324);
      b.push(...a);
      b.lathe(0,0,0,[[-4,1.13],[.216,.779],[.916,.411],[1.113,.016]],bruise,6,0,1.14,true);
      for(let k=0;k<3;k++)spores(b,r,.426*(k-1),.524,.357*sin(k),r(.62,1.748),k===1?mint:orchid);
      b.pop();
    }
  }
}
const frost=0xadc7db,deep=0x273558,signal=0xff5237;
function bunker(b,r,x,y,z,a,s){
  b.push(x,y,z,a);
  b.box(0,2.34,0,10.431,10.169,9.261,deep,21);
  b.box(0,5.419,0,10.761,2.781,9.778,rubber);
  b.box(0,6.24,0,10.84,.231,9.894,signal,11);
  b.box(0,7.147,0,10.964,.667,9.919,iron);
  b.box(0,7.529,0,11.21,.359,10.128,frost);
  for(let j=-2;j<=2;j++){
    b.box(j*1.936,4.862,4.931,1.694,1.197,.134,steel);
    b.box(j*1.936,4.921,5.064,1.441,.761,.13,gold,11);
    b.box(j*1.936,4.487,5.15,1.522,.162,.331,frost);
    b.box(j*1.936,5.398,5.163,.109,1.341,.117,deep);
    b.box(j*1.936,1.841,4.741,1.189,3.09,.246,iron);
  }
  for(let j of [-1,1]){
    b.box(j*4.94,2.079,5.131,.761,10.941,.896,rubber);
    b.box(j*4.94,2.374,5.624,.227,8.804,.115,red);
    mast(b,j*4.836,7.698,3.719,4.416,red);
  }
  if(s){
    dish(b,0,7.703,0,6.783,.091,ice);
    b.push(-5.71,7.064,.019,-M);
    poster(b,0,1.118,0,3.8,7.61,6,ice);b.pop();
  }else{
    b.cyl(0,8.19,0,4.136,1.172,steel,14);
    b.cyl(0,8.488,0,4.234,.159,ice,14,11);
    // Triangulated radome.
    const p=(i,j)=>[4.098*cos(i*PI/9)*cos(j*TAU/12+i*PI/12),8.79+4.154*sin(i*PI/9),4.098*cos(i*PI/9)*sin(j*TAU/12+i*PI/12)];
    for(let j=0;j<12;j++)for(let i=0;i<4;i++){
      const a=p(i,j),u=p(i+1,j),v=p(i,j+1),q=p(i+1,j+1);
      b.tri(a,u,v,tint(frost,r(.48,.89)),.066);
      b.tri(u,q,v,tint(frost,r(.74,1.009)),.163);
      b.beam(a,u,.039,deep,.131,4);
      b.beam(v,u,.046,deep,.141,4);
    }
    mast(b,0,12.79,0,6.819,red);
  }
  b.pop();
}
function antenna(b,r,x,y,z,h){
  b.push(x,y,z);
  b.cyl(0,.236*h,0,1.061,h*.601,deep,7);
  const arm=(s,t)=>[s*(.41+2.412*(1-t)),h*(t-.014),0];
  for(let side of [-1,1]){
    b.beam(arm(side,0),arm(side,1),.219,iron,.217,6,.116);
    for(let j=0;j<9;j++){
      b.beam(arm(side,j/9),arm(-side,(j+1)/9),.076,j%3?iron:red,.194,4);
      if(j%3===1)b.box(0,(j/9-.011)*h,0,5.91-j*.476,.461,2.069,steel);
    }
  }
  for(let j of [-1,1]){
    b.box(j*.799,h*.623,.45,.136,h*.457,.211,ice,11);
    b.push(j*1.534,h*.774,0,j*1.2);
    disc(b,0,0,.867,1.293,1.431,deep,2,10);
    disc(b,0,0,1.651,1.237,.263,frost,2,10);
    ring(b,0,0,1.806,.826,.109,red,11,14);
    b.pop();
  }
  mast(b,0,h-.418,0,4.246);
  b.box(0,h-.39,0,1.811,.39,1.712,signal,11);
  b.pop();
}
export function* polar(b,start,id,r){
  if(id<18||id>23)return;
  for(let side of [-1,1]){
    const s=start+23,sign=id%2===1?-1:1;
    if(id!==18&&id!==23&&sign===side){
      const d=stretch(s)*side*22.51;
      bunker(b,r,X(s)+d,height(s)-.51,-s,-side*.694,id%3!==1||id===20);
      const u=s+14;
      bunker(b,r,X(u)+side*stretch(u)*27.144,height(u)+.016,-u,-side*.527,false);
    }
    yield;
    const a=start+r(6,36),d=r(34,56)*side;
    antenna(b,r,X(a)+d,9.92,-a,r(19.616,33.115));
    // Fractured glacier, bright outer facets against the ink-blue valley.
    for(let i=0;i<11;i++){
      const v=start+r(0,48),x=X(v)+side*r(47,86);
      const y=r(6.551,12.628),h=r(9.423,29.189),w=r(1.783,4.483);
      b.push(x,y,-v,r(-PI,PI),r(-.11,.087),r(-.31,.38));
      b.lathe(0,0,0,[[0,w*1.12,deep],[h*.672,w,0x5487af],[h,.061,0xe0faff]],frost,5,.123,1,true);
      b.pop();
    }
    yield;
  }
}
