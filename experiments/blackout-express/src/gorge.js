import {PI,TAU,sin,cos,abs,smooth,min,mix,blend,tint,face,random} from './shapes';
import {X,slope,stretch,BLOCK} from './line';
import {tree,bush} from './objects';
import {ink,iron,steel,rubber,gold,red,lip,fire,stripes,ring,disc} from './metal';
import {mast,wire} from './city';

const acid=0xc1ff40;
function dam(b,h,w,id){
  for(let side of [-1,1]){
    const x=side*w*.79;
    b.box(x,h*.65,-.338,3.561,h*.909,5.924,iron);
    b.box(x,h*.681,2.532,2.993,h*.836,.876,rubber);
    b.box(x,h*.743,3.049,.671,h*.66,.36,acid,11);
    b.box(x,h+2.617,-.219,4.721,4.968,6.689,steel,21);
    b.box(x,h+4.911,-.074,5.043,.724,7.068,ink);
    b.box(x,h+4.784,-.074,5.126,.113,7.114,fire,11);
    for(let j=-1;j<=1;j++){
      b.box(x+j*1.467,h+2.9,3.211,1.331,1.446,.376,ink);
      b.box(x+j*1.468,h+3.044,3.461,1.199,.496,.16,gold,11);
    }
    mast(b,x,h+5.032,0,5.276,red);
    b.box(x,h+1.103,3.236,4.067,.78,.412,ink);
    stripes(b,x,h+1.11,3.478,3.764,.606,6,gold,.941);
    b.beam([x,h+1.374,-2.77],[x+side*6,h+1.374,-2.774],.38,steel,2,8);
    for(let j=0;j<3;j++){
      let y=h*(.412+.161*j);
      b.box(x,y,1.102,4.163,.452,4.654,iron);
      b.box(x,y+.169,3.467,3.942,.269,.133,fire,.679);
    }
    b.box(side*w*.826,h*.293,-5.512,6.233,h*.62,9.842,rubber);
    for(let k=0;k<2;k++){
      const u=x+side*(3.12+k*2.89),y=h*(.869-k*.129);
      b.cyl(u,y*.42,-3.16,1.247,y*1.21,0x483144,10,2.073);
      b.beam([u,y,-3.191],[u,y,1.899],1.226,iron,2.155,10);
      disc(b,u,y,2.044,1.523,.592,rubber,2,12);
      disc(b,u,y,2.4,1.373,.218,steel,2,12);
      disc(b,u,y,2.517,1.083,.112,ink,.49,12);
      ring(b,u,y,2.591,.913,.141,acid,11,12);
      for(let j=-1;j<=1;j++)b.box(u+.421*j,y,2.618,.106,1.795,.15,rubber);
    }
  }
  // Low intake channel behind the rock lip and the overflow control deck.
  b.box(0,h-.496,-2.846,w*1.436,1.897,2.718,ink);
  b.box(0,h+1.026,-3.867,w*1.649,3.16,1.126,iron);
  b.box(0,h+2.442,-3.16,w*1.641,.298,.314,acid,11);
  for(let j=-3;j<=3;j++){
    b.box(j*w*.181,h+1.143,-3.243,w*.16,1.982,.35,rubber);
    for(let i=0;i<3;i++)b.box(j*w*.181,h+.67+i*.381,-3.039,w*.14,.191,.146,acid,11);
  }
  for(let j=0;j<3;j++)wire(b,[-w*.79,h+7.632+j*.571,0],[w*.79,h+7.632+j*.571,0],j*.518+1.386,.081);
}

// Each hollow is cut in the continuous valley field, including adjoining
// terrain chunks, so the plunge pools stay at river level on every circuit.
const reaches=[
  {station:1181,offset:21.8,angle:.38,top:19.8,span:9.2},
  {station:1222,offset:20.6,angle:.49,top:29.5,span:11.4},
  {station:1270,offset:24.5,angle:.32,top:26.9,span:9.6},
  {station:1315,offset:22.6,angle:.75,top:17.6,span:10.2}
];
export function fallDistance(p,side){
  const i=side===1?1:0;
  return min(abs(p-48-reaches[i].station),abs(p-48-reaches[i+2].station));
}
export function basin(y,s,d,side,p){
  const near=fallDistance(p,side);
  const amount=smooth(42,19,near)*smooth(32,19.5,d/stretch(s));
  return mix(y,min(y,-2.63),amount);
}

