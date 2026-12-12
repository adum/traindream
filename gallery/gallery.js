import { renderModelCredit } from './model-credit.js';
import { modelInfo } from './model-info.js';

const releaseDate = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});
const grid = document.querySelector('#gallery');
const toggle = document.querySelector('#liveToggle');
const status = document.querySelector('#liveStatus');
const filters = document.querySelector('#filters');
const count = document.querySelector('#resultCount');
const noMatches = document.querySelector('#noMatches');
const experiments = document.body.hasAttribute('data-experiments');
const currentPage = experiments ? '/experiments/' : '/';
document.querySelector(`.section-links a[href="${currentPage}"]`).setAttribute('aria-current', 'page');
document.querySelector('.experiment-intro').hidden = !experiments;
const records = new Map();
let observer;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function fallback(version) {
  const node = element('div', 'cover-fallback');
  node.append(element('strong', '', version.title), element('span', '', 'Preview unavailable'));
  return node;
}

function stop(record) {
  clearTimeout(record.timeout);
  record.frame?.remove();
  record.frame = null;
  record.badge.hidden = true;
  record.link.dataset.live = 'false';
}

function start(record) {
  if (record.frame || record.failed) return;
  const frame = document.createElement('iframe');
  frame.className = 'preview-frame';
  frame.title = `${record.version.title} live preview`;
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.setAttribute('allow', "autoplay 'none'; camera 'none'; microphone 'none'");
  frame.tabIndex = -1;
  frame.setAttribute('aria-hidden', 'true');
  frame.inert = true;
  const url = new URL(record.version.entry, location.origin);
  url.searchParams.set('preview', '1');
  if (record.version.previewStart) url.searchParams.set('start', record.version.previewStart);
  frame.src = url.href;
  record.frame = frame;
  record.badge.textContent = 'STARTING';
  record.badge.hidden = false;
  record.link.dataset.live = 'true';
  record.link.append(frame);
  record.timeout = setTimeout(() => {
    if (!frame.classList.contains('is-ready')) {
      stop(record);
      record.failed = true;
      record.badge.hidden = false;
      record.badge.textContent = 'OPEN TO PLAY';
      updateStatus();
    }
  }, 20000);
}

function updateStatus() {
  const running = [...records.values()].filter(record => record.frame).length;
  status.textContent = toggle.checked
    ? `${running} live preview${running === 1 ? '' : 's'} · Sound off`
    : '';
}

function reconcile() {
  for (const record of records.values()) {
    if (toggle.checked && !record.article.hidden && record.visible && !document.hidden) start(record);
    else stop(record);
  }
  updateStatus();
}

function applyFilters() {
  const { weights, origin } = filters.elements;
  let matches = 0;
  for (const { article, info } of records.values()) {
    article.hidden = (weights.value !== 'all' && weights.value !== info?.weights)
      || (origin.value !== 'all' && origin.value !== info?.origin);
    if (!article.hidden) matches++;
  }
  const noun = experiments ? 'experiment' : 'journey';
  count.value = matches === records.size
    ? `${matches} ${noun}${matches === 1 ? '' : 's'}`
    : `${matches} of ${records.size} ${noun}s`;
  noMatches.hidden = matches > 0 || !records.size;
  reconcile();
}

function modelIcon(value) {
  const option = filters.querySelector(`input[value="${value}"]`).closest('label');
  const icon = option.querySelector('img').cloneNode();
  icon.alt = icon.title = option.title;
  return icon;
}

function addExperimentDetails(details, version) {
  if (!version.experimentNote && !version.prompt && !version.approach) return;
  const section = element('div', 'experiment-details');
  if (version.experimentNote) {
    section.append(element('h3', '', 'What changed'), element('p', '', version.experimentNote));
  }
  for (const [label, text] of [['Prompt', version.prompt], ['Approach', version.approach]]) {
    if (!text) continue;
    const item = element('details');
    item.append(element('summary', '', label), element('p', '', text));
    section.append(item);
  }
  details.append(section);
}

