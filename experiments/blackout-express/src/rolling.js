import * as T from 'three';
import {Batch,PI,TAU,sin,atan2} from './shapes';
import {advance,frame} from './line';
import {equip} from './life';
import {passengers} from './windows';
import {ink,rubber,iron,steel,lip,bone,ivory,gold,red,fire,wine,darkRed,ice,sea,blue,M,
        plate,prism,bevel,disc,ring,stripes,serial,bolt,chips,cable} from './metal';

function window(b,x,y,z,w,h){
  // Stepped rubber gasket and a cold tube inside each deep metal reveal.
  bevel(b,x,y,z,w+.145,h+.15,.131,ink,.69);
  bevel(b,x,y,z+.009,w+.079,h+.071,.104,steel,2.12);
  bevel(b,x,y,z+.019,w+.006,h+.009,.083,rubber);
  b.box(x,y-h/2-.017,z+.063,w+.142,.112,.157,ink);
  b.box(x,y-h/2+.023,z+.089,w+.073,.036,.146,lip,.83);
  b.box(x,y+h/2-.042,z+.053,w-.083,.042,.069,ice,11);
}
function roof(b,length,paint){
  const l=length*.5;
  const profile=[[-1.724,3.541],[-1.724,3.764],[-1.228,4.113],[-.966,4.217],
    [.965,4.217],[1.228,4.113],[1.724,3.764],[1.724,3.541]];
  const points=profile.slice().reverse();
  prism(b,points,l,length,paint,2.06,iron);
  for(let i=0;i<profile.length-1;i++){
    const [x,y]=profile[i],[u,v]=profile[i+1],col=i===0||i===6?wine:i===3?iron:paint;
    const dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
    b.push(x+dx*.5,y+dy*.5,0,0,0,atan2(dy,dx));
    b.box(0,.011,0,len,.046,length-.097,col,2.183);
    if(length>6){
      for(let dz of [-2.977,-.92,1.143,3.331])b.box(0,.053,dz,len+.035,.044,.054,ink);
      if(i===1||i===5){
        b.box(0,.043,0,.227,.044,6.968,rubber);
        b.box(0,.076,0,.086,.042,6.812,ice,11);
      }
    }
    b.pop();
  }
  for(let s of [-1,1]){
    b.box(s*1.691,3.539,0,.132,.117,length,ink);
    b.box(s*1.71,3.594,0,.109,.039,length-.117,fire,.8);
    b.box(s*.882,4.271,0,.091,.059,length-.16,steel,2.151);
  }
}

function wheels(b,z,r=.43){
  for(let s of [-1,1]){
    b.push(s*.9,r,z,0,0,-M*s);
    b.cyl(0,0,0,r,.2,ink,18);
    b.cyl(0,.11,0,r*.84,.082,steel,18,2.134);
    b.cyl(0,.152,0,r*.74,.047,darkRed,18);
    b.cyl(0,.189,0,r*.46,.091,iron,12);
    b.cyl(0,.235,0,r*.223,.124,fire,8,.67);
    b.pop();
  }
}
function undercar(b,len){
  b.box(0,.94,0,3.051,.231,len,rubber);
  b.box(0,.587,0,1.886,.538,len-.321,ink);
  for(const s of [-1,1]){
    const center=s*(len*.5-1.48);
    for(const u of [-1,1]){
      wheels(b,center+u*.76);
      b.box(u*1.246,.573,center,.212,.402,2.38,iron);
      b.box(u*1.372,.584,center,.083,.071,2.218,steel,2);
      for(let dz of [-.76,.76]){
        b.box(u*1.388,.464,center+dz,.164,.32,.36,ink);
        b.box(u*1.471,.514,center+dz,.027,.064,.217,lip);
      }
    }
    b.box(0,.74,s*(len*.5+.24),.28,.25,.62,ink);
    b.box(0,.73,s*(len*.5+.563),.41,.34,.23,rubber);
    b.box(s*1.514,.936,0,.135,.167,len,ink);
    b.box(s*1.595,.975,0,.083,.064,len-.17,ice,11);
    b.box(s*1.627,.734,0,.126,.166,2.147,iron);
    for(let i=-3;i<=3;i++)b.box(s*1.705,.751,i*.27,.062,.186,.11,steel);
  }
}

