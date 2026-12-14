import * as T from 'three';
import {PI,sin,cos,min,max,mix,abs,smooth,random,Batch} from './shapes';
import {sculpt} from './travellers';
import {compartment} from './compartment';
import {environment} from './line';

const seating=[
  ['panda','mouse','chick','pup','bear','penguin','fox'],
  ['frog','bunny','panda','mouse','frog','chick','pup'],
  ['fox','penguin','bear','driver','chick','owl','fox'],
  ['driver','chick','bear']
];
const pulse=(t,len,edge)=>smooth(0,edge,t)*(1-smooth(len-edge,len,t));
const rot=new T.Euler(0,0,0,'YXZ');
function pose(matrix,x,y,z,yaw=0,tilt=0,roll=0,parent=null){
  matrix.makeRotationFromEuler(rot.set(tilt,yaw,roll,'YXZ')).setPosition(x,y,z);
  if(parent)matrix.premultiply(parent);
  return matrix;
}
const scale=new T.Vector3();
const temp=new T.Matrix4();

function perform(c,t,age,celebrate,act,m,i){
  const {phase:p,kind,action:a,side}=c;
  const focus=t-c.focus,hello=pulse(focus,2.41,.33);
  const echo=pulse(age-c.order*.095,2.38,.556);
  const party=max(celebrate,echo);
  const greeting=max(hello,party);
  const beat=t*c.tempo+p;
  const cycle=(t+c.offset)%c.period;
  const inView=pulse(cycle,c.period*c.duty,.797);
  const open=max(greeting,inView);
  const peep=smooth(.06,.951,open);
  const blink=max(.044,smooth(.016,.109,abs((t+p)%3.819-.44)));
  const sleep=a==='nap'?(1-greeting)*smooth(-.31,.41,sin(beat*1.219)):0;
  const giggle=hello*abs(sin(9.6*focus));
  const height=side?(kind==='bunny'?.368:.409)+greeting*.059+.037*sin(p*16.3):(kind==='bunny'?.462:.505);
  const y=mix(-.649,height,peep)+peep*(.028*sin(beat*2.39)+.022*cos(beat*5.2)-.196*sleep+.059*giggle);
  const wave=max(greeting,pulse((t+p)%5.44,2.16,.43));
  const work=(1-greeting)*smooth(-.073,.634,cos(beat*1.112));
  const study=(a==='book'||a==='tea'||a==='letter')?work:0;
  const lean=peep*(side?.024:.081)+.013*work+.031*hello+.044*greeting;
  const x=(side?.041*side:0)+.022*sin(beat*1.3);
  const yaw=side?-side*(.813+.254*sin(beat*.91)):(.249+.294*sin(beat*.817));
  const bodyYaw=yaw*.678;
  const glance=(side?-side*1.132:.286);
  const turn=mix(yaw+.176*cos(beat*1.631),glance,greeting);
  const tilt=-.224+.316*study+.312*sleep+.1*cos(beat*2.187)-.086*hello;
  const roll=.113*sin(beat*1.819)+.357*sleep+.11*greeting*sin(t*8.61+p);
  const body=pose(m[i],x,y-.328,lean*.538,bodyYaw);
  const face=pose(m[i+1],x+.025*sin(turn),y,lean,turn,tilt,roll);
  pose(m[i+2],0,kind==='frog'?.111:.018,0,0,0,0,face).scale(scale.set(1,max(.034,blink*(1-sleep)*(1-.72*giggle)),1));
  // The prop is independent of the head, allowing a glance up from the page.
  const obj=m[i+5],accent=m[i+6];
  let px=0,py=-.311,pz=side?.193:.236,spin=0,tip=-.111,span=.203;
  let occupied=true;
  if(a==='book'){
    span=.216;py=-.328+.107*work;tip=-.212-.146*work;
  }else if(a==='tea'){
    span=.126;py=-.347+.182*work;tip=.247*work;
  }else if(a==='letter'){
    span=.188;py=-.333+.077*work;spin=.158*sin(beat*2.57);
  }else if(a==='look'){
    py=-.327+.344*work;pz=.278;tip=-.166*work;span=.213;
  }else if(a==='bloom'){
    px=.216;py=-.383;span=.115;
  }else if(a==='flag'){
    px=.249+.046*cos(t*6.46);py=-.249+.126*wave;spin=-.441+.44*wave*sin(beat*6.87);
  }else occupied=false;
  if(occupied){
    pose(temp,x,y,lean,bodyYaw);
    pose(obj,px,py-.096*greeting,pz,0,tip,spin,temp);
    if(a==='book'){
      const turn=smooth(0,1.04,(t+p)%4.342);
      pose(accent,0,.028,-.022,.511+(PI-1.022)*turn,-.083,0,obj);
    }else if(a==='tea'){
      const steam=(.727*t+p)%1;
      const vapor=(1-smooth(.78,1,steam))*smooth(0,.121,steam);
      pose(accent,.041*cos(beat*4),.126+.328*steam,0,0,0,.157*sin(beat*2),obj).scale(scale.setScalar(vapor*.849+.004));
    }else if(a==='bloom'){
      pose(accent,0,.074,0,.139,0,-.39+.299*sin(t*2.557+p),obj);
    }
  }
  if(kind==='bunny'){
    pose(accent,0,0,0,0,0,.109*cos(beat*4.96)+wave*.136*sin(beat*8.74),face);
  }
  for(let j=0;j<2;j++){
    let s=j?1:-1;
    let handX=.204*s,handY=-.371+.009*sin(beat*3.24+s),handZ=side?.127:.204;
    if(occupied&&(a!=='flag'&&a!=='bloom'||j===1)){
      handX=px+span*s;handY=py-.012-.061*greeting+spin*span*s;handZ=pz+.033;
      if(a==='flag'){handX=px;handY=py-.021;handZ=pz+.055}
    }
    const free=a==='wave'||a==='nap';
    let raise=(j===0||free&&j===1&&side===-1)?max(hello,free?wave*(1-sleep):party):0;
    if(a==='flag'||a==='bloom')raise=j===0?greeting:0;
    const wag=sin(t*10.443+p);
    if(free&&side===-1&&j===0)raise=0;
    handX=mix(handX,s*(.293+.061*wag),raise);
    handY=mix(handY,-.104+.083*cos(t*9.533+p),raise);
    handZ=mix(handZ,.16,raise);
    pose(m[i+3+j],handX,handY+.328,handZ+.383*lean,0,.173,-s*(.14+.64*raise+.417*wag*raise),body);
  }
  // Do not slide the fabric across someone who is already leaning out.
  const gap=1.-.731*(1-open)*(1-open)*(.795+.205*cos(beat*2.06));
  const lamp=.296+.326*(1-peep)+.146*sin(beat*.647)+.167*cos(beat*1.121);
  act.set(gap, lamp, greeting, max(0,min(1,(focus-.156)/1.382)));
}

