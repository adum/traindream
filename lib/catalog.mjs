import { readdir, readFile, stat, realpath } from 'node:fs/promises';
import path from 'node:path';

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imagePattern = /\.(png|jpe?g|webp|avif)$/i;

export function localAsset(value, field = 'asset') {
  if (typeof value !== 'string' || !value || value.includes('\\') || value.startsWith('/') ||
      /[?#:\x00-\x1f]/.test(value) || value.split('/').some(part => !part || part === '.' || part === '..')) {
    throw new Error(`${field} must be a relative path inside the version folder.`);
  }
  return value;
}

async function isFileWithin(directory, relative) {
  const target = path.resolve(directory, relative);
  try {
    const resolved = await realpath(target);
    const root = await realpath(directory);
    if (!resolved.startsWith(root + path.sep)) throw new Error('Version assets cannot point outside their folder.');
    return (await stat(resolved)).isFile();
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

function textField(value, fallback, field, max = 180) {
  if (value === undefined || value === null) return fallback;
  if (typeof value !== 'string' || value.trim().length > max) throw new Error(`${field} must be text of at most ${max} characters.`);
  return value.trim() || fallback;
}

async function readCollection(projectRoot, collection) {
  const collectionRoot = path.join(projectRoot, collection);
  const directories = await readdir(collectionRoot, { withFileTypes: true }).catch(error => {
    if (collection === 'experiments' && error.code === 'ENOENT') return [];
    throw error;
  });
  const versions = [];
  for (const directory of directories) {
    if (!directory.isDirectory() || directory.name.startsWith('.') || directory.name.startsWith('_')) continue;
    if (!slugPattern.test(directory.name)) throw new Error(`Rename "${directory.name}" using lowercase letters, numbers, and hyphens.`);
    const folder = path.join(collectionRoot, directory.name);
    let metadata = {};
    try { metadata = JSON.parse(await readFile(path.join(folder, 'version.json'), 'utf8')); }
    catch (error) { if (error.code !== 'ENOENT') throw new Error(`${directory.name}/version.json: ${error.message}`); }
    if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) throw new Error(`${directory.name}/version.json must contain an object.`);
    if (metadata.experiment !== undefined && typeof metadata.experiment !== 'boolean') {
      throw new Error(`${directory.name}: experiment must be true or false.`);
    }
    const modelReleased = metadata.modelReleased ?? null;
    if (modelReleased !== null) {
      const parsed = new Date(modelReleased);
      if (typeof modelReleased !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(modelReleased) ||
          !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== modelReleased) {
        throw new Error(`${directory.name}: modelReleased must be a calendar date in YYYY-MM-DD format.`);
      }
    }
    const entry = localAsset(metadata.entry ?? 'index.html', `${directory.name}: entry`);
    if (!entry.endsWith('.html') || !await isFileWithin(folder, entry)) throw new Error(`${directory.name}: missing HTML entry "${entry}". Add a static build with an index.html.`);
    let preview = metadata.preview ? localAsset(metadata.preview, `${directory.name}: preview`) : null;
    if (preview && (!imagePattern.test(preview) || !await isFileWithin(folder, preview))) {
      throw new Error(`${directory.name}: preview must name an existing PNG, JPEG, WebP, or AVIF image.`);
    }
    if (!preview) {
      for (const candidate of ['preview.webp', 'preview.jpg', 'preview.png', 'preview.avif']) {
        if (await isFileWithin(folder, candidate)) { preview = candidate; break; }
      }
    }
    const experiment = collection === 'experiments' || metadata.experiment === true;
    const folderPath = `${collection}/${directory.name}`;
    const assetUrl = relative => `/${folderPath}/${relative.split('/').map(encodeURIComponent).join('/')}`;
    versions.push({
      // Keep existing viewer URLs and allow the same slug in both galleries.
      id: collection === 'versions' ? directory.name : folderPath,
      folderPath,
      experiment,
      ...(experiment && {
        experimentNote: textField(metadata.experimentNote, '', 'experimentNote', 300),
        prompt: textField(metadata.prompt, '', 'prompt', 20000),
        approach: textField(metadata.approach, '', 'approach', 5000)
      }),
      title: textField(metadata.title, directory.name.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' '), 'title', 100),
      model: textField(metadata.model, null, 'model', 100),
      modelReleased,
      description: textField(metadata.description, '', 'description', 300),
      entry: assetUrl(entry), preview: preview ? assetUrl(preview) : null,
      previewStart: Number.isFinite(metadata.previewStart) ? Math.max(0, Math.min(1e7, metadata.previewStart)) : 0,
      order: Number.isFinite(metadata.order) ? metadata.order : 100
    });
  }
  return versions;
}

export async function readCatalog(projectRoot) {
  const versions = [
    ...await readCollection(projectRoot, 'versions'),
    ...await readCollection(projectRoot, 'experiments')
  ];
  versions.sort((a, b) => (b.modelReleased ?? '').localeCompare(a.modelReleased ?? '') ||
    a.order - b.order || a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
  return { schemaVersion: 1, versions };
}

// Both galleries use the same controls and card renderer.
export function experimentsPage(html) {
  return html.replace(/<title>.*?<\/title>/, '<title>Experiments — Traindream</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="Train journeys made with alternate prompts, repeat runs and other variations." />')
    .replace('<body>', '<body data-experiments>')
    .replace('Train journeys by model</h1>', 'Experiments</h1>');
}

// Injected into served copies, keeping submitted implementations intact.
export function prepareVersionHtml(html) {
  const script = '<script src="/gallery/embed.js"></script>';
  return /<head(?:\s[^>]*)?>/i.test(html) ? html.replace(/<head(?:\s[^>]*)?>/i, head => head + script) : script + html;
}
