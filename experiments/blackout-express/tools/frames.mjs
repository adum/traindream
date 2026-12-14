// Render repeatable frames for art checks or the offline gallery cover.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const [points,dims='900x900',folder='frames',format='jpg']=process.argv.slice(2);
const [width,height]=dims.split('x').map(Number);
const destination=resolve('.work',folder);
mkdirSync(destination,{recursive:true});
execFileSync(process.execPath,['build.mjs','dev']);
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
try {
  const page=await browser.newPage({viewport:{width,height}});
  let error;
  page.on('pageerror',e=>{console.error(e);error=e});
  page.on('console',m=>{if(m.type()==='error'){console.error(m.text());error=new Error(m.text())}else if(m.type()==='warning'&&!m.text().includes('ReadPixels'))console.log(m.text())});
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  await page.goto(pathToFileURL(resolve('.work/index.html')).href+(process.env.PREVIEW?'?preview=1':''));
  if(error) throw error;
  const defaults=await page.evaluate(()=>{test.pause();return test.districts.map(d=>String(d.start))});
  for(const point of points?points.split(','):defaults){
    const [pos,time=0,car,dir]=point.split(':').map(Number);
    const [data,status]=await page.evaluate(([s,t,c,d,format])=>{
      if(c==null||c<0)test.at(s,t,c<0?-c:0);
      else test.inspect(s,t,c,d);
      const can=document.querySelector('canvas');
      return [can.toDataURL(format==='png'?'image/png':'image/jpeg',.966).split(',')[1],test.state()];
    },[pos,time,car,dir,format]);
    if(error) throw error;
    const path=resolve(destination,point.replaceAll(':','_')+'.'+format);
    writeFileSync(path,Buffer.from(data,'base64'));
    console.log(point,status.mem.geometries,status.rc.calls,status.rc.triangles);
  }
} finally { await browser.close() }
