import {TAU,cos,sin,random} from './shapes';
import {frame,X,height,stretch,BLOCK} from './line';
import {ink,rubber,iron,steel,red,gold,M,ivory,cable,bevel,disc,ring,prism,plate,chips} from './metal';
import {wire,mast} from './city';

const rust=0x8c3528,alloy=0x6a4946,sand=0xf6ae63,ceramic=0xd09265,tar=0x301829,
      ember=0xff5319,signal=0xffc14d;

function giant(b,s,side,y,a,roll,burnt=false,glow){
  const x=X(s)+side*(side>0?29.172:burnt?31.2:28.3)*stretch(s);
  b.push(x,y,-s,a,0.081,roll);
  b.m.scale({x:1.236,y:1.236,z:1.236});
  // Accumulated rubble anchors the wreck on uneven ground.
  b.lathe(0,-9,0,[[0,11.38,tar],[5.23,10.21,rust],[7.1,7.74,alloy],[8.4,5.61,tar],[8.55,0,tar]],rust,11,0,.825,true);
  const debris=random(889);
  for(let i=0;i<18;i++){
    const a=i*TAU/18,v=debris(5.437,8.811),w=debris(.467,1.612);
    b.push(cos(a)*v,-1.367-debris(.1,1.427),sin(a)*v*.774,debris(-.6,.6),debris(-.53,.64),debris(-.62,.34));
    b.box(0,0,0,2*w,1.648*w,1.492*w,i%3?alloy:rust);
    b.pop();
  }
  // Cast skull, temples and an exposed jaw, buried at an angle in the sand.
  b.oval(0,6.132,-2.811,7.377,7.113,6.431,alloy,16,11,.023,.686);
  b.cyl(0,-.639,0,4.361,6.429,tar,10);
  prism(b,[[-5.341,-2.12],[5.341,-2.12],[7.136,5.92],[5.116,10.718],[2.114,12.211],[-3.416,12.013],[-6.938,8.684]],2.716,7.746,tar,0,alloy);
  b.push(0,3.416,3.517);
  prism(b,[[-3.126,-4.619],[3.126,-4.619],[5.911,.739],[4.37,5.639],[-4.371,5.639],[-5.911,.739]],1.038,3.367,rubber,.37,alloy);
  for(let side of [-1,1]){
    b.push(side*6.431,2.971,-4.541,side*M);
    disc(b,0,0,0,3.564,3.251,tar,0,12);
    disc(b,0,0,1.641,3.304,.778,ceramic,2,12);
    disc(b,0,0,2.071,2.622,.512,ink,.6,12);
    disc(b,0,0,2.446,1.781,.739,rust,2,12);
    ring(b,0,0,2.926,1.461,.261,burnt?iron:gold,burnt?.32:11,18);
    disc(b,0,0,2.922,.682,.326,ink,.681,8);
    for(let j=0;j<8;j++){
      const k=TAU*j/8;
      disc(b,cos(k)*2.907,sin(k)*2.907,2.037,.191,.22,tar,0,6);
    }
    b.pop();
    const f=(x,y)=>[side*x,y];
    prism(b,[f(.091,5.238),f(5.612,6.691),f(4.783,8.722),f(2.58,9.819),f(.18,9.241)],1.661,4.394,ceramic,.543,rust);
    plate(b,[f(.096,5.217),f(5.633,6.666),f(5.347,7.212),f(.11,5.814)],1.707,sand,.688);
    for(let j=0;j<4;j++){
      const x=1.466+j*.647,h=8.142+.221*j;
      plate(b,[f(x,h),f(x+.37,h-.841),f(x+.764,h-.761),f(x+.342,h+.063)],1.694,tar,.474);
    }
    prism(b,[f(1.676,.967),f(5.969,2.078),f(5.383,-2.96),f(2.862,-4.246)],1.56,3.176,ceramic,.441,rust);
    plate(b,[f(2.337,.972),f(5.417,1.787),f(4.988,1.113),f(3.143,.261)],1.649,ink,.796);
    prism(b,[f(4.7,5.62),f(7.121,5.914),f(7.413,-.641),f(5.296,.136)],1.854,3.426,alloy,.418,tar);
    for(let j=0;j<3;j++)b.box(side*6.288,1.272+j*.729,1.897,1.468,.33,.266,ink);
    for(let i=0;i<3;i++)cable(b,[side*5.872,-.631,1.04],[side*(7.63+i),-9.381,2+i],[side*(9.673+i),-2.706,-1.163],.261,ink,.57);
    b.push(side*5.694,5.772,-2.476,0,0,-side*.274);
    b.box(0,2.598,0,.649,6.288,1.673,tar);
    b.box(0,4.576,0,.723,.628,1.794,sand);
    if(side===1)mast(b,0,5.661,0,5.061,red);
    else b.box(0,6.34,0,.324,1.733,1.048,ink);
    b.pop();
    chips(b,side*2.76,7.563,1.778,3.812,1.913,side*584,44);
  }
  // A single surviving optic, set deep inside the horizontal slot.
  bevel(b,0,3.304,1.127,10.414,3.312,.978,ink,.7);
  b.box(0,3.29,1.162,10.12,.17,.046,burnt?rust:red,burnt?.223:11);
  const eye=burnt?-1.18:.937;
  for(let [r,z,c,k] of [[1.849,1.312,rust,.22],[1.641,1.602,iron,2],[1.41,1.788,ink,.9],
    [1.243,1.967,burnt?rust:ember,burnt?.31:11],[.946,2.117,ink,.691],[.727,2.25,burnt?iron:red,burnt?.237:11],[.516,2.388,burnt?tar:signal,burnt?.25:11]])
    disc(b,eye,3.293,z,r,.363,c,k,24);
  if(!burnt){
    disc(b,eye,3.291,2.579,.263,.216,ivory,11,14);
    b.box(eye,3.287,2.718,3.092,.087,.112,gold,11);
    const e=b.m.elements;
    const point=i=>e[12+i]+e[i]*eye+e[4+i]*3.287+e[8+i]*2.801;
    glow(point(0),point(1),point(2)-Math.floor(s/BLOCK)*BLOCK,7.62,red,.891);
  }
  prism(b,[[-2.337,-4.693],[2.433,-4.693],[2.048,.351],[.674,1.149],[-.764,1.117],[-1.941,.174]],2.334,2.318,alloy,.279,tar);
  bevel(b,0,-1.63,2.442,3.483,3.846,.634,ink);
  for(let i=0;i<5;i++)b.box(0,-2.923+i*.658,2.613,3.461,.261,.42,ceramic);
  b.pop();
  b.pop();
}

