import {Batch,sin} from './shapes';
import {frame} from './line';
const navy=0x101022,red=0xe72a27,gold=0xffbb37,cream=0xf2d0c4,teal=0x124067,black=0x160d18;
function audience(b,i,w,r){
  const body=[0xc0352e,0x253042,0xa9893b,0x182143,0x53364a][i%5],kind=i%4;
  const fur=[0xe99b47,0xfffbed,0x995237,0xf37536][kind];
  for(let s of [-1,1]){
    b.oval(w*s*.153,w*.112,w*.033,w*.158,w*.138,w*.23,navy,7,4,.196);
    const tall=kind===1;
    b.push(w*s*.239,w*1.335,0,0,0,-s*.286);
    if(kind===3||kind===0){
      b.lathe(0,0,0,[[-.104*w,.193*w],[w*.339,.006]],fur,6,.342);
      b.tri([-.136*w,0,.152*w],[.136*w,0,.152*w],[0,.276*w,.038*w],0xffab92,.474,[0,0,1]);
    }else{
      b.oval(0,tall?w*.112:0,0,w*.144,(tall?.414:.179)*w,w*.105,fur,8,4,.344);
      b.oval(0,tall?w*.147:0,w*.049,w*.086,(tall?.324:.107)*w,w*.077,0xf78681,7,4,.47);
    }
    b.pop();
  }
  b.oval(0,w*.537,0,w*.411,w*.488,w*.327,body,10,5,.319,.776);
  b.cyl(0,.837*w,0,w*.331,.121*w,kind%2?red:gold,10,.438);
  b.oval(0,1.148*w,0,w*.475,w*.403,w*.376,fur,12,7,.442,.736);
  for(let s of [-1,1]){
    b.oval(s*.179*w,w*1.154,w*.351,w*.051,.073*w,.032*w,black,7,4,.683);
    b.oval(s*.18*w+.011*w,w*1.173,w*.38,w*.016,.019*w,.013*w,0xfffff8,5,3,.9);
    b.oval(s*.257*w,w*1.067,w*.313,w*.075,.047*w,.025*w,0xff9879,7,4,.514);
    if(kind!==1)b.oval(s*.081*w,w*1.038,w*.327,w*.149,w*.114,.099*w,cream,8,5,.453);
    if(s<0)b.beam([.124*w*s,w*.344,w*.38],[.365*w*s,.711*w,.012*w],.087*w,body,.37,7,.121*w);
  }
  b.box(0,w*1.146,w*.367,.664*w,.196*w,.129*w,navy);
  b.box(0,w*1.151,w*.44,.497*w,.062*w,.026*w,i%2?0x68ffff:gold,11);
  b.box(0,w*.997,w*.417,.347*w,.199*w,.086*w,0x333048);
  for(let j of [-1,0,1])b.box(j*.082*w,w*1.011,w*.478,.038*w,.103*w,.052*w,black);
  const arm=new Batch();
  arm.oval(0,.144*w,0,.113*w,.237*w,.104*w,body,9,4,.413);
  arm.oval(0,.343*w,0,.111*w,.131*w,.128*w,fur,9,4,.461);
  if(i%3){
    arm.beam([0,w*.312,-.021],[0,w*.784,-.021],.016*w,navy,.521,4);
    const c=i%2===1?gold:red;
    arm.tri([0,w*.809,-.018],[0,w*.537,-.018],[w*.442,w*.703,-.018],c,.623,[0,0,1]);
  }
  b.box(0,.414*w,.321*w,.539*w,.397*w,.302*w,i%2?teal:navy);
  b.box(0,.414*w,.321*w,.062*w,.413*w,.318*w,i%2?gold:red);
  b.box(0,.434*w,.321*w,.554*w,.071*w,.311*w,i%2?gold:red);
  return arm;
}
export function welcome(b,start,r,group,mat,moves){
  for(let i=0;i<12;i++){
    const s=start+i*4+1.904,f=frame(s);
    b.push(...f.at(-3.974,.361),-f.t+1.071);
    if(i===3||i===9){
      b.cyl(0,.177,0,.576,.356,navy,14);
      b.cyl(0,1.133,0,.503,1.808,red,16);
      for(let h of [.413,1.421,2.166])b.cyl(0,h,0,.526,.065,gold,16,2.15);
      b.oval(0,2.14,0,.568,.339,.571,red,14,7);
      b.box(0,1.815,.499,.661,.18,.121,navy);
      b.box(0,1.015,.512,.541,.414,.047,cream,.334);
      b.tri([-.259,1.211,.547],[.259,1.211,.547],[0,.919,.547],gold,.467,[0,0,1]);
    }else{
      const n=i%3===1?2:1;
      for(let j=0;j<n;j++){
        const a=n===1?0:j?-.741:.616;
        const w=r(.963,1.28);
        b.push(a,0,0);
        const arm=audience(b,i+j,w,r).mesh(mat);
        arm.position.set(.39*w,.656*w,.147*w).applyMatrix4(b.m);
        arm.rotation.order='YXZ';
        arm.rotation.y=-f.t+1.071;
        arm.layers.set(4);group.add(arm);
        moves.push(t=>{arm.rotation.z=-.837+.582*sin(t*(7.147+.089*i)+i*2.322+j)});
        b.pop();
      }
    }
    b.pop();
    if(i%2===0){
      b.push(...f.at(-6.049,.351),-f.t);
      for(let k=-1;k<=1;k++){
        b.box(.234*k,.573,0,.201,.1,2.816,0x34324b);
        b.box(-.397,.961+.211*k,0,.099,.174,2.816,0x473546);
      }
      for(let u of [-.976,.976]){
        b.box(-.459,.616,u,.092,1.23,.087,navy);
        b.box(.254,.276,u,.089,.566,.087,navy);
        b.box(0,.468,u,.81,.118,.12,navy);
      }
      b.pop();
    }
  }
}
