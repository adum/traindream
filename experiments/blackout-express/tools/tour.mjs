// Reproducible trailer. Each cut uses the same track physics, animation,
// camera and local synthesizer as the actual ride. Requires Chrome WebCodecs.
import { chromium } from 'playwright';
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createWriteStream,writeFileSync,mkdirSync } from 'node:fs';
import { once } from 'node:events';

const board=process.argv.includes('--board');
const fps=60,width=board?640:1600,height=board?360:900;
const shots=[
  // station, camera, wheel measures
  [-1.81,0,4],[22,1,2],[3,2,3],[251,0,3],[445,0,3],[699,0,3],[924,0,4],
  [1144,0,3],[1463,0,3],[1707,0,4],[2007,0,3],[2028,3,2],[null,0,3]
];
const total=shots.reduce((n,[,,beats])=>n+beats,0)*.96;
const count=Math.round(total*fps);
const aux=await build({
  stdin:{contents:`export {advance,air,environment,SPEED} from './src/line';
  export {makeSound} from './src/sound';
  export {Muxer,ArrayBufferTarget} from 'mp4-muxer';`,resolveDir:process.cwd()},
  bundle:true,write:false,format:'iife',globalName:'Studio',minify:true
});
execFileSync(process.execPath,['build.mjs','dev']);
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
const errors=[];
try{
  const p=await b.newPage({viewport:{width,height}});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500))});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  await p.goto(pathToFileURL(resolve('.work/index.html')).href+'?biome=floodline');
  await p.addScriptTag({content:aux.outputFiles[0].text});
  await p.evaluate(async({shots,width,height,fps,count,total,board})=>{
    test.pause();
    const {makeSound,advance,air,environment,SPEED,Muxer,ArrayBufferTarget}=Studio;
    const canvas=document.querySelector('canvas');
    const audioRate=48000;
    const ctx=new OfflineAudioContext(2,Math.round(audioRate*total),audioRate);
    const fx=makeSound(ctx);
    const vol=fx.master.gain;
    vol.setValueAtTime(0,0);
    vol.linearRampToValueAtTime(1.391,.27);
    vol.setValueAtTime(1.391,total-.973);
    vol.linearRampToValueAtTime(0,total-.021);
    const plan=[];
    let elapsed=0;
    for(const [idx,[s,v,beats]] of shots.entries()){
      const start=plan.length,stop=Math.round((elapsed+=beats*.96)*fps);
      let station=s;
      if(s==null){
        // Back up from the first camera mark so the final cut returns to it.
        station=shots[0][0];
        for(let i=start;i<stop;i++)station=advance(station,-SPEED/fps);
      }
      for(let i=start;i<stop;i++){
        const t=i/fps;
        plan.push({s:station,time:t+2.92,shot:idx,view:v,cut:i===start});
        station=advance(station,SPEED/fps);
      }
    }
    if(plan.length!==count)throw new Error('Edit list duration is inconsistent');
    if(board){
      const page=document.createElement('canvas');
      page.width=3*352;page.height=7*198;
      const g=page.getContext('2d',{alpha:false});
      window.sheet=first=>{
        g.fillStyle='#0b0818';g.fillRect(0,0,page.width,page.height);
        for(let idx=first;idx<Math.min(first+7,shots.length);idx++){
          const segment=plan.filter(x=>x.shot===idx);
          for(let j=0;j<3;j++){
            const pt=segment[Math.floor((segment.length-1)*j/2)];
            test.at(pt.s,pt.time,pt.view);
            g.drawImage(canvas,j*352,(idx-first)*198,350,196);
          }
        }
        return page.toDataURL('image/jpeg',.939).split(',')[1];
      };
      return;
    }
    let failure;
    const audio={codec:'mp4a.40.2',sampleRate:audioRate,numberOfChannels:2,bitrate:192000};
    const video={codec:'avc1.64002a',width,height,framerate:fps,bitrate:16200000,latencyMode:'quality',avc:{format:'avc'}};
    if(!(await VideoEncoder.isConfigSupported(video)).supported||!(await AudioEncoder.isConfigSupported(audio)).supported)
      throw new Error('This Chrome installation needs H.264 and AAC encoding support.');
    const target=new ArrayBufferTarget(),mux=new Muxer({target,
      video:{codec:'avc',width,height,frameRate:fps},
      audio:{codec:'aac',sampleRate:audioRate,numberOfChannels:2},
      fastStart:'in-memory',firstTimestampBehavior:'offset'
    });
    const encoder=new VideoEncoder({output:(data,meta)=>mux.addVideoChunk(data,meta),error:e=>{failure=e}});
    encoder.configure(video);
    let launches=0,frameCount=0;
    window.segment=async index=>{
      fx.reset();
      for(const shot of plan.filter(s=>s.shot===index)){
        const {s,time,cut,view}=shot,t=frameCount/fps;
        test.at(s,time,cut?view:null);
        const frame=new VideoFrame(canvas,{timestamp:Math.round(1e6*t),duration:Math.round(1e6/fps)});
        encoder.encode(frame,{keyFrame:cut||frameCount%(2*fps)===0});frame.close();
        if(test.state().dispatchAge===0)fx.dispatch(launches++%2===0,t);
        fx.scenery(time,environment(s).p,air(s).reef,t);
        frameCount++;
        if(encoder.encodeQueueSize>8||frameCount%6===0)await new Promise(res=>setTimeout(res,3));
        if(failure)throw failure;
      }
      await encoder.flush();
      return {frameCount,launches};
    };

    window.save=async()=>{
      await encoder.flush();encoder.close();
      const samples=await ctx.startRendering(),size=samples.length;
      const audioEncoder=new AudioEncoder({output:(chunk,meta)=>mux.addAudioChunk(chunk,meta),error:e=>{failure=e}});
      audioEncoder.configure(audio);
      const l=samples.getChannelData(0),r=samples.getChannelData(1);
      let peak=0,rms=0;
      for(let offset=0;offset<size;offset+=4096){
        const n=Math.min(4096,size-offset);
        const stereo=new Float32Array(n*2);
        for(let i=0;i<n;i++){
          const a=l[i+offset],b=r[i+offset];
          stereo[2*i]=a;stereo[2*i+1]=b;
          peak=Math.max(peak,Math.abs(a),Math.abs(b));rms+=a*a+b*b;
        }
        const block=new AudioData({format:'f32',sampleRate:audioRate,numberOfChannels:2,
          numberOfFrames:n,timestamp:Math.round(1e6*offset/audioRate),data:stereo});
        audioEncoder.encode(block);block.close();
        if(audioEncoder.encodeQueueSize>24)await new Promise(res=>setTimeout(res,2));
        if(failure)throw failure;
      }
      await audioEncoder.flush();audioEncoder.close();
      if(failure)throw failure;
      mux.finalize();
      window.out=new Uint8Array(target.buffer);
      return {length:out.length,peak,rms:Math.sqrt(rms/(size*2))};
    }
  },{shots,width,height,fps,count,total,board});
  if(board){
    for(let first of [0,7]){
      const jpg=await p.evaluate(first=>sheet(first),first);
      writeFileSync('.work/cuts'+first+'.jpg',Buffer.from(jpg,'base64'));
    }
  }else{
    for(let index=0;index<shots.length;index++){
      const info=await p.evaluate(index=>segment(index),index);
      console.log('Shot',index+1,info);
      if(errors.length)throw new Error(errors.join('\n'));
    }
    const result=await p.evaluate(()=>save());
    console.log('Render',result);
    if(result.peak>=.999||result.rms<.009)throw new Error('Check audio mix');
    mkdirSync('media',{recursive:true});
    const out=createWriteStream('media/blackout-express.mp4');
    for(let pos=0;pos<result.length;pos+=1048576){
      const data=await p.evaluate(pos=>{
        const slice=out.subarray(pos,pos+1048576);
        let binary='';
        for(let i=0;i<slice.length;i+=32768)binary+=String.fromCharCode(...slice.subarray(i,i+32768));
        return btoa(binary);
      },pos);
      if(!out.write(Buffer.from(data,'base64')))await once(out,'drain');
    }
    out.end();await once(out,'finish');
  }
  if(errors.length)throw new Error(errors.join('\n'));
}finally{await b.close()}
