import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const runner = new URL('../tools/journey-runner/', import.meta.url);
if (!existsSync(new URL('node_modules/opencode-ai/package.json', runner)) ||
    !existsSync(new URL('node_modules/playwright/package.json', runner)) ||
    !existsSync(new URL('node_modules/pngjs/package.json', runner))) {
  const npm = process.env.npm_execpath;
  if (!npm) throw Error('Start the runner with npm run journey so dependencies can be installed automatically.');
  const install = spawnSync(process.execPath, [npm, 'ci', '--no-audit', '--no-fund'], {
    cwd: fileURLToPath(runner), stdio: 'inherit'
  });
  if (install.error) throw install.error;
  if (install.status !== 0) process.exit(install.status ?? 1);
}
await import(new URL('run.mjs', runner));
