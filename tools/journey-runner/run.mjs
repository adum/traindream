import { spawnSync } from 'node:child_process';
import { cp, lstat, mkdtemp, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { check, copyGallery, makeLab, root } from './check.mjs';

const [option,argument]=process.argv.slice(2);
const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const defaultModel = 'openrouter/deepseek/deepseek-v4.1-flash';

function openCodeBinary() {
  const req = createRequire(import.meta.url);
  const pkg = req.resolve('opencode-ai/package.json');
  return path.resolve(path.dirname(pkg), req(pkg).bin.opencode);
}

async function importEntry(slug, output) {
  // Stage on the same filesystem so discovery sees only the finished submission.
  const versions=path.join(root,'versions');
  const staging=await mkdtemp(path.join(versions,'_import-'));
  await cp(output,staging,{recursive:true});
  await rename(staging,path.join(versions,slug));
  console.log('Added to the local gallery:',path.join(versions,slug));
}

async function generate() {
  const resuming=option==='--resume';
  const model=(resuming ? process.argv[4] : option) || process.env.TRAINDREAM_MODEL || defaultModel;
  if (!/^[\w.-]+\/[\w.:/-]+$/.test(model)) throw Error('Use a provider/model identifier.');
  const workspace=resuming ? path.resolve(argument) : await mkdtemp(path.join(tmpdir(),'traindream-author-'));
  console.log('OpenCode workspace:',workspace,'Model:',model);
  const binary=openCodeBinary();
  await cp(path.join(root,'TRAIN_JOURNEY_PROMPT.md'),path.join(workspace,'TRAIN_JOURNEY_PROMPT.md'));
  // OpenCode can inspect its entire test harness without leaving the author workspace.
  const harness = path.join(workspace, 'test-harness');
  await copyGallery(harness);
  const checker = 'tools/journey-runner/check.mjs';
  await cp(path.join(root, checker), path.join(harness, checker));
  for (const name of ['playwright', 'playwright-core', 'pngjs']) {
    const pkg = createRequire(import.meta.url).resolve(name + '/package.json');
    await cp(path.dirname(pkg), path.join(harness, 'node_modules', name), {recursive: true});
  }
  await writeFile(path.join(workspace,'test-ride.mjs'),[
    "import { cp, readFile } from 'node:fs/promises';",
    "import path from 'node:path';",
    "import { check, makeLab } from './test-harness/tools/journey-runner/check.mjs';",
    "const slug=(await readFile('slug.txt','utf8')).trim();",
    "if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error('Choose a lowercase slug.');",
    "const lab=await makeLab(process.cwd());",
    "console.log('Screenshots:',lab);",
    "await cp('submission',path.join(lab,'versions',slug),{recursive:true});",
    'console.log(await check(lab,slug,'+JSON.stringify(model)+'));'
  ].join('\n'));
  const hasSlug = (await readdir(workspace)).includes('slug.txt');
  let feedback='';
  for(let attempt=1;attempt<=3;attempt++) {
    const prompt=[
      'Read TRAIN_JOURNEY_PROMPT.md. Build the journey in this workspace using your file editing tools.',
      'First write slug.txt and submission/version.json. Build a small moving scene in submission/index.html, save it, then add detail in separate edits. The gallery and browser harness are already set up.',
      'Use accessible sound button text or an aria-label containing sound, audio, or mute. Make its state observable.',
      'The published gallery embeds your static files in an opaque-origin iframe without CORS headers. Use classic scripts or bundle module dependencies into a classic script.',
      'Use exactly '+model+' as the model credit. The runner creates preview.jpg from your moving scene.',
      'If you can verify this model’s original public release date, include it as modelReleased (YYYY-MM-DD) in version.json. Otherwise omit it.',
      'For feedback while building, run node test-ride.mjs as soon as your page and metadata exist. The test harness and screenshots are inside this workspace. It launches a real browser and prints test failures and frame timing. Inspect the images if supported, improve the ride, and rerun as needed.',
      'Finish once the check passes and the train and track are visible. The same independent check runs at handoff.',
      feedback
    ].join('\n');
    if(!resuming || !hasSlug || attempt>1) {
      // This route can exhaust its response limit before its first file edit at default effort.
      const variant = model === defaultModel ? ['--variant', 'low'] : [];
      const run=spawnSync(binary,['run','--model',model,...variant,prompt],{
        cwd:workspace,stdio:['ignore','inherit','inherit'],timeout:15*60*1000,windowsHide:true
      });
      if(run.error?.code==='ETIMEDOUT') console.log('Authoring time limit reached. Checking the saved submission.');
      else if(run.error || run.status!==0) throw Error('OpenCode run failed: '+(run.error?.message ?? run.status));
    }
    let accepted;
    try {
      const slug=(await readFile(path.join(workspace,'slug.txt'),'utf8')).trim();
      if(!slugPattern.test(slug)) throw Error('slug.txt must contain one lowercase journey slug.');
      if((await readdir(path.join(root,'versions'))).includes(slug)) throw Error('That gallery slug already exists. Choose a unique slug.');
      // Fresh validation directory on each attempt avoids stale assets masking a fix.
      const attemptLab=await makeLab();
      const output=path.join(attemptLab,'versions',slug);
      await cp(path.join(workspace,'submission'),output,{recursive:true,filter:async src=>{
        if((await lstat(src)).isSymbolicLink()) throw Error('Bundle assets as ordinary files.');
        return !path.basename(src).startsWith('.') && path.basename(src)!=='node_modules';
      }});
      try {
        const result=await check(attemptLab,slug,model);
        await writeFile(path.join(attemptLab,'report.json'),JSON.stringify(result,null,2));
        console.log(result,'Evidence:',attemptLab);
      } catch(error) {
        for(const name of ['frame-before.png','frame-after.png','full-view.png']) {
          try {await cp(path.join(attemptLab,name),path.join(workspace,name));} catch(e){if(e.code!=='ENOENT')throw e;}
        }
        throw error;
      }
      accepted={slug,output};
    } catch(error) {
      feedback='Fix this validation failure in the existing submission: '+error.message+'. Review any captured PNG files in the workspace.';
      console.error(feedback);
      if(attempt===3) throw error;
    }
    if(accepted) {
      await importEntry(accepted.slug,accepted.output);
      return;
    }
  }
}

if (option === '--connect-openrouter' || option === '--connect-anthropic') {
  const provider = option.slice('--connect-'.length);
  const login = spawnSync(openCodeBinary(), ['auth', 'login', '--provider', provider, '--method', 'key'], {stdio: 'inherit'});
  if (login.error) throw login.error;
  process.exitCode = login.status ?? 1;
} else if(option==='--check') {
  if(!slugPattern.test(argument || '')) throw Error('Provide an existing gallery slug.');
  const lab=await makeLab();
  console.log('Browser reports and screenshots:',lab);
  const folder=path.join(lab,'versions',argument);
  await cp(path.join(root,'versions',argument),folder,{recursive:true});
  const {model}=JSON.parse(await readFile(path.join(folder,'version.json'),'utf8'));
  const report=await check(lab,argument,model);
  await writeFile(path.join(lab,'report.json'),JSON.stringify(report,null,2));
  console.log(report);
} else { await generate(); }
