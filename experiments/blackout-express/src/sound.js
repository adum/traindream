import {fallDistance} from './gorge';
import {smooth} from './shapes';

// Build the same stereo mix for the live ride and for an offline render.
// Times passed in by the caller are in seconds on the audio clock.
export function makeSound(ctx){
  let master,acoustic,start,clock,step=0;
  let last=-1,lastTone=-80,bar=0,lastDamp=-1;
  const banks=[];
  function init(){
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    acoustic=ctx.createBiquadFilter();acoustic.type='lowpass';acoustic.frequency.value=14500;acoustic.Q.value=.17;acoustic.connect(master);
    const rate=ctx.sampleRate;
    function audio(len,fn){
      const b=ctx.createBuffer(1,Math.ceil(rate*len),rate),a=b.getChannelData(0);
      fn(a);return b;
    }
    function loop(buffer,hz,volume,kind='lowpass',q=.71,pan=0){
      const track=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),stereo=ctx.createStereoPanner(),gain=ctx.createGain();
      track.buffer=buffer;track.loop=true;
      filter.type=kind;filter.frequency.value=hz;filter.Q.value=q;
      gain.gain.value=volume;stereo.pan.value=pan;
      track.connect(filter).connect(stereo).connect(gain).connect(acoustic);track.start();
      return {gain:gain.gain,frequency:filter.frequency};
    }
    function drift(param,amount,hz){
      const osc=ctx.createOscillator(),g=ctx.createGain();
      g.gain.value=amount;osc.frequency.value=hz;
      osc.connect(g).connect(param);osc.start();
    }
    for(let i of [-1,1]){
      const noise=audio(6.43+i*.4,a=>{for(let k=0;k<a.length;k++)a[k]=Math.random()*2-1});
      const breeze=loop(noise,474,.123,'lowpass',.55,i*.87);
      drift(breeze.frequency,182,.093+i*.02);drift(breeze.gain,.041,.125-i*.01);
      const rumble=loop(noise,119,.437,'lowpass',1.26,i*.37);
      drift(rumble.frequency,12,.85);
      const hiss=loop(noise,1780,.021,'bandpass',.62,i*.61);
      drift(hiss.gain,.0081,1.7);drift(hiss.frequency,370,.086);
      banks.push({breeze,hiss,side:i,previous:0});
      const roll=loop(noise,349,.081,'bandpass',2.43,i*.22);
      drift(roll.frequency,59,.117);
    }
    // The two trucks on the closest carriage reach a joint in pairs.
    const joints=audio(8*.96,a=>{
      for(let k=0;k<8;k++)for(let [offset,strength] of [[0,1],[.123,.83],[.438,.65],[.56,.53],[.68,.31],[.789,.24]]){
        let start=Math.floor((.96*k+offset)*rate),amp=strength*(.67+.25*Math.random());
        for(let j=0;j<rate*.284;j++){
          const t=j/rate,w=2*Math.PI*t;
          const bass=.181*Math.sin(w*(113+97*Math.exp(-t*67)))+.083*Math.sin(167*w+.2);
          const metal=.061*Math.sin(w*497)+.042*Math.sin(w*813)+.017*Math.sin(w*1573);
          a[(start+j)%a.length]+=amp*Math.min(1,j/45)*((bass+.13*(Math.random()-.5))*Math.exp(-t*22)+metal*Math.exp(-t*38));
        }
      }
    });
    start=ctx.currentTime;
    loop(joints,2250,.91,'lowpass',.78,.087);
  }

  function note(delay,hz,level,rise,fall,pos,bend=1,destination=acoustic){
    const now=clock+delay+.012,o=ctx.createOscillator();
    const g=ctx.createGain(),pan=ctx.createStereoPanner();
    pan.pan.value=pos;
    o.frequency.setValueAtTime(hz,now);
    o.frequency.exponentialRampToValueAtTime(hz*bend,now+rise+fall*.253);
    o.frequency.exponentialRampToValueAtTime(hz*bend*.974,now+rise+fall);
    g.gain.setValueAtTime(.00001,now);
    g.gain.exponentialRampToValueAtTime(level,now+rise);
    g.gain.exponentialRampToValueAtTime(.00001,now+rise+fall);
    o.connect(g).connect(pan).connect(destination);o.start(now);o.stop(now+rise+fall+.021);
  }
  function bell(wait,hz,level,side){
    for(let [tone,a] of [[1,1],[1.997,.341],[4.12,.124],[6.646,.052]]){
      note(wait,hz*tone,level*a,.012,4.12/tone,side);
      note(wait+.36,hz*tone,level*a*.237,.049,4.088/tone,-side);
    }
  }

  function horn(){
    // A detuned set of low pipes, with a single echo from the other bank.
    for(const [hz,level] of [[146.83,.027],[219.71,.019],[293.66,.014],[349.23,.009],[439.99,.006],[587.33,.0037]]){
      for(let j=0;j<2;j++){
        const t=clock+.051+j*.389,osc=ctx.createOscillator(),gain=ctx.createGain(),vol=1.74*level*(j?.219:1);
        const pan=ctx.createStereoPanner();pan.pan.value=j?-.47:.22;
        osc.frequency.setValueAtTime(hz*.904,t);
        osc.frequency.exponentialRampToValueAtTime(hz,t+.178);
        osc.frequency.linearRampToValueAtTime(hz*1.006,t+1.07);
        osc.frequency.exponentialRampToValueAtTime(hz*.928,t+2.01);
        gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(vol,t+.233);
        gain.gain.linearRampToValueAtTime(vol*.79,t+1.061);
        gain.gain.exponentialRampToValueAtTime(.00001,t+(j?3.28:2.236));
        osc.connect(gain).connect(pan).connect(acoustic);osc.start(t);osc.stop(t+3.3);
      }
    }
  }
  function dispatch(strong,at=ctx.currentTime){
    clock=at;
    for(let i of [0,1,2]){
      const f=[880,659.26,587.33][i],t=.081+i*.143;
      note(t,f,.047,.013,.759,i===1?.43:-.37,.997);
      note(t+.002,f*1.997,.008,.011,.311,-.13);
      note(t+.373,f*.997,.01,.037,1.428,i===1?-.647:.511);
    }
    if(strong)horn();
  }

  // The sequencer follows the wheels. A low note every pair of wheel
  // strikes outlines a suspended minor chord, with a long stereo tail.
  const root=[0,0,-2,-5,0,3,-2,-4,0,0,3,5,0,-2,-4,-5];
  function voice(t,hz,volume,attack,hold,decay,pan,shape='sine'){
    const osc=ctx.createOscillator(),g=ctx.createGain(),stereo=ctx.createStereoPanner();
    osc.type=shape;osc.frequency.value=hz;
    const vc=g.gain;
    vc.setValueAtTime(.00001,t);
    vc.linearRampToValueAtTime(volume,t+attack);
    vc.linearRampToValueAtTime(volume*.82,t+attack+hold);
    vc.exponentialRampToValueAtTime(.00001,t+attack+hold+decay);
    stereo.pan.value=pan;
    osc.connect(g).connect(stereo).connect(acoustic);osc.start(t);osc.stop(t+attack+hold+decay+.041);
  }
  function pulse(p,wet){
    const interval=.48;
    if(start+step*interval<clock-.1)step=Math.ceil((clock-start)/interval);
    while(start+step*interval<clock+.189){
      const t=Math.max(clock,start+step*interval)+.021;
      const chord=Math.floor(step/8)%root.length,i=step%8;
      const hz=73.416*2**(root[chord]/12);
      const low=p<681||p>1953,energy=low?1:.749;
      if(i%2===0||low&&i===7){
        const f=hz*(i===7?1.498:1);
        voice(t,f,.078*energy,.014,.085,.809,.021,'triangle');
        voice(t,f*.501,.054*energy,.066,.126,1.001,-.076);
        voice(t,f*2,.036,.015,.031,.294,.151);
      }
      if(i===0){
        voice(t,hz*1.998,.024,.866,1.251,4.713,-.446);
        voice(t,hz*3.002,.024,.941,1.326,4.894,.479);
        voice(t,293.66,.016,.984,1.173,4.243,.12);
      }
      if(wet<.73&&(i===3||i===6||i===7&&chord%2===0)){
        const f=hz*[4,5.993,8][i===3?0:i===6?1:2];
        const side=i===6?.49:-.423;
        voice(t,f,.023,.011,.062,.899,side,'triangle');
        voice(t+.36,f*1.003,.0096,.021,.081,1.614,-side);
      }
      step++;
    }
  }
  // Location cues use the same distance clock as the animation. Sound sources
  // are one-shots with finite envelopes, and no wall timers advance the score.
  function scenery(t,p,wet,at=ctx.currentTime){
    clock=at;
    pulse(p,wet);
    // Widen and brighten the existing stereo noise bed near each pool.
    // The filters keep their independent slow modulation between updates.
    for(const bank of banks){
      const near=smooth(36,1,fallDistance(p+1.7,bank.side));
      if(near===bank.previous||(near>0&&Math.abs(near-bank.previous)<.018))continue;
      bank.previous=near;
      const now=clock;
      bank.breeze.gain.setTargetAtTime(.123+.139*near,now,.126);
      bank.breeze.frequency.setTargetAtTime(474+787*near,now,.123);
      bank.hiss.gain.setTargetAtTime(.021+.043*near,now,.145);
      bank.hiss.frequency.setTargetAtTime(1780+773*near,now,.134);
    }
    if(Math.abs(wet-lastDamp)>.002){
      acoustic.frequency.setTargetAtTime(14500*Math.pow(.037,wet),clock,.153);
      lastDamp=wet;
    }
    if(last>=0&&p>=last&&p-last<12){
      for(let point of [144,1001,1777]){
        if(last<point&&p>=point){
          for(let i=0;i<2;i++){
            const f=i?220:146.833;
            for(let harmonic of [1,2,3]){
              note(i*1.943,f*harmonic,.041/(harmonic*harmonic),.548,4.7,i?.56:-.433,i?.783:1.501,master);
              note(i*1.943+.621,f*harmonic,.012/(harmonic*harmonic),.878,5.43,i?-.74:.615,i?.778:1.486,master);
            }
          }
        }
      }
      for(let [at,f] of [[311,293.66],[324,349.23],[355,220],[1998,293.66],[2072,440],[2119,220],[2125,329.63],[2131,293.66]]){
        if(last<at&&p>=at)bell(0,f,.042,-.497);
      }
    }
    last=p;
    if(wet>.288&&t-lastTone>.287){
      const f=350+Math.random()*479;
      note(.01,f,.011,.016,.28,Math.random()*1.6-.8,1.51,master);
      lastTone=t+Math.random()*.422;
    }else if(((p>686&&p<1150)||(p>1382&&p<1652)||(p>2013&&p<2260))&&t-lastTone>2.636){
      let pitch=[0,3,7,5,0,-2,-5,0,7,3][bar%10];
      let f=293.66*Math.pow(2,pitch/12);
      if(p<897)f*=2;
      bell(0,f,.016,Math.sin(bar*1.98)*.79);
      if(bar%3===1)bell(.557,f*1.497,.009,-.56);
      bar++;lastTone=t;
    }
  }
  init();
  return {master,dispatch,scenery,reset(){last=-1}};
}