// A sloping apron, a cleft face and a broken cap share one irregular outline.
// The upper rings lean back into the mountain as the stone gets taller.
function ledge(b,r,x,z,y,h,rx,rz,green=true,lip=null){
  const tall=h>4;
  const n=tall?11:8;
  const slate=blend(0x38546a,0x6a8880,r(.09,.953));
  const moss=blend(0x44724b,0x92be51,r(.09,.922));
  const foot=tint(slate,.677),grey=tint(slate,1.16);
  const rows=tall?[
    [0,1.21,foot],[.239,1.067,slate],[.462,.937,tint(slate,.937)],
    [.521,.905,grey],[.744,.898,slate],[.892,.773,grey],
    [.963,.694,green?0x346554:grey],[.995,.587,green?moss:grey]
  ]:[[0,.983,foot],[.459,1,slate],[.844,.714,grey],[.991,.472,green?moss:grey]];
  const phase=r(0,TAU),lean=r(-.197,.174);
  const pts=Array.from({length:n},(_,i)=>{
    const a=(i+r(-.204,.204))*TAU/n+phase;
    return [cos(a)*r(.837,1.142),sin(a)*r(.863,1.12),r(.886,1.047),r(-1,1)];
  });
  let last;
  for(let j=0;j<rows.length;j++){
    const [f,w,c]=rows[j];
    const ring=pts.map(([u,v,t,skew],i)=>{
      const belt=min(f,1-f);
      const q=w+r(-.075,.091)*belt*2;
      // Erode a recess behind the curtain. Even at the foot the cliff
      // stays upstream of the falling sheet and clears its pool.
      const depth=lip===null
        ? z+rz*(v*q+(tall?.086:.217)*(1-f)+skew*belt*.097)
        : lip+rz*(v*(.745+.15*(1-f))-.8)+1.569*(1-f);
      return [x+rx*(u*q+lean*(1-f)+skew*belt*.136),
              y+h*(f+belt*(skew*.11+r(-.067,.067))-.015*abs(skew)*f),
              depth];
    });
    if(last)for(let i=0;i<n;i++){
      const k=(i+1)%n;
      const a=last[k],d=last[i],e=ring[i],f=ring[k];
      const tone=pts[i][2];
      const base=tint(rows[j-1][2],tone);
      const upper=tint(c,tone);
      b.quad(a,d,e,f,base,.054,face(a,d,e),upper);
    }
    last=ring;
  }
  for(let i=0;i<n;i++)b.tri(last[(i+1)%n],last[i],[x,y+h,z],tint(rows[rows.length-1][2],r(.912,1.067)),.049);
}
function grove(b,r,x,y,z,w,trees){
  for(let i=0;i<trees;i++){
    const d=(i?1:-1)*r(.12,.68)*w;
    tree(b,r,x+d,y-.41,z+r(-.376,.377)*w,r(2.61,5.46)*(i?.859:1.126),1);
  }
  for(let i=0;i<4;i++){
    const size=r(.185,.46)*w;
    bush(b,r,x+r(-.725,.725)*w,y+r(-.35,.08),z+r(-.478,.731)*w,size,i%2?0x639835:0x367854);
  }
}
function ivy(b,r,x,y,z,w){
  const green=blend(0x257054,0x91b944,r(.26,.778));
  for(let i=0;i<6;i++){
    const u=x+w*r(-1,1),v=z+r(-.287,.347),h=r(.713,3.716);
    const ax=r(-.357,.493),az=r(.04,.497);
    b.beam([u,y,v],[u+ax,y-h,v+az],.033,0x365b32,0,4,.011);
    for(let j=0;j<7;j++){
      const f=j/7,s=(j%2===1?-1:1),l=(1.-f*.723)*.33;
      const X=u+f*ax,Y=y-f*h,Z=v+f*az;
      b.tri([X,Y,Z],[X+s*l,Y-.167,Z+.174],[X+s*l*.51,Y-.481,Z+.069],
        tint(green,r(.69,1.229)),.231,[s*.467,.367,.812]);
    }
  }
}

