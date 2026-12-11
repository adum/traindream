(() => {
  'use strict';
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d', { alpha: false });
  const preview = new URLSearchParams(location.search).get('preview') === '1';
  if (preview) document.body.classList.add('preview');
  let width = 900, height = 900, dpr = 1;
  let distance = 0, last = 0, raf = 0;
  const faces = [];
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const mix = (a, b, t) => a + (b - a) * t;

  function resize() {
    width = innerWidth; height = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  addEventListener('resize', resize, { passive: true });
  resize();

  function poly(points, color, stroke) { faces.push({ points, color, stroke }); }
  function box(x, y, z, w, h, d, c) {
    const a=x-w/2,b=x+w/2,bt=y-h/2,t=y+h/2,f=z-d/2,k=z+d/2;
    poly([[a,bt,f],[b,bt,f],[b,t,f],[a,t,f]],c.back||c.side);
    poly([[b,bt,k],[a,bt,k],[a,t,k],[b,t,k]],c.front||c.side);
    poly([[a,bt,k],[a,bt,f],[a,t,f],[a,t,k]],c.left||c.side);
    poly([[b,bt,f],[b,bt,k],[b,t,k],[b,t,f]],c.right||c.side);
    poly([[a,t,f],[b,t,f],[b,t,k],[a,t,k]],c.top||c.side);
    poly([[a,bt,k],[b,bt,k],[b,bt,f],[a,bt,f]],c.bottom||c.side);
  }
  function cylinderZ(x,y,z,r,len,color,n=12) {
    for(let i=0;i<n;i++) {
      const a=i*TAU/n,b=(i+1)*TAU/n;
      const p=[x+Math.cos(a)*r,y+Math.sin(a)*r],q=[x+Math.cos(b)*r,y+Math.sin(b)*r];
      poly([[p[0],p[1],z-len/2],[q[0],q[1],z-len/2],[q[0],q[1],z+len/2],[p[0],p[1],z+len/2]],i%3===0?color.light:color.side);
      poly([[x,y,z+len/2],[p[0],p[1],z+len/2],[q[0],q[1],z+len/2]],color.front||color.side);
      poly([[x,y,z-len/2],[q[0],q[1],z-len/2],[p[0],p[1],z-len/2]],color.front||color.side);
    }
  }
  function cylinderX(x,y,z,r,len,color,n=12) {
    for(let i=0;i<n;i++) {
      const a=i*TAU/n,b=(i+1)*TAU/n;
      const p=[y+Math.cos(a)*r,z+Math.sin(a)*r],q=[y+Math.cos(b)*r,z+Math.sin(b)*r];
      poly([[x+len/2,p[0],p[1]],[x+len/2,q[0],q[1]],[x-len/2,q[0],q[1]],[x-len/2,p[0],p[1]]],i%3===0?color.light:color.side);
      poly([[x+len/2,y,z],[x+len/2,q[0],q[1]],[x+len/2,p[0],p[1]]],color.front||color.side);
      poly([[x-len/2,y,z],[x-len/2,p[0],p[1]],[x-len/2,q[0],q[1]]],color.front||color.side);
    }
  }
  function cylinderY(x,y,z,r,h,color,n=12) {
    for(let i=0;i<n;i++) {
      const a=i*TAU/n,b=(i+1)*TAU/n;
      const p=[x+Math.cos(a)*r,z+Math.sin(a)*r],q=[x+Math.cos(b)*r,z+Math.sin(b)*r];
      poly([[p[0],y-h/2,p[1]],[q[0],y-h/2,q[1]],[q[0],y+h/2,q[1]],[p[0],y+h/2,p[1]]],i%3===0?color.light:color.side);
      poly([[x,y+h/2,z],[p[0],y+h/2,p[1]],[q[0],y+h/2,q[1]]],color.top||color.side);
    }
  }
  function cone(x,y,z,r,h,color,n=8) {
    for(let i=0;i<n;i++) {
      const a=i*TAU/n,b=(i+1)*TAU/n;
      poly([[x,y+h,z],[x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(b)*r,y,z+Math.sin(b)*r]],i%3===0?color.light:color.side);
    }
  }
  function billboard(x,y,z,r,color,n=10) {
    const points=[];
    for(let i=0;i<n;i++) {
      const a=i*TAU/n;
      points.push([x+(camera.right[0]*Math.cos(a)+camera.up[0]*Math.sin(a))*r,y+(camera.right[1]*Math.cos(a)+camera.up[1]*Math.sin(a))*r,z+(camera.right[2]*Math.cos(a)+camera.up[2]*Math.sin(a))*r]);
    }
    poly(points,color);
  }
  function sideBar(x,y1,z1,y2,z2,w,color) {
    const dy=y2-y1,dz=z2-z1,l=Math.hypot(dy,dz)||1,py=-dz/l*w/2,pz=dy/l*w/2;
    poly([[x,y1+py,z1+pz],[x,y2+py,z2+pz],[x,y2-py,z2-pz],[x,y1-py,z1-pz]],color);
  }
  function shadow(x,z,w,d,alpha=.15) {
    poly([[x-w/2,-.09,z-d/2],[x+w/2,-.09,z-d/2],[x+w/2,-.09,z+d/2],[x-w/2,-.09,z+d/2]],`rgba(35,51,37,${alpha})`);
  }
  function pine(x,z,s,seed) {
    shadow(x,z,2.7*s,2.1*s,.1);
    box(x,.65*s,z,.34*s,1.3*s,.34*s,{side:'#73543a',top:'#96734d'});
    cone(x,1.0*s,z,1.45*s,2.8*s,{side:seed%2?'#315e4c':'#3b664d',light:'#527b58'});
    cone(x,2.1*s,z,1.1*s,2.3*s,{side:'#3d6d52',light:'#648868'});
  }
  function broadleaf(x,z,s,seed) {
    shadow(x,z,3.4*s,2.5*s,.12);
    box(x,1.25*s,z,.42*s,2.5*s,.42*s,{side:'#76573c',top:'#9a7950'});
    const colors=seed%2?['#65864f','#7f9c5c']:['#7e914e','#9da75c'];
    for(let i=0;i<7;i++) {
      const a=i*TAU/7,b=(i+1)*TAU/7;
      poly([[x,4.5*s,z],[x+Math.cos(a)*1.65*s,2.25*s,z+Math.sin(a)*1.65*s],[x+Math.cos(b)*1.65*s,2.25*s,z+Math.sin(b)*1.65*s]],i%2?colors[0]:colors[1]);
      poly([[x,2.1*s,z],[x+Math.cos(b)*1.65*s,2.25*s,z+Math.sin(b)*1.65*s],[x+Math.cos(a)*1.65*s,2.25*s,z+Math.sin(a)*1.65*s]],colors[0]);
    }
  }
  function rock(x,z,s,seed) {
    const base=[[x-s,0,z-s*.6],[x+s*.7,0,z-s],[x+s,0,z+s*.5],[x-s*.6,0,z+s]];
    for(let i=0;i<4;i++)poly([[x,s*.85,z],base[i],base[(i+1)%4]],i%2?(seed%2?'#8b8d78':'#9d9982'):'#b4ad91');
  }
  let camera;
  function project(point) {
    const x=point[0]-camera.pos[0],y=point[1]-camera.pos[1],z=point[2]-camera.pos[2];
    return [x*camera.right[0]+y*camera.right[1]+z*camera.right[2],x*camera.up[0]+y*camera.up[1]+z*camera.up[2],x*camera.forward[0]+y*camera.forward[1]+z*camera.forward[2]];
  }
  function clipNear(points) {
    const out=[];
    for(let i=0;i<points.length;i++) {
      const a=points[i],b=points[(i+1)%points.length];
      const ain=a[2]>.15,bin=b[2]>.15;
      if(ain) out.push(a);
      if(ain!==bin) { const t=(.15-a[2])/(b[2]-a[2]); out.push([mix(a[0],b[0],t),mix(a[1],b[1],t),.15]); }
    }
    return out;
  }
  function renderFaces() {
    const focal=Math.min(height,width*1.1)/(2*Math.tan(29*Math.PI/180));
    const draw=[];
    for(const face of faces) {
      const cam=clipNear(face.points.map(project));
      if(cam.length<3) continue;
      let depth=0;
      const pts=cam.map(p=>{depth+=p[2];return [width/2+p[0]*focal/p[2],height/2-p[1]*focal/p[2]];});
      let area=0;
      for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];area+=a[0]*b[1]-b[0]*a[1];}
      if(area>=0)continue;
      draw.push({pts,depth:depth/cam.length,color:face.color,stroke:face.stroke});
    }
    draw.sort((a,b)=>b.depth-a.depth);
    for(const f of draw) {
      ctx.beginPath();ctx.moveTo(f.pts[0][0],f.pts[0][1]);
      for(let i=1;i<f.pts.length;i++)ctx.lineTo(f.pts[i][0],f.pts[i][1]);
      ctx.closePath();ctx.fillStyle=f.color;ctx.fill();
      if(f.stroke){ctx.strokeStyle=f.stroke;ctx.lineWidth=.6;ctx.stroke();}
    }
  }
  function cloud(x,y,s) {
    ctx.fillStyle='rgba(255,250,226,.46)';
    ctx.beginPath();
    ctx.ellipse(x,y,s*1.25,s*.24,0,0,TAU);
    ctx.ellipse(x-s*.38,y-s*.14,s*.52,s*.36,0,0,TAU);
    ctx.ellipse(x+s*.22,y-s*.22,s*.62,s*.44,0,0,TAU);
    ctx.ellipse(x+s*.7,y-s*.07,s*.42,s*.29,0,0,TAU);
    ctx.fill();
  }
  function ridge(base,color,scale,offset) {
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,height);
    for(let x=-40;x<=width+40;x+=24) {
      const u=(x+offset)/width;
      const y=base-(Math.sin(u*8.7)*.055+Math.sin(u*17.3+1.2)*.028+Math.sin(u*3.1)*.04)*scale;
      ctx.lineTo(x,height*y);
    }
    ctx.lineTo(width,height);ctx.closePath();ctx.fill();
  }
  function background() {
    const sky=ctx.createLinearGradient(0,0,0,height);
    sky.addColorStop(0,'#accfc9');sky.addColorStop(.53,'#efdbb3');sky.addColorStop(1,'#f0d6a4');
    ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);
    const sx=width*.76,sy=height*.18,sr=Math.min(width,height)*.066;
    const halo=ctx.createRadialGradient(sx,sy,sr*.2,sx,sy,sr*2.3);
    halo.addColorStop(0,'rgba(255,239,184,.48)');halo.addColorStop(1,'rgba(255,239,184,0)');
    ctx.fillStyle=halo;ctx.fillRect(sx-sr*2.3,sy-sr*2.3,sr*4.6,sr*4.6);
    ctx.fillStyle='#fff0bd';ctx.beginPath();ctx.arc(sx,sy,sr,0,TAU);ctx.fill();
    const drift=(distance*.17)%(width+360);
    cloud((width*.12+drift)%(width+360)-140,height*.15,Math.min(width,height)*.065);
    cloud((width*.55+drift*.65)%(width+360)-140,height*.29,Math.min(width,height)*.045);
    cloud((width*.9+drift*.4)%(width+360)-140,height*.09,Math.min(width,height)*.035);
    ridge(.39,'#b6bea0',1.35,distance*.09);
    ridge(.415,'#96a68a',1,distance*.18);
    ctx.fillStyle='rgba(241,229,190,.22)';ctx.fillRect(0,height*.345,width,height*.09);
  }
  function gableRoof(x,y,z,w,h,d,color) {
    const l=x-w/2,r=x+w/2,f=z-d/2,b=z+d/2;
    poly([[l,y,f],[x,y+h,f],[x,y+h,b],[l,y,b]],color.left||color.side);
    poly([[x,y+h,f],[r,y,f],[r,y,b],[x,y+h,b]],color.right||color.side);
    poly([[l,y,b],[r,y,b],[x,y+h,b]],color.end||color.side);
    poly([[r,y,f],[l,y,f],[x,y+h,f]],color.end||color.side);
  }
  function cottage(x,z,seed) {
    shadow(x,z,5.4,5,.16);
    box(x,1.25,z,4,2.5,4,{side:'#e2cf9f',front:'#f1dfb4',top:'#f4e5bf'});
    gableRoof(x,2.5,z,4.8,1.55,4.8,{side:'#9c513c',left:'#b96444',right:'#814838',end:'#d8bd8e'});
    box(x+.9,3.55,z+.8,.55,1.6,.65,{side:'#725a47',top:'#a38764'});
    const dir=x<0?1:-1,wall=x+dir*2.03;
    box(wall,1.35,z,.06,1.65,.8,{side:'#49665d'});
    for(const dz of [-1.25,1.25]) {
      box(wall,1.65,z+dz,.07,.9,.72,{side:'#f1d393'});
      box(wall+dir*.02,1.65,z+dz,.08,.62,.46,{side:'#71918a'});
    }
  }
  function station(x,z) {
    shadow(x,z,8,10,.15);
    box(x+4.8,.18,z,2.6,.36,10,{side:'#a89877',top:'#d6c6a1'});
    box(x,1.55,z,5,3.1,7.4,{side:'#d7bd87',front:'#ecd5a2',top:'#f1ddb0'});
    gableRoof(x,3.1,z,5.8,1.65,8.2,{side:'#365a50',left:'#4d7060',right:'#2d4b44',end:'#dbc28f'});
    const wall=x+2.53;
    for(const dz of [-2.4,0,2.4]) {
      box(wall,1.9,z+dz,.07,1.15,.95,{side:'#f0d49b'});
      box(wall+.02,1.9,z+dz,.08,.83,.66,{side:'#6e9187'});
    }
    for(const dz of [-4,4]) {
      box(x+4.1,1.6,z+dz,.13,3.2,.13,{side:'#344d43'});
      billboard(x+4.1,3.2,z+dz,.22,'rgba(255,218,133,.9)');
    }
    box(x+4.05,2.5,z,.18,.65,2.8,{side:'#2e5147',top:'#547567'});
    for(const dz of [-2.8,2.8]) {
      box(x+4.9,.72,z+dz,1.2,.12,.42,{side:'#765239',top:'#a47b4e'});
      box(x+4.9,.43,z+dz,.8,.55,.25,{side:'#536052'});
    }
  }
  function telegraph(z) {
    const x=-4.15;
    box(x,2.3,z,.18,4.6,.18,{side:'#66513b',top:'#8a7051'});
    box(x,4.35,z,1.55,.14,.16,{side:'#6d573d',top:'#9b7e56'});
    for(const dx of [-.6,.6])cylinderY(x+dx,4.52,z,.1,.2,{side:'#d6ceb0',top:'#f2e6c6'},6);
    box(x-.6,4.55,z+9,.025,.025,18,{side:'#5b6255'});
    box(x+.6,4.55,z+9,.025,.025,18,{side:'#5b6255'});
  }
  function landscape() {
    const start=Math.floor((distance-36)/18),end=Math.floor((distance+156)/18);
    for(let i=start;i<=end;i++) {
      const z0=i*18-distance,region=((Math.floor(i/7)%4)+4)%4;
      const field=['#829765','#97a36a','#a7a06a','#879b63'][region];
      poly([[-160,-.18,z0],[160,-.18,z0],[160,-.18,z0+18],[-160,-.18,z0+18]],field);
      if(region===1) {
        const side=i%2?-1:1;
        poly([[side*6,-.15,z0+1],[side*29,-.15,z0+1],[side*29,-.15,z0+17],[side*6,-.15,z0+17]],'#b9aa63');
        for(let r=0;r<7;r++) {
          const x=side*(7.5+r*3);
          poly([[x,-.12,z0+2],[x+side*.35,-.12,z0+2],[x+side*.35,-.12,z0+16],[x,-.12,z0+16]],r%2?'#d0bb72':'#a89757');
        }
      }
      if(region===2&&i%7===2) {
        poly([[7,-.13,z0+2],[25,-.13,z0+2],[28,-.13,z0+15],[8,-.13,z0+16]],'#789e98');
        poly([[9,-.11,z0+5],[22,-.11,z0+5],[23,-.11,z0+5.5],[10,-.11,z0+5.5]],'rgba(207,222,191,.55)');
      }
      const count=[5,2,3,4][region];
      for(let j=0;j<count;j++) {
        const r=hash(i*9+j*17),side=j%2?-1:1,x=side*(5.8+r*22),z=z0+hash(i*31+j)*17;
        const s=.65+hash(i*13+j*4)*.85;
        if(region===3||(region===1&&j===0))broadleaf(x,z,s,i+j);else pine(x,z,s,i+j);
      }
      rock((i%2?-1:1)*(3.2+hash(i)*2),z0+hash(i+7)*15,.35+hash(i+2)*.45,i);
      for(let f=0;f<5;f++) {
        const side=f%2?-1:1,x=side*(2.8+hash(i*21+f)*1.4),z=z0+hash(i*18+f)*17;
        poly([[x-.09,.05,z],[x+.09,.05,z],[x,.35+hash(f+i)*.18,z]],f%3?'#e6c46f':'#eee1b4');
      }
      if(i%2===0)telegraph(z0+4);
      if(i%7===2&&region!==0)cottage(i%2?10:-11,z0+8,i);
      if(i%17===3)station(-8,z0+7);
    }
  }
  function track() {
    const railStart=Math.floor((distance-36)/6),railEnd=Math.floor((distance+174)/6);
    for(let i=railStart;i<railEnd;i++) {
      const z=i*6-distance;
      poly([[-1.95,-.06,z],[1.95,-.06,z],[1.95,-.06,z+6.04],[-1.95,-.06,z+6.04]],'#b4a585');
      poly([[-2.15,-.08,z],[-1.95,-.06,z],[-1.95,-.06,z+6.04],[-2.15,-.08,z+6.04]],'#8f8e6e');
      poly([[1.95,-.06,z],[2.15,-.08,z],[2.15,-.08,z+6.04],[1.95,-.06,z+6.04]],'#8f8e6e');
      for(const x of [-1.03,1.03])box(x,.27,z+3,.13,.2,6.04,{side:'#59625b',top:'#d1cbb2'});
    }
    const first=Math.floor((distance-32)/1.65),lastTie=Math.floor((distance+165)/1.65);
    for(let i=first;i<lastTie;i++) {
      const z=i*1.65-distance;
      box(0,.08,z,3.25,.18,.32,{side:'#6e5039',top:i%3?'#8b6846':'#98734d'});
      if(z<55)for(const x of [-1.03,1.03])box(x,.19,z,.34,.06,.4,{side:'#4d554d',top:'#7e8170'});
    }
    const gravelStart=Math.floor((distance-25)/2.7),gravelEnd=Math.floor((distance+90)/2.7);
    for(let i=gravelStart;i<gravelEnd;i++)for(const side of [-1,1]) {
      const x=side*(1.45+hash(i*4+side)*.35),z=i*2.7-distance+hash(i)*.6,s=.07+hash(i+9)*.09;
      poly([[x-s,-.01,z],[x,-.01,z-s],[x+s,-.01,z],[x,-.01,z+s]],i%2?'#c6b894':'#968e74');
    }
  }
  function wheel(x,y,z,r,phase) {
    const dir=Math.sign(x),outer=x+dir*.15;
    cylinderX(x,y,z,r,.28,{side:'#293c37',light:'#45534a',front:'#263832'},12);
    cylinderX(x+dir*.13,y,z,r*.74,.06,{side:'#a94835',light:'#c85d3e',front:'#b74e37'},12);
    for(let i=0;i<6;i++) {
      const a=phase+i*TAU/6;
      sideBar(outer+dir*.05,y,z,y+Math.cos(a)*r*.63,z+Math.sin(a)*r*.63,.065,'#e1b068');
    }
    cylinderX(outer+dir*.06,y,z,r*.16,.09,{side:'#d5a25d',front:'#f0cb82'},8);
  }
  function train(bob) {
    shadow(0,-2.1,3.6,14.5,.22);
    const wheelY=.95+bob,phase=-distance/.63;
    for(const x of [-1.18,1.18])for(const z of [-1.05,1.05,3])wheel(x,wheelY,z,.63,phase);
    box(0,1.13+bob,1,2.5,.42,6.35,{side:'#713d32',top:'#a9573e',front:'#8e4434'});
    box(0,1.4+bob,1,2.62,.13,6.4,{side:'#d09a58',top:'#e0b66f'});
    cylinderZ(0,2.05+bob,1.6,.88,3.75,{side:'#b94f38',light:'#dc7950',front:'#ca6846'},14);
    for(const z of [.35,2.25])cylinderZ(0,2.05+bob,z,.91,.09,{side:'#623e33',light:'#d2a15c',front:'#7e4937'},14);
    cylinderZ(0,2.05+bob,3.53,.73,.16,{side:'#2d423b',light:'#536459',front:'#344c43'},14);
    box(0,2.37+bob,-1.2,2.3,2.65,1.8,{side:'#aa4534',right:'#bd5139',left:'#913c31',top:'#c25b3d'});
    box(0,3.76+bob,-1.2,2.68,.24,2.15,{side:'#263d37',top:'#4a6051'});
    for(const side of [-1,1]) {
      box(side*1.17,2.75+bob,-1.18,.08,1.12,1.18,{side:'#eed6a0'});
      box(side*1.22,2.75+bob,-1.18,.06,.82,.86,{side:'#60837b',top:'#a9c2ac'});
      sideBar(side*1.26,2.38+bob,-1.5,3.12+bob,-.9,.055,'rgba(221,234,202,.55)');
      box(side*1.19,1.75+bob,-1.18,.07,.34,.64,{side:'#e5bd74'});
    }
    cylinderY(0,3.25+bob,2.85,.28,1.35,{side:'#293c37',light:'#4c5b4d',top:'#65705b'},12);
    cylinderY(0,3.94+bob,2.85,.41,.2,{side:'#263832',light:'#536052',top:'#35473e'},12);
    cylinderY(0,2.98+bob,1.1,.3,.5,{side:'#c28d4f',light:'#e5b96d',top:'#edca83'},10);
    cylinderZ(0,2.25+bob,3.7,.23,.28,{side:'#d4a35c',light:'#f0cd83',front:'#ffe3a0'},10);
    for(const x of [-.78,.78])cylinderZ(x,1.12+bob,4.22,.16,.32,{side:'#2d3d37',front:'#556157'},8);
    poly([[-1.25,.6+bob,4.55],[1.25,.6+bob,4.55],[1.1,1.08+bob,3.88],[-1.1,1.08+bob,3.88]],'#8e4535');
    for(const x of [-1.18,1.18]) {
      const offset=Math.sin(phase)*.15;
      sideBar(x+Math.sign(x)*.27,wheelY+offset,-1.05,wheelY-offset,3,.13,'#d9b273');
    }
    box(0,1.05+bob,-3.25,.3,.22,1.5,{side:'#3b453c',top:'#697062'});
    for(const x of [-1.12,1.12])for(const z of [-7.35,-4.85])wheel(x,.87+bob,z,.49,phase*1.25);
    box(0,1.08+bob,-6.1,2.4,.4,4.85,{side:'#703d31',top:'#a5533b'});
    box(0,2.15+bob,-6.1,2.28,2.15,4.5,{side:'#31574b',right:'#3f6756',left:'#294b43',front:'#4a705c'});
    box(0,3.13+bob,-6.1,2.34,.17,4.58,{side:'#e6d3a5',top:'#f1dfb4'});
    box(0,3.31+bob,-6.1,2.55,.24,4.85,{side:'#263e38',top:'#506858'});
    for(const side of [-1,1])for(let j=0;j<3;j++) {
      const z=-7.55+j*1.45;
      box(side*1.17,2.35+bob,z,.08,1.02,1.02,{side:'#e9d5a8'});
      box(side*1.22,2.35+bob,z,.06,.76,.76,{side:j===1?'#edc77d':'#88a99a',top:'#c5d4b5'});
      sideBar(side*1.26,2.04+bob,z-.27,2.65+bob,z+.25,.04,'rgba(238,236,194,.48)');
    }
    box(0,2.08+bob,-8.38,.82,1.7,.08,{side:'#e0c99a'});
    box(0,2.38+bob,-8.44,.56,.74,.06,{side:'#78998c'});
    billboard(0,1.48+bob,-8.52,.17,'#f4b867',10);
    for(const x of [-.75,.75])cylinderZ(x,1.06+bob,-8.55,.14,.25,{side:'#2e4039',front:'#5c6657'},8);
    for(let i=0;i<12;i++) {
      const age=(i/12+distance*.065)%1;
      const x=-age*1.35+Math.sin(i*2.4+distance*.08)*age*.32;
      const y=4.13+bob+age*3.7,z=2.85-age*9.5,r=.25+age*.88;
      billboard(x,y,z,r,`rgba(249,244,218,${(1-age)*.34})`,12);
    }
  }
  function draw(now) {
    const dt=last?Math.min((now-last)/1000,.05):0;last=now;
    distance+=dt*4.2;
    const bob=Math.sin(distance*2.8)*.025;
    camera={pos:[7.5,8.5,-18.5],target:[0,1.5,15]};
    const f=camera.target.map((v,i)=>v-camera.pos[i]);const fl=Math.hypot(...f);camera.forward=f.map(v=>v/fl);
    camera.right=[camera.forward[2],0,-camera.forward[0]];const rl=Math.hypot(...camera.right);camera.right=camera.right.map(v=>v/rl);
    camera.up=[camera.right[2]*camera.forward[1]-camera.right[1]*camera.forward[2],camera.right[0]*camera.forward[2]-camera.right[2]*camera.forward[0],camera.right[1]*camera.forward[0]-camera.right[0]*camera.forward[1]];
    faces.length=0;ctx.setTransform(dpr,0,0,dpr,0,0);background();
    landscape();track();train(bob);
    renderFaces();
    const placeText=['Pinewood Reach','Sunmeadow Fields','Amberwater Valley','The Orchard Line'][Math.floor(distance/126)%4];
    const mileText=(distance/1000).toFixed(1)+' km · taking the scenic route';
    if(place.textContent!==placeText)place.textContent=placeText;
    if(mile.textContent!==mileText)mile.textContent=mileText;
    raf=requestAnimationFrame(draw);
  }
  const sound=document.getElementById('sound'),soundLabel=document.getElementById('sound-label');
  const mile=document.getElementById('mile'),place=document.getElementById('place');
  let audio=null,soundOn=false;
  function makeAudio() {
    const AudioContext=window.AudioContext||window.webkitAudioContext;
    if(!AudioContext)throw new Error('Web Audio is unavailable');
    const context=new AudioContext(),master=context.createGain();
    master.gain.value=0;master.connect(context.destination);
    const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate),data=buffer.getChannelData(0);
    let brown=0;
    for(let i=0;i<data.length;i++){brown=(brown+(Math.random()*2-1)*.025)/1.025;data[i]=brown*4.2;}
    const noise=context.createBufferSource();noise.buffer=buffer;noise.loop=true;
    const filter=context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=620;filter.Q.value=.5;
    const rumble=context.createGain();rumble.gain.value=.3;
    noise.connect(filter);filter.connect(rumble);rumble.connect(master);noise.start();
    const chug=context.createGain();chug.gain.value=.11;
    const band=context.createBiquadFilter();band.type='bandpass';band.frequency.value=190;band.Q.value=.8;
    noise.connect(band);band.connect(chug);chug.connect(master);
    const pulse=context.createOscillator(),depth=context.createGain();pulse.type='sine';pulse.frequency.value=2.8;depth.gain.value=.085;
    pulse.connect(depth);depth.connect(chug.gain);pulse.start();
    const hum=context.createOscillator(),humGain=context.createGain();hum.type='triangle';hum.frequency.value=54;humGain.gain.value=.025;
    hum.connect(humGain);humGain.connect(master);hum.start();
    return {context,master};
  }
  function whistle() {
    if(!audio||!soundOn)return;
    const {context,master}=audio,now=context.currentTime;
    const tone=context.createOscillator(),gain=context.createGain();tone.type='sine';tone.frequency.setValueAtTime(690,now);tone.frequency.exponentialRampToValueAtTime(520,now+1.15);
    gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.045,now+.09);gain.gain.exponentialRampToValueAtTime(.001,now+1.2);
    tone.connect(gain);gain.connect(master);tone.start(now);tone.stop(now+1.25);
  }
  sound.addEventListener('click',async()=>{
    if(preview)return;
    const requested=!soundOn;
    try {
      if(!audio)audio=makeAudio();
      soundOn=requested;
      if(soundOn){await audio.context.resume();whistle();}
      audio.master.gain.setTargetAtTime(soundOn ? 0.7 : 0,audio.context.currentTime,.07);
      if(!soundOn)audio.context.suspend();
    } catch(error) {
      soundOn=false;
      soundLabel.textContent='Sound unavailable';
      sound.setAttribute('aria-label','Sound unavailable');
      sound.title='Sound unavailable';
      return;
    }
    sound.setAttribute('aria-pressed',String(soundOn));
    sound.setAttribute('aria-label',soundOn?'Turn sound off':'Turn sound on');
    sound.title=soundOn?'Sound on':'Sound off';
    soundLabel.textContent=soundOn?'Sound on':'Sound off';
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(raf);raf=0;last=0;if(audio)audio.context.suspend();}
    else {if(!raf)raf=requestAnimationFrame(draw);if(audio&&soundOn)audio.context.resume();}
  });
  raf=requestAnimationFrame(draw);
})();
