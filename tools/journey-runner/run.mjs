import { spawnSync } from 'node:child_process';
import { cp, lstat, mkdtemp, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { check, copyGallery, makeLab, root, writeReport } from './check.mjs';
import { availableSlug, slugPattern } from './slug.mjs';

const [option,argument]=process.argv.slice(2);
const defaultModel = 'openrouter/deepseek/deepseek-v4.1-flash';
const gpt52Snapshot = 'openai/gpt-5.2-2025-12-11';
const qwen4Max = 'openrouter/qwen/qwen4-max';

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

async function prepareWorkspace(workspace, model) {
  // OpenCode lists the rolling alias. Register the dated API model for this run only.
  if (model === gpt52Snapshot) {
    await cp(path.join(root, 'tools/journey-runner/gpt52.json'), path.join(workspace, 'opencode.json'), {force: false});
  }
  await cp(path.join(root,'TRAIN_JOURNEY_PROMPT.md'),path.join(workspace,'TRAIN_JOURNEY_PROMPT.md'));
  // OpenCode can inspect its entire test harness without leaving the author workspace.
  const harness = path.join(workspace, 'test-harness');
  await copyGallery(harness);
  for (const file of ['check.mjs', 'measure.mjs']) {
    const checker = path.join('tools', 'journey-runner', file);
    await cp(path.join(root, checker), path.join(harness, checker));
  }
  for (const name of ['playwright', 'playwright-core', 'pngjs']) {
    const pkg = createRequire(import.meta.url).resolve(name + '/package.json');
    await cp(path.dirname(pkg), path.join(harness, 'node_modules', name), {recursive: true});
  }
  await writeFile(path.join(workspace,'test-ride.mjs'),[
    "import { cp, readFile } from 'node:fs/promises';",
    "import path from 'node:path';",
    "import { fileURLToPath } from 'node:url';",
    "import { check, makeLab } from './test-harness/tools/journey-runner/check.mjs';",
    "const workspace = fileURLToPath(new URL('./', import.meta.url));",
    "const slug=(await readFile(path.join(workspace,'slug.txt'),'utf8')).trim();",
    "if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error('Choose a lowercase slug.');",
    "const lab=await makeLab(workspace);",
    "console.log('Screenshots:',lab);",
    "await cp(path.join(workspace,'submission'),path.join(lab,'versions',slug),{recursive:true});",
    'console.log(await check(lab,slug,'+JSON.stringify(model)+',{authoring:"self_test"}));'
  ].join('\n'));
}

async function generate() {
  const resuming=option==='--resume';
  if (resuming && !argument) throw Error('Provide the saved author workspace after --resume.');
  const model=(resuming ? process.argv[4] : option) || process.env.TRAINDREAM_MODEL || defaultModel;
  if (!/^[\w.-]+\/[\w.:/-]+$/.test(model)) throw Error('Use a provider/model identifier.');
  const workspace=resuming ? path.resolve(argument) : await mkdtemp(path.join(tmpdir(),'traindream-author-'));
  console.log('OpenCode workspace:',workspace,'Model:',model);
  const report = { model, authoring: 'resumed', validation: 'not_run' };
  const lab = await makeLab();
  console.log('Browser reports and screenshots:', lab);
  if (!resuming) {
    const binary = openCodeBinary();
    await prepareWorkspace(workspace, model);
    const prompt=[
      'Read TRAIN_JOURNEY_PROMPT.md. Build the journey in this workspace using your file editing tools.',
      'First write slug.txt and submission/version.json. Build a small moving scene in submission/index.html, save it, then add detail in separate edits. The gallery and browser harness are already set up.',
      'Use accessible sound button text or an aria-label containing sound, audio, or mute. Make its state observable.',
      'The published gallery embeds your static files in an opaque-origin iframe without CORS headers. Use classic scripts or bundle module dependencies into a classic script.',
      'Use exactly '+model+' as the model credit. The runner creates preview.jpg from your moving scene.',
      'If you can verify this model’s original public release date, include it as modelReleased (YYYY-MM-DD) in version.json. Otherwise omit it.',
      'To test your own work, run node test-ride.mjs as soon as your page and metadata exist. The test harness and screenshots are inside this workspace. It launches a real browser and prints test failures and frame timing. Inspect the images if supported, improve the ride, and rerun as needed.',
      'Finish once the check passes and the train and track are visible. The same independent check runs at handoff.',
    ].join('\n');
    // This route can exhaust its response limit before its first file edit at default effort.
    const variant = [];
    if (model === defaultModel) variant.push('--variant', 'low');
    if (model === gpt52Snapshot || model === qwen4Max) variant.push('--variant', 'xhigh');
    const started = Date.now();
    const run=spawnSync(binary,['run','--model',model,...variant,prompt],{
      cwd:workspace,stdio:['ignore','inherit','inherit'],timeout: 2 * 60 * 60 * 1000,windowsHide:true
    });
    report.authoringSeconds = (Date.now() - started) / 1000;
    if (run.error?.code === 'ETIMEDOUT') {
      report.authoring = 'timed_out';
      console.error('Two-hour authoring limit reached. Checking the saved draft only.');
    } else if (run.error || run.status !== 0) {
      report.authoring = 'failed';
      report.error = 'OpenCode run failed: ' + (run.error?.message ?? run.status);
      await writeReport(lab, report);
      throw Error(report.error);
    } else {
      report.authoring = 'completed';
    }
  }

  // Validate once after handoff. No results go back to the author.
  let slug;
  try {
    slug = await stageSubmission(workspace, lab);
  } catch (error) {
    await writeReport(lab, { ...report, validation: 'failed', error: error.message });
    throw error;
  }
  console.log(await check(lab, slug, model, report));
  if (report.authoring === 'timed_out') {
    throw Error('Draft passed validation but authoring timed out. The draft remains in the workspace.');
  }
  await importEntry(slug, path.join(lab, 'versions', slug));
}

async function stageSubmission(workspace, lab) {
  const requested = (await readFile(path.join(workspace, 'slug.txt'), 'utf8')).trim();
  const slug = availableSlug(requested, await readdir(path.join(root, 'versions')));
  if (slug !== requested) console.log('Gallery folder', requested, 'already exists. Checking as', slug);
  const output = path.join(lab, 'versions', slug);
  await cp(path.join(workspace, 'submission'), output, {
    recursive: true,
    filter: async src => {
      if ((await lstat(src)).isSymbolicLink()) throw Error('Bundle assets as ordinary files.');
      return !path.basename(src).startsWith('.') && path.basename(src) !== 'node_modules';
    }
  });
  return slug;
}

if (['--connect-openrouter', '--connect-anthropic', '--connect-openai'].includes(option)) {
  const provider = option.slice('--connect-'.length);
  const method = provider === 'openai' ? 'Manually enter API Key' : 'key';
  const login = spawnSync(openCodeBinary(), ['auth', 'login', '--provider', provider, '--method', method], {stdio: 'inherit'});
  if (login.error) throw login.error;
  process.exitCode = login.status ?? 1;
} else if(option==='--check') {
  const target = (argument || '').replaceAll('\\', '/').replace(/\/$/, '');
  const slug = target.replace(/^(versions|experiments)\//, '');
  if (!slugPattern.test(slug)) throw Error('Provide a journey slug or experiments/<slug>.');
  const collection = target.startsWith('experiments/') ||
    (target === slug && !(await readdir(path.join(root, 'versions'))).includes(slug))
    ? 'experiments' : 'versions';
  const lab=await makeLab();
  console.log('Browser reports and screenshots:',lab);
  const folder = path.join(lab, collection, slug);
  await cp(path.join(root, collection, slug), folder, {recursive:true});
  console.log(await check(lab, collection === 'experiments' ? 'experiments/' + slug : slug));
} else { await generate(); }
