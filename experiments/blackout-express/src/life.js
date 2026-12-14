import * as T from 'three';
import {courierWings} from './wings';
import {Batch,PI,TAU,cos,sin,abs,max,smooth} from './shapes';
import {ink,rubber,iron,steel,lip,bone,ivory,gold,red,fire,wine,ice,sea,blue,M,plate,prism,
        disc,ring,stripes,bolt,cable} from './metal';

function node(parent,x=0,y=0,z=0){
  const group=new T.Group();parent.add(group);
  group.position.set(x,y,z);return group;
}
function part(parent,b,mat,x=0,y=0,z=0,layer=4){
  let m=b.mesh(mat);m.layers.set(layer);parent.add(m);m.position.set(x,y,z);return m;
}

function conductor(car,mat){
  const root=node(car,0,2.377,4.235),head=node(root,0,.454,.105);
  root.scale.setScalar(1.233);
  let b=new Batch();
  const marmalade=0xff8624,strip=0x8f2923,white=0xffedce;
  b.oval(0,.14,.048,.351,.243,.192,iron,16,7,.31);
  // Flight jacket, crossed harness and a high red scarf.
  for(let s of [-1,1]){
    b.beam([s*.301,.256,.192],[s*.037,.029,.26],.036,ink,.42,7);
    b.beam([s*.242,.213,.235],[s*.14,.129,.271],.012,gold,.9,6);
    b.oval(s*.328,.021,.19,.127,.087,.121,ink,12,6,.68);
    if(s<0)for(let j=-1;j<=1;j++){
      b.oval(s*.339+j*.062,-.012,.269,.042,.058,.049,steel,8,4,.67);
      b.box(s*.339+j*.062,.017,.306,.032,.042,.026,bone,.79);
    }
  }
  b.oval(0,.217,.126,.357,.142,.185,wine,18,6,.49);
  b.oval(0,.253,.158,.362,.118,.175,red,18,6,.683);
  plate(b,[[-.296,.204],[-.021,.022],[.32,.227],[-.112,.217]],.325,fire,.686);
  plate(b,[[-.331,.217],[.157,.136],[.321,.211],[-.018,.243]],.339,red,.994);
  plate(b,[[-.21,.195],[-.041,.099],[.24,.193],[.057,.152]],.351,wine,.776);
  part(root,b,mat);
  b=new Batch();
  b.oval(0,0,0,.393,.312,.293,marmalade,24,12,.438);
  for(let s of [-1,1]){
    const a=[.372*s,.082,.091],d=[s*.081,.173,.155],p=[s*.398,.472,-.028];
    b.tri(a,d,p,ink,.586,[.36*s,.22,.88]);
    b.tri([s*.356,.134,.111],[s*.152,.211,.158],[s*.37,.39,.033],marmalade,.66,[0,0,1]);
    b.tri([s*.319,.155,.121],[s*.194,.225,.171],[s*.351,.337,.069],wine,.71,[0,0,1]);
    b.tri(p,[s*.293,.134,-.129],a,strip,.38,[s,0,0]);
    // Angular tufts frame the face even at the normal chase distance.
    for(let j=0;j<3;j++){
      const u=.07-.097*j;
      b.tri([s*.249,u-.107,.162],[s*.458,u+.047,.079],[s*.278,u+.076,.164],j===2?bone:marmalade,.544,[s*.58,0,1]);
      b.tri([s*.24,u+.023,.241],[s*.414,u+.058,.139],[s*.326,u-.019,.209],ink,.75,[s*.41,.18,.91]);
    }
    b.oval(s*.137,-.107,.182,.211,.147,.115,white,16,8,.469);
    b.oval(s*.071,-.082,.281,.096,.074,.068,white,12,6,.511);
    for(let j=0;j<2;j++)b.beam([s*.217,-.087-j*.04,.279],[s*.478,-.062-j*.134,.312],.008,ink,.4,4,.001);
    b.beam([0,-.108,.346],[s*.069,-.143,.341],.009,ink,.87,6);
    b.beam([s*.069,-.143,.341],[s*.101,-.119,.321],.009,ink,.8,5);
    b.push(s*.347,.024,-.013,0,0,-s*M);
    b.cyl(0,0,0,.167,.135,ink,10);
    b.cyl(0,.087,0,.126,.068,steel,10,2);
    b.cyl(0,.123,0,.079,.036,red,10,.922);
    b.pop();
  }
  b.beam([-.397,.189,.131],[-.438,.386,.045],.013,ink);
  b.oval(-.438,.399,.043,.027,.027,.027,red,7,5,11);
  plate(b,[[-.049,-.049],[.046,-.049],[0,-.097]],.356,ink,.75);
  // Monocle, cable, adjustable light and the brim of the courier cap.
  b.beam([-.307,.031,.228],[-.367,.114,.068],.039,ink,.62,7);
  disc(b,-.164,.027,.274,.151,.079,ink,.721,12);
  disc(b,-.164,.027,.323,.122,.032,steel,2.16,12);
  disc(b,-.164,.027,.344,.107,.026,ink,.72);
  disc(b,-.164,.027,.363,.084,.021,sea,.88);
  ring(b,-.164,.027,.382,.083,.026,ice,11,21);
  disc(b,-.164,.027,.389,.036,.012,ice,11,10);
  b.box(-.167,.026,.399,.242,.009,.012,ivory,11);
  b.beam([.214,.119,.251],[.151,-.06,.299],.012,wine,.742,5);
  plate(b,[[.05,.065],[.157,.043],[.281,.114],[.273,.141],[.074,.097]],.306,ink,.938);
  b.push(.004,.193,-.014,.071,0,-.158);
  b.cyl(0,.069,0,.27,.111,ink,20,.68,.274);
  b.cyl(0,.056,0,.279,.051,red,20,.829);
  b.oval(0,.018,.203,.328,.031,.228,ink,20,6,.58);
  b.oval(.021,.035,.196,.283,.019,.229,iron,20,6,.67);
  b.lathe(0,.092,0,[[0,.281],[.078,.336],[.123,.306],[.147,.117],[.143,0]],iron,20,.29);
  b.cyl(0,.169,0,.343,.021,steel,20,.74);
  disc(b,0,.124,.311,.103,.04,ink,.73,8);
  disc(b,0,.124,.338,.086,.033,red,.86,8);
  bolt(b,0,.125,.361,.096,.172,bone,1);b.pop();
  part(head,b,mat);
  b=new Batch();
  b.oval(.154,0,.269,.072,.079,.039,ink,12,6,.854);
  b.oval(.155,-.004,.298,.046,.056,.023,gold,12,6,.98);
  b.oval(.155,0,.317,.013,.047,.012,ink,8,4,.921);
  b.oval(.17,.016,.338,.016,.018,.013,ivory,8,4,11);
  const eyes=part(head,b,mat,0,.009,0);
  b=new Batch();
  b.oval(0,.066,0,.082,.149,.08,red,12,6,.547);
  b.cyl(0,.141,.013,.088,.049,steel,10,2.1);
  b.oval(0,.216,.014,.113,.113,.089,rubber,14,6,.51);
  for(let i=-1;i<2;i++){
    b.oval(i*.066,.291-.015*abs(i),.026,.042,.065,.058,iron,10,5,.48);
    b.oval(i*.062,.29-.014*abs(i),.076,.028,.035,.017,steel,8,4,.68);
  }
  disc(b,0,.207,.098,.056,.023,ice,11,6);
  const paw=part(root,b,mat,.327,.056,.306);
  const curl=[];let prev=root;
  for(let j=0;j<8;j++){
    const link=new Batch(),color=j===7?bone:j%2?ink:marmalade;
    link.oval(0,.064,0,j>5?.073:.06,.107,j>5?.079:.063,color,9,5,.46);
    prev=part(prev,link,mat,j===0?-.309:0,j===0?.023:.117,j===0?.12:0);
    curl.push(prev);
  }
  return (t,call)=>{
    const w=max(smooth(.02,.3,call)*(1-smooth(2.55,2.94,call)),smooth(.05,.44,cos(t*1.136+.69))*.92);
    curl.forEach((link,i)=>{
      link.rotation.z=i===0?2.402:-.153-.044*cos(t*4.81-.387*i)-.081*w;
      link.rotation.x=i===0?.462:.037*cos(t*3.34-.416*i);
    });
    root.position.z=4.247+.116*w;
    head.rotation.set(-.175+.082*sin(t*2.42),.264+.343*sin(.85*t)+.125*sin(1.982*t),.096*cos(t*2.14)+w*.182,'YXZ');
    head.position.y=.451+.021*cos(5.24*t)+.046*w;
    head.position.x=-.041*w+.029*sin(t*1.52);
    eyes.scale.y=max(.042,smooth(.041,.139,abs(((t+.46)%3.175)-1.587)));
    paw.rotation.z=-1.565+w*(1.281+.502*sin(t*10.83));
    paw.position.x=.125+.202*w;paw.position.y=.003+.069*w;
    paw.scale.setScalar(.739+.311*w);
  }
}

