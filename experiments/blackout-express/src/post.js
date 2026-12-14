import * as T from 'three';
import {Batch,sin,smooth,random} from './shapes';

import {ink,iron,steel,ice,red,fire,disc,prism} from './metal';

// The original dispatch gesture launches a flight of courier drones.
export function postOffice(cars,mat,canvas,camera,preview,cabins){
  const body=new Batch(),wing=new Batch();
  prism(body,[[-.337,.072],[-.173,-.169],[.173,-.169],[.337,.072],[.207,.207],[-.213,.207]],.073,.424,iron,2.11,ink);
  body.box(0,.053,.093,.574,.16,.084,ink);
  body.box(0,.048,.151,.379,.05,.046,ice,11);
  disc(body,0,.046,.157,.079,.039,ice,11,10);
  for(let s of [-1,1]){
    body.box(.23*s,.204,-.112,.093,.08,.317,red,.9);
    body.box(s*.127,-.136,-.166,.081,.123,.136,steel,2);
  }
  body.beam([0,.172,-.217],[-.113,.366,-.306],.026,ink,0,5);
  body.oval(-.113,.366,-.306,.041,.04,.04,fire,8,4,11);
  for(let i=0;i<2;i++){
    const y=.079-i*.098,w=.571-i*.152;
    wing.quad([0,y-.093,0],[w-.176,y+.025,.042],[w,y+.258,0],[0,y,0],i===0?red:steel,.821,[0,.2,1]);
    wing.beam([0,y,0],[w,y+.251,0],.034,ink,.71,5);
    if(i===0)wing.beam([0,y+.003,.021],[w,y+.257,.027],.016,ice,11,5);
  }
  const prototype=body.mesh(mat),flap=wing.mesh(mat);
  const flight=[];
  for(let i=0;i<7;i++){
    const letter=prototype.clone();letter.layers.set(3);
    for(let s of [-1,1]){
      const w=flap.clone();w.position.x=.308*s;w.scale.x=s;w.layers.set(3);
      letter.add(w);
    }
    cars[0].add(letter);flight.push(letter);
  }
  const r=random(948);
  const seeds=[];
  for(let i=0;i<196;i++)seeds.push(r(),r(),r(),r());
  const g=new T.BufferGeometry();
  g.setAttribute('seed',new T.Float32BufferAttribute(seeds,4));
  g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(seeds.length/4*3),3));
  const sparkMat=new T.ShaderMaterial({
    uniforms:{age:{value:0},scale:{value:1},time:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec4 seed;
      uniform float age;
      uniform float scale;
      uniform float time;
      varying float a;
      varying float mist;
      void main(){
        vec3 pos;
        float size;
        float side=seed.x<.5?-1.:1.;
        mist=step(.633,seed.w);
        if(mist>.5){
          float v=(age-seed.z*.95)/1.23;
          a=.38*smoothstep(0.,.145,v)*(1.-smoothstep(.21,1.,v));
          pos=vec3(.873*side,5.16,-1.819)+vec3((v*(.96+seed.y))*side,v*(2.45+seed.z),v*v*4.44);
          size=(.278+max(v,0.)*1.15);
        }else{
          float shortHop=step(.49,seed.w);
          float v=mix((age-seed.z*1.52)/2.79,fract(.85*time+seed.z),shortHop);
          a=smoothstep(0.,.07,v)*(1.-smoothstep(.47,1.,v));
          pos=vec3(0.,5.31,1.)+vec3(side*v*8.*(.24+seed.y),v*(2.1+6.9*seed.z-3.*v),v*v*10.4);
          pos=mix(pos,vec3(cos(6.*v+seed.x*6.)*(.85+v*.74),4.57+v*(1.8+seed.y),1.+sin(seed.y*6.)+.72*v),shortHop);
          size=.114+.081*sin(19.3*v+seed.z*5.);
        }
        vec4 q=modelViewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(size*scale/max(1.,-q.z),1.,92.);
      }`,
    fragmentShader:`
      varying float a; varying float mist;
      void main(){
        vec2 uv=abs(gl_PointCoord-.5)*2.;
        float d=length(uv);
        float star=1.-smoothstep(.0,1.,min(uv.x,uv.y)*6.1+max(uv.x,uv.y));
        if(mist>.5)gl_FragColor=vec4(.471,.648,.79,a*(1.-smoothstep(.11,1.,d)));
        else gl_FragColor=vec4(.287,1.,1.,a*(star+.43*(1.-smoothstep(.04,1.,d))));
      }`
  });
  let sparkles=new T.Points(g,sparkMat);sparkles.layers.set(3);sparkles.frustumCulled=false;cars[0].add(sparkles);
  let stamp=-23,next=3.8,pending=false,order=0,age=23;
  if(!preview){
    const cast=new T.Raycaster(),mouse=new T.Vector2();cast.layers.set(4);
    const hit=e=>{
      mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
      cast.setFromCamera(mouse,camera);
      const target=cast.intersectObjects(cars,true)[0];
      const guest=cabins.nearest(cast.ray,target?target.distance:Infinity);
      return {guest,over:!!(target||guest)};
    };
    canvas.tabIndex=0;canvas.setAttribute('role','button');
    canvas.setAttribute('aria-label','Blackout Express. Tap the train to launch the courier drones');
    canvas.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse')return;
      const {over,guest}=hit(e);
      const name=guest?.kind==='panda'?'red panda':guest?.kind;
      const title=guest?'Signal the '+name+' and launch the drones':over?'Launch courier drones':'';
      if(canvas.title===title)return;
      canvas.style.cursor=over?'pointer':'';
      canvas.title=title;
    });
    canvas.addEventListener('click',e=>{
      const {guest,over}=hit(e);
      if(guest)cabins.greet(guest);
      if(over)pending=true;
    });
    canvas.addEventListener('keydown',e=>{
      if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)pending=true}
    });
  }
  return (t,sound)=>{
    if(DEVELOPMENT&&t<stamp){stamp=-23;next=t+3.8;age=t-stamp}
    if((pending&&age>1.43)||t>=next){
      stamp=t;next=t+[14.66,18.35,12.43,17.19][order%4];
      sound?.dispatch(pending||order%2===0);order++;
    }
    pending=false;
    age=t-stamp;
    for(let i=0;i<flight.length;i++){
      const a=(age-.21-i*.229)/3.08,letter=flight[i],side=i%2?-1:1;
      letter.visible=a>0&&a<1;
      if(!letter.visible)continue;
      letter.scale.setScalar(smooth(0,.124,a)*(1-smooth(.658,1,a))*(.924+.192*sin(i*23)));
      const h=a*(4.211+sin(i*3.66)*1.49)+sin(a*9+i)*a*.629;
      letter.position.set(side*(.666+7.282*a+.671*sin(a*8.43+i)*a),5.21+h,1.06+6.5*a*a);
      letter.rotation.set(-.234+.182*sin(a*10+i),.234+side*.421*sin(7.31*a),side*(.326*sin(8.43*a)+.115),'YXZ');
      letter.children.forEach((wing,j)=>wing.rotation.z=(j===0?-1:1)*(.08+.28*sin(a*29+i)));
    }
    sparkMat.uniforms.scale.value=mat.uniforms.res.value.y;sparkMat.uniforms.age.value=age;sparkMat.uniforms.time.value=t;
    return age;
  };
}
