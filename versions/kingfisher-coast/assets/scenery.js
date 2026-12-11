(() => {
  'use strict';
  const K=window.Kingfisher;
  const {Mesh,TAU,random,tint,mix,mod,track,level,district}=K;
  const SPAN=16, CHUNK=64;
  const stone=0xe5ac79, edge=0xffdead, iron=0x375b59;

  function bridge(m,start,rand) {
    m.surface=1;
    const end=start+SPAN, spring=1.6, pier=1.02;
    const height=s=>level(s)-1.04;
    const p=(s,n,y)=>track(s,n,y);
    // Two curved spandrels enclose a real opening with a stone soffit.
    const arc=[];
    for(let i=0;i<=10;i++) {
      const t=Math.PI*i/10;
      const s=start+SPAN/2-(SPAN/2-pier)*Math.cos(t);
      arc.push([s,spring+(height(s)-spring-1.18)*Math.sin(t)]);
    }
    const profile=[[start,-.6],[start+pier,-.6],...arc,[end-pier,-.6],[end,-.6]];
    for(let i=0;i<profile.length-1;i++) {
      const [a,u]=profile[i], [b,v]=profile[i+1];
      for(const side of [-1,1]) {
        const n=side*2.12;
        if(a!==b) {
          const face=[p(a,n,u),p(b,n,v),p(b,n,height(b)),p(a,n,height(a))];
          if(side<0) face.reverse();
          m.face(face,tint(stone,.99+rand()*.025));
        }
      }
      m.quad(p(a,-2.12,u),p(b,-2.12,v),p(b,2.12,v),p(a,2.12,u),0xbf8768);
    }
    // Projecting voussoirs trace the arch at both faces.
    for(let i=0;i<arc.length-1;i++) {
      const [a,u]=arc[i], [b,v]=arc[i+1], t=(i+.5)*Math.PI/10;
      const dx=-.42*Math.cos(t), dy=.52*Math.sin(t);
      for(const side of [-1,1]) {
        const n=side*2.153;
        const face=[p(a,n,u),p(b,n,v),p(b+dx,n,v+dy),p(a+dx,n,u+dy)];
        if(side<0) face.reverse();
        m.face(face,tint(0xffdaab,.86+rand()*.14));
      }
    }
    const foot=track(start,0,0);
    m.post(foot[0],foot[2],-.35,2.63,2.62,2.23,0xc48d70,8);
    m.post(foot[0],foot[2],2.18,.24,2.32,2.27,edge,8);
    m.surface=0;

    for(let j=0;j<4;j++) {
      const a=start+j*4, b=a+4;
      m.beam(p(a,0,level(a)-.89),p(b,0,level(b)-.89),4.65,.33,edge,false);
      m.surface=5;
      m.beam(p(a,0,level(a)-.60),p(b,0,level(b)-.60),4.40,.32,0x979783,false);
      m.surface=0;
      for(const n of [-.89,.89]) {
        m.beam(p(a,n,level(a)-.13),p(b,n,level(b)-.13),.115,.23,0x56696a,false);
        m.beam(p(a,n,level(a)-.026),p(b,n,level(b)-.026),.15,.065,0xd7d1ac,false);
      }
      for(const n of [-2.14,2.14]) {
        const at=p(a,n,level(a)-.48);
        m.box(at[0],at[1]+.35,at[2],.14,.78,.16,iron);
        m.beam(p(a,n,level(a)+.24),p(b,n,level(b)+.24),.09,.082,0x658078,false);
      }
    }
    for(let j=0;j<20;j++) {
      const s=start+(j+.5)*.8;
      m.beam(p(s,-1.48,level(s)-.33),p(s,1.48,level(s)-.33),.245,.22,tint(0x826f59,.91+rand()*.14));
    }
  }

  function disc(m,x,y,z,rx,rz,color,n=10) {
    const ring=[];
    for(let i=0;i<n;i++) ring.push([x+rx*Math.cos(TAU*i/n),y,z+rz*Math.sin(TAU*i/n)]);
    m.cap(ring,color,1);
  }
  const palettes=[
    {toe:0xbe8167,base:0xde946d,band:0xf5c49a,wall:0xe9ac7e,lip:0xffdeb2,top:0xa6ad74},
    {toe:0x8c8471,base:0xb2a17d,band:0xdecda2,wall:0xcab38c,lip:0xd8c69b,top:0x8da570},
    {toe:0xb16957,base:0xd78860,band:0xffc58b,wall:0xe29766,lip:0xfbd39b,top:0xdab87b},
    {toe:0xc49089,base:0xe2aa93,band:0xffddad,wall:0xeac39c,lip:0xf4dcaa,top:0xc3bb84}
  ];

  function island(m,x,z,rx,rz,h,kind,rand,options={}) {
    const pal=palettes[kind], n=options.n||15;
    const top=options.top||pal.top, phi=rand()*TAU, phi2=rand()*TAU;
    let shiftX=(rand()-.5)*rx*.37;
    const shiftZ=(rand()-.5)*rz*.30, skew=(rand()-.5)*.57;
    const needle=kind===2 && h>rx*.98;
    if(needle) shiftX+=Math.cos(phi2)*Math.min(rx*.72,h*.23);
    const hoodoo=needle && Math.sin(phi)>.36;
    const startVertex=m.vertices.length;
    let clearanceShift=0;
    const verts=[];
    for(let i=0;i<n;i++) {
      const a=TAU*(i+.2*rand())/n, sn=Math.sin(a), cs=Math.cos(a);
      const r=.93+.13*Math.sin(3*a+phi)+.105*Math.cos(2*a+phi2)+rand()*.145;
      verts.push({x:(cs+skew*sn)*r*rx,z:sn*r*rz,lift:.74+.37*rand(),cut:rand(),shore:.5+.5*Math.sin(a-phi2),shade:.92+.11*rand()});
    }
    const rings=[
      [.032,1.15,0x6fbdae], [.067,1.10,0x6fbdae], [.105,1.072,0xb9dfc4],
      [.17,1.04,0xf5dfab], [Math.max(.28,h*.09),1.0,0xf2d39c],
      [h*.24,.94,pal.toe],[h*.51,.83,pal.base],[h*.545,.847,pal.band],
      [h*.77,.77,pal.wall],[h*.89,.74,pal.lip],[h*.94,.75,pal.lip],[h,.70,top]
    ];
    let previous;
    const landing=options.landing?[]:null;
    const shoreFace=verts.reduce((best,v,i)=>v.x/rx*.63+v.z/rz*.78>verts[best].x/rx*.63+verts[best].z/rz*.78?i:best,0);
    for(let k=0;k<rings.length;k++) {
      const [y0,rad,col]=rings[k], t=Math.max(0,Math.min(1,y0/h));
      const now=verts.map(v=>{
        const beach=k<5?Math.pow(1-k/5,2)*v.shore*.22:0;
        const neck=hoodoo?Math.max(0,1-Math.abs(t-.76)/.20)*.31:0;
        const taper=needle?Math.pow(t,1.35)*(hoodoo?.17:.38+.13*Math.cos(phi)):0;
        const rad2=rad+beach+(k>4&&k<10?(v.cut-.5)*.13:0)-taper-neck;
        const y=k>4&&k<10?Math.min(h*.925,y0*v.lift):y0;
        return [x+v.x*rad2+shiftX*t,y,z+v.z*rad2+shiftZ*t];
      });
      if(options.side) for(const point of now) {
        const s=-point[2], side=options.side;
        if(k<rings.length-1 && point[1]<level(s)-1.2) continue;
        const gap=side>0?10.6:6.4;
        const required=gap*Math.hypot(1,K.slope(s))-side*(point[0]-K.pathX(s));
        clearanceShift=Math.max(clearanceShift,required);
      }
      if(landing && k>=4) {
        const entry=K.lerpPoint(now[shoreFace],now[(shoreFace+1)%n],.12+.73*t);
        entry[0]+=.44; entry[2]+=.43;
        landing.push(entry);
      }
      m.surface=k<4?4:k<11?2:3;
      if(previous) for(let i=0;i<n;i++) {
        const j=(i+1)%n;
        const c=tint(col,k<5?1:verts[i].shade);
        if(k===6 || k===8) {
          m.tri(previous[i],now[i],now[j],c);
          m.tri(previous[i],now[j],previous[j],tint(c,1.015));
        } else m.quad(previous[i],now[i],now[j],previous[j],c,k<=3?1:undefined);
      }
      previous=now;
    }
    const cx=x+shiftX, cz=z+shiftZ;
    for(let i=0;i<n;i++) m.tri([cx,h,cz],previous[(i+1)%n],previous[i],tint(top,.989+rand()*.025),1);
    m.surface=0;
    // Translate the whole headland together, including its landing, when a
    // meander would put the cliff or its trees inside the railway clearance.
    const dx=clearanceShift*(options.side||0);
    if(dx) {
      for(let i=startVertex;i<m.vertices.length;i+=4) m.vertices[i]+=dx;
      if(landing) for(const p of landing) p[0]+=dx;
    }
    return {x:cx+dx,z:cz,y:h,rx,rz,top,landing};
  }

  function crown(m,x,y,z,r,h,color,rand,lean=0) {
    const n=7, phi=rand()*TAU;
    const outline=Array.from({length:n},(_,i)=>{
      const a=TAU*i/n+phi, l=.85+rand()*.27;
      return [l*Math.cos(a),l*Math.sin(a)];
    });
    let lo;
    for(const [t,scale] of [[0,.29],[.13,.85],[.48,1],[.78,.66],[1,.08]]) {
      const hi=outline.map(([u,v])=>[x+u*scale*r+lean*t,y+t*h,z+v*scale*r*.88]);
      if(lo) m.sides(lo,hi,color);
      lo=hi;
    }
    m.cap(lo,color);
  }
  function tree(m,x,y,z,h,rand,umbrella,ground) {
    const dark=rand()<.5?0x2e6058:0x386a59;
    disc(m,x+h*.13,y+.035,z+h*.06,h*(umbrella?.34:.24),h*.15,tint(ground,.79),8);
    if(umbrella) {
      m.rod([x,y,z],[x+h*.075,y+h*.79,z],h*.045,h*.026,0x936e50,6);
      m.rod([x+h*.035,y+h*.43,z],[x-h*.24,y+h*.72,z+h*.06],h*.031,h*.018,0x936e50,5);
      crown(m,x+h*.11,y+h*.68,z,h*.40,h*.32,dark,rand,-h*.04);
      crown(m,x-h*.22,y+h*.57,z+h*.04,h*.30,h*.25,0x49795e,rand);
      crown(m,x+h*.32,y+h*.62,z-h*.11,h*.28,h*.26,0x537f63,rand);
    } else {
      m.post(x,z,y,h*.44,h*.04,h*.024,0x82694e,6);
      crown(m,x,y+h*.18,z,h*(.13+.05*rand()),h*.82,dark,rand,h*(rand()-.5)*.13);
      crown(m,x-h*.087,y+h*.25,z+h*.04,h*.106,h*.45,0x386d5a,rand,-h*.07);
    }
  }
  function grove(m,land,count,rand,kind) {
    for(let i=0;i<count;i++) {
      const a=rand()*TAU, r=Math.sqrt(rand())*.47;
      const h=(3.6+rand()*4.3)*(kind===1?1.25:1);
      tree(m,land.x+Math.cos(a)*land.rx*r,land.y,land.z+Math.sin(a)*land.rz*r,h,rand,rand()<(kind===1?.29:.47),land.top);
    }
  }
  function heath(m,land,rand,count) {
    for(let i=0;i<count;i++) {
      const a=rand()*TAU,r=.29+rand()*.23,x=land.x+Math.cos(a)*land.rx*r,z=land.z+Math.sin(a)*land.rz*r;
      const h=.31+rand()*.56;
      crown(m,x,land.y,z,h*1.45,h,rand()<.5?0x778e65:0x879563,rand,h*.25);
      for(let j=0;j<5;j++) {
        const u=x+(rand()-.5)*2.9,v=z+(rand()-.5)*2.1,y=land.y+.035,b=.35+rand()*.48;
        m.tri([u-.12,y,v],[u+.10,y,v+.03],[u+.21,y+b,v-.12],0xb2ad6b,.95);
        m.tri([u-.10,y,v],[u+.09,y,v],[u-.20,y+b*.83,v+.09],0xd9c580,.95);
      }
      if(i%3===0) for(let j=0;j<4;j++) {
        const u=x+(rand()-.5)*1.15,v=z+(rand()-.5)*.75,y=land.y+h*.81;
        m.tri([u-.10,y,v],[u+.10,y,v],[u+.03,y+.16,v+.04],0xeaa15f,1);
      }
    }
  }

  function landingStage(m,land) {
    const path=land.landing;
    if(!path) return;
    const wood=0x9d7d59, rail=0xd2b68b, foot=path[0], last=path[path.length-1];
    for(let k=1;k<path.length;k++) {
      const a=path[k-1],b=path[k];
      const count=Math.max(1,Math.ceil(Math.max((b[1]-a[1])/.33,Math.hypot(b[0]-a[0],b[2]-a[2])/.76)));
      for(let j=0;j<count;j++) {
        const p=K.lerpPoint(a,b,j/count),q=K.lerpPoint(a,b,(j+1)/count);
        p[1]=q[1]+.12; q[1]=p[1];
        m.beam(p,q,1.22,.27,tint(wood,j%2?.98:1.08));
      }
      const post=p=>[p[0]+.41,p[1]+.94,p[2]+.44];
      const top=post(a);
      m.post(top[0],top[2],a[1]-.08,1.03,.073,.061,wood,5);
      m.rod(top,post(b),.046,.046,rail,5);
    }
    const mid=[land.x+2.2,land.y+.065,land.z+3.8], door=[land.x,land.y+.065,land.z+1.7];
    m.beam([last[0],land.y+.064,last[2]],mid,1.21,.054,0xd2bb8a);
    m.beam(mid,door,1.17,.055,0xd6be8c);
    const n=12, dx=.21,dz=.39;
    for(let j=0;j<n;j++) {
      const x=foot[0]+j*dx,z=foot[2]+j*dz;
      m.beam([x,foot[1]+.10,z],[x+dx*.95,foot[1]+.10,z+dz*.95],1.84,.18,tint(0xc9a77b,.94+j%3*.03));
      if(j===2 || j===n-1) for(const side of [-1,1]) {
        m.post(x+side*.79,z-side*.4,-.1,foot[1]+.73,.11,.10,0x876e53,7);
      }
    }
  }
  function shoreRocks(m,land,rand) {
    const phi=rand()*TAU;
    for(let k=0;k<6;k++) {
      const a=phi+k*.28+rand()*.23,rad=.95+rand()*.13;
      const x=land.x+Math.cos(a)*land.rx*rad,z=land.z+Math.sin(a)*land.rz*rad;
      const w=1+rand()*2.4,h=w*(.45+rand()*.59);
      const contour=[[0,-.78],[.78,-.64],[1,.22],[.27,.79],[-.69,.64],[-.92,-.22]];
      const lo=contour.map(([u,v])=>[x+w*u,.08,z+w*v]);
      const hi=contour.map(([u,v])=>[x+w*(u*.76+.06),h*(.8+.18*u),z+w*(v*.76+.10)]);
      m.sides(lo,hi,tint(0xd4a483,.93+rand()*.09));m.cap(hi,0xf1d1a0);
    }
  }
  function cottage(m,x,y,z,size,rand) {
    const w=size, d=size*1.27, h=size*.77;
    m.box(x,y+h*.5,z,w,h,d,0xffe3b7);
    const e=w*.59, f=d*.57, y0=y+h, peak=y0+w*.43;
    m.tri([x-e,y0,z+f],[x+e,y0,z+f],[x,peak,z+f],0xf6ce9c);
    m.tri([x+e,y0,z-f],[x-e,y0,z-f],[x,peak,z-f],0xf6ce9c);
    m.quad([x-e,y0,z+f],[x,peak,z+f],[x,peak,z-f],[x-e,y0,z-f],0xca674a);
    m.quad([x,peak,z+f],[x+e,y0,z+f],[x+e,y0,z-f],[x,peak,z-f],0xd9774c);
    m.box(x+w*.24,y0+w*.36,z-d*.23,w*.16,w*.44,w*.16,0xf6d4b0);
    m.box(x+w*.19,y+h*.34,z+d*.502,w*.20,h*.68,.04,0x3a6b65);
    m.box(x-w*.23,y+h*.58,z+d*.503,w*.20,h*.32,.045,0x467d77);
    for(const side of [-1,1]) for(const pos of [-.29,.21]) {
      m.box(x+side*w*.501,y+h*.56,z+d*pos,.05,h*.37,d*.17,rand()<.5?0x477b70:0x56887f);
    }
  }
  function lighthouse(m,land,rand,scale=1) {
    const {x,y,z}=land;
    const post=(off,h,r0,r1,c,n=14)=>m.post(x,z,y+off*scale,h*scale,r0*scale,r1*scale,c,n);
    disc(m,x+2*scale,y+.055,z+.8*scale,4.9*scale,2.9*scale,tint(land.top,.79));
    post(0,.7,2.33,2.22,0xe5bb8d);
    post(.68,3.0,1.94,1.7,0xffe9c4);
    post(3.66,3.14,1.71,1.48,0xcf664c);
    post(6.78,4.1,1.49,1.15,0xffe9c4);
    post(10.86,.42,1.18,1.67,0xe6b991);
    post(11.26,.22,1.7,1.7,0x345a57);
    post(11.47,1.99,1.02,.98,0xf9cb7e,10);
    for(let i=0;i<10;i++) {
      const a=TAU*i/10, vx=Math.cos(a),vz=Math.sin(a);
      m.post(x+vx*scale,z+vz*scale,y+11.46*scale,2.03*scale,.068*scale,.055*scale,0x284f50,5);
      const b=TAU*(i+1)/10;
      const rail=(angle,dy)=>[x+1.57*scale*Math.cos(angle),y+dy*scale,z+1.57*scale*Math.sin(angle)];
      m.rod(rail(a,11.45),rail(a,12.16),.044*scale,.044*scale,0x365f59,4);
      m.rod(rail(a,12.16),rail(b,12.16),.048*scale,.048*scale,0x365f59,4);
    }
    post(13.43,.25,1.27,1.32,0x2b5754,10);
    post(13.67,.94,1.39,.18,0x3f7670,10);
    post(14.59,.78,.13,.035,0x305b59,7);
    for(const [dy,r] of [[2.16,1.82],[5.15,1.60],[8.68,1.34]]) {
      m.box(x,y+dy*scale,z+r*scale,.37*scale,.81*scale,.09*scale,0x426766);
    }
    m.box(x,y+.99*scale,z+1.91*scale,.79*scale,1.91*scale,.18*scale,0xa28a69);
    m.box(x,y+.93*scale,z+2.01*scale,.61*scale,1.78*scale,.07*scale,0x496c61);
    m.box(x,y+.13*scale,z+2.15*scale,.93*scale,.20*scale,.49*scale,0xe1c59b);
    cottage(m,x-3.4*scale,y,z+1.3*scale,2.9*scale,rand);
  }

  function sailboat(m,x,z,scale,heading,rand) {
    const cs=Math.cos(heading),sn=Math.sin(heading);
    const p=(u,y,v)=>[x+(u*cs+v*sn)*scale,y*scale,z+(-u*sn+v*cs)*scale];
    const shape=[[0,-3.05],[.77,-1.55],[.94,.65],[.71,2.46],[0,2.7],[-.71,2.46],[-.94,.65],[-.77,-1.55]];
    const keel=shape.map(([u,v])=>p(u*.66,.025,v*.88)), rail=shape.map(([u,v])=>p(u,.68,v));
    m.sides(keel,rail,0x325e61); m.cap(rail,0xe5c595);
    const trim=shape.map(([u,v])=>p(u*1.01,.61,v*1.001));
    m.sides(trim,rail,0xf2dfb2);
    m.rod(p(0,.67,-.38),p(0,6.9,-.38),.065*scale,.04*scale,0x806345,6);
    const fabric=rand()<.55?0xffedc4:0xef976c;
    const peak=p(0,6.6,-.3),clew=p(.64,1.42,2.07),tack=p(0,1.42,-.3);
    const belly=p(.49,2.83,.72);
    m.tri(peak,clew,belly,fabric,1);m.tri(peak,belly,tack,tint(fabric,.96),1);
    m.tri(tack,belly,clew,tint(fabric,.982),1);
    m.rod(p(0,1.27,-.38),p(.68,1.17,2.27),.043*scale,.041*scale,0xa57a4e,5);
    m.tri(p(0,1.42,-.3),p(.64,1.42,2.07),p(.68,1.09,2.22),0xd17952,.98);
    m.tri(p(0,1.42,-.3),p(.68,1.09,2.22),p(0,1.14,-.3),0xd17952,.98);
    m.tri(p(0,5.76,-.48),p(0,1.03,-2.75),p(-.22,1.20,-.69),0xf9dfa8,1);
    m.tri(p(0,6.82,-.38),p(.07,6.35,.74),p(0,6.32,-.38),0xce6750,1);
  }

  function naturalArch(m,x,z,w,h,rand) {
    const depth=w*.23, steps=12, front=[], back=[], innerF=[],innerB=[];
    for(let i=0;i<=steps;i++) {
      const t=i/steps, a=t*Math.PI, dx=-Math.cos(a);
      const top=h*(.15+.89*Math.sin(a))*(.94+.09*rand())+.8;
      const inner=Math.max(.02,h*(Math.sin(a)*.68)-.6);
      front.push([x+dx*w*.54,top,z+depth*(.65+.35*rand())]);
      back.push([x+dx*w*.54,top+.22,z-depth*.8]);
      innerF.push([x+dx*w*.36,inner,z+depth*.51]);
      innerB.push([x+dx*w*.36,inner,z-depth*.46]);
    }
    for(let i=0;i<steps;i++) {
      const j=i+1;
      m.quad(innerF[i],innerF[j],front[j],front[i],tint(0xe4a174,.94+rand()*.09));
      m.quad(back[i],back[j],innerB[j],innerB[i],0xd38a67);
      m.quad(front[i],front[j],back[j],back[i],0xf5d09e);
      m.quad(innerB[i],innerB[j],innerF[j],innerF[i],0xb57962);
    }
    for(const side of [-1,1]) island(m,x+side*w*.47,z,w*.18,depth*1.36,h*.36,2,rand);
  }

  function saltWorks(m,land,rand,rotors) {
    const {x,y,z,rx,rz}=land;
    const colors=[0x9bc8af,0x88bcb1,0xe7bca1,0xc3d2a9,0xc4bcba];
    const w=rx*.19,d=rz*.22;
    for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++) {
      const u=x+i*(w+.31),v=z+j*(d+.32);
      m.box(u,y+.09,v,w+.29,.18,d+.30,0xf9deaa);
      m.quad([u-w/2,y+.19,v+d/2],[u+w/2,y+.19,v+d/2],[u+w/2,y+.19,v-d/2],[u-w/2,y+.19,v-d/2],colors[Math.floor(rand()*colors.length)],1);
    }
    const tx=x+rx*.37,tz=z+rz*.12;
    m.post(tx,tz,y,4.5,1.28,.76,0xe3c399,8);
    m.post(tx,tz,y+4.5,.79,.94,.08,0xaf6950,8);
    rotors.push({x:tx,y:y+4.13,z:tz+.84,phase:rand()*TAU});
    cottage(m,x-rx*.33,y,z-rz*.15,2.5,rand);
  }
  function rotor() {
    const m=new Mesh();
    for(let b=0;b<4;b++) {
      const a=TAU*b/4, cs=Math.cos(a), sn=Math.sin(a);
      const p=(r,w,z)=>[cs*r-sn*w,sn*r+cs*w,z];
      m.rod(p(0,0,0),p(3.6,0,0),.085,.045,0x775e47,5);
      m.quad(p(.85,.02,.04),p(3.48,.02,.04),p(3.4,.68,.04),p(.9,.30,.04),0xf7e2b1,.98);
      for(let i=1;i<=4;i++) m.rod(p(i*.61+.54,0,.055),p(i*.61+.54,.33+i*.065,.055),.025,.025,0xab8655,4);
    }
    m.rod([0,0,-.18],[0,0,.18],.24,.21,0x714f41,9);
    return m;
  }
  function semaphore(m,s) {
    const [x,y,z]=track(s,-2.38,level(s)-.47);
    m.box(x,y+.24,z,.65,.48,.7,edge);
    m.post(x,z,y+.45,3.97,.115,.10,0xe2d2a6,7);
    m.post(x,z,y+.5,1.16,.122,.12,iron,7);
    m.rod([x,y+3.75,z],[x+.95,y+4.48,z],.108,.108,0xd56b52,5);
    m.rod([x+.65,y+4.25,z],[x+.82,y+4.38,z],.115,.115,edge,5);
    m.box(x,y+3.82,z+.06,.42,.78,.24,0x334f4d);
    m.rod([x,y+3.98,z+.14],[x,y+3.98,z+.23],.126,.13,0xa1d69b,8);
  }

  function section(index) {
    const start=index*CHUNK, kind=district(start+32);
    const rand=random(Math.imul(index,0x159a55e5)^0x19a5ef);
    const m=new Mesh(start), rotors=[];
    for(let i=0;i<4;i++) bridge(m,start+i*SPAN,rand);
    if(mod(index,3)===1) semaphore(m,start+18);

    function landAt(s,n,rx,rz,h,k,opts) {
      const p=track(s,n,0);
      return island(m,p[0],p[2],rx,rz,h,k,rand,{...opts,side:Math.abs(n)>16?Math.sign(n):0});
    }
    // Distant headlands overlap across section boundaries. The nearer islands stay
    // clear of the railway so their skylines open and close as the coast turns.
    for(const side of [-1,1]) {
      const s=start+rand()*CHUNK;
      const land=landAt(s,side*(99+rand()*52),25+rand()*37,31+rand()*34,12+rand()*25,kind,{n:14});
      if(kind<2) grove(m,land,3+Math.floor(rand()*5),rand,kind);
    }
    let side=mod(index,2)===0?-1:1;
    if(kind===0) {
      const landmark=index===0 || mod(index,5)===0;
      const s=index===0?start+55:start+16+rand()*32;
      const land=landAt(s,side*(landmark?38:32+rand()*16),landmark?18:18+rand()*9,21+rand()*9,landmark?8.6:4.8+rand()*8,kind,{landing:landmark});
      if(landmark) {
        lighthouse(m,land,rand,index===0?1.15:1);
        landingStage(m,land);
        for(let j=0;j<3;j++) tree(m,land.x+5+j*1.4,land.y,land.z-3+j*1.6,4+j*.5,rand,false,land.top);
      } else grove(m,land,5+Math.floor(rand()*4),rand,0);
      const detail=random(index*34217+637);
      heath(m,land,detail,9);shoreRocks(m,land,detail);
      const near=landAt(start+12+rand()*23,-side*(51+rand()*16),11+rand()*12,13+rand()*14,4+rand()*8,kind);
      grove(m,near,3,rand,0);
      const boat=track(index===0?42:start+10+rand()*36,-side*(index===0?12.3:16+rand()*8),0);
      sailboat(m,boat[0],boat[2],.77+rand()*.28,.65+rand()*1.2,rand);
    } else if(kind===1) {
      for(const sign of [-1,1]) {
        const land=landAt(start+(sign===side?17:43),sign*(23+rand()*8),19+rand()*7,30+rand()*6,5.2+rand()*10,kind);
        grove(m,land,10+Math.floor(rand()*6),rand,kind);
        heath(m,land,rand,8);shoreRocks(m,land,rand);
        if(sign===side && mod(index,3)===0) cottage(m,land.x-4,land.y,land.z+4,2.8,rand);
      }
      if(mod(index,3)===2) landAt(start+31,4,10,16,4.2,kind);
    } else if(kind===2) {
      for(let j=0;j<5;j++) {
        const s=start+6+j*11+rand()*6, sign=j%2?1:-1;
        landAt(s,sign*(22+rand()*42),4+rand()*7,5.5+rand()*8,9+rand()*24,kind,{n:10+Math.floor(rand()*4)});
      }
      if(mod(index,3)===0) {
        const p=track(start+33,side*37,0);
        naturalArch(m,p[0],p[2],24,17,rand);
      }
    } else {
      const land=landAt(start+26,side*33,23,25,2.0+rand()*1.8,kind);
      saltWorks(m,land,rand,rotors);
      const near=landAt(start+45,-side*48,21,26,2+rand()*3,kind);
      for(let j=0;j<4;j++) {
        const x=near.x-6+j*3.5,z=near.z+(rand()-.5)*4;
        m.post(x,z,near.y+.02,1.8+rand()*1.4,1.8+rand(),.16,0xffe9be,7);
      }
    }
    // Isolated skerries have separate tide marks and weathered tops.
    for(let i=0;i<4;i++) {
      const sign=rand()<.5?-1:1, w=1.3+rand()*3.8;
      landAt(start+rand()*CHUNK,sign*(10+rand()*62),w,w*(.85+rand()),1.1+rand()*3.6,kind,{n:8,top:palettes[kind].lip});
    }
    return {mesh:m,rotors};
  }
  Object.assign(K,{CHUNK,section,rotor});
})();
