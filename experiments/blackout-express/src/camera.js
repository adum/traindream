import * as T from 'three';
import {PI,sin,cos,atan2,max,mix,smooth} from './shapes';
import {advance,frame,X,height,environment} from './line';

export const views=['Chase','Crew','Locomotive','Lookout'];
export function cameras(camera,cars){
  let view=0;
  const eye=new T.Vector3(),ahead=new T.Vector3();
  function fit(ratio){
    camera.aspect=ratio;
    const vertical=smooth(1,.416,ratio);
    const regular=max(2*Math.atan(.314/ratio)*180/PI,52.4+smooth(1.68,1,ratio)*1.8+vertical*13.75);
    camera.fov=view===0?regular:view===1?46+15*vertical:view===2?48+14*vertical:65+13*vertical;
    camera.updateProjectionMatrix();
  }
  const dest=new T.Vector3();
  function follow(s,base){
    const mid=advance(s,14),far=advance(s,35);
    const theta=atan2(X(mid)-X(s),mid-s);
    const corner=atan2(X(far)-X(s),far-s)-theta;
    const aspect=camera.aspect,vertical=smooth(1.03,.44,aspect);
    const {p}=environment(s);
    const windowAt=(a,b)=>smooth(a-42,a,p)*(1-smooth(b,b+42,p));
    const whale=windowAt(147,204)+windowAt(953,1036)+windowAt(1760,1902);
    const lookUp=whale+windowAt(1500,1622)*.857+windowAt(2080,2300)*.877;
    const slide=(1-vertical)*smooth(1,1.671,aspect)*(.028+.081*sin(s*.028+.42)+.073*whale);
    // Widen the view of the windows in open country. Ease in behind the
    // carriage again for the cables, arches, gateways and mountain passes.
    const cover=max(windowAt(124,278),windowAt(531,613),windowAt(1388,1738),windowAt(1933,2183));
    const extra=(1-cover)*(.109-.099*vertical);
    const angle=theta-.466+corner*.36+vertical*.201-slide-extra;
    const dy=7.526+vertical*1.84;
    const dist=Math.sqrt(15.19*15.19-dy*dy);
    camera.position.set(X(s)-sin(angle)*dist,height(s)+dy,base-s+cos(angle)*dist);
    const yaw=theta-.278+corner*.26+vertical*.119-.658*slide-.624*extra;
    const pitch=.178+vertical*.078-lookUp*(.071-.038*vertical);
    dest.set(sin(yaw)*cos(pitch),-sin(pitch),-cos(yaw)*cos(pitch)).add(camera.position);
    camera.lookAt(dest);
  }

  function fromCar(car,x,y,z,tx,ty,tz){
    const q=car.quaternion;
    camera.position.copy(eye.set(x,y,z).applyQuaternion(q).add(car.position));
    camera.lookAt(dest.set(tx,ty,tz).applyQuaternion(q).add(car.position));
  }
  function place(s,engine,t,base){
    const aspect=camera.aspect,portrait=smooth(1.12,.431,aspect);
    if(view===0)follow(s,base);
    else if(view===1){
      const distance=max(4.321,2.049/(Math.tan(camera.fov*PI/360)*aspect));
      const orbit=1.382+.491*sin(t*.413+.712);
      fromCar(cars[0],orbit,3.52+distance*.147+.129*cos(t*.718),4.19+distance,0,2.801,4.176);
    }else if(view===2){
      const off=mix(5.627,3.691,portrait)+.49*sin(t*.251);
      fromCar(cars[3],off,4.538+.56*cos(t*.36),-10.892-portrait*2.112,.061,2.469,-2.402-portrait*1.219);
    }else{
      // Look just past the chimney along the tangent of the next curve.
      const car=cars[3];
      const offset=mix(2.27,1.816,portrait);
      camera.position.copy(eye.set(offset,5.211,3.186).applyQuaternion(car.quaternion).add(car.position));
      const f=frame(advance(engine,18));
      ahead.set(f.x,f.y+1.535,base-f.s);
      camera.lookAt(ahead);
    }
  }
  return {
    place,fit,
    get view(){return view},
    set(i){view=i;fit(camera.aspect)}
  };
}