function addCard(version, index) {
  const info = modelInfo(version.model);
  const article = element('article', 'version-card');
  article.dataset.version = version.id;
  const link = element('a', 'preview-link');
  link.href = `/view/?version=${encodeURIComponent(version.id)}`;
  link.setAttribute('aria-label', `Open ${version.title}${version.model ? ` by ${version.model}` : ''}`);
  if (version.preview) {
    const cover = element('img', 'cover-image');
    cover.src = version.preview;
    cover.alt = `${version.title}: a view from the train journey`;
    cover.width = 900;
    cover.height = 900;
    cover.loading = index < 2 ? 'eager' : 'lazy';
    cover.decoding = 'async';
    cover.addEventListener('error', () => cover.replaceWith(fallback(version)), { once: true });
    link.append(cover);
  } else link.append(fallback(version));
  const badge = element('span', 'preview-badge', 'LIVE');
  badge.hidden = true;
  const open = element('span', 'open-journey', 'Open journey');
  open.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 1 8 5-8 5z"/></svg>');
  link.append(badge, open);
  const details = element('div', 'card-details');
  const titleRow = element('div', 'card-title-row');
  const title = element('h2');
  const titleLink = element('a', '', version.title);
  titleLink.href = link.href;
  title.append(titleLink);
  const credit = element('span', `card-model${version.model ? '' : ' unspecified'}`);
  renderModelCredit(credit, version.model);
  titleRow.append(title, credit);
  details.append(titleRow);
  const meta = element('div', 'card-meta');
  if (version.modelReleased) {
    const date = element('time', 'model-release', 'Released ' + releaseDate.format(new Date(version.modelReleased)));
    date.dateTime = version.modelReleased;
    meta.append(date);
  }
  if (info) meta.append(modelIcon(info.weights), modelIcon(info.origin));
  if (meta.childElementCount) details.append(meta);
  if (version.description) details.append(element('p', 'card-description', version.description));
  if (version.experiment) addExperimentDetails(details, version);
  article.append(link, details);
  grid.append(article);
  const record = { version, info, article, link, badge, frame: null, visible: false, failed: false };
  records.set(link, record);
  observer.observe(link);
}

window.addEventListener('message', event => {
  if (event.data?.type !== 'traindream:preview-ready') return;
  for (const record of records.values()) {
    if (record.frame && event.source === record.frame.contentWindow) {
      clearTimeout(record.timeout);
      record.frame.classList.add('is-ready');
      record.badge.textContent = 'LIVE';
      break;
    }
  }
});

filters.addEventListener('change', applyFilters);
document.querySelector('#showAll').addEventListener('click', () => {
  filters.reset();
  applyFilters();
  filters.querySelector('input').focus();
});
toggle.addEventListener('change', () => {
  for (const record of records.values()) record.failed = false;
  reconcile();
});
document.addEventListener('visibilitychange', reconcile);
window.addEventListener('pagehide', () => { for (const record of records.values()) stop(record); });
window.addEventListener('pageshow', reconcile);
document.querySelector('#retryCatalog').addEventListener('click', () => location.reload());
const dialog = document.querySelector('#promptDialog');
document.querySelector('#showPrompt').addEventListener('click', () => dialog.showModal());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });

async function loadCollection() {
  try {
    const response = await fetch('/catalog.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Catalog unavailable');
    const catalog = await response.json();
    if (!Array.isArray(catalog.versions)) throw new Error('Invalid catalog');
    const versions = catalog.versions.filter(version => Boolean(version.experiment) === experiments);
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) records.get(entry.target).visible = entry.isIntersecting;
      reconcile();
    }, { threshold: 0.01 });
    versions.forEach(addCard);
    document.querySelector(experiments ? '#emptyExperiments' : '#emptyState').hidden = versions.length > 0;
    document.querySelector('.live-control').hidden = !versions.length;
    toggle.disabled = versions.length === 0;
    // A restored form value must never silently start several WebGL implementations.
    toggle.checked = false;
    filters.hidden = !versions.length;
    filters.reset();
    applyFilters();
  } catch (error) {
    document.querySelector('#catalogError').hidden = false;
    console.error('Unable to load the train collection:', error);
  } finally { grid.setAttribute('aria-busy', 'false'); }
}
loadCollection();