function rearPanel(b){
  const z=4.105;
  b.push(0,0,z);
  // A raised red shell around the three occupied windows.
  const nose=[[-1.273,.938],[1.273,.938],[1.697,1.341],[1.697,2.021],
    [1.492,2.229],[-1.492,2.229],[-1.697,2.021],[-1.697,1.341]];
  prism(b,nose,.159,.323,red,2.05,wine);
  plate(b,[[-1.693,1.364],[1.693,1.364],[1.263,.973],[-1.263,.973]],.176,wine);
  bevel(b,0,1.661,.18,3.384,.657,.126,ink,.73);
  bevel(b,0,1.651,.195,3.314,.438,.102,darkRed,.55);
  bevel(b,0,1.649,.203,2.954,.31,.061,ink);
  b.box(0,2.11,.174,3.184,.039,.038,fire,1);
  b.box(0,2.182,.136,2.918,.041,.07,ink);
  for(let side of [-1,1]){
    window(b,side*1.041,2.84,.015,.727,1.071);
    b.box(side*1.537,2.856,.039,.157,1.317,.167,wine,2);
    b.box(side*1.566,2.816,.135,.055,.986,.061,red,2);
    b.box(side*1.427,2.713,.126,.062,.569,.086,rubber);
    for(let h of [2.39,3.27])disc(b,side*1.548,h,.149,.048,.052,lip,.67,6);
    b.box(side*1.651,2.744,.052,.056,1.067,.139,ink);
    for(let h of [2.258,3.298])b.box(side*1.624,h,.108,.222,.122,.191,steel,2.06);
    b.box(side*1.647,2.767,.131,.047,.858,.078,gold,.82);
  }
  window(b,0,2.838,.014,1.171,1.108);
  bevel(b,0,2.846,.052,1.153,1.064,.074,0x14516b,.73);
  b.box(0,2.268,.14,1.334,.072,.254,ink);
  b.box(0,2.294,.232,1.325,.041,.086,steel,2.22);
  for(let s of [-1,1]){
    // Raised lens housings, inset bars, edge lights and enamel inlays.
    const x=s*1.236;
    bevel(b,x,1.679,.221,.717,.521,.109,steel,2);
    bevel(b,x,1.679,.231,.66,.47,.097,ink);
    disc(b,x,1.672,.27,.274,.12,ink,.14,10);
    disc(b,x,1.672,.332,.223,.034,red,.845,16);
    disc(b,x,1.672,.36,.18,.039,0xff351c,11,16);
    disc(b,x,1.672,.385,.126,.026,0xffeed7,11,18);
    b.box(x,1.672,.407,.406,.05,.036,0xffeba4,11);
    for(let j=0;j<3;j++){
      const h=1.829-j*.146,l=.962-j*.138;
      plate(b,[[s*.259,h-.127],[s*(l-.089),h-.053],[s*l,h+.054],[s*.273,h-.033]],.227,bone,.907);
    }
    b.box(s*.867,1.196,.192,.77,.104,.068,ink);
    stripes(b,s*.867,1.194,.231,.747,.091,5,gold,1,-s);
    disc(b,s*1.474,2.065,.195,.051,.057,rubber,.52,8);
    disc(b,s*.546,2.061,.195,.032,.057,rubber,.52,8);
    chips(b,s*.931,2.056,.215,.984,.121,s*51,11);
    // Couplers, bumper toes and suspended hoses.
    b.push(.999*s,.814,.12,0,0,s*.114);
    b.box(0,0,0,1.116,.406,.542,ink);
    b.box(0,.059,.258,1.082,.281,.127,steel,2.17);
    b.box(0,-.017,.335,.876,.17,.089,iron);
    for(let j of [-1,1])disc(b,j*.38,.021,.389,.052,.039,lip,.52,6);
    b.pop();
    cable(b,[s*1.017,.769,.352],[s*.736,-.117,.687],[.258*s,.77,.517],.052,ink);
    cable(b,[s*.798,.712,.378],[s*.695,.083,.584],[.373*s,.94,.453],.031,steel,.244);
    b.box(1.357*s,.537,.176,.408,.221,.221,iron);
  }
  disc(b,0,1.651,.251,.501,.103,ink,.33,8);
  disc(b,0,1.651,.311,.414,.04,fire,.964,8);
  disc(b,0,1.651,.344,.362,.046,ink,.933,8);
  bolt(b,0,1.651,.379,.459,.702,ice,11);
  b.box(0,.794,.38,.508,.392,.642,ink);
  b.box(0,.815,.709,.572,.281,.132,steel,2.18);
  b.box(0,.792,.795,.411,.167,.072,ink);
  // The top brow and the cut stencil are large enough to read in motion.
  bevel(b,0,3.81,.124,3.31,.378,.093,ink);
  for(let s of [-1,1]){
    const f=(a,h)=>[s*a,h];
    plate(b,[f(.536,3.629),f(1.669,3.629),f(1.669,3.749),f(1.351,3.974),f(.78,3.974)],.147,wine);
    plate(b,[f(.649,3.72),f(1.597,3.72),f(1.418,3.873),f(.76,3.873)],.159,fire,.922);
    plate(b,[f(.782,3.724),f(1.587,3.724),f(1.494,3.79),f(.844,3.79)],.172,bone,.92);
    b.box(s*1.372,3.612,.132,.414,.051,.082,0xff4737,11);
  }
  bevel(b,0,3.854,.158,1.537,.538,.162,ink);
  bevel(b,0,3.854,.166,1.338,.454,.141,steel,2);
  bevel(b,0,3.854,.179,1.273,.389,.123,ink);
  serial(b,0,3.856,.191,.542,.305,ivory);
  for(let s of [-1,1])for(let i=0;i<2;i++)b.box(s*(.433+.072*i),3.869,.195,.041,.139,.017,ice,11);
  b.pop();
}
function carriage(index){
  const last=index===0;
  const paint=[red,blue,red][index],secondary=index===1?sea:wine;
  let b=new Batch();
  undercar(b,8.26);
  b.box(0,1.643,0,3.141,1.176,8.198,secondary);
  b.box(0,2.829,0,3.139,1.39,8.196,iron);
  b.box(0,3.475,0,3.294,.166,8.261,rubber);
  b.box(0,3.422,0,3.298,.041,8.279,red);
  for(let s of [-1,1]){
    b.push(s*1.58,0,0,s*M);
    b.box(0,2.126,.025,8.246,.136,.12,ink);
    b.box(0,2.164,.084,8.246,.036,.068,fire,.83);
    b.box(0,1.261,.079,8.237,.286,.09,ink);
    b.box(0,1.244,.127,7.982,.046,.081,bone,.932);
    for(let i=-3;i<=3;i++){
      let x=i*1.116;
      window(b,x,2.841,.006,.948,1.088);
      if(i<3){
        b.box(x+.558,2.846,.051,.119,1.256,.108,ink);
        b.box(x+.558,2.739,.119,.057,.896,.056,paint,2.1);
      }
      bevel(b,x,1.716,.062,1.079,.701,.061,ink);
      bevel(b,x,1.726,.076,1.016,.651,.061,paint,2.099);
      plate(b,[[x-.481,1.432],[x+.472,1.432],[x+.479,1.571],[x-.236,1.534]],.087,secondary);
      if(i===0){
        serial(b,x,1.772,.1,.761,.417);
      }else if(i===2||i===-2){
        bevel(b,x,1.739,.095,.877,.386,.053,ink);
        for(let j=0;j<4;j++)b.box(x,1.593+j*.088,.109,.777,.041,.023,j?steel:ice,j?.344:11);
      }else{
        const dx=index===2?.21:.467;
        plate(b,[[x-.49,1.532],[x+dx-.192,1.563],[x+dx,1.934],[x-.313,1.914]],.097,secondary);
        if(Math.abs(i)===3)stripes(b,x,1.722,.115,.788,.219,4,bone,.94);
        else bolt(b,x,1.72,.108,.367,.502,bone,1);
        chips(b,x,1.755,.123,.936,.49,i*103+12*index,14);
      }
      for(let h of [-1,1])b.box(x+h*.444,1.966,.102,.064,.063,.032,lip,.642);
    }
    for(let j of [-1,1]){
      b.box(j*3.989,2.788,.049,.211,1.439,.145,paint,2.12);
      b.box(j*4.033,2.295,.149,.088,2.459,.077,ink);
      b.box(j*4.02,2.297,.21,.064,1.943,.052,lip,2.13);
      b.box(j*3.938,1.727,.131,.194,.587,.164,rubber);
      b.box(j*3.938,1.724,.231,.091,.344,.091,ice,11);
    }
    b.pop();
    if(!last||s===-1){
      b.box(0,2.266,s*4.224,2,2.726,.267,ink);
      for(let i=0;i<4;i++)b.box(0,2.28,s*(4.15+.092*i),2.496,2.819,.063,iron);
    }
  }
  roof(b,8.39,paint);
  if(last)rearPanel(b);
  return b;
}