// Thin ledges sit against the face where moisture collects. The shelf is
// tapered back into the rock so the horizontal feeder is hidden by its banks.
function shelf(b,r,x,y,z,w,h){
  const slate=blend(0x496377,0x547673,r(.11,.869));
  const veg=blend(0x49834c,0x87aa37,r());
  const rock=tint(slate,1.239);
  const out=x<0?-1:1;
  // Join the face both laterally and below its overhang.
  b.push(x,y,z,r(-.1,.12),0,r(-.231,.176));
  const rows=[[-1,-.973,.857,slate],[-.433,-.273,1.418,rock],
              [-.123,0,1.471,slate],[-.054,-.043,1.42,0x3a774e],[0,-.113,1.383,veg]];
  let last;
  const offsets=[.02,-.127,.147,.019,-.041,.156,-.057,.246];
  for(const [e,d,q,col] of rows){
    const ring=offsets.map((delta,i)=>{
      const a=i*TAU/8;
      const l=sin(a);
      return [out*w*(.585+.721*abs(e))+w*(l+(l*out<0?-.231*l:0))*q,
        h*(e+delta*.242),w*(d+cos(a)*(.988+delta)+delta*e)];
    });
    if(last)for(let i=0;i<8;i++){
      const j=(i+1)%8;
      b.quad(last[i],last[j],ring[j],ring[i],last.col,.086,face(last[i],last[j],ring[j]),col);
    }
    ring.col=col;last=ring;
  }
  for(let i=0;i<8;i++)b.tri(last[i],last[(i+1)%8],[out*w*.557,.072,-.11],veg,.073);
  for(let i=0;i<4;i++){
    const s=w*r(.139,.389);
    b.oval(out*r(.07,1.317)*w,0,r(-.05,.519)*w,s,.856*s,s*.87,i===2?0x3f8b61:veg,7,4,.119,.431);
  }
  ivy(b,r,out*w*.532,-.08,w*.977,w*.842);
  for(let i=0;i<14;i++){
    const x=out*r(-.291,1.338)*w,y=r(.083,.223)*w,z=r(.421,.811)*w;
    b.tri([x-.233,0,z],[x+.221,0,z],[x+r(-.41,.53),y+.194,z+.081],i%2===0?0xacc543:0x5cac44,.141,[0,.862,.51]);
    if(i%3===0)b.oval(x,y+.086,z+.062,.102,.118,.11,i%2?0xffca34:0xff8676,5,3,.67);
  }
  b.pop();
}
function banks(b,seed,id,H,W,side){
  const r=random(seed);
  for(let sign of [-1,1]){
    const close=sign===side;
    const d=sign*(W*.47+.494);
    shelf(b,r,d,H+r(.293,1.26),-.718,r(1.526,2.212),r(4.469,6.297));
    const high=r(.715,.849)*H;
    shelf(b,r,d*r(1.269,1.606),high,close?.131:1.377,r(1.824,2.918),r(5.178,7.24));
    if(id!==2&&!(id===1&&sign===-1)&&id!==3){
      const level=r(.242,.523)*H;
      shelf(b,r,d*1.321,level,close?1.399:2.111,r(1.564,2.458),r(3.158,6.013));
    }
    for(let j=0;j<4;j++){
      const x=sign*(W*.611+j*1.689),y=r(.352,1.176);
      const z=(id===2?9.73:7.137)-j*r(.052,.857);
      ledge(b,r,x,z,-.618,y+.657,r(.969,1.944),r(1.133,1.961),j>0);
      if(j>0)bush(b,r,x,y,z,r(.444,1.197),j===1?0x559550:0x78a83c);
    }
  }
  if(id===1)shelf(b,r,-3.118,H*.659+.547,.891,1.135,3.71);
}

