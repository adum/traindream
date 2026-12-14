import {market} from './market';
import {PI,TAU,cos,sin,abs,max,min,blend,tint} from './shapes';
import {colony,polar} from './frontier';
import {patrol} from './patrol';
import {wrecks} from './relics';
import {works} from './works';
import {snag} from './objects';
import {citadel} from './citadel';
import {seascape} from './reef';
import {frame,X,environment,BLOCK,ROUTE,stretch} from './line';

function cactus(b,r,x,y,z,h){
  const a=h*.069;
  const c=blend(0x116859,0x85aa56,r());
  b.push(x,y-.235,z,r(-1.3,1.3));
  b.lathe(0,0,0,[[0,a*1.1,0x26574d],[h*.837,a,c],[h*.94,a*.877,c],[h,.014,0xb5c55e]],c,8,0,1,true);
  for(let side of [-1,1]){
    let v=r(.29,.59)*h,u=side*h*r(.158,.239);
    b.beam([0,v,0],[u,v+.07*h,0],a*.755,c,0,7);
    b.lathe(u,0,0,[[v+.031*h,a*.64],[v+.08*h,a*.782],[v+.23*h,a*.74],[v+.288*h,.012]],c,8,0,1,true);
    if(r()>.55)b.oval(u,v+.287*h,0,a*.696,a*.608,a*.669,0xff3829,7,4,.33);
  }
  b.pop();
}
function mesa(b,r,x,z,w,d,h){
  const scale=r(.74,1.142);
  b.push(x,0,z,r(-.526,.526));
  const rocks=[[0,0,w,h],[w*.63,0,w*.615,h*r(.497,.815)],[-w*.551,d*.044,w*.51,h*r(.647,1.152)]];
  for(let [a,f,q,t] of rocks){
    const sand=0xf4a15d,dark=0x8b352a,clay=0xe36c3f,mid=0xbd492c;
    const rows=[[-2,1.48,dark],[.32,1.247,mid],[.364,.933,sand],[.41,.886,mid],[.74,.741,clay],[.758,.782,sand],[.79,.788,sand],[.799,.688,dark],[.847,.664,mid],[.965,.63,0xe97445],[.973,.674,clay],[.999,.656,sand],[1,.019,sand]];
    b.lathe(a,0,f,rows.map(([v,rad,c])=>[v*t,rad*q,tint(c,scale)]),clay,8,0,d/w,true);
  }
  b.pop();
}
function sandstoneArch(b,s,r){
  const f=frame(s);
  b.push(f.x,f.y,-s,-f.t);
  const count=18;
  function point(i,outer,side){
    const angle=i*PI/count;
    let crag=outer?sin(13*angle)*1.3+sin(6*angle)*.85:.41*sin(13*angle);
    return [(outer?24.5+crag:11.92+crag)*cos(angle),.46+(outer?23.2+crag:16.5+crag)*sin(angle),
      side*(3.58+sin(4.62*angle)*.829+crag*.52)];
  }
  for(let i=0;i<count;i++){
    const a=point(i,false,-1),b0=point(i,false,1),c=point(i+1,false,1),d=point(i+1,false,-1),v=(i+.5)*PI/count;
    b.quad(a,b0,c,d,0x993127,0,[-cos(v),-sin(v),0]);
    b.quad(point(i,true,-1),point(i,true,1),point(i+1,true,1),point(i+1,true,-1),0xf1934b,0,[cos(v),sin(v),0]);
    for(let side of [-1,1]){
      const p=point(i,false,side),q=point(i+1,false,side),x=point(i,true,side),y=point(i+1,true,side);
      const n=[.3*cos(v),.183,side];
      b.quad(p,q,y,x,tint(0xca4f2a,r(.88,1.094)),0,n,0xf09553);
      for(let h of [.278,.797]){
        const u=(m,k,t)=>[m[0]*(1-t)+k[0]*t,m[1]*(1-t)+k[1]*t,m[2]*(1-t)+k[2]*t+.13*side];
        b.quad(u(p,x,h),u(q,y,h),u(q,y,h+.031),u(p,x,h+.049),0xf19456,0,n);
      }
    }
  }
  for(let side of [-1,1]){
    b.lathe(18*side,0,0,[[-11,12],[6.4,8.21],[7.1,8.521],[8.49,8.55],[8.82,6.86],[13.32,4.75],[13.34,0]],0xb94c30,9,0,1,true);
  }
  b.pop();
}
function crystal(b,r,x,y,z,h,ice){
  const lateral=abs(x-X(-z))/stretch(-z);
  h=min(h,max(.445,(lateral-2.781)*.748));
  b.push(x,y,z,r(-PI,PI));
  for(let i=-1;i<=1;i++){
    const l=h*r(.633,1.267),w=l*r(.113,.226),c=ice?0x82dcff:r()>.5?0x4ee4d6:0xc785ff;
    b.push(i*w*.97,-.272,0,0,0,-i*.413);
    b.lathe(0,0,0,[[0,w,0x35317b],[l*.73,w*.91,c],[l,0,0xe5fcff]],c,5,.53,1,true);
    b.tri([0,.23*l,w],[0,l,.013],[w*.228,l*.711,w*.768],0xbffffd,.86);
    b.pop();
  }
  b.pop();
}
function mushroom(b,r,x,y,z,h,glow){
  const w=h*r(.321,.576),c=r()>.5?0x1abfb9:0xa3368b;
  const gill=c===0x1abfb9?0x55ffe4:0xff95df;
  b.push(x,y-.238,z,r(-PI,PI),r(-.065,.065),r(-.172,.172));
  b.lathe(0,0,0,[[0,h*.151,0x2e3180],[.18*h,h*.084,0x7d63ae],[.631*h,h*.061,0xba9acd],[.786*h,.111*h,gill]],0xb7a0c1,9,.21);
  b.lathe(0,0,0,[[.856*h,0],[.683*h,w*.76],[.717*h,w*.999]],gill,14,.84);
  b.lathe(0,0,0,[[.713*h,w,0x743a82],[.776*h,.966*w,c],[.91*h,w*.719,c],[.988*h,w*.371,blend(c,0xf6afbd,.295)],[h,0,c]],c,14,.51);
  b.lathe(0,0,0,[[.709*h,w*1.014],[.764*h,w*.998]],gill,14,1);
  for(let j=0;j<9;j++){
    let a=j*TAU/9;
    const m=r(.779,.915),s=(m>.903?.715:.972-(m-.779)*1.89)*w,R=r(.026,.087)*w;
    b.push(s*cos(a),m*h,s*sin(a),PI*.5-a,-.78);
    for(let k=0;k<6;k++)b.tri([0,0,.017],[R*sin(k*PI/3),R*cos(k*PI/3),.012],
      [R*sin((k+1)*PI/3),R*cos((k+1)*PI/3),.012],0xffd2ff,.91,[0,0,1]);
    b.pop();
  }
  if(glow){
    for(let i=0;i<3;i++){
      let a=r(0,TAU);
      b.push(w*.79*cos(a),h*.695,w*.79*sin(a));
      b.beam([0,0,0],[0,-h*.15,0],.026,0x8effcb,.61,4);
      b.oval(0,-.15*h,0,.028*h,.044*h,.028*h,gill,5,3,1);b.pop();
    }
    glow(x,y+h*.691,z,1.35*w,gill,.52);
  }
  b.pop();
}
export function plants(b,r,e,u,x,y,z,clump,glow){
  if(e.desert>.41){
    if(u<45&&u>6.81&&r()<(u>13?.115:.071))cactus(b,r,x,y,z,r(1.29,u<11?3.241:6.29));
    else if(u<32&&r()>.63){
      let w=r(.214,1.126);
      b.lathe(x,y-.22,z,[[0,w],[w*.79,w*.637],[w*.93,w*.391],[w*.938,0]],r()>.55?0xac5236:0xf09155,6,0,1.31,true);
      if(r()<.51)for(let l=0;l<8;l++){
        let a=PI*l/4;
        b.tri([x-.1,y,z],[x+.1,y,z+.21],[x+.69*sin(a),y+r(.258,.979),z+.68*cos(a)],0xeeba55,.29,[0,1,0]);
      }
    }
    return true;
  }
  if(e.grove>.331){
    if(u>11&&u<48&&r()<.107+.149*clump){
      const lateral=(x-X(-z))/stretch(-z);
      const safe=lateral>0?max(4.13,(lateral-8.36)*1.16):15.749;
      mushroom(b,r,x,y,z,r(4.13,min(safe,u>17?15.749:7.18)),glow);
    }else if(u<19&&r()<.259){
      if(r()>.502)crystal(b,r,x,y,z,r(.73,3.91),false);
      else mushroom(b,r,x,y,z,r(.76,3.669),null);
    }else if(u>=32&&u<97&&r()<.164){
      const h=r(11,29);
      b.lathe(x,y-3,z,[[0,h*.114],[h*.713,h*.05],[h,.061]],0x22103f,6,.087,.89,true);
    }
    return true;
  }
  if(e.field>.29){
    if(abs(x-X(-z))/stretch(-z)<8.7)return true;
    if(u>9&&u<33&&r()<.086)snag(b,r,x,y,z,r(1.151,u<17?4.9:8.41));
    else if(u<24&&r()<.274){
      let w=r(.241,1.017);
      b.push(x,y-.06,z,r(-.942,1.112),r(-.417,.197),r(-.248,.367));
      b.box(0,0,0,w,w*.637,w*.853,r()>.5?0x623033:0x3b323b);
      b.box(0,.34*w,0,w*.581,.121,w*.512,0x21172a);
      b.pop();
    }
    return true;
  }
  if(e.snow>.59&&u<28&&r()<.079){crystal(b,r,x,y,z,r(1.056,5.57),true);return true}
  return false;
}

