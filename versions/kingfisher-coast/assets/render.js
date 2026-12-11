/* The scene uses baked face colours and a depth haze. One draw call per coast
   section keeps the numerous pieces of masonry and foliage inexpensive. */
(() => {
  'use strict';
  const K=window.Kingfisher;
  const skyVS=`
    attribute vec2 aPosition;
    varying vec2 vScreen;
    void main() { vScreen=aPosition; gl_Position=vec4(aPosition,0.,1.); }
  `;
  const skyFS=`
    precision highp float;
    varying vec2 vScreen;
    uniform vec3 uForward,uAcross,uUp;
    uniform float uTravel,uTime;
    float hash(float p) { return fract(sin(p*127.13+78.1)*4375.21); }
    float ridge(float p) { return mix(hash(floor(p)),hash(floor(p)+1.),fract(p)); }
    float bank(vec2 p,float seed) {
      float cell=floor(p.x);
      float w=.18+.25*hash(cell+seed);
      float x=(fract(p.x)-.5)/w;
      float bulge=max(0.,1.-x*x);
      float billow=.57+.22*cos(x*6.+seed)+.16*cos(x*12.-seed);
      float y=p.y-(hash(cell+seed+4.)-.5)*.65;
      return bulge*smoothstep(-.18,-.05,y)*(1.-smoothstep(bulge*billow-.09,bulge*billow+.09,y));
    }
    void main() {
      vec3 dir=normalize(uForward+vScreen.x*uAcross+vScreen.y*uUp);
      float az=atan(dir.x,-dir.z);
      float h=dir.y;
      vec3 col=mix(vec3(1.,.865,.689),vec3(.505,.757,.785),smoothstep(-.035,.36,h));
      col=mix(col,vec3(.38,.642,.703),smoothstep(.45,.98,h)*.64);
      vec3 sun=normalize(vec3(-.29,.119,-.95));
      float sd=length(dir-sun);
      col+=vec3(.075,.048,.008)*exp(-sd*6.5);
      col=mix(col,vec3(1.,.945,.749),1.-smoothstep(.037,.0385,sd));
      float cloud=bank(vec2(az*1.32+.26+sin(uTime)*.32,(h-.185)*37.),14.);
      cloud+=bank(vec2(az*2.15+1.65+sin(uTime)*.25,(h-.165)*96.),33.)*.82;
      cloud+=bank(vec2(az*1.73-.72+sin(uTime)*.55,(h-.287)*29.),73.)*.84;
      col=mix(col,vec3(.997,.946,.820),clamp(cloud*.93,0.,1.));
      float a=az+sin(uTravel)*.047;
      float farH=.034+.061*ridge(a*5.+7.)+.038*ridge(a*18.+14.)+.014*ridge(a*53.+85.);
      float nearH=.010+.053*ridge(a*8.+44.)+.016*ridge(a*29.+42.);
      float face=ridge(a*23.+h*14.+76.)*.65+.25*ridge(a*52.-h*21.);
      col=mix(col,mix(vec3(.720,.758,.706),vec3(.817,.804,.729),face),1.-smoothstep(farH-.0008,farH+.0008,h));
      col=mix(col,mix(vec3(.597,.716,.682),vec3(.691,.762,.691),face),1.-smoothstep(nearH-.0008,nearH+.0008,h));
      float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
      gl_FragColor=vec4(col+grain*.005,1.);
    }
  `;
  // Nearby solids cast into one small orthographic map. Packing depth into two
  // colour channels also works on WebGL 1 devices without depth textures.
  const shadowVS=`
    attribute vec3 aPosition;
    uniform mat4 uLight,uModel;
    void main() { gl_Position=uLight*uModel*vec4(aPosition,1.); }
  `;
  const shadowFS=`
    precision highp float;
    void main() {
      float depth=gl_FragCoord.z*255.;
      gl_FragColor=vec4(floor(depth)/255.,fract(depth),0.,1.);
    }
  `;
  const shadowRead=`
    uniform sampler2D uShadow;
    uniform float uTexel;
    varying highp vec3 vShadow;
    float depthAt(vec2 uv) { return dot(texture2D(uShadow,uv).rg,vec2(1.,1./255.)); }
    float shade(vec2 offset,float bias) {
      vec3 p=vShadow+vec3(offset,0.);
      float border=max(abs(p.x-.5),abs(p.y-.5));
      if(border>=.5 || p.z>=1. || p.z<0.) return 0.;
      vec2 tc=p.xy/uTexel-.5;
      vec2 uv=(floor(tc)+.5)*uTexel, f=fract(tc);
      float z=p.z-bias;
      vec4 samples=step(vec4(depthAt(uv),depthAt(uv+vec2(uTexel,0.)),
        depthAt(uv+vec2(0.,uTexel)),depthAt(uv+uTexel)),vec4(z));
      return mix(mix(samples.x,samples.y,f.x),mix(samples.z,samples.w,f.x),f.y)*(1.-smoothstep(.418,.495,border));
    }
  `;
  const waterVS=`
    attribute vec2 aPosition;
    uniform mat4 uVP,uLight;
    varying vec3 vWorld;
    varying highp vec3 vShadow;
    void main() {
      vWorld=vec3(aPosition.x,0.,aPosition.y);
      vShadow=(uLight*vec4(vWorld,1.)).xyz*.5+.5;
      gl_Position=uVP*vec4(vWorld,1.);
    }
  `;
  const waterFS=`
    precision highp float;
    varying vec3 vWorld;
    uniform vec3 uEye,uPhase,uFog;
    uniform float uWaterZ,uTime;
    ${shadowRead}
    float hash(vec2 p) {
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float fleck(vec2 p,float clock,float threshold) {
      float row=floor(p.y);
      p.x+=hash(vec2(row,2.))*12.;
      vec2 id=floor(p);
      float n=hash(id);
      vec2 f=fract(p)-.5;
      f.x+=.11*sin(clock+6.283*n);
      float len=.13+.27*n;
      float tip=max(0.,1.-abs(f.x)/len);
      float line=1.-smoothstep(.018,.060,abs(f.y-.12*sin(f.x*6.+n*5.))-.075*tip);
      return line*smoothstep(.0,.13,tip)*smoothstep(threshold,threshold+.16,n);
    }
    void main() {
      vec2 p=vec2(vWorld.x,mod(vWorld.z+uWaterZ+2048.,4096.)-2048.);
      float dist=length(vWorld-uEye);
      float patch=.5+.5*sin(p.x*.075+sin(p.y*.041)*1.7+p.y*.037);
      vec3 water=mix(vec3(.249,.601,.607),vec3(.354,.710,.660),patch*.71+.14);
      float lane=.5+.5*sin(p.y*.92+p.x*.09+.8*sin(p.x*.12+p.y*.16)+uTime*4.);
      water+=vec3(.023,.028,.018)*smoothstep(.66,.98,lane)*(1.-smoothstep(36.,185.,dist));
      float s=3.65-vWorld.z;
      float rail=22.*(1.-cos(uPhase.x+s*.0164))+13.*sin(uPhase.y+s*.0087)+3.8*sin(uPhase.z+s*.031);
      float trace=(1.-smoothstep(2.1,3.55,abs(vWorld.x-rail-6.8)))*(1.-smoothstep(80.,250.,dist));
      water=mix(water,vec3(.174,.488,.502),trace*.08);
      float wave=fleck(vec2(p.x*.134+p.y*.029,p.y*.56+.13*sin(p.x*.15)),uTime*8.,.65);
      float glint=fleck(vec2(p.x*.28-p.y*.04,p.y*.87+.19*sin(p.x*.22)),uTime*11.,.73);
      vec3 dir=normalize(vWorld-uEye);
      float acrossSun=(dir.x+.29)*3.;
      float road=exp(-acrossSun*acrossSun);
      float local=1.-smoothstep(42.,165.,dist);
      water=mix(water,vec3(.78,.882,.76),wave*(.48+.25*road)*local);
      water=mix(water,vec3(1.,.927,.72),glint*road*.82*local);
      vec2 ripple=vec2(sin(p.y*1.07+uTime*10.),cos(p.y*.71+p.x*.27-uTime*5.))*.82*uTexel;
      water*=mix(vec3(1.),vec3(.64,.79,.84),shade(ripple,.00075));
      float mist=1.-exp(-dist*dist*.000017);
      water=mix(water,mix(vec3(.57,.755,.711),uFog,.41),mist*.93);
      gl_FragColor=vec4(water,1.);
    }
  `;
  const meshVS=`
    attribute vec3 aPosition;
    attribute vec4 aColor;
    uniform mat4 uVP,uModel,uLight;
    uniform vec3 uEye,uFog;
    varying lowp vec3 vColor;
    varying highp vec3 vShadow,vWorld;
    varying mediump float vSurface,vNear,vDirect;
    void main() {
      vec4 pos=uModel*vec4(aPosition,1.);
      float dist=length(pos.xyz-uEye);
      float haze=1.-exp(-pow(dist*.00418,1.63));
      vColor=mix(aColor.rgb,uFog,haze*.96);
      vWorld=pos.xyz; vNear=1.-smoothstep(34.,108.,dist);
      float info=floor(aColor.a*255.+.5);
      vSurface=mod(info,8.); vDirect=floor(info/8.)/31.;
      vShadow=(uLight*pos).xyz*.5+.5;
      gl_Position=uVP*pos;
    }
  `;
  const meshFS=`
    precision highp float;
    varying lowp vec3 vColor;
    varying highp vec3 vWorld;
    varying mediump float vSurface,vNear,vDirect;
    uniform float uWaterZ;
    ${shadowRead}
    float noise(vec2 id) {
      vec3 p=fract(vec3(id.xyx)*vec3(.1051,.1137,.0983));
      p+=dot(p,p.yzx+31.32); return fract((p.x+p.y)*p.z);
    }
    void main() {
      vec3 col=vColor, p=vWorld; p.z=mod(p.z+uWaterZ+2048.,4096.)-2048.;
      if(vNear>.005 && vSurface>.5) {
        if(vSurface<1.5) {
          float row=p.y*1.70+.17, colId=(p.z+.61*p.x)*.70+mod(floor(row),2.)*.5;
          vec2 cell=fract(vec2(colId,row)), edges=min(cell,1.-cell);
          float joint=1.-smoothstep(.008,.043,min(edges.x*1.55,edges.y));
          float block=noise(floor(vec2(colId,row)))-.5;
          col*=1.+vNear*(block*.068-joint*.13);
        } else if(vSurface<2.5) {
          float drift=p.y+.16*sin(p.x*.41+p.z*.24)+.10*sin(p.z*.53+p.x*.13)+p.x*.025;
          float seam=abs(fract(drift*.72)-.5);
          float grain=smoothstep(.1,.8,noise(floor(p.xz*.48)));
          col*=1.+vNear*(.060*(1.-smoothstep(.018,.080,seam))-.032*grain);
        } else if(vSurface<3.5) {
          float grass=noise(floor((p.xz+vec2(.35*sin(p.z),.25*sin(p.x)))*2.1));
          col*=1.+(grass-.5)*.047*vNear;
        } else if(vSurface>4.5) {
          float grit=noise(floor(p.xz*17.));
          col*=1.+(grit-.5)*.17*vNear;
        }
      }
      col*=mix(vec3(1.),vec3(.69,.78,.83),shade(vec2(0.),mix(.0026,.0008,vDirect))*smoothstep(.0,.49,vDirect));
      gl_FragColor=vec4(col,1.);
    }
  `;
  function program(gl,vs,fs,names) {
    const result=gl.createProgram();
    for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]) {
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source); gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(result,shader); gl.deleteShader(shader);
    }
    gl.bindAttribLocation(result,0,'aPosition'); gl.bindAttribLocation(result,1,'aColor');
    gl.linkProgram(result);
    if(!gl.getProgramParameter(result,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(result));
    const p={id:result};
    for(const name of names) p[name]=gl.getUniformLocation(result,name);
    return p;
  }
  function plane(gl,verts) {
    const buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
    return buf;
  }
  const fog=[.744,.784,.712];
  class Painter {
    constructor(canvas,preview) {
      const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true,stencil:false,powerPreference:preview?'low-power':'default'});
      if(!gl) throw new Error('WebGL is unavailable.');
      this.gl=gl;
      this.sky=program(gl,skyVS,skyFS,['uForward','uAcross','uUp','uTravel','uTime']);
      const lightUniforms=['uLight','uShadow','uTexel'];
      this.water=program(gl,waterVS,waterFS,['uVP','uEye','uPhase','uFog','uWaterZ','uTime',...lightUniforms]);
      this.solid=program(gl,meshVS,meshFS,['uVP','uModel','uEye','uFog','uWaterZ',...lightUniforms]);
      this.cast=program(gl,shadowVS,shadowFS,['uModel','uLight']);
      this.light=new Float32Array(16); this.light[15]=1;
      this.lightZ=K.unit([-.57,.76,-.31]);
      this.lightX=K.unit(K.cross([0,1,0],this.lightZ)); this.lightY=K.cross(this.lightZ,this.lightX);
      this.shadowSize=preview?Math.min(896,Math.max(320,96*Math.ceil(Math.max(canvas.width,canvas.height)/96))):1280;
      this.shadowMap=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,this.shadowMap);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,this.shadowSize,this.shadowSize,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      this.depth=gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER,this.depth);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,this.shadowSize,this.shadowSize);
      this.shadowFbo=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,this.shadowFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.shadowMap,0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,this.depth);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw new Error('The shadow framebuffer is incomplete.');
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      for(const p of [this.solid,this.water]) {
        gl.useProgram(p.id); gl.uniform1f(p.uTexel,1/this.shadowSize); gl.uniform1i(p.uShadow,0);
      }
      this.screen=plane(gl,[-1,-1,3,-1,-1,3]);
      this.sea=plane(gl,[-1800,-1800,1800,-1800,-1800,1800,1800,1800]);
      this.vp=new Float32Array(16);
      this.model=new Float32Array(16); this.model[15]=1;
      gl.enableVertexAttribArray(0); gl.depthFunc(gl.LEQUAL);
    }
    buffers(mesh) { return mesh.upload(this.gl); }
    remove(mesh) {
      this.gl.deleteBuffer(mesh.vertex); this.gl.deleteBuffer(mesh.index);
    }
    sunlight(center) {
      const gl=this.gl, m=this.light, x=this.lightX,y=this.lightY,z=this.lightZ;
      const radius=72, depth=108;
      for(let i=0;i<3;i++) { m[i*4]=x[i]/radius; m[i*4+1]=y[i]/radius; m[i*4+2]=-z[i]/depth; }
      m[12]=-K.dot(center,x)/radius; m[13]=-K.dot(center,y)/radius; m[14]=K.dot(center,z)/depth;
      this.shadowing=true;
      gl.bindTexture(gl.TEXTURE_2D,null); gl.bindFramebuffer(gl.FRAMEBUFFER,this.shadowFbo);
      gl.viewport(0,0,this.shadowSize,this.shadowSize); gl.clearColor(1,1,1,1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.25,2);
      gl.disableVertexAttribArray(1); gl.useProgram(this.cast.id); gl.uniformMatrix4fv(this.cast.uLight,false,m);
    }
    view(eye,target,tanY,aspect,s,time) {
      const gl=this.gl,z=K.unit(K.sub(eye,target)),x=K.unit(K.cross([0,1,0],z)),y=K.cross(z,x);
      const near=.48,far=630,az=(far+near)/(near-far),bz=2*far*near/(near-far);
      const sx=1/(tanY*aspect),sy=1/tanY, vp=this.vp;
      for(let i=0;i<3;i++) {
        vp[4*i]=sx*x[i]; vp[4*i+1]=sy*y[i]; vp[4*i+2]=az*z[i]; vp[4*i+3]=-z[i];
      }
      vp[12]=-sx*K.dot(x,eye); vp[13]=-sy*K.dot(y,eye); vp[14]=bz-az*K.dot(z,eye); vp[15]=K.dot(z,eye);
      this.shadowing=false;
      gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindTexture(gl.TEXTURE_2D,this.shadowMap);
      gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST); gl.disableVertexAttribArray(1);
      gl.useProgram(this.sky.id);
      gl.bindBuffer(gl.ARRAY_BUFFER,this.screen); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.uniform3f(this.sky.uForward,-z[0],-z[1],-z[2]);
      gl.uniform3f(this.sky.uAcross,x[0]/sx,x[1]/sx,x[2]/sx);
      gl.uniform3f(this.sky.uUp,y[0]/sy,y[1]/sy,y[2]/sy);
      gl.uniform1f(this.sky.uTravel,(s*.003)%K.TAU); gl.uniform1f(this.sky.uTime,(time*.0044)%K.TAU);
      gl.drawArrays(gl.TRIANGLES,0,3);
      gl.enable(gl.DEPTH_TEST); gl.useProgram(this.water.id);
      gl.bindBuffer(gl.ARRAY_BUFFER,this.sea); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.uniformMatrix4fv(this.water.uVP,false,vp); gl.uniform3fv(this.water.uEye,eye);
      gl.uniformMatrix4fv(this.water.uLight,false,this.light);
      gl.uniform3f(this.water.uPhase,(s*.0164)%K.TAU,(s*.0087+.4)%K.TAU,(s*.031-.66)%K.TAU);
      gl.uniform3fv(this.water.uFog,fog); gl.uniform1f(this.water.uTime,(time*K.TAU/60)%K.TAU);
      gl.uniform1f(this.water.uWaterZ,-(s%4096));
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      gl.useProgram(this.solid.id); gl.enableVertexAttribArray(1);
      gl.uniformMatrix4fv(this.solid.uVP,false,vp); gl.uniform3fv(this.solid.uEye,eye); gl.uniform3fv(this.solid.uFog,fog);
      gl.uniformMatrix4fv(this.solid.uLight,false,this.light); gl.uniform1f(this.solid.uWaterZ,-(s%4096));
    }
    draw(mesh,x,y,z,heading=0,pitch=0,roll=0) {
      const gl=this.gl, m=this.model, cs=Math.cos(heading),sn=Math.sin(heading),cp=Math.cos(pitch),sp=Math.sin(pitch);
      const cr=Math.cos(roll), sr=Math.sin(roll);
      m[0]=cs*cr-sn*sp*sr; m[1]=cp*sr; m[2]=sn*cr+cs*sp*sr;
      m[4]=-cs*sr-sn*sp*cr; m[5]=cp*cr; m[6]=-sn*sr+cs*sp*cr;
      m[8]=-sn*cp; m[9]=-sp; m[10]=cs*cp;
      m[12]=x; m[13]=y; m[14]=z;
      gl.uniformMatrix4fv(this.shadowing?this.cast.uModel:this.solid.uModel,false,m);
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.vertex); gl.vertexAttribPointer(0,3,gl.FLOAT,false,16,0);
      if(!this.shadowing) gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,true,16,12);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.index);
      gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_SHORT,0);
    }
  }
  K.Painter=Painter;
})();
