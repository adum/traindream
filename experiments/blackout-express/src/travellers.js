import {plate,disc,bevel,bolt,ink,iron,steel,wine,red,ice,fire,blue} from './metal';
import {PI,TAU,sin,cos,abs} from './shapes';

const midnight=0x121732,honey=0xff9426,cream=0xffefba,white=0xfff6db,
      scarlet=0xef3825,blush=0xff8378,black=0x180e1e,brown=0x703627;
const cast={
  bunny:[0xdedce8,0x891a4b,'letter'],
  owl:[0xbc5b38,0x26576d,'book'],
  bear:[0xda7b3e,0x2379a7,'tea'],
  panda:[0xd84927,0x136c70,'wave'],
  mouse:[0xababd2,0x97446c,'book'],
  chick:[0xffc22a,0xc63419,'look'],
  pup:[0xffe9bc,0x136879,'nap'],
  frog:[0x42af9d,0x793457,'bloom'],
  fox:[0xff7126,0x752f68,'letter'],
  penguin:[0x193355,0x23878d,'flag'],
  driver:[0x594958,0xd22f23,'wave']
};
function ring(b,x,y,z,r,color,thick=.013){
  const p=a=>[x+r*cos(a),y+r*sin(a),z];
  for(let i=0;i<14;i++)b.beam(p(TAU*i/14),p(TAU*(i+1)/14),thick,color,0,5);
}
function flower(b,x,y,z,r,c){
  for(let j=0;j<6;j++){
    let k=j*PI/3;
    b.oval(x+cos(k)*r*.642,y+sin(k)*r*.642,z,.433*r,.433*r,.298*r,c,6,3);
  }
  b.oval(x,y,z+.264*r,r*.441,r*.441,r*.299,0xffb21c,7,4);
}
function face(b,c){
  const {kind:k,coat}=c;
  b.oval(0,0,0,.294,.251,.237,coat,16,9,0,.891);
  for(let s of [-1,1]){
    if(k==='owl'){
      b.tri([s*.263,.084,.076],[s*.261,.312,-.066],[s*.041,.211,.081],coat,0,[0,.22,.93]);
      b.oval(s*.121,.019,.175,.146,.146,.078,cream,10,6);
      ring(b,s*.119,.023,.263,.114,ink,.029);
      ring(b,s*.119,.023,.279,.103,ice,.012);
      b.beam([s*.212,.021,.262],[s*.279,.045,.084],.012,honey,0,4);
    }else if(k==='bear'||k==='mouse'){
      let r=k==='mouse'?.148:.093;
      b.oval(s*.202,.178,-.024,r,r,.074,coat,10,5);
      b.oval(s*.207,.184,.024,r*.727,r*.691,.033,k==='mouse'?blush:brown,9,4);
    }else if(k==='panda'||k==='fox'||k==='driver'){
      b.tri([s*.259,.062,.09],[s*.253,.327,-.054],[s*.025,.192,.096],k==='driver'?brown:cream,0,[0,.32,.93]);
      b.tri([s*.236,.146,.087],[s*.231,.278,-.021],[s*.115,.201,.099],k==='fox'?brown:blush,0,[0,.361,.93]);
      b.oval(s*.134,-.081,.137,.151,.107,.079,white,10,5);
      if(k!=='fox'){
        b.push(s*.128,.013,.16,0,0,s*.431);
        b.oval(0,0,0,.108,.093,.077,k==='driver'?0x272236:brown,10,5);b.pop();
        b.oval(s*.111,.119,.171,.061,.03,.037,cream,7,4);
      }
    }else if(k==='penguin'){
      b.oval(s*.103,-.039,.128,.152,.172,.118,white,11,6);
    }else if(k==='frog'){
      b.oval(s*.132,.143,.067,.137,.141,.137,coat,10,5);
      b.oval(s*.127,.117,.169,.102,.109,.078,white,9,5);
    }else if(k==='pup'){
      b.oval(s*.251,.027,.028,.088,.196,.109,brown,10,6);
      if(s===-1)b.oval(s*.121,.061,.127,.109,.145,.111,0xd18646,10,5);
    }
    if(k==='chick'||k==='penguin'||k==='driver'){
      b.push(0,.191,0,.089,0,-.062);
      if(s===1){
        b.oval(0,.03,-.046,.244,.088,.205,k==='penguin'?scarlet:midnight,12,5);
        b.oval(0,.016,.141,.232,.032,.139,midnight,12,4);
        b.cyl(0,.033,-.022,.218,.052,honey,14);
        b.oval(0,.093,.143,.044,.043,.054,honey,7,4);
      }
      b.pop();
    }
    if(k==='bear'||k==='panda'||k==='pup'||k==='driver'||k==='fox'){
      b.oval(s*.057,-.086,.197,.098,.073,.072,cream,9,5);
    }else if(k!=='owl'){
      b.oval(s*.178,-.053,.196,.044,.024,.022,blush,8,4);
    }
    if(!['chick','owl','penguin'].includes(k)){
      const y=k==='frog'?-.01:-.106,z=k==='frog'?.239:.262;
      b.beam([0,y,z],[s*.044,y-.018,z-.004],.008,black,0,5);
      b.beam([s*.044,y-.018,z-.004],[s*.079,y+.008,z-.009],.009,black,0,5);
    }
  }
  if(k==='chick'||k==='penguin'){
    b.oval(0,-.052,.241,.083,.041,.056,0xff7222,9,5);
    b.oval(0,-.087,.234,.057,.034,.036,0xe24e25,8,4);
  }else if(k==='owl'){
    b.tri([-.046,-.04,.261],[.046,-.04,.261],[0,-.135,.283],honey,0,[0,-.17,1]);
  }else if(k!=='frog'){
    b.oval(0,-.059,.249,.044,.036,.036,k==='bunny'||k==='mouse'?0xde5659:black,9,5);
  }
  const visor=['frog','chick','fox','driver','bunny'].includes(k);
  for(let s of [-1,1]){
    b.push(s*.274,.01,-.003,0,0,-s*PI*.5);
    b.cyl(0,0,0,.132,.072,ink,9);
    b.cyl(0,.052,0,.102,.046,iron,10);
    b.cyl(0,.081,0,.061,.026,k==='bunny'?red:ice,9);
    b.pop();
    if(visor) b.beam([s*.303,.027,.034],[s*.219,.079,.223],.026,ink,0,5);
  }
  if(visor){
    const h=k==='frog'?.121:.024;
    bevel(b,0,h,.263,.489,.163,.045,ink);
    bevel(b,0,h+.009,.274,.423,.109,.034,k==='bunny'?wine:blue);
    plate(b,[[-.174,h+.035],[-.113,h-.019],[.181,h+.029],[.138,h+.047]],.281,ice);
    b.box(-.049,h,.287,.051,.097,.009,ice);
  }else if(k==='owl'){
    b.beam([-.292,.053,.023],[-.361,.349,.006],.012,ink,0,5);
    b.oval(-.361,.349,.006,.029,.029,.029,fire,8,4);
    bevel(b,0,-.164,.224,.319,.12,.045,ink);
    for(let i=-2;i<=2;i++)b.box(i*.044,-.161,.235,.019,.077,.022,steel);
  }else{
    for(let s of [-1,1])b.beam([.14*s,.093,.223],[.062*s,.073,.233],.014,ink,0,5);
    if(k==='bear'||k==='panda'||k==='pup'){
      bevel(b,0,-.141,.256,.303,.151,.051,iron);
      for(let j=-1;j<=1;j++)b.box(j*.061,-.148,.274,.028,.068,.026,ink);
      for(let s of [-1,1])disc(b,s*.142,-.119,.261,.06,.069,steel,0,8);
    }
  }
}
function eyes(b,k){
  if(['frog','chick','fox','driver','bunny'].includes(k)){
    for(let s of [-1,1]){
      b.push(.116*s,.013,.294,0,0,s*.286);
      b.box(0,0,0,.081,.031,.018,ice);b.pop();
    }
    return;
  }
  for(const s of [-1,1]){
    let x=s*.117,z=k==='owl'?.268:k==='panda'||k==='pup'||k==='driver'?.234:k==='frog'||k==='penguin'?.241:.213;
    b.oval(x,0,z,.042,.057,.031,black,9,6);
    b.oval(x+.009,.017,z+.026,.013,.016,.008,0xffffff,6,4);
  }
}
function prop(b,c,extra){
  const {action:a,coat}=c;
  if(a==='letter'){
    b.box(0,0,0,.396,.264,.05,ink);
    bevel(b,0,0,.029,.357,.217,.046,steel);
    bevel(b,0,0,.033,.321,.191,.032,ink);
    b.box(-.111,.051,.04,.059,.019,.013,ice);
    b.box(-.102,.018,.04,.077,.011,.013,ice);
    bolt(b,.035,0,.045,.139,.199,ice);
  }else if(a==='book'){
    if(extra){
      b.box(.107,0,0,.209,.208,.011,white);return;
    }
    for(let s of [-1,1]){
      b.push(0,0,0,-s*.478);
      b.box(s*.113,0,-.02,.218,.224,.045,white);
      b.box(s*.113,0,.01,.238,.241,.028,c.kind==='owl'?iron:wine);
      b.box(s*.128,.061,.029,.122,.022,.009,ice);
      b.box(s*.116,-.072,.029,.163,.015,.009,steel);
      b.pop();
    }
    b.box(0,0,.022,.041,.247,.056,honey);
  }else if(a==='tea'){
    if(extra){
      for(let i=0;i<3;i++)b.oval(.038*sin(i*3.79),i*.073,0,.025+i*.006,.052,.024,0xfff4cd,7,4);
      return;
    }
    b.cyl(0,0,0,.093,.151,scarlet,12,0,.117);
    b.cyl(0,.081,0,.122,.019,white,12);
    b.cyl(0,.092,0,.093,.012,brown,12);
    ring(b,.121,.019,0,.049,white,.018);
    b.oval(0,0,.108,.042,.042,.011,honey,7,4);
  }else if(a==='look'){
    for(let s of [-1,1]){
      b.push(s*.119,0,0,0,PI/2);
      b.cyl(0,0,0,.084,.143,midnight,10,0,.106);
      b.cyl(0,.079,0,.104,.026,honey,10);
      b.cyl(0,.097,0,.079,.019,0x224c71,10);
      b.oval(.023,.114,.013,.031,.011,.03,0x8ce7fe,6,3);b.pop();
    }
    b.box(0,0,0,.318,.079,.044,midnight);
  }else if(a==='bloom'){
    if(extra){
      b.beam([0,0,0],[0,.269,0],.014,0x29713a,0,5);
      for(let s of [-1,1])b.oval(s*.059,.137,0,.08,.041,.024,0x75d84a,7,3);
      flower(b,0,.271,.018,.152,0xff6084);
    }else{
      b.cyl(0,0,0,.084,.17,0xe05324,10,0,.114);
      b.cyl(0,.067,0,.13,.044,honey,10);
    }
  }else if(a==='flag'){
    b.beam([0,-.113,0],[0,.506,0],.018,honey,0,5);
    b.tri([0,.497,0],[0,.256,0],[.298,.379,0],scarlet,0,[0,.117,1]);
    b.oval(.099,.378,.006,.052,.046,.013,cream,7,4);
  }
}
function callout(b){
  // A hand-inked exclamation mark over the seat the rider picked.
  for(let i=0;i<12;i++){
    b.push(0,0,0,0,0,TAU*i/12);
    b.tri([-.091,.089,0],[.092,.089,0],[0,i%2?.26:.331,0],ink);
    b.tri([-.068,.104,.011],[.066,.104,.011],[0,i%2?.217:.277,.011],honey);
    b.pop();
  }
  disc(b,0,0,.008,.161,.024,honey);
  plate(b,[[-.019,-.043],[.029,-.043],[.076,.176],[-.031,.176]],.031,ink);
  disc(b,-.006,-.103,.047,.035,.012,ink,0,7);
}
export function sculpt(b,c,i){
  const [coat,shirt,action]=cast[c.kind];
  Object.assign(c,{coat,shirt,action});
  let edge=b.v.length+9;
  function joint(id){
    for(;edge<b.v.length;edge+=10)b.v[edge]=i*9+id;
  }
  b.quad([-c.w*.5,0,0],[c.w*.5,0,0],[c.w*.5,c.h,0],[-c.w*.5,c.h,0],white);
  joint(0);
  b.oval(0,.056,0,.248,.289,.166,shirt,10,6);
  b.oval(0,.084,.149,.106,.153,.026,iron,8,5);
  b.oval(0,.196,0,.23,.064,.189,c.kind==='bunny'?scarlet:honey,10,4);joint(1);
  face(b,c);joint(2);
  eyes(b,c.kind);joint(3);
  for(let j=0;j<2;j++){
    b.lathe(0,0,0,[[0,.079],[.788,.066],[.799,.066,honey],[1,.062,honey]],shirt,8);
    joint(104+j);
    b.oval(0,.006,.014,.086,.089,.074,iron,9,5);
    if(c.action==='wave'||c.action==='nap'){
      b.oval(0,.006,.086,.034,.031,.009,ice,7,4);
      for(let k=-1;k<2;k++)b.oval(.034*k,.044-abs(k)*.009,.079,.013,.015,.01,blush,6,3);
    }
    joint(j+4);
  }
  prop(b,c,false);joint(6);
  if(c.kind==='bunny'){
    for(let s of [-1,1]){
      b.push(s*.102,.189,-.014,0,0,-s*.171);
      b.oval(0,.121,0,.079,.183,.064,coat,10,6);
      b.oval(0,.133,.048,.041,.131,.019,blush,8,5);b.pop();
    }
  }else if(['book','tea','bloom'].includes(action))prop(b,c,true);
  joint(7);
  callout(b);joint(8);
}
