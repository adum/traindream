// Inspect the camera corridor at one-metre intervals in an isolated dev page.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

execFileSync(process.execPath,['build.mjs','dev']);
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'});
const start=+(process.argv[2]||-2),end=+(process.argv[3]||2400),step=+(process.argv[4]||1);
const views=(process.argv[5]||'0').split(',').map(Number);
const output=resolve('.work/clearance-'+start+'-'+views.join('')+'.json');
const page=await browser.newPage();
page.on('console',m=>{if(m.type()==='error')console.error(m.text())});
page.on('pageerror',console.error);
try{
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  await page.goto(pathToFileURL(resolve('.work/index.html')).href);
  const issues=[],ranges={};
  for(let from=start;from<end;from+=step*400){
    const to=Math.min(end,from+step*400);
    const data=await page.evaluate(([from,to,step,views])=>{
      const issues=[],ranges={};
      for(let s=from;s<to;s+=step){
        for(const view of views)for(let aspect of [16/9,1,390/844]){
          const {dist,block}=test.check(s,view===views[0]&&aspect===16/9?1:2,aspect,view);
          const maxima=ranges[view+'/'+aspect]??=dist.map(()=>[0,0]);
          for(let i=0;i<dist.length;i++)for(let j of [0,1])maxima[i][j]=Math.max(maxima[i][j],Math.abs(dist[i][j]));
          if(block||dist.some(p=>p.some(f=>Math.abs(f)>1)))issues.push({s,aspect,view,block,dist});
        }
      }
      return {issues,ranges};
    },[from,to,step,views]);
    for(const [key,values] of Object.entries(data.ranges)){
      ranges[key]=values.map((p,i)=>p.map((v,j)=>Math.max(v,ranges[key]?.[i][j]||0)));
    }
    issues.push(...data.issues);
    console.log(from,to,data.issues.length,[...new Set(data.issues.map(x=>x.s))].slice(0,18));
    writeFileSync(output,JSON.stringify({ranges,issues}));
  }
  console.log('Maxima',JSON.stringify(ranges),'Occlusions',issues.filter(i=>i.block).length);
  if(issues.length)process.exitCode=1;
}finally{await browser.close()}