function headlamp(b){
  b.push(0,2.469,-4.674,PI);
  // Segmented, machined collar around a white-hot lamp.
  for(let [r,z,d,c,k] of [
    [1.26,.106,.33,rubber,2],[1.188,.273,.119,red,2],[1.104,.348,.108,iron,2],
    [1.02,.429,.127,ink,0],[.903,.486,.084,steel,2.248],[.832,.544,.121,rubber,2],
    [.684,.632,.083,sea,2],[.549,.689,.072,ink,0],[.487,.731,.049,fire,11],
    [.417,.763,.052,0xffba4e,11],[.338,.791,.046,ivory,11]
  ])disc(b,0,0,z,r,d,c,k,20);
  ring(b,0,0,.611,.809,.049,ice,11,40);
  for(let j=0;j<12;j++){
    const angle=TAU*j/12;
    b.push(0,0,0,0,0,angle);
    b.box(0,.669,.676,.094,.219,.039,ink);
    if(j%3===0){
      b.box(0,1.086,.346,.274,.337,.309,ink);
      b.box(0,1.079,.507,.226,.264,.034,steel,2.226);
      b.box(0,1.079,.529,.134,.041,.028,red,11);
    }else{
      b.box(0,1.069,.421,.101,.198,.081,lip,2.23);
      disc(b,0,1.093,.473,.052,.048,ink,2,6);
    }
    b.pop();
  }
  for(let side of [-1,1]){
    b.box(side*1.237,-.562,.162,.81,.616,.645,wine,2);
    b.box(side*1.261,-.557,.499,.711,.591,.164,rubber);
    for(let j=0;j<2;j++){
      const x=side*(1.137+j*.287);
      b.box(x,-.551,.596,.208,.413,.062,steel);
      b.box(x,-.553,.642,.182,.361,.071,ink);
      b.box(x,-.559,.687,.127,.289,.046,ice,11);
    }
    b.beam([1.36*side,-.151,.127],[1.36*side,.416,.084],.071,rubber);
    b.box(side*1.366,.441,.072,.244,.311,.265,ink);
    b.box(side*1.371,.447,.224,.181,.209,.048,red,11);
    b.box(side*1.527,-.051,-.872,.262,.844,2.062,iron);
    b.box(side*1.661,-.071,-.861,.033,.556,1.839,red,2);
    b.push(side*1.691,-.074,-.879,side*M);
    stripes(b,0,0,0,1.617,.378,6,ink,0,side);
    b.pop();
    cable(b,[1.351*side,-.21,.217],[2.211*side,.292,-.35],[1.243*side,.672,-3.339],.064,ink);
    cable(b,[1.361*side,-.25,.191],[1.971*side,.721,-.234],[1.217*side,.688,-2.981],.037,steel,2);
  }
  b.box(0,-1.071,.398,3.388,.348,.569,red,2.173);
  b.box(0,-.936,.473,3.337,.062,.431,bone,11);
  b.box(0,-1.257,.481,3.439,.119,.547,ink);
  for(let side of [-1,1]){
    b.box(side*1.45,-1.169,.62,.419,.447,.383,iron,2);
    b.box(side*1.459,-1.184,.821,.241,.129,.073,ice,11);
    stripes(b,side*.891,-1.098,.689,.639,.193,5,bone,1,-side);
  }
  bevel(b,0,-1.121,.769,1.081,.522,.098,lip,2);
  bevel(b,0,-1.121,.796,1.013,.449,.069,ink);
  serial(b,.016,-1.125,.811,.591,.302);
  b.push(0,-1.706,.547,0,.266);
  b.box(0,0,0,3.076,.826,.318,steel,2.06);
  for(let j=-5;j<=5;j++){
    b.box(j*.261,.012,.168,.157,.681,.066,ink);
    b.box(j*.261,.227,.21,.105,.082,.056,j%2?gold:fire,11);
  }
  b.box(0,-.367,.228,3.169,.187,.331,red,2);
  b.box(0,-.312,.394,3.179,.046,.086,iron);
  b.pop();
  b.pop();
}