function glowDot(parent,texture,x,y,z,size,ink,power){
  const dot=new T.Sprite(new T.SpriteMaterial({map:texture,color:ink,opacity:power,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
  parent.add(dot);dot.position.set(x,y,z);dot.scale.setScalar(size);dot.layers.set(3);return dot;
}
export function makeHalo(){
  const c=document.createElement('canvas');c.width=c.height=128;
  const g=c.getContext('2d'),p=g.createRadialGradient(64,64,.5,64,64,64);
  for(let [v,a] of [[0,1],[.15,.713],[.4,.19],[.74,.051],[1,0]])p.addColorStop(v,'rgba(255,255,255,'+a+')');
  g.fillStyle=p;g.fillRect(0,0,128,128);return new T.CanvasTexture(c);
}

// A pair of interlocked stators surround a free spinning rotor.
// Three arcs travel with the commutator when the courier drones take off.
function dynamo(car,mat,tex){
  const root=node(car,0,4.233,.829);
  let b=new Batch();
  b.box(0,.054,0,2.01,.17,1.688,rubber);
  b.box(0,.162,0,1.933,.129,1.42,steel,2);
  const center=1.019;
  for(let s of [-1,1]){
    b.push(s*.87,.244,0);
    b.box(0,.113,0,.342,.457,1.531,red,2.1);
    b.beam([0,.224,.392],[.182*s,.735,.129],.141,iron,2.21,8);
    b.beam([0,.224,-.412],[.182*s,.735,-.128],.141,rubber,.37,8);
    b.push(.184*s,.772,0,0,0,M);
    b.cyl(0,0,0,.265,.479,steel,12,2.021);
    b.cyl(0,-s*.236,0,.218,.102,ink,12);
    b.cyl(0,-s*.297,0,.158,.068,fire,12,11);
    b.pop();
    cable(b,[s*.326,-.159,-1.943],[s*.489,1.152,-1.772],[s*.151,.642,-.28],.064,sea);
    cable(b,[s*.188,.059,-1.947],[s*.316,.583,-.672],[.031,.722,.011],.073,rubber);
    b.pop();
    b.box(s*.537,.217,.723,.417,.132,.069,ink);
    stripes(b,s*.537,.211,.768,.421,.115,3,gold,.851,s);
  }
  part(root,b,mat);
  const head=node(root,0,center,0);
  b=new Batch();
  disc(b,0,0,-.083,.974,.502,ink,.52,16);
  disc(b,0,0,.193,.923,.113,wine,2.121,16);
  disc(b,0,0,.271,.814,.113,steel,2.24,16);
  disc(b,0,0,.341,.794,.082,rubber,.51,24);
  ring(b,0,0,.394,.753,.036,ice,11,48);
  // Heavy split armour outside the spinning core.
  for(let j=0;j<8;j++){
    b.push(0,0,0,0,0,TAU*j/8);
    const plate=[[-.282,.801],[.283,.801],[.394,1.002],[.276,1.067],[-.276,1.067],[-.394,1.002]];
    prism(b,plate,.432,.782,j%2?red:iron,2.153,j%2?wine:rubber);
    b.box(0,.88,.444,.476,.066,.047,ink);
    b.box(0,.901,.481,.346,.043,.061,j%2?bone:ice,11);
    for(let s of [-1,1])disc(b,s*.267,.992,.443,.036,.041,lip,.835,6);
    b.pop();
  }
  disc(b,0,0,.493,.388,.337,iron,2.21,10);
  disc(b,0,0,.668,.332,.071,ink,.46,10);
  disc(b,0,0,.722,.268,.079,sea,.844);
  ring(b,0,0,.769,.261,.042,ice,11);
  disc(b,0,0,.778,.141,.062,ice,11);
  b.oval(0,0,.81,.089,.089,.056,ivory,9,5,11);
  part(head,b,mat);
  const shine=glowDot(head,tex,0,0,.963,2.193,0x2efbff,.768);
  b=new Batch();
  for(let i=0;i<11;i++){
    b.push(0,0,0,0,0,i*TAU/11);
    plate(b,[[-.011,.256],[.277,.611],[.155,.697],[-.066,.643],[-.141,.393]],.472,i%3?blue:steel,2.069);
    plate(b,[[.018,.334],[.291,.618],[.169,.656]],.487,ice,11);
    b.pop();
  }
  const fan=part(head,b,mat);
  b=new Batch();
  for(let j=0;j<3;j++){
    const a=j*TAU/3;
    ring(b,0,0,.621,.523,.039,ice,11,12,a,a+1.017);
    ring(b,0,0,.623,.615,.023,0x2dbafa,11,14,a+.361,a+1.561);
  }
  const arcs=part(head,b,mat);
  return (t,age)=>{
    const pulse=smooth(0,.163,age)*(1-smooth(.42,2.64,age));
    const kick=smooth(0,2.57,age)*TAU;
    fan.rotation.z=-t*2.169-kick;
    arcs.rotation.z=t*3.763+kick*1.491;
    head.rotation.y=.149+.093*sin(.843*t);
    head.rotation.x=-.173-.051*sin(t*1.241)-.23*pulse;
    shine.material.opacity=.592+.341*pulse+.074*sin(t*4.27);
    shine.scale.setScalar(2.07+.187*sin(t*3.752)+pulse*1.782);
  };
}

function fittings(car,mat){
  const b=new Batch();
  // Antennae and streamer cut from the old red pennant.
  for(let s of [-1,1]){
    const x=s*1.233,z=2.91,h=s<0?1.792:1.112;
    b.cyl(x,4.263,z,.153,.397,ink,10);
    b.cyl(x,4.439,z,.178,.081,fire,10,.627);
    b.beam([x,4.476,z],[x+s*h*.09,4.452+h,z+.217*h],.046,ink,.941,8,.022);
    b.oval(x+s*h*.09,4.452+h,z+.217*h,.055,.068,.056,s<0?red:ice,7,4,11);
    for(let j=0;j<3;j++)b.cyl(x+s*.03,4.583+j*.108,z+.062,.067,.058,steel,8,2.);
    if(s===1)continue;
    // k=12 bends all layers in the train's coordinate system.
    const p=(u,f,v=0)=>[x-1.114*u,5.846-.491*f-.559*u,2.91+u*1.61+v];
    for(let j=0;j<24;j++){
      let u=j/24,w=(j+1)/24;
      for(let [l,d] of [[0,.089],[.089,.34],[.34,.53],[.53,.8],[.8,1]]){
        const tail=(t,f)=>p(t*(1-.323*(1-abs(f-.53)*1.836)),f);
        const c=l===0||d===1?ink:j===3?bone:fire;
        b.quad(tail(u,l),tail(u,d),tail(w,d),tail(w,l),c,12,[-.41,.32,.91]);
      }
    }
    for(let u of [.244,.349,.454])b.quad(p(u,.248,.034),p(u+.067,.248,.034),p(u+.174,.782,.034),p(u+.093,.782,.034),bone,12,[-.51,.24,.93]);
  }
  for(let s of [-1,1]){
    // The hot exhausts kick when the transformer charges.
    for(let j=0;j<2;j++){
      const x=s*.866,z=-1.819-j*.681,h=.809+j*.374;
      b.cyl(x,4.293,z,.334,.311,rubber,8);
      b.cyl(x,4.379+h*.5,z,.239,h,iron,12,2.176);
      for(let k=0;k<3;k++)b.cyl(x,4.461+h*.177*k,z,.274,.074,k===2?red:steel,12,2);
      b.cyl(x,4.331+h,z,.348,.282,ink,10);
      b.cyl(x,4.372+h,z,.354,.095,fire,10,11);
      b.cyl(x,4.496+h,z,.238,.025,gold,10,11);
      b.cyl(x,4.517+h,z,.158,.025,ink,10);
    }
    b.beam([s*.814,4.332,-3.774],[s*.814,4.338,-.315],.078,iron,2.32);
    b.beam([s*.766,4.332,1.726],[s*.766,4.282,3.521],.078,lip,2.32);
  }
  for(let j=0;j<5;j++){
    let z=2.196+j*.251;
    b.box(0,4.26,z,1.167,.091,.177,ink);
    b.box(0,4.323,z,1.081,.082,.121,steel,2.14);
  }
  part(car,b,mat);
}

function cells(car,mat){
  const b=new Batch();
  // Exposed banks of power cells and their coolant pipes.
  b.box(0,4.308,0,2.947,.213,7.179,ink);
  for(let s of [-1,1]){
    b.push(s*.73,4.759,0,0,M);
    b.cyl(0,0,0,.543,6.034,rubber,12,2);
    for(let i=0;i<6;i++){
      const y=(i-2.5)*1.034;
      b.cyl(0,y,0,.57,.893,i%2?steel:blue,10,2);
      b.cyl(0,y+.382,0,.606,.088,ink,10);
      b.cyl(0,y-.389,0,.606,.138,ink,10);
      b.cyl(0,y-.503,0,.589,.109,ice,10,11);
    }
    for(let a of [-1,1]){
      b.cyl(0,a*3.206,0,.617,.382,iron,10,2);
      b.cyl(0,a*3.397,0,.499,.095,red,10,2);
      b.cyl(0,a*3.466,0,.337,.078,ink,10);
      b.cyl(0,a*3.512,0,.224,.036,ice,10,11);
    }
    b.pop();
    b.beam([s*1.377,4.752,3.181],[s*1.377,4.752,-3.237],.078,fire,.87);
    for(let j=-1;j<=1;j++){
      b.box(s*1.333,4.534,2.371*j,.28,.393,.493,iron);
      b.box(s*1.472,4.531,2.371*j,.046,.251,.449,red);
    }
  }
  b.box(0,5.248,0,1.121,.256,5.922,iron,2);
  for(let i=0;i<9;i++)b.box(0,5.414,(i-4)*.634,1.177,.096,.291,i%3?rubber:gold,.813);
  part(car,b,mat);
}

function relay(car,mat){
  let b=new Batch();
  for(let j=0;j<2;j++){
    const z=-2.161+j*2.408;
    b.box(0,4.268,z,2.897,.258,2.423,ink);
    for(let s of [-1,1]){
      b.push(s*.676,4.817,z);
      b.box(0,0,0,1.298,.898,2.294,j?steel:wine,2);
      b.box(0,.347,0,1.327,.173,2.316,j?iron:fire,2);
      for(let g of [-1,1]){
        b.box(0,0,g*.717,1.379,.997,.169,ink);
        b.box(.687*s,.066,g*.717,.061,.206,.19,lip,2);
      }
      b.box(s*.663,0,0,.094,.33,.978,ink);
      b.box(s*.712,0,0,.033,.122,.864,ice,11);
      b.pop();
    }
  }
  b.cyl(0,4.521,2.457,.657,.567,rubber,10);
  b.cyl(0,4.809,2.457,.694,.146,red,10,.93);
  b.cyl(0,5.026,2.457,.128,.573,steel,10,2);
  part(car,b,mat);
  b=new Batch();
  b.lathe(0,0,0,[[0,.095],[.13,.72],[.467,1.138],[.526,1.091],[.209,.716],[.069,.122]],steel,14,2);
  b.cyl(0,.467,0,1.159,.047,ice,16,11);
  b.cyl(0,.498,0,1.105,.027,iron,16);
  b.cyl(0,.713,0,.078,.681,rubber,8);
  for(let i=0;i<4;i++)b.beam([cos(M*i),.499,sin(M*i)],[0,1.074,0],.042,lip,2);
  b.oval(0,1.118,0,.179,.156,.174,fire,9,5,11);
  const unit=part(car,b,mat,0,5.268,2.457);
  return (t,a)=>unit.rotation.set(1.013+.147*sin(t*1.238),t*.682+.42*smooth(.1,2.,a),0,'YXZ');
}

function locomotive(car,mat){
  const b=new Batch();
  for(let s of [-1,1]){
    for(let i=0;i<3;i++){
      const z=-2.46+1.67*i;
      b.push(s*1.163,.79,z,PI*.5);
      ring(b,0,0,0,.708,.101,red,.824,22);
      b.pop();
    }
    b.box(s*1.357,1.371,-1.65,.146,.112,5.524,lip,2.153);
  }
  part(car,b,mat);
  const spokes=new Batch(),axles=[];
  for(let i=0;i<8;i++){
    spokes.push(0,0,0,0,0,PI*i/4);
    spokes.box(0,.341,0,.084,.579,.089,lip,2.153);
    spokes.pop();
  }
  disc(spokes,0,0,0,.138,.123,rubber,2.153);
  disc(spokes,.311,0,0,.096,.13,lip,2.153);
  const spokeSet=spokes.mesh(mat);
  for(let i=0;i<6;i++){
    let a=spokeSet.clone();a.layers.set(4);
    a.position.set(i<3?-1.193:1.193,.79,-2.46+1.67*(i%3));
    car.add(a);axles.push(a);
  }
  const rods=[];
  for(let s of [-1,1]){
    const m=new Batch();
    m.box(0,0,0,.136,.151,3.51,0xe3ddd0,2.153);
    for(let j=-1;j<=1;j++){
      m.push(0,0,j*1.67,0,0,PI*.5);
      m.cyl(0,0,0,.169,.212,fire,12,2.153);
      m.cyl(0,0,0,.093,.248,lip,10,2.153);m.pop();
    }
    rods.push(part(car,m,mat,s*1.335,.731,-.79));
  }
  return t=>rods.forEach((rod,i)=>{
    const turn=-t*15.625+i*PI/2;
    rod.position.y=.79-sin(turn)*.311;
    rod.position.z=-.79+.311*cos(turn);
    for(let j=0;j<3;j++)axles[3*i+j].rotation.set(turn,-PI*.5,0,'XYZ');
  });
}

export function equip(cars,mat){
  const texture=makeHalo(),tail=cars[0];
  const cat=conductor(tail,mat),rotor=dynamo(tail,mat,texture);
  fittings(tail,mat);cells(cars[1],mat);
  const spread=courierWings(tail,mat,texture);
  const dish=relay(cars[2],mat),pistons=locomotive(cars[3],mat);
  return (t,age,station)=>{
    cat(t,age);rotor(t,age);dish(t,age);pistons(t);spread(t,age,station);
  }
}
