/* Shared geometry for the rolling stock, masonry, and islands. Coordinates are metres. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const mod = (n, d) => ((n % d) + d) % d;
  function random(seed) {
    let state = seed | 0;
    return () => {
      let t = state += 0x6d2b79f5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function tint(color, amount) {
    const r = Math.min(255, (color >> 16) * amount) | 0;
    const g = Math.min(255, ((color >> 8) & 255) * amount) | 0;
    const b = Math.min(255, (color & 255) * amount) | 0;
    return r << 16 | g << 8 | b;
  }
  const sub = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  function unit(v) {
    const len = Math.hypot(v[0],v[1],v[2]) || 1;
    return [v[0]/len,v[1]/len,v[2]/len];
  }
  function lerpPoint(a,b,t) { return [mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]; }

  class Mesh {
    constructor(origin = 0) {
      this.vertices = [];
      this.indices = [];
      this.origin = origin;
      this.surface = 0;
    }
    face(points, color, light) {
      let cool = 0, direct = .72;
      if (light === undefined) {
        const a=points[0], b=points[1], c=points[2];
        const ax=b[0]-a[0], ay=b[1]-a[1], az=b[2]-a[2];
        const bx=c[0]-a[0], by=c[1]-a[1], bz=c[2]-a[2];
        const nx=ay*bz-az*by, ny=az*bx-ax*bz, nz=ax*by-ay*bx;
        const len=Math.hypot(nx,ny,nz) || 1;
        const sun=Math.max(0,(-.57*nx+.76*ny-.31*nz)/len);
        direct=sun;
        light=.73+.26*sun+.09*Math.max(0,ny/len);
        cool=1-sun;
      }
      const r=clamp((color>>16)*light,0,255)|0;
      const g=clamp(((color>>8)&255)*light+cool*2,0,255)|0;
      const b=clamp((color&255)*light+cool*6,0,255)|0;
      const surface=this.surface+8*Math.round(Math.min(1,direct)*31);
      const packed = r | g << 8 | b << 16 | surface << 24;
      const base=this.vertices.length/4;
      for (const p of points) this.vertices.push(p[0],p[1],p[2]+this.origin,packed);
      for (let i=1; i<points.length-1; i++) this.indices.push(base,base+i,base+i+1);
    }
    quad(a,b,c,d,color,light) { this.face([a,b,c,d],color,light); }
    tri(a,b,c,color,light) { this.face([a,b,c],color,light); }
    sides(low,high,color) {
      for (let i=0;i<low.length;i++) {
        const j=(i+1)%low.length;
        this.quad(low[i],high[i],high[j],low[j],color);
      }
    }
    cap(ring,color,light) { this.face(ring.slice().reverse(),color,light); }
    box(x,y,z,w,h,d,color,yaw=0) {
      const cs=Math.cos(yaw), sn=Math.sin(yaw);
      const low=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+cs*u+sn*v,y-h/2,z-sn*u+cs*v]);
      const high=low.map(p=>[p[0],p[1]+h,p[2]]);
      this.sides(low,high,color);
      this.cap(high,color);
      this.face(low,color);
    }
    beam(a,b,width,height,color,ends=true) {
      const dx=b[0]-a[0], dz=b[2]-a[2], inv=width*.5/(Math.hypot(dx,dz)||1);
      const nx=-dz*inv, nz=dx*inv, h=height*.5;
      const corners=p=>[[p[0]-nx,p[1]-h,p[2]-nz],[p[0]+nx,p[1]-h,p[2]+nz],
        [p[0]+nx,p[1]+h,p[2]+nz],[p[0]-nx,p[1]+h,p[2]-nz]];
      const l=corners(a), r=corners(b);
      for(let i=0;i<4;i++) {
        const j=(i+1)%4;
        this.quad(l[i],r[i],r[j],l[j],color);
      }
      if(ends) { this.face(l,color); this.cap(r,color); }
    }
    rod(a,b,r0,r1,color,n=8) {
      const axis=unit(sub(b,a));
      const side=unit(cross(Math.abs(axis[1])>.9?[0,0,1]:[0,1,0],axis));
      const side2=cross(side,axis);
      const lo=[], hi=[];
      for(let i=0;i<n;i++) {
        const t=TAU*i/n, cs=Math.cos(t), sn=Math.sin(t);
        const x=side[0]*cs+side2[0]*sn,y=side[1]*cs+side2[1]*sn,z=side[2]*cs+side2[2]*sn;
        lo.push([a[0]+x*r0,a[1]+y*r0,a[2]+z*r0]);
        hi.push([b[0]+x*r1,b[1]+y*r1,b[2]+z*r1]);
      }
      this.sides(lo,hi,color);
      if(r1>0) this.cap(hi,color);
      if(r0>0) this.face(lo,color);
    }
    post(x,z,y,h,r0,r1,color,n=9) { this.rod([x,y,z],[x,y+h,z],r0,r1,color,n); }
    upload(gl) {
      const source=this.vertices, data=new ArrayBuffer(source.length*4);
      const pos=new Float32Array(data), rgba=new Uint32Array(data);
      for(let i=0;i<source.length;i+=4) {
        pos[i]=source[i]; pos[i+1]=source[i+1]; pos[i+2]=source[i+2]; rgba[i+3]=source[i+3];
      }
      if(source.length/4>65535) throw new Error('A scenery section exceeded the mesh index limit.');
      const vertex=gl.createBuffer(), index=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,vertex);
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(this.indices),gl.STATIC_DRAW);
      return {vertex,index,count:this.indices.length};
    }
  }

  function pathX(s) {
    return 22*(1-Math.cos(s*.0164))+13*Math.sin(s*.0087+.4)+3.8*Math.sin(s*.031-.66);
  }
  function slope(s) { return 22*.0164*Math.sin(s*.0164)+13*.0087*Math.cos(s*.0087+.4)+3.8*.031*Math.cos(s*.031-.66); }
  function level(s) { return 9.1+1.02*Math.sin(s*.0092)+.32*Math.sin(s*.028); }
  function track(s,offset=0,y=level(s)) {
    const dx=slope(s), inv=1/Math.hypot(1,dx);
    return [pathX(s)+offset*inv,y,-s+offset*dx*inv];
  }
  const districts=['Lantern Sound','Cypress Narrows','Ochre Needles','The Salt Gardens'];
  const district=s=>mod(Math.floor((s+64)/320),districts.length);
  window.Kingfisher={TAU,clamp,mix,mod,random,tint,sub,cross,dot,unit,lerpPoint,Mesh,pathX,slope,level,track,district,districts};
})();
