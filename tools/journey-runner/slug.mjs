export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function availableSlug(requested, entries) {
  if (!slugPattern.test(requested)) throw Error('slug.txt must contain one lowercase journey slug.');
  const taken = new Set(entries.map(entry => entry.toLowerCase()));
  let slug = requested;
  for (let n = 2; taken.has(slug); n++) slug = requested + '-' + n;
  return slug;
}
