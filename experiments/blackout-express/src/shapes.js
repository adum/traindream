import * as T from 'three';
export const PI=Math.PI, TAU=2*PI, {sin,cos,abs,min,max,sqrt,pow,atan,atan2,floor,round}=Math;
export const mix=(a,b,t)=>a+(b-a)*t, sat=t=>max(0,min(1,t)), ease=t=>t*t*(3-2*t);
export const smooth=(a,b,x)=>ease(sat((x-a)/(b-a)));
export const tint=(c,f)=>min(255,round((c>>16)*f))*65536+min(255,round((c>>8&255)*f))*256+min(255,round((c&255)*f));
export const blend=(a,b,t)=>round(mix(a>>16,b>>16,t))*65536+round(mix(a>>8&255,b>>8&255,t))*256+round(mix(a&255,b&255,t));
export function random(seed){
  let h=(Math.imul(seed,0x5bd1e995)+17484833)|0;
  return (a=0,b=1)=>{ h=h+0x6D2B79F5|0; let z=h;
    z=Math.imul(z^z>>>15,z|1); z^=z+Math.imul(z^z>>>7,z|61);
    return mix(a,b,((z^z>>>14)>>>0)/4294967296) };
}
const norm=([x,y,z])=>{const d=1/(Math.hypot(x,y,z)||1);return [x*d,y*d,z*d]};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
export function face(a,b,c){return norm(cross(sub(b,a),sub(c,a)))}
const rings=[];
function ring(n){
  if(!rings[n])rings[n]=Array.from({length:n},(_,i)=>[sin(TAU*i/n),cos(TAU*i/n)]);
  return rings[n];
}
// Pack each piece of countryside into a few contiguous, indexed buffers.
export class Batch{
  constructor(){
    this.v=[]; this.ix=[]; this.m=new T.Matrix4();this.stack=[];
  }
  push(x=0,y=0,z=0,yaw=0,pitch=0,roll=0){
    this.stack.push(this.m);
    this.m=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')).setPosition(x,y,z).premultiply(this.m);
  }
  pop(){this.m=this.stack.pop()}
  vertex(x,y,z,a,b,c,color,k=0){
    const e=this.m.elements,i=this.v.length/10;
    this.v.push(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14],
      e[0]*a+e[4]*b+e[8]*c,e[1]*a+e[5]*b+e[9]*c,e[2]*a+e[6]*b+e[10]*c,(color>>16)/255,(color>>8&255)/255,(color&255)/255,k);
    return i;
  }
  tri(a,b,c,col,k=0,n=face(a,b,c)){
    const i=this.vertex(...a,...n,col,k);this.vertex(...b,...n,col,k);this.vertex(...c,...n,col,k);
    this.ix.push(i,i+1,i+2);
  }
  quad(a,b,c,d,col,k=0,n=face(a,b,c),top=col){
    const i=this.vertex(...a,...n,col,k);this.vertex(...b,...n,col,k);
    this.vertex(...c,...n,top,k);this.vertex(...d,...n,top,k);
    this.ix.push(i,i+1,i+2,i,i+2,i+3);
  }
  box(x,y,z,w,h,d,color,k=0){
    const l=x-w*.5,r=x+w*.5,b=y-h*.5,t=y+h*.5,u=z-d*.5,v=z+d*.5;
    const a=[l,b,u],f=[l,b,v],c=[r,b,v],g=[r,b,u],j=[l,t,u],p=[l,t,v],m=[r,t,v],s=[r,t,u];
    this.quad(f,c,m,p,color,k,[0,0,1]); this.quad(g,a,j,s,color,k,[0,0,-1]);
    this.quad(c,g,s,m,color,k,[1,0,0]); this.quad(a,f,p,j,color,k,[-1,0,0]);
    this.quad(p,m,s,j,color,k,[0,1,0]); this.quad(a,g,c,f,color,k,[0,-1,0]);
  }
  // Surface of revolution, profile entries are [height, radius, optional colour].
  lathe(x,y,z,rows,col,n=12,k=0,rz=1,flat=false){
    const circle=ring(n);
    for(let r=1;r<rows.length;r++){
      const [y0,r0,c0=col]=rows[r-1],[y1,r1,c1=c0]=rows[r];
      const d=Math.hypot(r0-r1,y1-y0)||1,ny=(r0-r1)/d,h=(y1-y0)/d;
      let base=this.v.length/10;
      for(let j=0;j<n;j++){
        const [a,b]=circle[j],[a1,b1]=circle[(j+1)%n];
        if(flat){
          this.quad([x+r0*a,y+y0,z+r0*b*rz],[x+r0*a1,y+y0,z+r0*b1*rz],[x+r1*a1,y+y1,z+r1*b1*rz],[x+r1*a,y+y1,z+r1*b*rz],c0,k,norm([(a+a1)*h*.5,ny,(b+b1)*h*.5/rz]),c1);
        }else{
          const i=this.vertex(x+r0*a,y+y0,z+r0*b*rz,a*h,ny,b*h/rz,c0,k);
          this.vertex(x+r1*a,y+y1,z+r1*b*rz,a*h,ny,b*h/rz,c1,k);
          const m=j===n-1?base:i+2;this.ix.push(i,m,m+1,i,m+1,i+1);
        }
      }
    }
  }
  cyl(x,y,z,r,h,col,n=12,k=0,r2=r,rz=1,flat=false){
    this.lathe(x,y,z,[[-h*.5,0],[-h*.5,r],[h*.5,r2],[h*.5,0]],col,n,k,rz,flat)
  }
  oval(x,y,z,w,h,d,col,n=9,l=5,k=0,shade=1){
    const circle=ring(n);
    for(let i=0;i<=l;i++){
      let a=PI*(i/l-.5),f=cos(a),s=sin(a),c=shade===1?col:tint(col,mix(shade,1,i/l));
      for(let j=0;j<n;j++){
        const u=f*circle[j][0],v=f*circle[j][1];
        let ix=this.vertex(x+w*u,y+h*s,z+d*v,u,s,v,c,k);
        if(i){let m=j===n-1?ix-n+1:ix+1;this.ix.push(ix-n,m-n,m,ix-n,m,ix)}
      }
    }
  }
  beam(a,b,r,col,k=0,n=6,r2=r){
    const v=sub(b,a),l=Math.hypot(...v);
    this.push((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,atan2(v[0],v[2]),Math.acos(max(-1,min(1,v[1]/(l||1)))));
    this.lathe(0,0,0,[[-l/2,r],[l/2,r2]],col,n,k);this.pop();
  }
  // Chamfered strip laid through a set of sections, sharing vertices along its length.
  strip(a,b,c,k=0,normal=[0,1,0]){
    const base=this.v.length/10;
    for(let i=0;i<a.length;i++){
      let col=typeof c==='number'?c:c[i],no=typeof normal[0]==='number'?normal:normal[i];
      const j=this.vertex(...a[i],...no,col,k);this.vertex(...b[i],...no,col,k);
      if(j>base)this.ix.push(j-2,j-1,j,j,j-1,j+1);
    }
  }
  mesh(mat){
    let g=new T.BufferGeometry();
    const buffer=new T.InterleavedBuffer(new Float32Array(this.v),10);
    for(const [key,count,start] of [['position',3,0],['normal',3,3],['ink',4,6]])
      g.setAttribute(key,new T.InterleavedBufferAttribute(buffer,count,start));
    g.setIndex(this.ix);g.computeBoundingSphere();
    this.v=null;this.ix=null;
    return new T.Mesh(g,mat);
  }
}
