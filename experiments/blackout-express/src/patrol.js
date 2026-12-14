import * as T from 'three';
import {Batch,cos,sin} from './shapes';
import {ink,iron,steel,red,fire,rubber,ice,bone,blue,gold,prism,disc,ring,bevel,cable} from './metal';
import {frame} from './line';

function pod(b,s){
  b.push(s*6.974,-.239,.164);
  b.box(-1.317*s,.208,-1.417,3.519,1.132,2.632,iron);
  b.cyl(0,0,0,2.031,2.079,steel,12,2.057,2.192,1.629,true);
  b.cyl(0,.517,0,2.229,.426,ink,12,0,2.31,1.632);
  b.cyl(0,.861,0,2.266,.248,red,12,.843,2.213,1.627);
  b.cyl(0,1.171,0,1.919,.486,rubber,12,2,1.881,1.632);
  b.cyl(0,-1.243,0,1.871,.557,ink,12,2,2.06,1.53);
  b.cyl(0,-1.58,0,1.674,.138,ice,12,11,1.669,1.54);
  b.cyl(0,-1.677,0,1.193,.104,blue,12,2,1.191,1.54);
  for(let j=-1;j<=1;j++)b.box(j*.577,-.019,3.43,.211,.687,.348,bone,11);
  b.pop();
}

export function patrol(group,mat,start,moves,cloud=false){
  const b=new Batch(),root=new T.Group();group.add(root);
  b.oval(0,0,-1.81,5.201,4.337,7.464,iron,14,9,.091);
  const front=[[-4.972,-.82],[-2.748,-3.381],[2.748,-3.381],[4.972,-.82],[4.496,2.048],[2.468,3.602],[-2.468,3.602],[-4.496,2.048]];
  prism(b,front,3.257,4.685,iron,2,rubber);
  bevel(b,0,.211,3.449,9.4,3.816,.973,ink,.63);
  disc(b,0,.08,3.74,2.96,.68,rubber,2,16);
  disc(b,0,.08,4.17,2.756,.586,steel,2,16);
  disc(b,0,.08,4.586,2.413,.457,ink,.566,16);
  ring(b,0,.08,4.866,2.173,.164,red,11,36);
  disc(b,0,.08,4.993,1.631,.373,0x591124,.439,16);
  disc(b,0,.08,5.213,1.141,.37,red,11,16);
  disc(b,0,.08,5.448,.714,.269,0xffaf3d,11,16);
  b.box(0,.111,5.668,4.623,.124,.126,bone,11);
  for(let s of [-1,1]){
    pod(b,s);
    b.box(s*3.711,-.017,3.578,1.851,.317,.151,red,11);
    b.box(s*2.476,3.817,-1.942,1.662,1.126,4.813,steel,2);
    b.box(s*2.456,4.323,-2.41,1.686,.189,3.94,ink);
    b.beam([s*2.66,4.42,-2.13],[s*3.381,7.831,-3.417],.124,rubber,0,5,.038);
    b.oval(s*3.381,7.831,-3.417,.168,.187,.177,red,8,4,11);
    b.push(0,0,-6.331,0,0,s*.517);
    b.box(s*3.576,.879,0,.493,4.123,4.423,iron);
    b.box(s*3.576,3.187,0,.518,.529,4.433,fire,11);b.pop();
    cable(b,[s*5.91,-1.108,0],[s*4.612,-4.138,-2.717],[0,-1.163,-4.167],.221,ink);
  }
  b.box(0,-3.616,0,4.151,.941,5.011,rubber);
  b.cyl(0,-4.101,.428,1.829,.574,steel,12,2);
  b.cyl(0,-4.429,.428,1.452,.236,cloud?ice:gold,12,11);
  const model=b.mesh(mat);model.layers.set(2);root.add(model);
  // A soft-edged light volume. The cone sweeps with the craft.
  const beam=new T.Mesh(new T.CylinderGeometry(1.127,6.723,31,24,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.FrontSide,blending:T.AdditiveBlending,
    vertexShader:`varying float h;
      varying vec3 n,v;
      void main(){
        h=uv.y;n=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        v=-p.xyz;gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`varying float h;
      varying vec3 n,v;
      void main(){
        float f=abs(dot(normalize(v),normalize(n)));
        gl_FragColor=vec4(vec3(1.,.775,.371),smoothstep(.0,.84,h)*(.08+.34*h)*f);
      }`
  }));
  beam.userData.ownMaterial=true;
  beam.layers.set(3);beam.position.y=-15.5;
  const swivel=new T.Group();root.add(swivel);swivel.position.set(0,-4.556,.427);swivel.add(beam);
  const f=frame(start+25),alt=cloud?41.6:36.031;
  root.scale.setScalar(cloud?.689:1.116);
  moves.push(t=>{
    root.position.set(f.x+19.6*sin(t*.139+1.137),alt+2.183*cos(t*.594),-28+6.496*cos(t*.187));
    root.rotation.set(.071+.095*cos(t*.671),-.573+.33*sin(t*.417),.093*sin(t*.894),'YXZ');
    swivel.rotation.z=.42*sin(t*.746);swivel.rotation.x=.26*cos(t*.291)+.078;
  });
}
