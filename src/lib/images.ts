import manifest from '../content/image-manifest.json';

type Entry = { w: number; h: number; widths: number[]; lqip: string };
const m = manifest as Record<string, Entry>;

export const img = (key: string) => {
  const e = m[key];
  if (!e) throw new Error(`Unknown image key "${key}"`);
  return e;
};

/** URL of a JPEG rendition at least `min` px wide (falls back to the largest). */
export const imgUrl = (key: string, min = 1200, ext: 'jpg' | 'webp' | 'avif' = 'jpg') => {
  const e = img(key);
  const w = e.widths.find((x) => x >= min) ?? e.widths.at(-1);
  return `/media/img/${key}-${w}.${ext}`;
};

/** srcset string for a given format (for <link rel=preload imagesrcset>). */
export const imgSrcset = (key: string, ext: 'jpg' | 'webp' | 'avif') =>
  img(key).widths.map((w) => `/media/img/${key}-${w}.${ext} ${w}w`).join(', ');
