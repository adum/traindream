// Render the route picker images and the gallery cover from the live meshes.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
execFileSync(process.execPath,['build.mjs','dev']);
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
try{
  const width=660,height=440;
  const page=await browser.newPage({viewport:{width,height}});
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  let errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('ERR_FILE_NOT_FOUND'))errors.push(m.text())});
  await page.goto(pathToFileURL(resolve('.work/index.html')).href);
  const sheet=await page.evaluate(()=>{
    const canvas=document.querySelector('canvas'),w=innerWidth,h=innerHeight;
    const atlas=document.createElement('canvas');
    atlas.width=w*3;atlas.height=h*3;
    const g=atlas.getContext('2d',{alpha:false});
    test.pause();
    for(const {start,index} of test.districts){
      test.at(start,0);
      g.drawImage(canvas,(index%3)*w,Math.floor(index/3)*h);
    }
    return atlas.toDataURL('image/jpeg',.948).split(',')[1];
  });
  await page.setViewportSize({width:900,height:900});
  const cover=await page.evaluate(()=>{
    test.at(test.districts[0].start,0);
    return document.querySelector('canvas').toDataURL('image/jpeg',.968).split(',')[1]
  });
  if(errors.length)throw new Error(errors.join('\n'));
  writeFileSync('assets/route.jpg',Buffer.from(sheet,'base64'));
  writeFileSync('preview.jpg',Buffer.from(cover,'base64'));
  console.log('Rendered a 900x900 cover and nine '+width+'x'+height+' route stills.');
}finally{await browser.close()}
