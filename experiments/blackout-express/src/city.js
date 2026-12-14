import {Batch,PI,cos,sin,floor,abs,mix,min} from './shapes';
import {frame,X,stretch,BLOCK} from './line';
import {ink,rubber,iron,steel,lip,bone,red,ice,gold,blue,M,stripes,disc,ring,prism} from './metal';
import {poster} from './posters';

const pink=0xff247a,hot=0xff5a2f;
const colors=[0x44204b,0x172549,0x321938,0x233667,0x0c172b,0x542547,0x243357];

export function mast(b,x,y,z,h,c=red){
  b.push(x,y,z);
  b.cyl(0,h*.227,0,h*.064,h*.459,iron,6,2,h*.036);
  b.cyl(0,h*.676,0,h*.021,h*.693,ink,6,.846,h*.009);
  b.cyl(0,h*.441,0,h*.074,h*.038,c,6,11);
  b.oval(0,h*1.012,0,.13,.18,.13,c,7,4,11);
  b.pop();
}
export function dish(b,x,y,z,s,a,c){
  b.push(x,y,z,a);
  b.cyl(0,s*.294,0,s*.185,s*.628,rubber,8);
  b.cyl(0,s*.391,0,s*.189,s*.059,c,8,11);
  b.push(0,s*.508,0,0,.823);
  b.lathe(0,0,0,[[0,s*.091],[s*.246,s*.727],[s*.517,s],[s*.561,s],[s*.278,s*.716],[s*.104,0]],steel,14,2.1,1,true);
  b.lathe(0,0,0,[[s*.504,s*1.004],[s*.557,s*1.004]],c,14,11);
  for(let j=0;j<8;j++){
    let a=j*PI/4;
    b.beam([s*.93*cos(a),s*.486,s*.93*sin(a)],[0,s*1.047,0],s*.025,rubber,.451,4);
    b.beam([s*cos(a),s*.521,s*sin(a)],[0,s*.011,0],s*.037,ink,.45,4);
  }
  b.cyl(0,s*.553,0,s*.057,s*.953,iron,6);
  b.cyl(0,s*1.1,0,s*.123,s*.217,rubber,8);
  b.cyl(0,s*1.221,0,s*.137,s*.062,c,8,11);
  b.pop();b.pop();
}

// Preserve a wedge of sky behind the smoke column in the first harbour.
function belowSun(x,z,h,w){
  if(z>=-69||z<-325)return h;
  const distance=10-z,delta=Math.abs((x-2)/distance+.31);
  const edge=.157+(w*.77+3.)/distance;
  return delta<edge?min(h,(15+.106*distance)*.796):h;
}

function roofscape(b,r,y,w,d,c,far){
  b.box(0,y+.326,0,w+.362,.664,d+.467,rubber);
  const count=far?2:4;
  for(let i=0;i<count;i++){
    const u=r(-.34,.34)*w,v=r(-.35,.35)*d,q=r(.689,2.868);
    b.box(u,y+q*.5,v,.232*w,q,.231*d,iron);
    if(i===1||!far&&i%2===0)mast(b,u,y+q,v,r(w*.23,w*.86),i===1?c:red);
  }
}

