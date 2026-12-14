import {PI,sin,random} from './shapes';
import {X,frame,height,stretch,BLOCK} from './line';
import {ice,iron,ink,steel,red,wine,rubber,gold,ring,disc} from './metal';
import {poster} from './posters';
import {mast,dish,wire,tower} from './city';

const navy=0x24132f,rust=0x8e173b,wood=0x391529,warm=0xffaf56,pink=0xff2581;
const shine=2;
function pagoda(b,x,y,z,levels,angle){
  b.push(x,y,z,angle);
  b.box(0,.32,0,10.744,3.641,10.744,navy);
  for(let i=0;i<levels;i++){
    const w=4.58-i*.432,h=i*4.9+1.621;
    b.box(0,h+2,0,w*1.589,4.496,w*1.589,rust);
    for(let k=0;k<4;k++){
      b.push(0,h,0,k*PI/2);
      for(let j=-2;j<=2;j++){
        b.box(j*w*.281,2.076,w*.803,w*.216,2.243,.152,i%2?0xff6834:warm,10);
        b.box(j*w*.281,2.076,w*.825,.08,2.3,.123,wood);
      }
      b.box(0,1.003,w,w*2.07,.232,.201,red);
      b.box(0,1.081,w+.105,w*1.998,.069,.102,i%2?ice:pink,11);
      b.box(0,2.601,w*.836,w*1.418,.094,.196,ink);
      if(i===1)for(let j=-3;j<=3;j++)b.box(j*w*.243,1.681,w*.892,.769,.813,.334,wood);
      for(let j=-3;j<=3;j++)b.beam([w*j/3,.161,w],[w*j/3,1.132,w],.055,wood);
      b.pop();
    }
    b.push(0,h,0,PI/4);
    b.cyl(0,.067,0,1.46*w,.231,wood,4,0,1.533*w,1,true);
    b.lathe(0,0,0,[[3.77,w*1.841],[4.079,w*1.987],[4.384,1.45*w],[5.482,w*.788]],navy,4,.117,1,true);
    b.cyl(0,4,0,w*1.986,.163,pink,4,11,1.99*w,1,true);b.pop();
    for(let j=0;j<4;j++){
      b.push(0,h,0,j*PI/2);
      b.oval(w*1.154,3.288,w*1.146,.347,.493,.347,0xff1f39,8,6,11);
      b.beam([w*1.195,4,w*1.195],[1.479*w,4.826,1.479*w],.113,gold,shine,5,.041);b.pop();
    }
  }
  const top=1.62+levels*4.9;
  b.push(0,top,0,PI/4);b.cyl(0,1.514,0,4.984,3.476,navy,4,0,.189,1,true);
  mast(b,0,2.6,0,7.176,red);
  dish(b,1.987,1.167,1.713,1.411,-.972,pink);
  for(let i=0;i<4;i++)b.oval(0,3.51+i*.443,0,.511-.071*i,.145,.507-.071*i,gold,10,4,.47);
  b.pop();b.pop();
}
function gateway(b,f){
  b.push(f.x,f.y,-f.s,-f.t);
  for(let s of [-1,1]){
    b.cyl(10.53*s,6,0,.614,18.512,red,12,.27,.482);
    b.box(10.53*s,7.902,.567,.169,8.781,.113,pink,11);
    b.box(11.214*s,8.342,.087,.114,11.414,.131,rubber);
    b.box(12.721*s,8.488,0,3.219,.314,.469,rubber);
    poster(b,13.625*s,8.366,.319,3.622,7.664,s>0?2:5,pink);
    b.cyl(10.53*s,1,0,.796,5.448,navy,10);
    for(let h of [3.67,12.63,14.21])b.cyl(10.53*s,h,0,.732,.224,gold,10,11);
    b.beam([s*10.53,8.71,0],[s*6.907,11.956,0],.368,rust);
    for(let j=0;j<4;j++){
      const u=(6.7+j*1.41)*s,v=11.2-.54*sin(j);
      b.beam([u,12.31,0],[u,v,0],.036,wood);
      b.oval(u,v-.35,0,.397,.609,.397,0xff4620,12,7,11);
      b.cyl(u,v-1.026,0,.155,.318,gold,8,.84);
    }
  }
  b.box(0,12.217,0,25.18,.6,.754,red);
  b.box(0,14.769,0,26.728,1.032,1.228,red);
  b.box(0,15.523,0,28.478,.601,1.811,navy);
  b.box(0,13.347,.146,1.521,2.639,1.005,gold,shine);
  b.box(0,13.347,.674,1.225,2.312,.135,navy);
  for(let side of [-1,1]){
    b.box(6.969*side,14.766,.677,11.244,.519,.257,ink);
    b.box(6.946*side,14.712,.811,10.917,.167,.051,pink,11);
    mast(b,11.976*side,15.722,0,4.039,red);
    wire(b,[-11.976,17.419,0],[11.976,17.419,side],1.394+side*.214,.069);
    b.box(6.461*side,12.197,.398,10.956,.112,.105,ice,11);
  }
  disc(b,0,13.338,.816,.511,.142,ink,1);
  ring(b,0,13.338,.903,.485,.114,gold,11,16);
  disc(b,0,13.338,.938,.183,.209,red,11);
  b.pop();
}

