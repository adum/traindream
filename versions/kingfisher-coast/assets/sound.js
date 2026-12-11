(() => {
  'use strict';
  const K=window.Kingfisher;
  function makeRecording(ctx) {
    const rate=24000, duration=6.4, buffer=ctx.createBuffer(2,rate*duration,rate);
    const rand=K.random(0x60a57);
    for(let ch=0;ch<2;ch++) {
      const out=buffer.getChannelData(ch);
      let slow=0, air=0, rail=0;
      for(let i=0;i<out.length;i++) {
        const t=i/rate, n=rand()*2-1;
        slow+=.012*(n-slow); air+=.07*(n-air); rail+=.38*(n-rail);
        let tap=0;
        const beat=(t+ch*.014)%1.6;
        for(const offset of [.13,.234,.86,1.005]) {
          const age=beat-offset;
          if(age>=0 && age<.19) {
            const pan=offset>.5?(ch===0?.70:1):(ch===0?1:.72);
            tap+=pan*(.42*rail*Math.exp(-age*110)+.16*Math.sin(age*1570)*Math.exp(-age*61)+.18*Math.sin(age*386)*Math.exp(-age*36));
          }
        }
        const swell=.72+.28*Math.sin(t*K.TAU/duration+ch*.82);
        const wheel=.023*Math.sin(K.TAU*(t*103.125+.11*Math.sin(t*K.TAU*1.25)));
        const motor=.057*Math.sin(t*K.TAU*45)+.020*Math.sin(t*K.TAU*90);
        const seam=Math.min(1,i/170,(out.length-1-i)/170);
        out[i]=(slow*.77+air*.13*swell+wheel+motor+tap)*seam;
      }
    }
    return buffer;
  }

  class Sound {
    constructor(button,allowed) {
      this.button=button;
      this.allowed=allowed;
      this.on=false;
      this.visible=true;
      this.context=null;
      this.revision=0;
      if(!allowed) return;
      button.addEventListener('click',()=>this.toggle());
      window.addEventListener('keydown',event=>{
        if(event.code==='KeyM' && !event.repeat && !event.altKey && !event.metaKey && !event.ctrlKey) {
          event.preventDefault();
          this.toggle();
        }
      });
    }
    paint() {
      this.button.setAttribute('aria-pressed',String(this.on));
      this.button.setAttribute('aria-label',this.on?'Mute journey sound':'Enable journey sound');
      this.button.querySelector('.sound-label').textContent=this.on?'Sound on':'Sound off';
    }
    async toggle() {
      if(!this.allowed) return;
      this.on=!this.on;
      const revision=++this.revision;
      this.paint();
      try {
        if(this.on && !this.context) {
          const Audio=window.AudioContext||window.webkitAudioContext;
          this.context=new Audio();
          const waking=this.context.resume();
          const source=this.context.createBufferSource(), gain=this.context.createGain();
          source.buffer=makeRecording(this.context); source.loop=true;
          gain.gain.value=.62;
          source.connect(gain); gain.connect(this.context.destination);
          source.start();
          await waking;
        }
        if(revision===this.revision) await this.sync();
      } catch {
        if(revision===this.revision) { this.on=false; this.paint(); }
      }
    }
    async sync() {
      if(!this.context) return;
      if(this.on && this.visible) await this.context.resume();
      else await this.context.suspend();
    }
    setVisible(value) {
      this.visible=value;
      this.sync().catch(()=>{ this.on=false; this.paint(); });
    }
  }
  K.Sound=Sound;
})();