// All walls are geometry. A procedural grid follows the wall normals in
// metres, giving neighbouring towers a different pattern of occupied rooms.
export function tower(b,r,x,y,z,w,d,h,angle=0,art=-1,far=false,signal=null){
  h=belowSun(x,z,h,w);
  const c=signal??[pink,ice,hot,0x439fff,0xffc337][floor(r(0,5))];
  const body=colors[floor(r(0,colors.length))],wing=r()>.5?blue:iron;
  b.push(x,y,z,angle);
  b.box(0,h*.5,0,w,h,d,body,r()>.66?21:20);
  const side=r()>.5?1:-1;
  const size=far?1:2;
  for(let j=0;j<size;j++){
    const s=j?side:-side,t=r(.59,1.172)*h;
    const v=d*r(-.267,.31),u=s*w*r(.374,.488);
    b.box(u,t*.5,v,w*.263,t,d*.42,j?rubber:wing,20);
    b.box(u,t,v,w*.274,.562,d*.462,rubber);
    b.box(u+s*w*.138,t*.637,v,.218,t*.693,.518,c,11);
    if(!far){
      b.box(u+s*w*.145,t*.694,v+.627,.101,t*.562,.142,c,11);
      for(let k=0;k<3;k++){
        const a=t*(.72+.057*k);
        b.box(u,a,v,w*.296,.627,d*.47,ink);
      }
    }
  }
  if(r()>.391){
    const q=r(.07,.24)*h;
    b.box(0,h+q*.5,0,w*.694,q,d*.813,iron,20);
    b.box(0,h+q,0,w*.699,.392,d*.827,c,11);
    roofscape(b,r,h+q,w*.646,d*.762,c,far);
  }else roofscape(b,r,h,w,d,c,far);
  for(let level of [h*.246,h*.753,h-.379]){
    b.box(0,level,0,w+.291,.587,d+.417,ink);
    if(level>h*.5&&r()>.44)b.box(0,level+.292,0,w+.154,.191,d+.456,c,11);
  }
  if(!far){
    b.push(0,0,d/2);
    for(let s of [-1,1]){
      let u=s*w*.467;
      b.box(u,h*.483,.203,.741,h*.961,.53,rubber);
      if(r()<.81)b.box(u,h*.659,.466,.181,h*.482,.108,c,11);
      for(let j=0;j<3;j++)b.box(u,h*.806-1.27*j,.487,w*.106,.467,.177,lip);
    }
    b.box(-w*.266,h*.27,.267,w*.148,h*.511,.554,wing);
    if(art>=0){
      const ww=min(w*.801,h*.383);
      b.box(0,h*.534,.337,ww+1.274,ww*2+1.093,.794,ink);
      poster(b,0,h*.534,.942,ww,2*ww,art,c);
      for(let i of [-1,1])for(let j=0;j<3;j++){
        b.box(i*(ww*.5+.386),h*.534+(j-1)*ww*.671,.954,.374,ww*.228,.672,steel);
        b.box(i*(ww*.5+.387),h*.534+(j-1)*ww*.671,1.294,.206,ww*.179,.048,c,11);
      }
    }else{
      const v=h*r(.479,.716);
      b.box(0,v,.526,w*.767,3.19,1.23,iron);
      for(let j=0;j<6;j++)b.box(0,v+.99-j*.371,1.179,w*.718,.212,.136,ink);
      if(r()>.58)b.box(0,v-1.286,1.217,w*.701,.289,.111,c,11);
    }
    b.pop();
    for(let sign of [-1,1]){
      b.push(w*.53*sign,0,.268*d,sign*M);
      const hh=h*.617;
      b.box(0,hh,0,d*.332,h*.47,.821,iron);
      if(r()>.65&&art===-1)poster(b,0,hh,.632,.291*d,.641*d,r()>.5?5:3,c);
      else for(let i=0;i<3;i++)b.box(d*(i-1)*.08,hh,.433,d*.03,h*.41,.11,i===1?ink:c,11);
      b.pop();
    }
  }
  b.pop();
}

export function wire(b,p,q,sag,width=.06,c=ink,k=.41,n=14){
  const pt=t=>[mix(p[0],q[0],t),mix(p[1],q[1],t)-sag*4*t*(1-t),mix(p[2],q[2],t)];
  for(let j=0;j<n;j++)b.beam(pt(j/n),pt((j+1)/n),width,c,k,4);
}

export function gantry(b,s,half,top,c,deck=true){
  const f=frame(s);b.push(f.x,f.y,-s,-f.t);
  for(let side of [-1,1]){
    const x=side*half;
    b.box(x,top*.5-4,0,1.19,top+19,2.174,rubber);
    b.box(x-side*.477,top*.5,1.118,.211,top+6.951,.189,steel);
    b.box(x,top*.5,1.107,.32,top+10,.118,c,11);
    for(let y=-8;y<=top+5;y+=4.23)b.box(x,y,0,1.48,.48,2.54,iron);
    b.beam([x,top-4.69,0],[x-side*4.78,top+.12,0],.348,iron,0,6);
    mast(b,x,top+5,0,4.331,red);
    b.box(x,top+3.296,0,1.394,2.057,2.799,iron);
  }
  if(deck){
    b.box(0,top,0,half*2+2.536,.699,2.597,rubber);
    b.box(0,top+.549,0,half*2+2.661,.434,2.666,steel);
    b.box(0,top-.149,1.347,half*1.941,.148,.174,c,11);
    b.box(0,top+.638,.917,6.142,2.133,1.213,ink);
    for(let s of [-1,1]){
      stripes(b,1.708*s,top+.637,1.541,2.116,.638,5,gold,.941,-s);
      b.box(s*5.57,top-.458,0,.998,.281,2.21,c,11);
    }
    disc(b,0,top+.586,1.593,.937,.246,steel,2,10);
    disc(b,0,top+.586,1.766,.748,.189,ink,0,10);
    ring(b,0,top+.586,1.888,.654,.127,c,11);
    disc(b,0,top+.586,1.892,.344,.036,red,11);
  }
  for(let j=0;j<4;j++){
    const y=top+(deck?4.611:1.546);
    wire(b,[-half,y+.246*j,-.214*j],[half,y-.229*j,.37*j],1.329+j*.664,j===2?.098:.061,ink);
  }
  b.pop();
}