function engine(){
  const b=new Batch();
  b.box(0,1.07,0,3.124,.399,9.93,wine);
  b.box(0,1.311,0,3.17,.126,10.08,ink);
  b.box(0,1.351,0,3.196,.072,10.08,ice,11);
  for(let z of [-4,-2.46,-.79,.88,2.78,4.08])wheels(b,z,(z<2&&z>-4)?.8:.49);
  b.push(0,0,3.18);
  b.box(0,2.482,0,3.173,2.476,3.47,red,2);
  b.box(0,2.98,0,3.217,1.346,3.51,iron);
  b.box(0,2.268,0,3.236,.093,3.52,rubber);
  for(let i=-1;i<=1;i++)window(b,i*.972,2.969,1.768,.774,.921);
  for(let s of [-1,1]){
    b.push(s*1.614,0,0,s*M);
    for(let j=-1;j<=1;j++)window(b,j*1.09,2.962,0,.78,1.02);
    stripes(b,0,1.858,.03,2.836,.344,9,ink);
    b.pop();
  }
  b.push(0,.136,0);roof(b,3.78,red);b.pop();b.pop();
  b.push(0,2.469,-1.564,0,M);
  b.cyl(0,0,0,1.123,6.23,iron,10,2.156,1.119,1,true);
  for(let i=-3;i<=3;i++){
    b.cyl(0,i*.942,0,1.212,.234,ink,10,2);
    b.cyl(0,i*.942,0,1.239,.095,i===-3?red:ice,10,i===-3?2:11);
  }
  b.pop();
  for(let s of [-1,1]){
    b.box(s*1.116,2.459,-1.518,.329,1.268,6.173,wine,2);
    b.box(s*1.219,2.735,-1.397,.313,.56,6.176,red,2.089);
    for(let j=0;j<6;j++)b.box(s*1.356,2.182,.843-.963*j,.216,.326,.726,rubber);
    b.beam([s*.97,3.269,-4.372],[s*.97,3.269,1.447],.122,steel,2);
    b.beam([s*1.367,3.041,-4.366],[s*1.367,3.041,1.451],.091,bone,.9);
    b.box(s*1.661,1.597,-1.434,.14,.292,6.308,iron);
    b.box(s*1.723,1.636,-1.434,.07,.076,6.124,red,11);
    // Sloped ram below the light at the very front of the locomotive.
    b.push(0,1.29,-4.714,0,.395);
    b.box(s*.78,-.307,0,1.569,1.178,.355,iron);
    b.box(s*.78,-.196,-.181,1.562,.291,.05,fire);
    b.pop();
  }
  b.box(0,3.598,-.612,1.578,.374,3.71,ink);
  for(let j=0;j<6;j++)b.box(0,3.851,.862-j*.549,1.632,.182,.323,steel,2);
  b.lathe(0,3.267,-3.63,[[0,.871],[.4,.771],[.541,.48],[1.113,.488],[1.33,.781],[1.626,.781],[1.626,0]],rubber,10,2.1,1,true);
  b.cyl(0,4.821,-3.63,.818,.116,red,10,.889);
  b.cyl(0,4.647,-3.63,.822,.113,ice,10,11);
  b.cyl(0,4.916,-3.63,.58,.071,ink,10);
  b.cyl(0,4.963,-3.63,.41,.033,0xff804b,10,11);
  headlamp(b);
  return b;
}

