import * as T from 'three';

// Each bank of windows is one draw. The occupants use rigid joints local to
// their own sill. They can lean out, and the sill masks them as they duck.
const vertexShader=`
  attribute vec4 ink;
  uniform mat4 joints[49];
  uniform vec4 seats[7];
  uniform vec4 act[7];
  varying vec4 paint;
  varying vec3 detail;
  varying vec4 ambient;
  varying vec3 inside;
  varying vec3 lightNormal;
  varying vec3 eye;
  void main(){
    int index=int(ink.a+.1);
    bool sleeve=index>=100;
    if(sleeve)index-=100;
    int chair=index/9;
    int part=index-chair*9;
    vec4 seat=seats[chair];
    ambient=act[chair];
    vec3 p=position;
    vec3 n=normal;
    vec3 love=vec3(0.);
    if(part==8){
      float u=ambient.w;
      float size=smoothstep(0.,.128,u)*(1.-smoothstep(.553,1.,u));
      // Face the viewer for a readable greeting even on an oblique bend.
      love=vec3(p.xy,p.z)*size*1.18;
      p=vec3(sin(u*7.)*.116,.84+u*.881,.373);
    }else if(part!=0){
      mat4 joint=joints[chair*7+part-1];
      if(sleeve){
        vec3 a=(joints[chair*7]*vec4(part==4?-.164:.164,.079,.046,1.)).xyz;
        vec3 b=joint[3].xyz;
        vec3 f=normalize(b-a+vec3(.0001));
        vec3 side=normalize(cross(f,vec3(0.,.99,.05)));
        vec3 up=cross(f,side);
        p=mix(a,b,position.y)+position.x*side+position.z*up;
        n=mat3(side,f,up)*normal;
      }else{
        p=(joint*vec4(position,1.)).xyz;
        n=mat3(joint)*normal;
      }
    }
    detail=vec3(seat.yz,seat.w);
    inside=p;
    p.x+=seat.x;
    paint=vec4(ink.rgb,float(part));
    vec4 w=modelMatrix*vec4(p,1.);
    eye=cameraPosition-w.xyz;
    lightNormal=mat3(modelMatrix)*n;
    vec4 projected=viewMatrix*w;
    projected.xyz+=love;
    gl_Position=projectionMatrix*projected;
  }
`;
const fragmentShader=`
  uniform vec3 sun;
  uniform float clock;
  uniform vec4 phases;
  uniform vec3 weather;
  uniform vec2 magic;
  varying vec4 paint;
  varying vec3 detail;
  varying vec4 ambient;
  varying vec3 inside;
  varying vec3 lightNormal;
  varying vec3 eye;
  void main(){
    vec2 q=inside.xy;
    float y=q.y/detail.y,hw=detail.x*.5;
    float phase=detail.z;
    if(q.y<0.)discard;
    if(inside.z<.061&&(abs(q.x)>hw||y>1.))discard;
    float wave=ambient.z;
    float light=ambient.y;
    float sway=sin(clock*2.52+.67*phase);
    vec3 c;
    if(paint.a<.5){
      vec2 end=abs(q-vec2(0.,detail.y*.5))-detail.xy*.5+.085;
      if(length(max(end,vec2(0.)))>.085)discard;
      float x=q.x/hw;
      float led=step(.44,fract(phase));
      vec3 dye=mix(vec3(1.,.214,.094),vec3(.106,.876,1.),led);
      vec3 panel=vec3(.037,.043,.112);
      float cell=floor((x+1.)*6.);
      float a=fract(cell*.7625+phase);
      float rib=step(.234,fract((x+1.)*6.));
      float tower=.27+.371*a;
      c=mix(panel,dye,(.079+.52*light+.177*sway+.092*wave)*(.53+.48*y));
      if(y<tower)c=panel*(.63+a*.61);
      if(y<tower-.047&&rib>.5&&fract(y*13.47)<.451)c=mix(c,dye,.27+.53*a);
      if(y>.79&&y<.837&&abs(x)<.8)c=dye;
      if(y>.922)c=panel;
      // Retract shutter strips as the passengers rise to their windows.
      float shutter=.091+.91*ambient.x;
      float slat=fract((abs(x)-shutter)*4.72);
      if(abs(x)>shutter){
        c=mix(vec3(.027,.021,.094),vec3(.176,.23,.325),step(.112,slat));
        if(fract(y*8.)<.143)c*=.44;
        if(abs(x)-shutter<.056)c=dye;
        if(y>.4&&y<.526)c=mod(floor((x-y)*6.1),2.)<1.?vec3(.907,.329,.023):panel;
      }
    }else if(paint.a>7.5){
      c=paint.rgb;
    }else{
      vec3 N=normalize(lightNormal),V=normalize(eye);
      float key=dot(N,normalize(vec3(.53,.79,.267)));
      float rim=1.-abs(dot(N,V));
      vec3 cold=vec3(.449,.38,.57);
      vec3 fill=mix(cold,vec3(.874,.819,.897),smoothstep(-.32,-.237,key));
      fill+=vec3(.226,.214,.148)*smoothstep(.378,.432,key);
      c=paint.rgb*fill;
      c=mix(c,vec3(.034,.776,.947),smoothstep(.694,.769,rim)*.596);
      c*=.735+.265*smoothstep(0.,.12,q.y);
      if(paint.g>.91&&paint.b>.86&&paint.r<.58)c=paint.rgb;
      c+=vec3(.094,.029,.007)*wave;
    }
    gl_FragColor=vec4(c,paint.a<.5?.49:.124);
  }
`;
export function compartment(b,common,seats){
  const joints=Array.from({length:49},()=>new T.Matrix4());
  const act=Array.from({length:7},()=>new T.Vector4());
  const uniforms={...common.uniforms,joints:{value:joints},act:{value:act},seats:{value:seats}};
  const shader=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,side:T.DoubleSide});
  const bank=b.mesh(shader);
  bank.layers.set(3);
  // Unposed model vertices live near the origin, so give the bank its true bound.
  bank.geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.74,.212),4.754);
  return {joints,act,bank};
}