function lanterns(b,r,start,glow){
  for(let i=0;i<18;i++){
    const s=start+r(0,BLOCK),x=X(s)+(i%2?1:-1)*r(8,53),y=height(s)+r(5.5,36);
    const w=r(.246,.837),h=w*2.612;
    b.push(x,y,-s,r(-.735,.59),0,r(-.119,.125));
    b.lathe(0,0,0,[[0,w*.691,0xffb026],[h*.142,w,0xffdf5c],[h*.809,w,0xff2154],[h,w*.687,0xa70632],[h,0,0xfe7125]],gold,8,13);
    for(let v of [.128,.838])b.lathe(0,0,0,[[v*h,w*1.024],[(v+.046)*h,w*1.024]],0x28152e,8,13);
    b.oval(0,.173*h,0,w*.419,w*.617,w*.419,0xfff199,7,4,13);
    b.pop();
    glow(x,y+h*.43,-s,w*4.685,0xff3a51,-.647);
  }
}

// Street kitchens on risers. Signs and the wires between stalls project past
// the blossom canopies, so the market reads even as the train banks away.
function arcade(b,r,x,y,z,side,art){
  b.push(x,y,z,-side*1.103);
  b.box(0,-1.168,0,18.711,6.991,7.34,rubber);
  b.box(0,2.172,0,18.778,.474,7.542,steel);
  for(let j=-1;j<=1;j++){
    const h=r(8,13.7),c=j===-1?ice:j===0?pink:gold;
    b.push(j*6.036,2.438,0);
    b.box(0,h/2,0,5.908,h,6.021,j===-1?navy:rust,21);
    b.box(0,h+.12,0,6.173,.489,6.377,ink);
    b.box(0,h-.439,3.049,5.792,.223,.211,c,11);
    b.box(1.369,h+.511,0,2.334,.92,2.511,iron);
    if(j!==0)mast(b,1.411,h+.989,0,r(2.17,6.79),red);
    else dish(b,0,h+.343,0,1.259,.678,ice);
    b.box(0,1.936,3.056,5.498,3.613,.419,ink);
    b.box(0,1.96,3.298,5.161,2.999,.196,0xff862b,10);
    for(let k=-3;k<=3;k++)b.box(k*.714,2.308,3.444,.135,2.561,.196,rubber);
    b.box(0,.628,3.657,5.496,1.279,.573,wine);
    b.box(0,1.259,3.821,5.727,.181,.736,ink);
    b.box(0,.366,4.013,5.26,.119,.184,c,10);
    b.push(0,3.885,3.828,0,.331);
    for(let m=-4;m<=4;m++){
      const col=m%2?ink:j===-1?0x116a86:wine;
      b.box(m*.648,0,0,.651,.139,2.212,col);
      b.box(m*.648,-.247,1.124,.63,.49,.092,col);
      b.box(m*.648,-.432,1.197,.593,.087,.071,c,11);
    }
    b.pop();
    for(let a of [-1,1]){
      b.box(a*2.821,2.174,4.735,.161,4.508,.147,rubber);
      b.oval(a*2.146,2.688,4.316,.399,.638,.399,red,8,5,11);
      b.cyl(a*2.146,2.161,4.316,.268,.165,rubber,8);
    }
    if(!j){
      b.push(0,10.921,5.501,side*.613);
      b.box(0,-2.566,-.613,1.638,11.117,.881,ink);
      poster(b,0,0,0,5.213,10.397,art,c);
      b.pop();
    }else{
      b.box(0,5.405,3.417,5.751,1.176,.798,ink);
      b.box(0,5.413,3.857,5.524,.872,.114,c,11);
      for(let a=0;a<9;a++)b.box(-2.164+a*.534,5.436,3.949,r(.115,.39),.506,.103,ink);
    }
    b.pop();
  }
  for(let a=0;a<3;a++)wire(b,[-8.844,11.551,4.28],[8.821,15.,4.996],2.732+a*.369,.048);
  b.pop();
}

export function* market(b,start,id,glow){
  const r=random(id*18391+4732);
  lanterns(b,r,start,glow);
  if(id===29||id===32)gateway(b,frame(start+22));
  if(id===28||id===30||id===31||id===33){
    const f=frame(start+23);
    pagoda(b,f.x+(id%2===0?-21:25),f.y-2.15,-f.s,id===30?5:3,r(-.574,.519));
  }
  yield;
  for(let side of [-1,1]){
    const focus=id===30?1:id===31?-1:id%2?1:-1;
    if(id>=29&&id<33&&side===focus){
      const s=start+(id===29?37:20),x=X(s)+side*19.44*stretch(s);
      arcade(b,r,x,height(s)-2.343,-s,side,id%2?2:5);
      glow(x-side*6,height(s)+10.4,-s+4,5.82,pink,.572);
    }
    if(id===30&&side<0)continue;
    const s=start+r(11,29),x=X(s)+side*r(38,56),h=r(24,42);
    tower(b,r,x,0,-s,11.51,12.972,h,-side*.531,side>0?7:1,false,side>0?pink:gold);
    for(let j=0;j<4;j++){
      const pos=start+r(0,BLOCK),d=r(70,121);
      tower(b,r,X(pos)+side*d,-1,-pos,r(10,19),r(12,23),r(24,57),r(-.517,.528),-1,true,red);
    }
    yield;
  }
}