function crane(b,x,z,a){
  b.push(x,0,z,a);
  b.box(0,2,0,5.79,6.417,5.339,iron);
  b.box(0,5,0,6,.466,5.396,red);
  for(let s of [-1,1]){
    for(let u of [-1,1])b.box(s*1.109,17,u*1.109,.281,26,.281,steel);
    for(let j=0;j<9;j++){
      const y=j*2.684+5.33,f=j%2?1:-1;
      b.beam([s*1.109,y,f*1.109],[s*1.109,y+2.684,-f*1.109],.112,red,.51,5);
      b.beam([f*1.109,y,s*1.109],[-f*1.109,y+2.684,s*1.109],.112,iron,.45,5);
    }
  }
  b.box(0,29,0,4.42,3.679,5.83,rubber);
  b.box(1.976,29.658,0,.683,.866,4.321,gold,11);
  b.box(5.127,31,0,31.367,.529,1.173,red);
  b.box(-7.27,30.087,0,5.421,2.439,2.61,steel);
  b.beam([-5,31,0],[.416,36.599,0],.208,rubber);
  b.beam([.416,36.599,0],[4.311,31,0],.208,rubber);
  wire(b,[.416,36.599,0],[20.4,31,0],.397,.09);
  b.oval(20.524,31.412,0,.236,.23,.236,red,8,4,11);
  for(let s of [-1,1]){
    b.beam([14.627+s,31,0],[14.627+s,16.56,0],.051,ink);
    b.beam([14.627+s,16.56,0],[14.627+3*s,14.76,0],.073,ink);
  }
  b.box(14.627,13.213,0,7.691,3.256,3.321,red);
  for(let j=-5;j<=5;j++)b.box(14.627+j*.66,13.213,1.642,.163,2.847,.157,rubber);
  b.pop();
}
function dock(b,r,x,z,yaw,hue){
  b.push(x,0,z,yaw);
  b.box(0,1.203,0,13.471,4.121,15.867,rubber);
  b.box(0,3.111,0,14.113,.837,16.179,iron);
  b.box(0,2.868,0,14.112,.293,16.214,hue,11);
  b.box(-1,5,0,10.351,4.568,14.527,iron,21);
  b.box(-1,7.257,0,11.102,.461,14.917,ink);
  b.box(-1,7.581,0,10.841,.279,14.663,steel);
  for(let j=0;j<3;j++){
    b.box(-3.163+3.162*j,5.21,7.327,2.891,2.967,.347,rubber);
    b.box(-3.163+3.162*j,6.48,7.516,2.473,.227,.116,hue,11);
  }
  for(let j=0;j<7;j++){
    b.box(5.141,4.362,j*2.104-6.214,2.186,1.837,1.941,j%2?red:steel);
    b.box(6.246,4.416,j*2.104-6.214,.049,.652,1.466,ink);
  }
  for(let j=-1;j<=1;j++){
    b.cyl(-2.131,9.214,j*3.167,1.129,3.741,iron,10);
    b.cyl(-2.131,10.29,j*3.167,1.181,.217,hue,10,11);
    b.cyl(-2.131,11.067,j*3.167,1.207,.461,rubber,10);
  }
  mast(b,2.714,7.73,4.246,r(4,9),red);
  b.pop();
}

function skiff(group,r,mat,moves,x,y,z,angle,size,wet){
  const b=new Batch(),c=wet?gold:ice;
  const silhouette=[[-2.51,0],[-1.823,-.72],[1.854,-.72],[2.47,.186],[1.851,.361],[-2.271,.367]];
  prism(b,silhouette,4.114,8.227,iron,2.071,rubber);
  b.box(0,.917,-.659,3.519,1.347,5.613,ink);
  b.box(0,1.067,-.657,3.571,.339,5.659,c,11);
  b.box(0,1.688,-.677,3.683,.296,5.714,red);
  b.box(0,.139,4.172,3.279,.161,.21,red,11);
  for(let s of [-1,1]){
    b.box(2.39*s,.358,0,.678,1.042,8.511,iron);
    b.box(2.39*s,.489,0,.712,.209,8.541,c,11);
    disc(b,2.39*s,.149,4.173,.568,.691,ink,0,10);
    disc(b,2.39*s,.149,4.611,.436,.257,c,11,10);
    disc(b,2.39*s,.149,4.74,.241,.039,bone,11,10);
    if(!wet){
      b.box(s*3.346,-.133,1.921,1.472,.284,2.278,red);
      b.push(3.83*s,.017,2.214,0,0,-s*.314);
      b.box(0,.688,0,.143,1.821,2.118,steel);
      b.box(0,1.629,0,.16,.174,2.158,red,11);b.pop();
    }
  }
  if(wet){
    mast(b,1.093,1.864,.564,2.892,red);
    for(let s of [-1,1])for(let j=0;j<2;j++){
      b.push(s*2.28,-.509,3.617,0,0);
      b.tri([0,0,0],[s*(.84+j*.41),0,4.339],[s*(1.014+j*.763),0,5.026],ice,.829,[0,1,0]);b.pop();
    }
  }
  const skiff=b.mesh(mat);skiff.scale.setScalar(size);
  skiff.layers.set(wet?0:2);group.add(skiff);
  const phase=r(-3,3);
  moves.push(t=>{
    let a=phase+t*(wet?.197:.312);
    skiff.position.set(x+cos(a)*1.188,y+sin(t*1.731+phase)*(wet?.116:.863),z+sin(a)*(wet?8.73:13.36));
    skiff.rotation.set(.044*sin(a*4.),angle+.195*cos(a),.083*cos(t*1.738+phase),'YXZ');
  });
}