export function passengers(cars,material){
  const rows=[],listeners=[];
  const r=random(17253);
  function row(parent,carIndex,side,list,z,w,h,sill,gap,spacing){
    const b=new Batch(),seats=Array.from({length:7},()=>new T.Vector4()),people=[];
    const groupId=rows.length;
    list.forEach((kind,i)=>{
      const back=side===0&&carIndex===0;
      const x=(i-(list.length-1)/2)*spacing;
      const phase=r(.04,6.231)+(back?1.271:0);
      const period=back?13.71:r(10.14,16.158);
      const offset=back?(i===0?1.36:7.92):period*((.237+i*.3819+carIndex*.227)%1);
      const order=side?carIndex*7+(side===1?i:6-i)+1:i*.962;
      const person={kind,phase,period,w,h,x,order,side,offset,focus:-8,tempo:r(.831,1.221),duty:back?.832:r(.626,.793)};
      seats[i].set(x,w,h,phase);
      sculpt(b,person,i);people.push(person);
    });
    const row=compartment(b,material,seats);
    const m=row.bank;
    m.position.set(side*gap,sill,z);
    m.rotation.y=side*PI*.5;
    m.name='Window bank '+groupId;parent.add(m);
    rows.push({people,side,...row});
    for(let i=0;i<people.length;i++)listeners.push({row,seat:people[i],id:i});
  }
  for(let side of [1,-1]){
    for(let i=0;i<3;i++){
      const names=side===1?seating[i]:seating[i].slice().reverse();
      row(cars[i],i,side,names,0,.882,1.014,2.342,1.626,1.116);
    }
    row(cars[3],3,side,seating[3],3.18,.709,.951,2.486,1.656,1.09);
  }
  row(cars[0],0,0,['owl','bunny'],4.161,.679,1.009,2.339,0,2.081);
  row(cars[3],3,0,['pup','driver','mouse'],4.989,.704,.861,2.541,0,.972);
  let now=0;
  const localEye=new T.Vector3(),inv=new T.Quaternion();
  function move(t,age,s,camera){
    now=t;
    const {p}=environment(s);
    const welcome=smooth(317,335,p)*(1-smooth(382,393,p));
    for(let row of rows){
      const m=row.bank;
      if(camera&&row.side){
        localEye.copy(camera.position).sub(m.parent.position).applyQuaternion(inv.copy(m.parent.quaternion).invert());
        const across=row.side*localEye.x-row.side*m.position.x;
        m.visible=across>0;
        if(!m.visible)continue;
        m.scale.z=.004+.996*smooth(0,3.428,across);
      }
      for(let i=0;i<row.people.length;i++)perform(row.people[i],t,age,welcome,row.act[i],row.joints,i*7);
    }
  }
  // Use the actual animated head and the centre of the opening for picking.
  // The moving train body limits selection to windows on this side of the car.
  const hit=new T.Vector3(),point=new T.Vector3(),normal=new T.Vector3();
  function nearest(ray,bodyDistance){
    let best=Infinity,selected;
    for(const {row,seat,id} of listeners){
      if(!row.bank.visible)continue;
      const m=row.bank.matrixWorld;
      normal.set(0,0,1).transformDirection(m);
      if(normal.dot(ray.direction)>.01)continue;
      for(let j=0;j<2;j++){
        if(j)point.set(seat.x,seat.h*.47,0);
        else{
          point.setFromMatrixPosition(row.joints[id*7+1]);
          if(point.y<.004)continue;
          point.x+=seat.x;
        }
        point.applyMatrix4(m);
        ray.closestPointToPoint(point,hit);
        const d=ray.origin.distanceTo(hit);
        if(d>bodyDistance+.361)continue;
        const radius=j?.509:.369;
        const difference=hit.distanceToSquared(point)/(radius*radius);
        if(difference<1&&difference<best){selected=seat;best=difference}
      }
    }
    return selected;
  }
  function greet(seat){seat.focus=now}
  return {move,nearest,greet};
}
