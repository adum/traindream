(() => {
  'use strict';
  const K=window.Kingfisher, {pathX,slope,level,track,CHUNK}=K;
  const canvas=document.getElementById('journey');
  const preview=document.documentElement.classList.contains('preview');
  const sound=new K.Sound(document.getElementById('sound'),!preview);
  const area=document.getElementById('district'), counter=document.getElementById('distance');
  const sections=new Map(), stock=new Map();
  const speed=9.2, start=27;
  let painter=null,head=start,elapsed=0,travelled=0,last=0,frameId=0,lastLabel=-1,nextFrame=0;
  let visible=true,activePage=true,lost=false,failed=false,running=false;
  let cssWidth=1,cssHeight=1,quality=1,perfTime=0,perfFrames=0,lastDPR=0;

  function resize() {
    cssWidth=Math.max(1,canvas.clientWidth); cssHeight=Math.max(1,canvas.clientHeight);
    const dpr=window.devicePixelRatio||1;
    const cap=preview?900*900:2000000;
    const scale=Math.min(dpr,preview?1.25:1.65,Math.sqrt(cap/(cssWidth*cssHeight)))*quality;
    const w=Math.max(1,Math.round(cssWidth*scale)), h=Math.max(1,Math.round(cssHeight*scale));
    if(canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
    lastDPR=dpr;
  }
  function build() {
    painter=new K.Painter(canvas,preview);
    for(const name of ['motor','saloon','observation']) stock.set(name,painter.buffers(K.carriage(name)));
    stock.set('gangway',painter.buffers(K.gangway()));
    stock.set('bird',painter.buffers(K.gull()));
    stock.set('mill',painter.buffers(K.rotor()));
    resize();
  }
  function coast() {
    const here=Math.floor(head/CHUNK);
    for(const [id,value] of sections) if(id<here-2 || id>here+6) {
      painter.remove(value.gpu); sections.delete(id);
    }
    for(let i=here-2;i<=here+6;i++) if(!sections.has(i)) {
      const land=K.section(i);
      sections.set(i,{gpu:painter.buffers(land.mesh),rotors:land.rotors});
    }
  }
  // Cars are spaced by physical distance along the curve, including its grade.
  function behind(s,length) {
    let other=s-length/Math.hypot(1,slope(s));
    for(let i=0;i<2;i++) {
      const middle=(s+other)*.5, dy=(level(middle+.2)-level(middle-.2))/.4;
      other=s-length/Math.hypot(1,slope(middle),dy);
    }
    return other;
  }
  function vehicle(name,s) {
    const a=s+3,b=s-3;
    const angle=Math.atan2(pathX(a)-pathX(b),a-b);
    const pitch=Math.atan2(level(a)-level(b),Math.hypot(a-b,pathX(a)-pathX(b)));
    painter.draw(stock.get(name),pathX(s),level(s),head-s,angle,pitch);
  }
  function drawBirds() {
    const zone=Math.floor(head/106);
    for(let idx=zone-1;idx<=zone+1;idx++) {
      const station=idx*106+68, distance=station-head;
      if(distance< -21 || distance>152) continue;
      const side=K.mod(idx,2)?1:-1, seed=idx*2.35;
      const phase=elapsed*.23+seed, cx=pathX(station)+side*(20+8*Math.sin(phase));
      for(let j=0;j<4;j++) {
        const a=phase+j*.18;
        painter.draw(stock.get('bird'),cx+j*1.92,16.5+2.1*Math.sin(a)+Math.sin(j*3.7),
          head-station-j*1.41+5.2*Math.cos(a),.85+phase*.8,.07*Math.sin(a*2),.22*Math.cos(a+j*.2));
      }
    }
  }
  function drawScene(second,tail,shadow) {
    for(const [i,value] of sections) {
      const offset=head-i*CHUNK;
      if(offset>121 || (shadow && offset< -136)) continue;
      painter.draw(value.gpu,0,0,offset);
      for(const r of value.rotors) painter.draw(stock.get('mill'),r.x,r.y,head+r.z,0,0,r.phase+elapsed*.42);
    }
    vehicle('motor',head); vehicle('saloon',second); vehicle('observation',tail);
    vehicle('gangway',(head+second)*.5); vehicle('gangway',(second+tail)*.5);
  }
  function render() {
    coast();
    const second=behind(head,10.83), tail=behind(second,10.83);
    const tangent=slope(tail), inv=1/Math.hypot(1,tangent), tx=tangent*inv;
    const eye=[pathX(tail)+6.8*inv-18.8*tx,level(tail)+10.0,head-tail+18.8*inv+6.8*tx];
    const ahead=tail+10.3*inv, focus=track(ahead,.15,level(ahead)+3.0);
    focus[2]+=head;
    const aspect=cssWidth/cssHeight, lens=Math.max(.465,.356/aspect);
    painter.sunlight([pathX(head+13),5,-13]);
    drawScene(second,tail,true);
    painter.view(eye,focus,lens,aspect,head,elapsed);
    drawScene(second,tail,false);
    drawBirds();
    if(!preview && Math.floor(elapsed*3)!==lastLabel) {
      lastLabel=Math.floor(elapsed*3);
      area.textContent=K.districts[K.district(head)];
      counter.textContent=(travelled/1000).toFixed(2)+' km';
    }
  }
  function frame(timestamp) {
    frameId=0;
    if(!running) return;
    // Leave the intervening refreshes available to other gallery tiles on
    // high-refresh displays. Motion is integrated using actual elapsed time.
    if(timestamp+.65<nextFrame) { frameId=requestAnimationFrame(frame); return; }
    const period=1000/60;
    if(!nextFrame || timestamp-nextFrame>period) nextFrame=timestamp;
    nextFrame+=period;
    try {
      if(!painter) build();
      const interval=last?(timestamp-last)/1000:0;
      const dt=Math.min(.09,Math.max(0,interval));
      last=timestamp; elapsed+=dt; travelled+=speed*dt;
      head+=speed*dt/Math.hypot(1,slope(head));
      if(interval>0) { perfTime+=Math.min(interval,.12); perfFrames++; }
      if(perfTime>=3) {
        const avg=perfTime/perfFrames;
        const next=avg>.024?Math.max(.70,quality-.10):avg<.018?Math.min(1,quality+.045):quality;
        if(Math.abs(next-quality)>.008) { quality=next; resize(); }
        perfFrames=0; perfTime=0;
      }
      if(lastDPR!==(window.devicePixelRatio||1)) resize();
      render();
      frameId=requestAnimationFrame(frame);
    } catch(error) {
      console.error('Kingfisher Coast',error);
      failed=true; document.documentElement.classList.add('unavailable'); activity();
    }
  }
  function activity() {
    const on=activePage && visible && !document.hidden && !lost && !failed;
    if(on===running) return;
    running=on; last=0; nextFrame=0; perfTime=0; perfFrames=0;
    sound.setVisible(on);
    if(on) frameId=requestAnimationFrame(frame);
    else { cancelAnimationFrame(frameId); frameId=0; }
  }
  canvas.addEventListener('webglcontextlost',event=>{ event.preventDefault(); lost=true; activity(); });
  canvas.addEventListener('webglcontextrestored',()=>{
    painter=null; sections.clear(); stock.clear(); lost=false; failed=false;
    document.documentElement.classList.remove('unavailable'); activity();
  });
  document.addEventListener('visibilitychange',activity);
  window.addEventListener('pagehide',()=>{ activePage=false; activity(); });
  window.addEventListener('pageshow',()=>{ activePage=true; activity(); });
  window.addEventListener('resize',resize,{passive:true});
  if('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  if('IntersectionObserver' in window) new IntersectionObserver(entries=>{
    visible=entries[entries.length-1].isIntersecting; activity();
  }).observe(canvas);
  resize(); activity();
})();
