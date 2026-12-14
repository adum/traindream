import {Batch,PI,TAU,cos,sin,min} from './shapes';
import {frame,X,stretch} from './line';
import {ink,rubber,iron,steel,lip,blue,gold,fire,bone,red,wine,M,cable,ring,disc,bolt,
        stripes} from './metal';
import {mast,dish} from './city';

const pulse=0xff4124,plasma=0xff9e21,amethyst=0x9c60ff;

// The outer bearings and the two rows of lit teeth turn independently.
// Rings are closed tubes so a low camera sees the interior of the gate.
function tube(b,r,z,w,depth,col,k=2,n=64,a=0,u=TAU){
  const pt=(i,d,t)=>{
    const v=a+(u-a)*i/n;
    return [d*cos(v),d*sin(v),z+t];
  };
  for(let i=0;i<n;i++){
    const j=i+1,t=depth/2;
    b.quad(pt(i,r,t),pt(i,r-w,t),pt(j,r-w,t),pt(j,r,t),col,k,[0,0,1]);
    b.quad(pt(i,r,t),pt(i,r,-t),pt(j,r,-t),pt(j,r,t),col,k);
    b.quad(pt(i,r-w,-t),pt(i,r-w,t),pt(j,r-w,t),pt(j,r-w,-t),col,k);
  }
}
function bearing(mat,r,n,inner=false){
  const b=new Batch();
  tube(b,r,0,r*.075,r*.089,rubber);
  tube(b,r*.941,0,r*.021,r*.094,inner?pulse:gold,11);
  ring(b,0,0,r*.051,r*.995,r*.012,lip,1,64);
  for(let j=0;j<n;j++){
    const a=j*TAU/n;
    b.push(0,0,0,0,0,a);
    if(j%4===0){
      b.box(0,r*.942,0,r*.154,r*.163,r*.143,iron,2);
      b.box(0,r*.936,r*.082,r*.128,r*.141,r*.024,ink);
      for(let i=-1;i<=1;i++)b.box(i*r*.033,r*.939,r*.098,r*.018,r*.089,r*.011,inner?red:bone,11);
      b.box(0,r*.863,0,r*.109,r*.032,r*.154,inner?red:gold,11);
    }else{
      b.box(0,r*.968,r*.046,r*.069,r*.062,r*.028,j%2?steel:iron);
      b.box(0,r*.944,r*.067,r*.04,r*.023,r*.024,j%2?pulse:amethyst,11);
      if(inner)b.tri([-.161,r*.921,0],[0,r*.827,0],[.161,r*.921,0],gold,11,[0,0,1]);
    }
    b.pop();
  }
  const m=b.mesh(mat);m.layers.set(2);return m;
}
function arch(group,mat,start,moves){
  const s=start+18,f=frame(s);
  const b=new Batch();
  tube(b,14.38,0,1.246,2.147,iron);
  tube(b,14.054,0,.723,2.244,ink);
  tube(b,15.793,-.689,.196,.893,gold,11);
  tube(b,18.211,-1.012,.123,.211,fire,11,96);
  for(let j=0;j<12;j++){
    b.push(0,0,0,0,0,j*PI/6);
    const big=j%3===0,h=big?4.91:2.996,y=big?14.674:14.341,c=big?plasma:amethyst;
    b.box(0,y,0,2.917,h,3.071,rubber);
    b.box(0,y,1.481,2.412,h-.36,.618,steel,2);
    b.box(0,y,1.861,2.168,h-.769,.306,ink);
    if(big){
      b.box(0,16.296,-1.419,1.736,5.263,1.819,wine,2);
      b.box(0,18.161,-.781,1.831,.307,1.413,pulse,11);
      stripes(b,0,13.134,2.041,1.681,.384,5,gold,11);
      stripes(b,0,16.184,2.041,1.681,.384,5,gold,11);
    }
    disc(b,0,y,2.112,1.046,.351,iron,2,10);
    disc(b,0,y,2.358,.926,.194,ink,1,10);
    disc(b,0,y,2.489,.723,.165,c,11,10);
    disc(b,0,y,2.613,.457,.089,bone,11,10);
    for(let sign of [-1,1]){
      b.box(1.351*sign,y,1.723,.178,h*.72,.231,c,11);
      b.box(sign*2.677,13.448,1.186,1.613,.16,.097,fire,11);
      b.beam([sign*1.631,13.434,-.543],[sign*3.127,15.442,-.536],.217,rubber,0,5);
    }
    b.pop();
  }
  for(let side of [-1,1]){
    b.box(17.836*side,-11.99,-.68,2.824,23.08,3.826,rubber);
    b.box(17.836*side,-12.14,1.378,1.841,22.914,.629,iron);
    b.box(17.836*side,-11.99,1.761,.207,21.841,.159,gold,11);
    cable(b,[17.733*side,-3.991,0],[12.834*side,-19.819,0],[0,-16.641,0],.361,ink);
    for(let k=0;k<6;k++)b.box(17.836*side,-2.7*k-2.16,-.37,3.17,.621,4.592,steel);
  }
  const shell=b.mesh(mat);shell.layers.set(2);shell.position.set(f.x,f.y+5.87,start-s);shell.rotation.y=-f.t;
  group.add(shell);
  const inner=bearing(mat,12.577,32,true),outer=bearing(mat,17.516,40);
  inner.position.z=-.044;outer.position.z=-1.244;shell.add(inner,outer);
  moves.push(t=>{inner.rotation.z=.157*t;outer.rotation.z=-.101*t});
}

