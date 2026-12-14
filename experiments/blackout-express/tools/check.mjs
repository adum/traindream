// Run against the built entry point, both on disk and in an opaque iframe.
// No development hook is exposed in the shipped gallery bundle.
import { chromium } from 'playwright';
import { strict as assert } from 'node:assert';
import { pathToFileURL } from 'node:url';
import { resolve,sep } from 'node:path';
import { readFileSync } from 'node:fs';

const dir=resolve('.'),meta=JSON.parse(readFileSync('version.json','utf8'));
assert.equal(meta.title,'Blackout Express');
assert.equal(meta.entry,'index.html');
const expected=['Floodline','Cinderworks','Red Expanse','Sporewood','Static Peaks','Acid Falls','Ghost Market','Blackwater','Halo Array'];
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
const errors=[];
function instrument(){
  const raf=window.requestAnimationFrame.bind(window);
  let count=0;
  const original=WebGL2RenderingContext.prototype.clear;
  WebGL2RenderingContext.prototype.clear=function(...args){count++;return original.apply(this,args)};
  window.framesDrawn=0;window.pixels=null;window.frameTimes=[];window.capture=false;
  window.requestAnimationFrame=cb=>raf(t=>{
    const before=count;cb(t);
    if(count===before)return;
    framesDrawn++;
    frameTimes.push(t);
    if(!capture)return;
    const c=document.createElement('canvas');c.width=64;c.height=48;
    const g=c.getContext('2d');
    g.drawImage(document.querySelector('canvas'),0,0,64,48);
    const data=g.getImageData(0,0,64,48).data;
    let lo=255,hi=0,hash=0;
    for(let i=0;i<data.length;i+=4){
      lo=Math.min(lo,data[i]);hi=Math.max(hi,data[i]);
      hash=(Math.imul(hash,31)+data[i]+data[i+2])|0;
    }
    pixels={lo,hi,hash};capture=false;
  });
  window.hiddenMode=value=>{
    Object.defineProperty(document,'hidden',{value,configurable:true});
    document.dispatchEvent(new Event('visibilitychange'));
  };
  window.audio=[];
  const Native=window.AudioContext;
  window.AudioContext=class extends Native{
    constructor(...args){
      super(...args);audio.push(this);
      const master=this.createGain(),analyse=this.createAnalyser();
      master.connect(analyse);analyse.fftSize=4096;
      this.createGain=()=>{delete this.createGain;return master};
      this.level=()=>{
        const data=new Float32Array(analyse.fftSize);
        analyse.getFloatTimeDomainData(data);
        return Math.sqrt(data.reduce((sum,x)=>sum+x*x,0)/data.length);
      };
    }
  };
}
async function ride(params,sandbox=false,width=1100,height=680){
  const page=await browser.newPage({viewport:{width,height}});
  page.setDefaultTimeout(12000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure()?.errorText));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,1024))});
  await page.addInitScript(instrument);
  if(sandbox){
    await page.route('**/*',async route=>{
      const u=new URL(route.request().url());
      if(u.hostname!=='rail.test')return route.abort();
      if(u.pathname==='/frame')return route.fulfill({contentType:'text/html',body:
        '<body style="margin:0"><iframe sandbox="allow-scripts" style="border:0;width:100vw;height:100vh" src="/index.html?'+params+'"></iframe>'});
      const path=resolve('.'+u.pathname);
      if(!path.startsWith(dir+sep))return route.abort();
      return route.fulfill({path});
    });
    await page.goto('https://rail.test/frame');
  }else{
    page.on('request',r=>{if(!r.url().startsWith('file:'))errors.push('Unexpected request '+r.url())});
    await page.goto(pathToFileURL(resolve(meta.entry)).href+'?'+params);
  }
  const f=sandbox?page.frames().find(frame=>frame.parentFrame()):page.mainFrame();
  await f.waitForFunction(()=>framesDrawn>=2);
  assert.deepEqual(await f.evaluate(()=>[!!window.test,audio.length,!!document.querySelector('#opening')]),[false,0,false]);
  if(sandbox)assert.equal(await f.evaluate(()=>window.origin),'null');
  const frame=async()=>{
    await f.evaluate(()=>{pixels=null;capture=true});
    await f.waitForFunction(()=>!!pixels);
    const {lo,hi,hash}=await f.evaluate(()=>pixels);
    assert(hi-lo>97,'Canvas has no usable contrast');
    return hash;
  };
  assert.notEqual(await frame(),await frame(),'Animation is static');
  const glCheck=async()=>{
    const err=await f.evaluate(()=>document.querySelector('canvas').getContext('webgl2').getError());
    assert.equal(err,0);assert.deepEqual(errors,[]);
  };
  return {page,f,frame,glCheck};
}
async function controls(){
  const {page,f,frame,glCheck}=await ride('biome=1');
  const sound=f.locator('#sound'),route=f.locator('#route'),canvas=f.locator('canvas');
  assert.equal(await f.locator('#place').innerText(),'FLOODLINE');
  const dimensions=await f.evaluate(async()=>{
    const images=await Promise.all(['preview.jpg','assets/route.jpg'].map(async src=>{
      const im=new Image();im.src=src;await im.decode();return [im.naturalWidth,im.naturalHeight];
    }));
    return images;
  });
  assert.deepEqual(dimensions,[[900,900],[1980,1320]]);
  console.log('Offline launch, metadata and route art passed');
  await sound.click();
  await f.waitForFunction(()=>audio.length===1&&audio[0].state==='running'&&audio[0].level()>.001);
  await page.keyboard.press('p');
  await f.waitForFunction(()=>audio[0].state==='suspended');
  const stopped=await f.evaluate(()=>framesDrawn);
  await page.waitForTimeout(193);
  assert.equal(await f.evaluate(()=>framesDrawn),stopped);
  await f.locator('#pause').click();
  await f.waitForFunction(k=>framesDrawn>k&&audio[0].state==='running',stopped);
  await f.evaluate(()=>hiddenMode(true));
  await f.waitForFunction(()=>audio[0].state==='suspended');
  const last=await f.evaluate(()=>framesDrawn);
  await page.waitForTimeout(191);assert.equal(await f.evaluate(()=>framesDrawn),last);
  await f.evaluate(()=>hiddenMode(false));
  await f.waitForFunction(k=>framesDrawn>k&&audio[0].state==='running',last);
  await page.keyboard.press('m');
  await f.waitForFunction(()=>audio[0].state==='suspended');
  assert.equal(await sound.getAttribute('aria-pressed'),'false');
  console.log('Sound opt-in, mute, pause, visibility and resume passed');
  await page.keyboard.press('h');assert(!await route.isVisible());
  await page.keyboard.press('h');assert(await route.isVisible());
  await route.click();await f.locator('#atlas').waitFor({state:'visible'});
  assert.equal(await f.locator('.stop').count(),9);
  await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');
  assert.equal(await f.locator('#place').textContent(),expected[1]);
  await page.keyboard.press('r');await page.keyboard.press('Escape');
  await f.locator('#atlas').waitFor({state:'hidden'});
  await route.click();await f.locator('.stop').nth(7).click();
  assert.equal(await f.locator('#place').textContent(),expected[7]);
  const shots=new Set();
  for(let i=0;i<9;i++){
    await page.keyboard.press(String(i+1));
    assert.equal(await f.locator('#place').textContent(),expected[i]);
    shots.add(await frame());
  }
  assert.equal(shots.size,9);
  await page.keyboard.press('1');
  await f.locator('#camera').click();
  await frame();
  await canvas.hover({position:{x:549,y:316}});
  assert.match(await canvas.getAttribute('title'),/drone/i);
  await page.mouse.click(549,316);
  await page.keyboard.press('Enter');
  await frame();
  for(let v of ['Locomotive','Lookout','Chase']){
    await page.keyboard.press('c');await frame();
    assert((await f.locator('#camera').getAttribute('aria-label')).includes(v));
  }
  console.log('Nine stops, route dialog, train picking and four cameras passed');

  for(let [width,height] of [[1280,720],[390,844],[320,568],[375,667],[844,390],[820,540],[900,900],[1600,900]]){
    await page.setViewportSize({width,height});
    await frame();
    assert(await f.evaluate(()=>[...document.querySelectorAll('#controls button')].every(button=>{
      const r=button.getBoundingClientRect();
      return r.width>0&&r.left>=0&&r.right<=innerWidth+.5&&r.bottom<=innerHeight;
    })),'Control layout at '+width+'x'+height);
    await route.click();
    assert(await f.evaluate(()=>{
      const el=document.querySelector('dialog');
      return el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1;
    }),'Route dialog overflow at '+width+'x'+height);
    await f.locator('#close').click();
  }
  console.log('Desktop, square, short landscape and phone layouts passed');
  await glCheck();
  await page.close();
}
async function gallery(preview){
  const {page,f,glCheck}=await ride('biome=static-peaks'+(preview?'&preview=1':''),true,640,640);
  const visible=await f.evaluate(()=>[...document.querySelectorAll('[data-gallery-ui],button')].filter(el=>el.offsetWidth).length);
  assert.equal(visible===0,preview);
  if(!preview){
    assert.equal(await f.locator('#place').textContent(),expected[4]);
    await f.locator('#route').click();
    await f.locator('.stop').last().click();
    assert.equal(await f.locator('#place').textContent(),expected[8]);
  }
  await f.waitForFunction(()=>framesDrawn>15);
  assert.equal(await f.evaluate(()=>audio.length),0);
  await glCheck();
  console.log(preview?'Silent, control-free thumbnail passed':'Sandboxed gallery viewer passed');
  await page.close();
}
async function fallback(){
  const page=await browser.newPage();
  await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){
    return type==='webgl2'?null:get.call(this,type,...args);
  }});
  await page.goto(pathToFileURL(resolve(meta.entry)).href);
  assert(await page.locator('#notice').isVisible());
  assert(!await page.locator('#controls').isVisible());
  await page.close();console.log('WebGL fallback passed');
}
try{
  await controls();
  await gallery(true);
  await gallery(false);
  await fallback();
  assert.deepEqual(errors,[]);
  console.log('All checks passed');
}finally{await browser.close();if(errors.length)console.error(errors)}