// No audio context is created until a listener opts in. Pause both the
// score and the rail ambience when the view is hidden or the map is open.
export function onboardSound(button){
  let ctx,sound,enabled=false,held=false,muting;
  const label=button.querySelector('span');
  function apply(){
    clearTimeout(muting);
    if(!ctx)return;
    const master=sound.master;
    if(enabled&&!document.hidden&&!held){
      ctx.resume().catch(()=>{enabled=false;apply()});
      master.gain.setTargetAtTime(.784,ctx.currentTime,.083);
    }else if(document.hidden||held)ctx.suspend();
    else{
      master.gain.setTargetAtTime(0,ctx.currentTime,.019);
      muting=setTimeout(()=>ctx.suspend(),151);
    }
    button.setAttribute('aria-pressed',String(enabled));
    label.textContent=enabled?'Sound on':'Sound off';
  }
  button.hidden=!window.AudioContext;
  button.addEventListener('click',()=>{
    if(!ctx){
      ctx=new AudioContext({latencyHint:'playback'});
      sound=makeSound(ctx);
    }
    enabled=!enabled;
    apply();
  });
  document.addEventListener('visibilitychange',apply);
  return {
    dispatch(strong){if(enabled&&!held)sound.dispatch(strong)},
    scenery(t,p,wet){if(enabled&&!held&&!document.hidden)sound.scenery(t,p,wet)},
    hold(pause){held=pause;apply()},
    reset(){sound?.reset()}
  };
}