function antenna(b,r,x,z,h,w,c){
  b.push(x,0,z);
  b.cyl(0,h*.266,0,w*.68,h*.549,rubber,8,0,w*.441,1,true);
  b.cyl(0,h*.547,0,w*.484,h*.061,steel,8,2,undefined,1,true);
  b.box(0,h*.684,0,w*.511,h*.393,w*.481,iron);
  b.box(0,h*.681,w*.244,w*.11,h*.346,w*.071,c,11);
  for(let j=0;j<5;j++){
    const v=h*(.014*j+.313);
    b.cyl(0,v,0,w*.588,h*.007,j%2?ink:c,8,j%2?0:11);
  }
  mast(b,0,h*.881,0,r(.148,.371)*h,red);b.pop();
}
function habitat(b,r,w,c){
  const n=10;
  b.lathe(0,0,0,[[0,w*.689],[w*.739,w*.566],[w*.751,w*.706],[w*.94,w*.687]],iron,n,20,1,true);
  b.cyl(0,w*.934,0,w*.706,w*.116,ink,10,2);
  b.cyl(0,w*.951,0,w*.717,w*.026,c,10,11);
  b.cyl(0,w*1.052,0,w*.49,w*.168,rubber,10,2);
  b.oval(0,w*1.147,0,w*.326,w*.209,w*.327,blue,12,5,2);
  for(let j=0;j<n;j++){
    const tall=j%3===0&&j!==0;
    b.push(0,0,0,j*TAU/n);
    const h=tall?r(1.19,1.872)*w:w*r(.219,.736);
    b.box(0,h*.5,w*.627,w*.289,h,w*.324,tall?iron:blue,21);
    b.box(0,h,w*.623,w*.328,.426,w*.351,ink);
    b.box(0,h-.381,w*.623,w*.331,.263,w*.346,tall?red:c,11);
    if(tall){
      mast(b,0,h,w*.628,h*.371,c);
      b.box(0,h*.658,w*.798,w*.086,h*.589,w*.036,ink);
      b.box(0,h*.628,w*.827,w*.026,h*.52,w*.027,c,11);
    }else if(j===2||j===7){
      dish(b,0,h+.257,w*.653,w*.221,1.148,amethyst);
    }else if(!j){
      disc(b,0,.417*w,w*.809,w*.243,.563,rubber,2,12);
      ring(b,0,.417*w,w*.846,w*.189,w*.028,c,11,20);
      bolt(b,0,.417*w,w*.856,w*.172,w*.243,bone);
    }
    b.pop();
  }
  antenna(b,r,0,-w*.312,w*2.23,w*.346,gold);
}

