import { renderModelCredit } from './model-credit.js';

const stage = document.querySelector('#viewerStage');
const loading = document.querySelector('#viewerLoading');
let frame;
try {
  const response = await fetch('/catalog.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Catalog unavailable');
  const { versions } = await response.json();
  const id = new URLSearchParams(location.search).get('version');
  const version = versions.find(item => item.id === id);
  if (!version) throw new Error('Journey not found');
  if (version.experiment) {
    const back = document.querySelector('.viewer-back');
    back.href = '/experiments/';
    back.textContent = 'Experiments';
  }
  document.title = `${version.title}${version.model ? ` · ${version.model}` : ''} — Traindream`;
  document.querySelector('#viewerTitle').textContent = version.title;
  renderModelCredit(document.querySelector('#viewerModel'), version.model);
  const standalone = document.querySelector('#standaloneLink');
  standalone.href = version.entry;
  standalone.hidden = false;
  frame = document.createElement('iframe');
  frame.title = `${version.title} full journey`;
  frame.setAttribute('sandbox', 'allow-scripts allow-pointer-lock');
  frame.setAttribute('allow', "fullscreen; autoplay; camera 'none'; microphone 'none'");
  frame.allowFullscreen = true;
  frame.src = version.entry;
  frame.addEventListener('load', () => { loading.hidden = true; });
  stage.append(frame);
  document.querySelector('#restartVersion').disabled = false;
  document.querySelector('#viewerFullscreen').disabled = false;
} catch {
  loading.hidden = true;
  document.querySelector('#viewerTitle').textContent = 'Journey unavailable';
  document.querySelector('#viewerError').hidden = false;
}
document.querySelector('#restartVersion').addEventListener('click', () => { if (frame) { loading.hidden = false; frame.src = frame.src; } });
document.querySelector('#viewerFullscreen').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { document.querySelector('#viewerFullscreen').textContent = 'Unavailable'; }
});
document.addEventListener('fullscreenchange', () => {
  document.querySelector('#viewerFullscreen').textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
});