// Horizontal directions are chosen relative to the local track tangent.
// Keep the grotto open on the approach and bury its rear in the hillside.
export function* gorge(b,start,side,water){
  const id=(start/BLOCK%50+50)%50-24;
  const spec=reaches[id];
  const s=start+(spec.station%48),r=random(start*971+371);
  const H=spec.top+r(-.75,.84),W=spec.span;
  const angle=spec.angle-Math.atan(slope(s))*side;
  const x=X(s)+spec.offset*stretch(s)*side;
  b.push(x,0,-s,side*(angle-PI*.5));
  // The breached ridge is wider at the foot and broken into smaller
  // outcrops toward the river. Moss and shrubs trace the rock shelves.
  ledge(b,r,0,-9.78,-2,H+1.73,W*1.549,11.41,false,0);
  ledge(b,r,side*2,-15.4,-2,H+5.6,W*1.77,10.267);
  grove(b,r,1,H+3.6,-12.8,4.887,3);
  for(let sign of [-1,1]){
    const w=sign*side;
    const high=H+r(1.11,5.86);
    const off=sign*W*.897,reach=w>0?-5.561:-4.168;
    ledge(b,r,off,reach,-2.7,high+2.7,5.899,7.652);
    grove(b,r,off,high,reach+.624,3.66,3);
    const back=H*r(.671,.881);
    ledge(b,r,off*1.67,-8.75,-2,back+2,8.48,8.911);
    grove(b,r,off*1.67,back,-8.31,3.723,2);
    yield;
    // The near shoulder is low enough to see the side of the arc.
    const h=H*r(.393,.693)*(w>0?.783:1.);
    const dx=sign*W*r(.798,.926),dz=w>0?-.392:.815;
    ledge(b,r,dx,dz,-1.9,h+1.9,4.879,4.813);
    grove(b,r,dx,h,dz+.597,2.97,2);
    ivy(b,r,dx,h-.524,dz+3.476,1.279);
    for(let i=0;i<6;i++){
      const v=sign*(W*.672+i*1.423+r(-.466,.614));
      const y=r(1.439,5.883)*(i===2||i===4?1.51:.747);
      const z=r(1.694,3.179)-i*(w===1?.42:.613);
      ledge(b,r,v,z,-1.6,1.6+y,r(2.173,4.313),r(2.13,4.49),i!==0);
      if(i%2===1)grove(b,r,v,y,z,1.733,i===1?0:1);
    }
    for(let i=0;i<12;i++){
      const size=r(.329,1.647);
      ledge(b,r,sign*r(W*.514,W*.915),r(5.58,8.91),-.84,.83+size*r(.275,1.),size*1.31,size,false);
    }
    yield;
  }
  banks(b,start+9135,id,H,W,side);
  if(id===0||id===2||id===3)dam(b,H,W,id);
  yield;
  const m=b.m;
  // The bounds of each jet are defined at the lip. Independent throw,
  // width, sideways drift and aeration break up the silhouette in flight.
  function spill(x,y,z,width,level,run,bias,feed=5){
    const h=y-level;
    water.pour(m,x,y,z,width,h+.24,run,bias,feed);
    if(width<1.33)return;
    for(let a of [-1,1]){
      water.pour(m,x+a*.49*width,y-.016,z+r(-.17,.141),
        r(.18,.418),h+.25,run*r(.756,.913),bias+a*r(.236,.627),feed*.68);
    }
  }
  if(id===0){
    // A pair of exposed fans above the snow line.
    spill(-1.77,H,0,4.91,0,8.882,-.976);
    spill(2.38,H-.094,.037,2.96,0,7.109,.43);
    spill(4.165,H-.227,.24,.437,0,6.294,1.179);
    water.sprayPool(m,-.646,0,8.218,10.7,1.14);
  }else if(id===1){
    // A long drop through a notch and a thinner stream off a side shelf.
    spill(.31,H,.103,6.891,0,9.687,-.492);
    spill(4.253,H-.056,-.319,2.573,0,8.243,.448);
    spill(5.47,H-.159,-.14,.287,0,7.639,.91);
    water.sprayPool(m,.52,0,9.128,10.119,1.226);
    yield;
    const mid=H*.659;
    ledge(b,r,-5.427,-2.27,-1,mid+.81,3.826,6.821,true,2.11);
    grove(b,r,-6.723,mid,-.02,1.454,0);
    spill(-4.459,mid,2.023,2.114,0,5.03,-.627);
    spill(-5.881,mid-.067,1.924,.534,0,3.94,-.176);
    water.sprayPool(m,-5.037,0,7.053,3.023,.863);
  }else if(id===2){
    // A hanging plunge pool spills round a mossy boulder in two stages.
    const level=H*.396;
    ledge(b,r,0,.528,-1.6,level+1.389,8.98,7.34,false,6.473);
    for(let a of [-1,1]){
      ledge(b,r,a*5.927,2.471,-.971,level+1.671,3.501,4.351);
      grove(b,r,a*5.776,level+.712,3.741,2.09,1);
      ivy(b,r,a*5.59,level+.39,6.032,.941);
    }
    spill(-.784,H,.137,5.03,level,4.57,.886);
    spill(2.827,H-.146,-.377,1.496,level,4.891,-.12);
    water.sprayPool(m,.25,level,4.378,7.87,.826,false);
    yield;
    ledge(b,r,.607,6.55,level-3.38,4.451,1.258,1.613);
    bush(b,r,.591,level+.918,6.485,.678,0x74af37);
    spill(-1.848,level,6.236,4.023,0,5.538,-1.137,4.453);
    spill(2.18,level-.056,6.387,2.638,0,4.186,.933,4.61);
    spill(3.811,level-.1,6.094,.44,0,3.399,1.234,4.181);
    water.sprayPool(m,-.49,0,11.291,10.22,1.157);
  }else{
    // Lower, spreading spillway on the bend toward the lantern valley.
    spill(1.531,H,.129,5.907,0,8.96,1.487);
    spill(-2.724,H-.08,-.015,2.261,0,7.178,-.575);
    spill(-4.634,H-.146,-.32,.762,0,5.978,-1.325);
    water.sprayPool(m,.104,0,8.186,10.478,1.083);
  }
  b.pop();
  yield;
}
