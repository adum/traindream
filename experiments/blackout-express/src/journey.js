import * as T from 'three';
import {abs,min,max,floor} from './shapes';
import {advance,frame,air,height,X,BLOCK,SPEED,environment} from './line';
import {lighting} from './light';
import {departure,controls} from './controls';
import {districts} from './palette';
import {cameras,views} from './camera';
import {makeTrain} from './rolling';
import {countryside} from './country';
import {vapour,flock,flakes,friction} from './motion';
import {onboardSound} from './sound';
import {shoals} from './reef';
import {celebration} from './festival';
import {pilgrims} from './whales';
import {postOffice} from './post';

const params=new URLSearchParams(location.search);
const preview=params.get('preview')==='1';
const canvas=document.querySelector('canvas');
const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,depth:true,powerPreference:'low-power'});
if(gl)begin();
else document.getElementById('notice').hidden=false;
function begin(){
  let station=departure(params);
  let opening=document.getElementById('opening');
  const {scene,camera,material,trainMat,glow,renderer,resize,render}=lighting(canvas,gl,preview);
  const train=makeTrain(scene,trainMat,glow);
  const land=countryside(scene,material);
  const sound=preview?null:onboardSound(document.getElementById('sound'));
  const dispatch=postOffice(train.cars,trainMat,canvas,camera,preview,train.cabins);

  const fish=shoals(scene,material);
  const whales=pilgrims(scene,material),festival=celebration(scene,material);
  friction(train.cars[0],trainMat);friction(train.cars[3],trainMat,true);
  const steam=vapour(scene,material,train.cars[3]),birds=flock(scene,material),particles=flakes(scene,material);
  const shots=cameras(camera,train.cars);
  let width=0,h=0,renderScale=1;
  function fit(){
    width=Math.max(1,innerWidth);h=Math.max(1,innerHeight);
    renderScale=min(devicePixelRatio||1,preview?1.16:1.78);
    resize(width,h,renderScale);
    shots.fit(width/h);
  }
  fit();
  let time=0,prev,request,stopped=false,held=false,lost=false,dispatchAge;
  const status=preview?null:controls(jump,hold,changeCamera,views);
  status?.(station);
  function hold(pause){
    held=pause;
    sound?.hold(held||lost);
    visible();
  }
  function changeCamera(i){
    shots.set(i);
    if(!lost)draw();
  }
  function jump(s){
    station=s;prev=null;
    sound?.reset();
    if(!lost)draw();
  }
  function draw(){
    const base=floor(station/BLOCK)*BLOCK;
    if(width!==innerWidth||h!==innerHeight)fit();
    const climate=air(station);
    sound?.scenery(time,environment(station).p,climate.reef);
    dispatchAge=dispatch(time,sound);
    const engine=train.move(station,time,base,dispatchAge,climate.night||0,camera,s=>shots.place(station,s,time,base));
    land(station,base,time,shots.view===2);
    steam(engine,time,base,climate.reef);
    birds(station,time,base,climate.reef);
    fish(station,time,base,climate.reef);
    whales(station,time,base);
    festival(station,base);
    particles(station,base);
    render(time,climate,base,train.cars[3],train.cars[0]);
    status?.(station);
    if(opening){opening.remove();opening=null}
  }
  function tick(ms){
    if(document.hidden||stopped||held||lost)return;
    request=requestAnimationFrame(tick);
    if(prev!=null&&ms-prev<(preview?31:12.5))return;
    const dt=prev==null?0:max(0,min(.119,(ms-prev)*.001));
    prev=ms;time+=dt;
    station=advance(station,dt*SPEED);
    draw();
  }
  function visible(){
    cancelAnimationFrame(request);
    prev=null;
    if(!document.hidden&&!stopped&&!held&&!lost)request=requestAnimationFrame(tick);
  }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;sound?.hold(true);visible();
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    lost=false;fit();sound?.hold(held);if(held)draw();visible();
  });
  window.addEventListener('resize',()=>{if(held&&!lost)draw()});
  document.addEventListener('visibilitychange',visible);
  window.addEventListener('pageshow',visible);
  visible();
  if(DEVELOPMENT){
    window.test={
      districts:districts.map(({index,name,start,id})=>({index,name,start,id})),
      view:changeCamera,
      next(dt){time+=dt;station=advance(station,dt*SPEED);draw();},
      check(s,load,ratio,view=0){
        if(view!==shots.view)shots.set(view);
        if(ratio)shots.fit(ratio);
        let b=floor(s/BLOCK)*BLOCK;
        const front=train.move(s,s/SPEED,b,10,0,camera,engine=>shots.place(s,engine,s/SPEED,b));
        if(load===1)land(s,b,s/SPEED);
        camera.updateMatrixWorld();
        const near=train.cars[0],far=train.cars[3],dist=[];
        const target=(cart,x,y,z)=>new T.Vector3(x,y,z).applyQuaternion(cart.quaternion).add(cart.position);
        const seen=view===1?[target(near,-1.06,2.94,4.27),target(near,1.06,2.94,4.27),target(near,0,3.187,4.51)]
          :view===2?[target(far,0,2.466,-5.48),target(far,1.495,2.946,3.21),target(far,-1.31,1.28,-5.19)]
          :view===3?[5,13,23].map(d=>{const f=frame(advance(front,d));return new T.Vector3(f.x,f.y+1.21,b-f.s)})
          :null;
        let block=null;
        if(load){
          const ray=new T.Raycaster();ray.layers.enableAll();ray.layers.disable(3);
          const group=scene.children.filter(m=>m.isGroup&&Math.abs(m.position.z)<=48);
          if(load===1)for(let g of group){
            g.updateMatrixWorld(true);
            for(let child of g.children){
              if(child.isSprite||!child.isMesh||child.userData.filtered)continue;
              child.userData.filtered=true;
              const geo=child.geometry,indices=geo.index.array,xyz=geo.attributes.position;
              if(indices.length<900)continue;
              const clip=[],valid=new Uint8Array(xyz.count),point=new T.Vector3();
              let origin=b-g.position.z;
              for(let j=0;j<xyz.count;j++){
                point.fromBufferAttribute(xyz,j).applyMatrix4(child.matrix);
                const pos=origin-point.z;
                if(point.y<height(pos)+.53||point.y>height(pos)+14.)continue;
                let dx=point.x-X(pos);
                if(dx< -8||dx>18)continue;
                valid[j]=1;
              }
              for(let j=0;j<indices.length;j+=3){
                let a=indices[j],b=indices[j+1],c=indices[j+2];
                if(valid[a]||valid[b]||valid[c])clip.push(a,b,c);
              }
              geo.setIndex(clip);
            }
          }
          for(let v of seen||[target(near,0,2.84,4.24),target(far,0,2.72,-3),target(near,0,5.56,1.3),target(near,1.49,3.21,3.8)]){
            let offset=v.clone().sub(camera.position);
            ray.far=offset.length();ray.set(camera.position,offset.normalize());
            let hits=ray.intersectObjects(group,true);
            if(hits.length)block=[hits[0].distance,hits[0].point.toArray()];
          }
        }
        for(let v of seen||[target(near,0,2.84,4.22),target(far,0,4.95,-3.8),target(near,1.588,.726,4.36),target(near,-1.588,.726,4.36),target(near,0,6.71,1.1)]){
          v.project(camera);dist.push([v.x,v.y]);
        }
        return {dist,block};
      },
      inspect(s,t,carIndex=0,dir=1){
        station=s;time=t;draw();
        const car=train.cars[carIndex],q=car.quaternion;
        const toWorld=(x,y,z)=>new T.Vector3(x,y,z).applyQuaternion(q).add(car.position);
        camera.position.copy(dir?toWorld(dir*6.85,4.18,1.9):toWorld(1.21,3.79,7.188));
        camera.lookAt(dir?toWorld(dir*1.536,2.764,0):toWorld(0,2.816,4.318));
        render(t,air(s),floor(s/BLOCK)*BLOCK,train.cars[3],train.cars[0]);
      },
      at(s,t=s/SPEED,view){station=s;time=t;prev=null;if(view!=null)shots.set(view);draw();return [renderer.info.memory,renderer.info.render]},
      pause(){stopped=true;visible()},go(){stopped=false;visible()},state(){return {station,time,dispatchAge,rc:renderer.info.render,mem:renderer.info.memory}}
    };
  }
}