function fingers(b,s,side){
  b.push(X(s)+side*24.67*stretch(s),height(s)-4.161,-s,-side*.738,0,side*.227);
  b.box(0,1,0,8.67,8.641,5.38,alloy);
  b.box(0,2.671,2.47,7.948,5.77,1.691,tar);
  for(let i=0;i<5;i++){
    const h=[1.139,1.396,1.264,.952,.79][i];
    b.push(-3.097+i*1.991,4.092,0,0,0,-(i-1.5)*.123);
    for(let j=0;j<3;j++){
      b.push(0,0,0,0,-.08-j*.175,0);
      b.box(0,0,0,1.426,1.319,1.441,rubber);
      disc(b,0,0,.776,.494,.421,steel,2,10);
      b.box(0,h*1.531,0,1.677,h*2.39,1.943,ceramic,.14);
      b.box(0,h*1.639,1.023,1.321,h*1.21,.222,alloy);
      b.box(0,h*1.163,1.159,1.288,.166,.16,ember,11);
      b.push(0,h*2.861,0);
    }
    for(let j=0;j<6;j++)b.pop();
    b.pop();
  }
  b.pop();
}

// The right-hand wires span a whole bend. They need room for the
// chase camera on the inside of the curve as well as the crossarms.
const offset=side=>side===1?22.674:-15.483;
function pylon(b,f,side){
  b.push(...f.at(offset(side),0),-f.t,0,side*.107);
  for(let i of [-1,1]){
    b.beam([i*2.38,-10,0],[i*.491,14,0],.284,tar,.517,5);
    for(let j=0;j<7;j++){
      const y=-7+j*3.02;
      b.beam([i*(1.986-.211*j),y,0],[-i*(1.726-.211*j),y+3.016,0],.094,ink,.253,5);
    }
  }
  for(let j=0;j<2;j++){
    b.box(0,10.761+j*2.84,0,8.621, .449,.67,rubber);
    for(let i of [-1,1]){
      b.cyl(3.797*i,10.261+j*2.84,0,.169,1.096,slate,7);
      for(let n=0;n<3;n++)b.cyl(3.797*i,9.853+j*2.84+.229*n,0,.341,.116,n===0?red:steel,7,n===0?11:0);
    }
  }
  b.pop();
}
const slate=0x372330;
export function* wrecks(b,start,id,r,glow){
  if(id<9||id>13)return;
  if(id===10){
    giant(b,start+12,-1,10.21,.661,-.236,false,glow);
  }
  if(id===11)fingers(b,start+19,1);
  if(id===12)giant(b,start+36,-1,6.783,.457,.272,true);
  yield;
  const side=id<=10?1:-1,s=start+13;
  pylon(b,frame(s),side);
  if(id===9||id===11||id===12){
    // Attach to the actual tilted insulators, including the higher crossarm.
    for(let j=0;j<3;j++){
      const angle=side*.107,x=j%2?3.797:-3.797,y=j===2?12.661:9.821;
      const pin=v=>frame(v).at(offset(side)+x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle));
      wire(b,pin(s),pin(s+BLOCK),j===2?5.72:4.881,.068,ink);
    }
  }
}
