import {PI,TAU,sin,cos,tint,blend} from './shapes';
import {ink} from './metal';

export function snag(b,r,x,y,z,h,hue=ink){
  b.push(x,y,z,r(-PI,PI),0,r(-.179,.139));
  const c=hue,w=h*.063;
  const path=[[0,-.08,0],[-.024,.351,.012],[.053,.581,.004],[-.027,.792,0],[.017,1.,-.051]];
  for(let j=0;j<4;j++){
    const f=k=>path[k].map(v=>v*h);
    b.beam(f(j),f(j+1),w*(1.-j*.219),c,.36,5,w*(j===3?.021:.893-j*.219));
  }
  for(let i=0;i<5;i++){
    const j=i%2?1:-1,a=i*.894;
    const p=[0,h*(.338+i*.091),0],q=[j*h*.165,h*(.43+i*.081),sin(a)*h*.099];
    const d=[q[0]*1.236,q[1]+h*r(.131,.226),q[2]*1.218];
    const e=[q[0]*1.747,q[1]+.106*h,q[2]*.813];
    b.beam(p,q,w*.588,c,.34,4,w*.321);
    b.beam(q,d,w*.362,c,.34,4,w*.018);
    b.beam(q,e,w*.226,c,.34,4,w*.021);
  }
  b.pop();
}

export function tree(b,r,x,y,z,h,kind=0,snow=0){
  if(kind===0||kind===4){
    snag(b,r,x,y,z,h);return;
  }
  if(kind===1){
    // Heavy lower branches, notched beneath the snow cap.
    const w=h*r(.157,.246);
    b.lathe(x,y,z,[[0,w*.17],[.79*h,w*.061]],ink,5);
    for(let i=0;i<4;i++){
      const t=y+h*(.131+i*.192),rr=w*(1-.188*i),m=h*(.452-.043*i);
      const c=snow>.38?0x173657:0x155043;
      b.lathe(x,t,z,[[0,0,ink],[.043*m,rr,ink],[m,0,c]],c,7,.119,1,true);
      const col=snow>.38?0xbddff2:0x53842c;
      b.lathe(x,t,z,[[.13*m,rr*.94,c],[.242*m,rr*.91,col],[.263*m,rr*.807,col],[m*1.027,.019,0x899fbc]],col,7,.076,1,true);
    }
  }else{
    const w=h*r(.271,.367),trunk=0x341327;
    const col=blend(0xf02c61,0xff9892,r());
    const ax=r(-.074,.119)*h;
    b.beam([x,y,z],[x+ax,y+h*.489,z],w*.147,trunk,0,6,w*.085);
    for(let i=0;i<5;i++){
      const a=TAU*i/5+r(-.24,.24);
      const q=[x+ax+cos(a)*w*.651,y+h*r(.536,.786),z+sin(a)*w*.642];
      b.beam([x+ax,y+h*.448,z],q,w*.081,trunk,0,5,w*.046);
      b.oval(...q,w*.674,w*.467,w*.699,tint(col,r(.793,1.167)),8,5,.169,.452);
      for(let k=0;k<4;k++){
        const p=a+k*1.577,u=w*r(.172,.316);
        b.oval(q[0]+w*.539*cos(p),q[1]+r(-.164,.197)*w,q[2]+w*.542*sin(p),u*1.162,u*.892,u,tint(col,r(.872,1.228)),6,4,.183,.41);
      }
    }
    b.oval(x+ax,y+h*.83,z,w*.984,h*.169,w*.777,col,9,5,.231,.59);
  }
}
export function bush(b,r,x,y,z,w,c=0x79af46){
  b.oval(x,y,z,w,.812*w,w*.86,c,7,4,0,.37);
  b.oval(x+w*.71,y-w*.1,z+w*.18,w*.61,w*.69,w*.66,tint(c,.88),6,4,0,.48);
}