export function makeTrain(scene,material,glow){
  const cars=[carriage(0),carriage(1),carriage(2),engine()].map((b,i)=>{
    const car=b.mesh(material);car.layers.set(4);car.name=['Observation','Coach A','Coach B','Engine'][i];scene.add(car);return car;
  });
  const animate=equip(cars,material),cabins=passengers(cars,material),lamps=[];

  for(let s of [-1,1]){
    const lens=new T.Sprite(glow);
    lens.layers.set(3);
    lens.position.set(s*1.236,1.672,4.559);lens.scale.setScalar(1.08);
    cars[0].add(lens);lamps.push(lens);
  }
  const frontLight=new T.Sprite(glow);frontLight.layers.set(3);
  frontLight.position.set(0,2.469,-5.561);frontLight.scale.setScalar(3.186);
  cars[3].add(frontLight);
  function move(tail,sec,base,age,dark,camera,poseCamera){
    let s=tail;
    for(let i=0;i<4;i++){
      const c=cars[i],l=i===3?5.02:4.104,mid=advance(s,l),end=advance(mid,l);
      const a=frame(advance(mid,-l*.68)),b=frame(advance(mid,l*.68));
      const yaw=-atan2(b.x-a.x,b.s-a.s);
      c.position.set((a.x+b.x)*.5,(a.y+b.y)*.5+.014+sin(sec*9+i)*.009,base-(a.s+b.s)*.5);
      c.rotation.set(atan2(b.y-a.y,Math.hypot(b.s-a.s,b.x-a.x)),yaw,.008*sin(sec*3.1-i*1.5)-.146*(b.t-a.t),'YXZ');
      s=advance(end,.724);
    }
    poseCamera?.(s);
    animate(sec,age,tail);
    cabins.move(sec,age,tail,camera);
    for(let lamp of lamps)lamp.scale.setScalar(1.54+dark*.17+.107*sin(sec*4)+Math.exp(-age*2.18)*1.12);
    return s;
  }
  return {move,cars,cabins};
}
