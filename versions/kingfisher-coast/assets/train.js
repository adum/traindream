(() => {
  'use strict';
  const K=window.Kingfisher;
  const {Mesh,TAU,tint,mix}=K;
  const red=0xf15d39, coral=0xff8052, wine=0x934638, cream=0xffe6bd;
  const brass=0xe8bd79, blue=0x244e50, steel=0x4b6563, rubber=0x303d3e;
  const length=10.28, width=3.04;

  function outline(w,l,y,round,zOff=0) {
    const rx=Math.min(w*.47,round),rz=Math.min(l*.24,round*1.24);
    const corners=[[w/2-rx,l/2-rz,0],[-w/2+rx,l/2-rz,.25],
      [-w/2+rx,-l/2+rz,.5],[w/2-rx,-l/2+rz,.75]];
    const ring=[];
    for(const [x,z,t] of corners) for(let j=0;j<=5;j++) {
      const a=TAU*(t+j*.05);
      ring.push([x+rx*Math.cos(a),y,zOff+z+rz*Math.sin(a)]);
    }
    return ring;
  }
  function shell(m,profiles,round,zOff=0) {
    let previous;
    for(const [y,w,l,col] of profiles) {
      const ring=outline(w,l,y,round,zOff);
      if(previous) m.sides(previous,ring,col);
      previous=ring;
    }
    m.cap(previous,profiles[profiles.length-1][3]);
  }
  function runningGear(m) {
    m.box(0,.84,0,2.31,.36,9.42,rubber);
    m.box(0,.62,.45,1.65,.64,3.63,0x3f5151);
    for(const bogie of [-3.12,3.12]) {
      m.box(0,.54,bogie,2.25,.37,2.08,0x384e4d);
      for(const delta of [-.65,.65]) {
        const z=bogie+delta;
        for(const side of [-1,1]) {
          m.rod([side*.81,.43,z],[side*1.05,.43,z],.43,.43,rubber,12);
          m.rod([side*1.047,.43,z],[side*1.09,.43,z],.31,.30,steel,10);
          m.rod([side*1.085,.43,z],[side*1.17,.43,z],.138,.13,0x929a83,9);
        }
      }
      for(const side of [-1,1]) {
        m.box(side*1.20,.56,bogie,.14,.14,1.78,0x6c7973);
        m.box(side*1.17,.72,bogie,.25,.19,.63,steel);
      }
    }
    for(const s of [-1,1]) {
      m.box(0,.68,s*(length/2+.1),.35,.21,.64,0x414f4c);
      m.box(0,.76,s*(length/2-.07),1.54,.20,.23,0x4e6660);
    }
  }
  function glass(m,w,l,zOff,round,base,top,engine) {
    const path=outline(w,l,0,round,zOff);
    let seq=0;
    for(let i=0;i<path.length;i++) {
      const a=path[i], b=path[(i+1)%path.length], dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz);
      if(len<.12) continue;
      const nx=dz/len,nz=-dx/len,count=Math.max(1,Math.round(len/(engine?.95:1.1)));
      const p=(u,y,d=.014)=>[a[0]+dx*u+nx*d,y,a[2]+dz*u+nz*d];
      for(let j=0;j<count;j++,seq++) {
        const margin=Math.min(.073/len,.16/count),u=j/count+margin,v=(j+1)/count-margin;
        if(engine && Math.abs(nx)>.9 && p((u+v)/2,0)[2]>-.55) {
          if(len>2) {
            m.quad(p(u,base+.02),p(u,top-.09),p(v,top-.09),p(v,base+.02),red);
            for(let g=0;g<5;g++) {
              const y=base+.12+g*.105;
              m.quad(p(u,y,.029),p(u,y+.041,.029),p(v,y+.041,.029),p(v,y,.029),wine);
            }
          }
          continue;
        }
        const bottom=base+.035, upper=top-.05, h=upper-bottom;
        m.quad(p(u,bottom),p(u,upper),p(v,upper),p(v,bottom),0x1c4b52,.97);
        m.quad(p(u,bottom+h*.49,.019),p(u,upper-.035,.019),p(v,upper-.035,.019),
          p(v,bottom+h*(.59+.10*Math.sin(seq)),.019),seq%3===0?0x78a7a0:0x649895,.99);
        if(len>2 && seq%3!==1 && !engine) {
          const curtain=u+(v-u)*.19;
          m.quad(p(u,upper,.023),p(curtain,upper,.023),p(u+(v-u)*.085,bottom+.21,.023),p(u,bottom+.15,.023),0xd9ac78,.96);
        }
        if(len>2 && seq%2===0) {
          const mid=mix(u,v,.67);
          m.quad(p(mid-.01,upper-.06,.025),p(mid+.026,upper-.06,.025),p(mid-.035,bottom+h*.62,.025),p(mid-.053,bottom+h*.62,.025),0xb2cdc0,.94);
        }
      }
    }
  }
  function dome(m,z0,l) {
    const section=[[-1,0],[-.96,.28],[-.70,.56],[-.32,.69],[.32,.69],[.70,.56],[.96,.28],[1,0]];
    const colors=[0x2c6266,0x428287,0x77aaa5,0x9cc6bb,0x79aaa4,0x4e9190,0x346e71];
    const p=(i,z,h,w,lift=0)=>[section[i][0]*w,3.49+section[i][1]*h+lift,z0+z];
    const spans=[[-l/2,0.06,.79],[-l/2+.41,1,1.0],[l/2-.41,1,1.0],[l/2,.06,.79]];
    for(let j=0;j<3;j++) for(let i=0;i<section.length-1;i++) {
      const [a,ha,wa]=spans[j], [b,hb,wb]=spans[j+1];
      m.quad(p(i,a,ha,wa),p(i,b,hb,wb),p(i+1,b,hb,wb),p(i+1,a,ha,wa),tint(colors[i],j===1?1:.89),1);
    }
    const ribs=Math.round((l-.8)/.90);
    for(let j=0;j<=ribs;j++) {
      const z=mix(-l/2+.41,l/2-.41,j/ribs);
      for(let i=0;i<section.length-1;i++)
        m.quad(p(i,z-.037,1,1.005,.017),p(i,z+.037,1,1.005,.017),p(i+1,z+.037,1,1.005,.017),p(i+1,z-.037,1,1.005,.017),cream,.99);
    }
    for(const s of [-1,1]) m.box(s*.985,3.53,z0,.083,.095,l-.71,brass);
  }
  function medallion(m,z,y,front) {
    const sign=front?-1:1;
    const disk=(off,depth,r,c)=>m.rod([0,y,z+sign*off],[0,y,z+sign*(off+depth)],r,r,c,24);
    disk(-.04,.09,.43,brass);disk(.05,.03,.355,blue);
    const p=(x,h,off=.085)=>[x,y+h,z+sign*off];
    m.face([p(-.28,.13),p(-.02,.095),p(.055,.18),p(.145,.135),p(.30,.095),p(.14,.06),p(.025,-.087),p(-.10,-.15)],cream,1);
    m.tri(p(-.25,.17,.09),p(.04,.04,.09),p(-.045,-.03,.09),coral,1);
    for(const s of [-1,1]) for(let j=0;j<3;j++) {
      const a=.34+j*.035,b=.90-j*.115,h=.10-j*.098;
      m.quad(p(s*a,h,.013),p(s*b,h+.055,.013),p(s*b,h+.095,.013),p(s*a,h+.052,.013),brass,.99);
    }
  }
  function vents(m,z) {
    m.post(0,z,3.45,.095,.37,.38,0x877e69,12);
    m.post(0,z,3.53,.14,.33,.24,0xd6c4a1,12);
    m.post(0,z,3.665,.035,.24,.21,cream,12);
  }
  // Enamel letters are geometry, so the sign stays sharp without a font atlas.
  function lettering(m) {
    const glyphs={
      K:[[[0,0],[0,1]],[[.66,1],[0,.47],[.72,0]]],
      I:[[[.04,1],[.53,1]],[[.285,1],[.285,0]],[[.04,0],[.53,0]]],
      N:[[[0,0],[0,1],[.68,0],[.68,1]]],
      G:[[[.68,.82],[.53,1],[.12,1],[0,.82],[0,.18],[.14,0],[.59,0],[.69,.15],[.69,.46],[.40,.46]]],
      F:[[[0,0],[0,1],[.67,1]],[[0,.55],[.52,.55]]],
      S:[[[.68,.85],[.54,1],[.13,1],[0,.83],[0,.65],[.61,.38],[.68,.23],[.63,.08],[.49,0],[.13,0],[0,.12]]],
      H:[[[0,0],[0,1]],[[.69,0],[.69,1]],[[0,.52],[.69,.52]]],
      E:[[[.68,1],[0,1],[0,0],[.68,0]],[[0,.52],[.52,.52]]],
      R:[[[0,0],[0,1],[.48,1],[.65,.85],[.65,.65],[.49,.51],[0,.51]],[[.32,.51],[.70,0]]]
    };
    const word='KINGFISHER',height=.225,advance=.312;
    for(const side of [-1,1]) for(let c=0;c<word.length;c++) {
      const x0=(c-word.length/2)*advance+.05;
      const p=(x,y)=>[side*1.531,1.417+y*height,-side*(x0+x*height)];
      for(const line of glyphs[word[c]]) for(let i=1;i<line.length;i++) {
        const [x,y]=line[i-1],[u,v]=line[i],inv=.049/(Math.hypot(u-x,v-y)||1);
        const a=-(v-y)*inv,b=(u-x)*inv;
        m.quad(p(x+a,y+b),p(u+a,v+b),p(u-a,v-b),p(x-a,y-b),cream,1);
      }
    }
  }
  function carriage(type) {
    const m=new Mesh(), tail=type==='observation',engine=type==='motor';
    runningGear(m);
    const round=engine?1.32:tail?1.26:.55;
    shell(m,[
      [.81,2.53,length-.42,blue],[1.04,width-.13,length-.1,blue],[1.15,width,length,red],
      [1.27,width,length,red],[1.31,width+.007,length+.005,brass],
      [1.68,width,length,red],[1.72,width+.008,length+.005,0xfba377],
      [1.93,width,length,coral],[2.005,width,length,cream],[2.09,width,length,brass]
    ],round);
    const cabL=engine?length-1.77:length, cabZ=engine?.77:0, cabRound=engine?.76:round;
    shell(m,[[2.083,width,cabL,cream],[2.18,width,cabL,cream],[2.98,width,cabL,cream],
      [3.036,width+.025,cabL+.025,brass],[3.14,width+.034,cabL+.035,cream],
      [3.29,width-.12,cabL-.12,cream],[3.43,width-.49,cabL-.37,cream],
      [3.51,width-.99,cabL-.67,0xffebc9]],cabRound,cabZ);
    glass(m,width,cabL,cabZ,cabRound,2.15,2.995,engine);
    lettering(m);
    for(const s of [-1,1]) {
      // Service steps, brass door handles and a raised waist moulding.
      const z=engine?-1.44:-3.29;
      m.box(s*1.41,.88,z,.36,.12,.78,steel);
      m.box(s*1.5,1.17,z,.12,.09,.74,brass);
      m.box(s*1.537,2.075,z-.23,.048,.075,.17,0x8e7858);
    }
    if(engine) {
      for(const z of [1.95,3.26]) {
        m.post(0,z,3.485,.115,.56,.55,blue,16);
        m.post(0,z,3.60,.025,.46,.46,steel,16);
        for(let j=0;j<6;j++) {
          const a=j*TAU/6;
          m.tri([0,3.633,z],[Math.cos(a)*.45,3.633,z+Math.sin(a)*.45],[Math.cos(a+.49)*.35,3.633,z+Math.sin(a+.49)*.35],0x344e50,1);
        }
      }
      for(const s of [-1,1]) {
        m.rod([s*.40,3.60,-2.02],[s*.4,3.61,-2.71],.08,.17,brass,9);
        m.post(s*.40,-2.18,3.47,.14,.062,.06,steel,6);
      }
      medallion(m,-length/2,1.63,true);
      m.rod([0,2.31,-3.64],[0,2.30,-3.93],.26,.25,brass,12);
      m.rod([0,2.30,-3.93],[0,2.30,-3.96],.201,.20,0xffecad,12);
      m.box(0,2.13,-4.3,.13,.11,1.23,cream);
    } else {
      dome(m,tail?-.12:0,tail?4.87:6.38);
      vents(m,tail?3.19:3.73);
      vents(m,tail?-3.35:-3.73);
      if(tail) {
        medallion(m,length/2,1.62,false);
        for(const s of [-1,1]) {
          m.rod([s*.84,2.065,4.84],[s*.88,2.065,5.067],.158,.154,blue,10);
          m.rod([s*.88,2.065,5.056],[s*.89,2.065,5.094],.109,.105,0xff684b,10);
        }
      }
    }
    return m;
  }
  function gangway() {
    const m=new Mesh();
    m.box(0,1.95,0,1.30,1.93,.88,rubber);
    for(let i=0;i<5;i++) m.box(0,1.95,-.34+i*.17,1.39,2.02,.064,0x566563);
    return m;
  }
  function gull() {
    const m=new Mesh();
    const put=(a,b,c,col)=>m.tri(a,b,c,col,1);
    for(const s of [-1,1]) {
      put([0,.02,-.24],[s*.61,.21,-.16],[s*.64,.22,.095],0xfff0cd);
      put([0,.02,-.24],[s*.64,.22,.095],[0,0,.21],0xf4e7ca);
      put([s*.61,.21,-.16],[s*1.02,.12,.08],[s*.64,.22,.095],0xf7e9ca);
      put([s*1.02,.12,.08],[s*1.30,.12,.30],[s*.64,.22,.095],0x4c6968);
    }
    put([0,.065,-.39],[-.115,0,.28],[.115,0,.28],0xffefd3);
    return m;
  }
  Object.assign(K,{carriage,gangway,gull});
})();