// Flooded streets and a lower harbour underneath the inhabited levels.
export function* floodline(b,r,start,group,mat,moves,glow){
  const id=(start/BLOCK%50+50)%50;
  if(id<46&&id>4)return;
  for(let side of [-1,1]){
    for(let j=0;j<13;j++){
      const s=start+r(.3,47.8);
      const distance=r(75,192),w=r(7.571,23.341);
      const h=r(27,98)+(j===0?37:0);
      const x=X(s)+side*distance;
      const central=id<3&&x<6&&x>-71;
      tower(b,r,x,-3,-s,w,w*r(.65,1.314),central?h*.471:h,r(-.521,.499),-1,true);
      if(j%4===0)yield;
    }
    for(let j=0;j<3;j++){
      const s=start+7+j*16+r(-3.27,3.3);
      if(start<150&&start>=-12&&side===-1)continue;
      const w=r(8.514,17.347),h=r(24.45,64.77),x=X(s)+side*r(42,68);
      tower(b,r,x,-3,-s,w,w*.917,h,-side*r(.176,.712),j===2&&id%2?side===1?1:7:-1,false);
    }
    yield;
    if(id===4&&side===1)continue;
    if(start>=0&&start<=96&&side===-1)continue;
    const s=start+r(12,27),x=X(s)+side*r(25.9,34.53)*stretch(s);
    const yaw=-side*r(.493,.956);
    if((id+(side>0?1:0))%3===1){
      dock(b,r,x,-s,yaw,side===1?ice:red);
      if(id%2===1)crane(b,x+side*16,-s-6,yaw+PI/4);
    }else{
      const h=r(26,53);
      tower(b,r,x,-3,-s,12.1,11.64,h,yaw,[0,3,7,2,7,1,2][(id+side+9)%7],false,side===1?ice:pink);
      glow(x,h*.64,-s+5,8,side===1?ice:pink,.426);
    }
    if(id%2===0)skiff(group,r,mat,moves,x+side*11,32+r(2,21),start-s,1.043*side,r(.647,1.269),false);
    yield;
  }
  if(start>=0&&start<=96){
    if(id===0){
      dock(b,r,-33,-17,.973,ice);
      tower(b,r,-51,-2,-23,16,17,56,.962,1,false,ice);
      skiff(group,r,mat,moves,-21.1,.598,-21.869,-.884,.856,true);
      skiff(group,r,mat,moves,18.485,.552,-20.1,.514,.723,true);
    }
    if(id===1){
      tower(b,r,-44,-3,-54,13.111,13.513,39,.666,0,false,red);
      tower(b,r,-61,-4,-71,13.74,11.676,58,.33,-1,false,pink);
      tower(b,r,-12,-2,-64,11.073,12.571,16,.041,-1,false,ice);
      dock(b,r,-18.3,-47.2,.489,hot);
      skiff(group,r,mat,moves,1.859,.492,-62.333,-.287,.979,true);
      for(let j=0;j<4;j++)wire(b,[-44,24.723+j*.537,-54],[-11.94,14.116+j*.391,-64],2.348+j*.416,.074);
      for(let j=0;j<3;j++)wire(b,[-44,29.384+j*.911,-54],[-54,33.216+j*.573,-22],3.726+j*.937,.084);
    }
    if(id===2){
      for(let j=0;j<7;j++){
        const x=-56+j*12;
        const h=j<3?24+r(0,4):r(28,54);
        tower(b,r,x,-3,-r(102,129),12,12,h,r(-.21,.48),j===4?2:-1,false);
      }
      crane(b,1.671,-98.13,.256);
      tower(b,r,19.57,-4,-111,12.851,14.646,39.42,.452,1,false,ice);
      skiff(group,r,mat,moves,11,34,-20,-.76,1.571,false);
    }
  }
  if(id===1||id===3||id===47||id===49){
    gantry(b,start+32,14.8,16.913,id===1?ice:pink,id!==49);
  }
  if(id===0||id===2||id===47||id===48){
    const s=start+36;
    skiff(group,r,mat,moves,X(s)+(id===0?23:-17),30.91,-36,.863,.763,false);
  }
}
