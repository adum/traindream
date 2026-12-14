// Drive the production animation over several different track layouts.
// Check live GPU resources after warmup, not total allocations.
import {chromium} from 'playwright';
import {strict as assert} from 'node:assert';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
const errors=[],samples=[];
try{
  const page=await browser.newPage({viewport:{width:826,height:528}});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,1024))});
  await page.addInitScript(()=>{
    const gl=WebGL2RenderingContext.prototype;
    const resources={Buffer:0,Texture:0,Program:0,Framebuffer:0,Renderbuffer:0,VertexArray:0};
    for(const item in resources)for(const op of ['create','delete']){
      const name=op+item,original=gl[name];
      gl[name]=function(...args){
        resources[item]+=op==='create'?1:-1;
        return original.apply(this,args);
      };
    }
    const raf=window.requestAnimationFrame.bind(window),queue=new Map();
    let token=0,t=0,draws=0;
    window.requestAnimationFrame=f=>{queue.set(++token,f);return token};
    window.cancelAnimationFrame=n=>queue.delete(n);
    window.travel=n=>new Promise(resolve=>{
      const iterate=()=>{
        const todo=Array.from(queue.values());
        queue.clear();t+=116;
        for(const cb of todo)cb(t);
        draws+=todo.length;
        if(--n>0){raf(iterate);return}
        const canvas=document.querySelector('canvas');
        const ctx=canvas.getContext('webgl2');
        const read=document.createElement('canvas');
        read.width=48;read.height=36;
        const g=read.getContext('2d');
        g.drawImage(canvas,0,0,48,36);
        const pix=g.getImageData(0,0,48,36).data;
        let min=255,max=0;
        for(let i=0;i<pix.length;i+=4){
          min=Math.min(min,pix[i]);max=Math.max(max,pix[i]);
        }
        resolve({t,draws,location:document.getElementById('place').textContent,resources:{...resources},contrast:max-min,glError:ctx.getError()});
      };
      raf(iterate);
    });
  });
  await page.goto(pathToFileURL(resolve('index.html')).href+'?biome=1');
  const count=+(process.argv[2]||60);
  for(let i=0;i<count;i++){
    const state=await page.evaluate(()=>travel(100));
    samples.push(state);
    assert.equal(state.draws,(i+1)*100);
    assert(state.contrast>100);
    assert.equal(state.glError,0);
    assert.deepEqual(errors,[]);
    if(i%6===0||i===count-1)console.log('s = '+state.t/1000,state.location,state.resources);
  }
  const byLocation=Array.from(new Set(samples.map(s=>s.location)));
  console.log('Districts seen',byLocation.length);
  if(count>=20)assert.equal(byLocation.length,9);
  for(const k in samples[0].resources){
    const a=samples.map(s=>s.resources[k]);
    const limit=({Texture:27,Program:36,Buffer:620,VertexArray:400,Framebuffer:30,Renderbuffer:30})[k];
    console.log(k,Math.min(...a),Math.max(...a),a.at(-1));
    assert(Math.max(...a)<limit,'Unexpected growth in '+k);
  }
}finally{await browser.close();if(errors.length)console.error(errors)}