function platform(b,r,x,y,z,w,town,water,group,mat,start,moves,glow){
  const yaw=r(-.471,.476),c=town?plasma:amethyst;
  b.push(x,y,z,yaw);
  const ribs=[[-.899,.198,ink],[-.659,.341,iron],[-.362,.716,steel],[-.217,.81,rubber],[-.136,1,iron],[-.039,1,iron],[0,.972,steel],[0,0,iron]];
  b.lathe(0,0,0,ribs.map(([h,d,c])=>[h*w,d*w,c]),iron,12,0,1,true);
  for(let j=0;j<12;j++){
    b.push(0,0,0,j*PI/6);
    const h=w*r(.234,.534);
    b.box(0,-h*.5,w*.721,w*.207,h,w*.223,iron,2);
    b.box(0,-h,w*.733,w*.206,.221,w*.201,c,11);
    b.box(0,-h*.566,w*.848,w*.123,h*.627,w*.103,ink);
    b.box(0,-h*.59,w*.904,w*.039,h*.458,.059,c,11);
    b.box(0,-w*.092,w*.978,w*.451,w*.04,.341,j%3?c:bone,11);
    b.beam([0,-.073*w,.947*w],[0,-.049*w,.46*w],.142,rubber);
    b.pop();
  }
  b.cyl(0,-w*.829,0,w*.366,w*.221,rubber,12,2);
  b.cyl(0,-w*.914,0,w*.384,w*.049,c,12,11);
  b.cyl(0,-w*.996,0,w*.273,w*.129,ink,12,2);
  b.cyl(0,-w*1.07,0,w*.246,w*.046,bone,12,11);
  glow(x,y-w*1.082,z,w*.985,c,.918);
  if(town){
    habitat(b,r,w,c);
    // Hot coolant is carried off by the slipstream beneath the rim.
    const d=y+2.46,lip=w*1.011;
    water.pour(b.m,-w*.017,-w*.083,lip,w*.152,d,w*.318,-w*.063,w*.183);
    water.pour(b.m,w*.083,-w*.139,lip+.064,w*.052,d,w*.256,w*.023,w*.217);
    water.pour(b.m,-w*.124,-w*.131,lip,w*.032,d,w*.217,-w*.062,w*.245);
  }else{
    antenna(b,r,0,0,w*1.71,w*.811,c);
    dish(b,w*.461,.031,w*.42,w*.407,-.682,gold);
  }
  b.pop();
  const hoop=bearing(mat,w*1.267,24);
  hoop.position.set(x,y-w*.276,start+z);
  hoop.rotation.order='YXZ';hoop.rotation.x=M-.059;hoop.rotation.y=yaw;
  group.add(hoop);
  moves.push(t=>{hoop.rotation.z=(town?-.174:.34)*t});
}

function relay(b,r,x,y,z,w){
  b.push(x,y,z,r(-.482,.486),r(-.234,.29),r(-.297,.241));
  b.lathe(0,0,0,[[-w*1.137,.019,ink],[-w*.219,w*.494,iron],[0,.481*w,rubber],[w*.102,w*.492,steel],[1.341*w,w*.157,blue],[1.816*w,.036,iron]],iron,6,.141,1,true);
  b.cyl(0,w*.013,0,w*.534,w*.063,amethyst,6,11);
  b.cyl(0,w*1.013,0,.296*w,.042*w,gold,6,11);
  for(let j=0;j<3;j++){
    b.push(0,0,0,j*TAU/3);
    b.box(0,0,.481*w,.152*w,w*r(.476,1.272),w*.163,rubber);
    b.box(0,.213*w,.575*w,.045*w,.17*w,.073*w,gold,11);
    b.pop();
  }
  b.pop();
}

function billow(b,r,x,y,z,w){
  b.oval(x,y,z,w,w*.34,w*.77,0x97569e,11,6,27);
  for(let j=0;j<7;j++){
    const a=TAU*j/7,d=r(.223,.536)*w;
    b.oval(x+w*.694*cos(a),y+w*r(-.118,.208),z+w*.524*sin(a),d*1.227,d*.756,d,0xea6d85,9,5,27);
  }
}
export function* citadel(b,start,id,r,group,mat,moves,water,glow){
  if(id<40||id>45)return;
  if(id===43)arch(group,mat,start,moves);
  for(let side of [-1,1]){
    const town=side===(id%2?1:-1);
    const s=start+r(8,36);
    const w=town?r(10.71,13.413):r(5.16,7.698);
    const y=town?r(12.6,17.31):r(11.67,22.78);
    const x=X(s)+side*(town?r(34,44):r(24.8,31.8))*stretch(s);
    platform(b,r,x,y,-s,w,town,water,group,mat,start,moves,glow);
    yield;
    for(let k=0;k<3;k++){
      const u=s+15*k,dist=r(61,124);
      relay(b,r,X(u)+dist*side,r(13.63,44.29),-u,r(3.629,8.77));
    }
    yield;
    for(let j=0;j<7;j++){
      const m=start+7*j;
      const reach=r(17,87),y0=r(-5.511,1.554);
      const size=min(r(9,22.189),(reach/stretch(m)-5.456)*.611);
      billow(b,r,X(m)+reach*side,y0,-m,size);
    }
    yield;
  }
}