export function* landmarks(b,start,r,glow,group,mat,moves,water){
  const local=(start%ROUTE+ROUTE)%ROUTE,id=local/BLOCK;
  yield* seascape(b,start,id,r,glow);
  yield* citadel(b,start,id,r,group,mat,moves,water,glow);

  yield* colony(b,start,id,r);
  yield* polar(b,start,id,r);
  yield* works(b,start,id,r,group,mat,moves,glow);
  if(id===26||id===42||id===45)patrol(group,mat,start,moves,id!==26);
  yield;
  const e=environment(start+24);
  if(e.desert>.198){
    yield* wrecks(b,start,id,r,glow);
    for(let side of [-1,1]){
      for(let i=0;i<4;i++){
        const s=start+12*i,far=i%2===0;
        if(!far&&r()<.31)continue;
        if(!far&&(id===10&&side<0||id===11&&side>0||id===12&&side<0))continue;
        if(far&&side===-1&&id===11&&i===2)continue;
        let w=far?r(12,21):r(5,11),h=far?r(27,57):r(14,33);
        const x=X(s)+side*(far?r(61,107):r(32,45)*stretch(s));
        mesa(b,r,x,-s,w,w*r(.74,1.07),h*e.desert);
      }
      yield;
    }
    if(id===10)sandstoneArch(b,start+27,r);
  }
  if(e.bloom>.45)yield* market(b,start,id,glow);
}
