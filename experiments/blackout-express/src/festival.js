import * as T from 'three';
import {PI,TAU,cos,sin,floor,sqrt,random,atan} from './shapes';
import {environment,ROUTE,X} from './line';

// Each firework has a rising comet, a flower made of two shells of sparks,
// and a fading trail behind each spark. Every burst shares the same buffers.
export function celebration(scene,mat){
  const r=random(22118),p=[],seeds=[];
  for(let j=0;j<102;j++){
    let ring=j<32;
    let a=ring?j*PI/16:r(0,TAU);
    let z=ring?0:r(-.97,.97);
    let s=(ring?1.163:r(.432,1.074))*sqrt(1-z*z);
    const v=[cos(a)*s,sin(a)*s,z];
    let life=r(.79,1.084),glint=r(0,TAU);
    for(let k=0;k<13;k++){
      p.push(...v);seeds.push(k/12,life,glint,ring?1:0);
    }
  }
  for(let j=0;j<71;j++){
    p.push(r(-.16,.16),0,r(-.16,.16));
    seeds.push(j/71,1,0,2);
  }
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geom.setAttribute('seed',new T.Float32BufferAttribute(seeds,4));
  const colors=[[1,.285,.217],[.322,.92,1],[1,.721,.196],[.884,.393,1],[.997,.34,.59]];
  const shells=[];
  for(let i=0;i<5;i++){
    const paint=new T.ShaderMaterial({
      uniforms:{age:{value:0},res:mat.uniforms.res,base:{value:new T.Vector3(...colors[i])}},
      depthWrite:false,transparent:true,blending:T.AdditiveBlending,
      vertexShader:`
        uniform float age;
        uniform vec2 res;
        uniform vec3 base;
        attribute vec4 seed;
        varying vec3 col;
        varying float alpha;
        void main(){
          vec3 pos=position;
          float size;
          if(seed.w>1.5){
            float q=age-seed.x*.681;
            pos.y=q*32.-q*q*5.;
            pos.x+=q*3.9;
            size=.55+.813*pow(1.-seed.x,9.);
            col=vec3(1.,.713,.262);
            alpha=(1.-seed.x)*(1.-smoothstep(-.048,.025,q))*smoothstep(-1.06,-.72,q);
          }else{
            float t=max(0.,age-seed.x*.361);
            float bloom=1.-exp(-t*1.657);
            pos=position*bloom*13.941;
            pos.y+=t*3.6-4.788*t*t;
            pos.x+=t*1.136;
            col=mix(base,vec3(1.,.636,.125),smoothstep(.493,1.723,t)*.793);
            col=mix(col,vec3(1.,.94,.821),.235*seed.w+.635*(1.-bloom));
            size=(.526+.274*seed.w)*(1.-seed.x*.58);
            alpha=pow(1.-seed.x,1.384)*smoothstep(-.033,.131,t)*(1.-smoothstep(.923,2.091,t/seed.y));
            alpha*=.754+.246*cos(seed.z+t*17.);
            if(age<0.)alpha=0.;
          }
          vec4 v=modelViewMatrix*vec4(pos,1.);
          gl_Position=projectionMatrix*v;
          gl_PointSize=clamp(1.787*size*res.y/max(1.,-v.z),1.,43.);
        }`,
      fragmentShader:`
        varying float alpha;
        varying vec3 col;
        void main(){
          float d=length(gl_PointCoord-.5);
          float g=1.-smoothstep(.046,.164,d)+.61*pow(1.-smoothstep(0.,.5,d),2.);
          gl_FragColor=vec4(col,g*alpha);
        }`
    });
    const o=new T.Points(geom,paint);o.layers.set(3);o.frustumCulled=false;
    scene.add(o);shells.push(o);
  }
  return (s,base)=>{
    const env=environment(s);
    const a=env.p-48;
    const index=floor((a-1345)/14);
    for(let i=0;i<5;i++){
      const j=index+1-i,q=1345+14*j,side=j%2?1:-1;
      const m=shells[(j+505)%5],t=(a-q)/11.614;
      m.visible=j>=0&&j<17&&t>=-1.1&&t<2.531;
      if(!m.visible)continue;
      const s0=q+env.cycle*ROUTE;
      const tangent=atan((X(s0+12)-X(s0))/12)-.265;
      const d=82.61+11.48*sin(j*31.4174);
      let x=X(s0)+side*(15+10.772*cos(j*1.138));
      m.position.set(x+d*sin(tangent),32.82+4.821*sin(j*2.66),base-s0-d*cos(tangent));
      m.rotation.y=-tangent;m.material.uniforms.age.value=t;
    }
  };
}
