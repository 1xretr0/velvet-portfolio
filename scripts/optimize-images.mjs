#!/usr/bin/env node
/**
 * Image optimization pipeline.
 *
 *   assets/originals/<key>.(jpg|jpeg|png|webp|tif|tiff|avif)
 *     → public/media/img/<key>-<width>.(avif|webp|jpg)
 *     → src/content/image-manifest.json  ({ key: { w, h, widths, lqip } })
 *
 * The <Picture> component reads the manifest, so the file name (without
 * extension) of each original IS the key you reference in site.ts / projects.ts.
 *
 * Usage:  npm run images            (only re-encodes changed originals)
 *         npm run images -- --force (re-encodes everything)
 */
import { readdir, mkdir, stat, writeFile, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'assets/originals');
const OUT = path.join(ROOT, 'public/media/img');
const MANIFEST = path.join(ROOT, 'src/content/image-manifest.json');

const WIDTHS = [480, 800, 1200, 1800, 2400];
const EXT = /\.(jpe?g|png|webp|tiff?|avif)$/i;
const FORCE = process.argv.includes('--force');

const QUALITY = { avif: { quality: 50, effort: 4 }, webp: { quality: 72 }, jpg: { quality: 76, mozjpeg: true } };

async function mtime(p) {
  try { return (await stat(p)).mtimeMs; } catch { return 0; }
}

async function main() {
  await mkdir(OUT, { recursive: true });
  let old = {};
  try { old = JSON.parse(await readFile(MANIFEST, 'utf8')); } catch {}

  const files = (await readdir(SRC)).filter((f) => EXT.test(f)).sort();
  const manifest = {};
  let encoded = 0;

  for (const file of files) {
    const key = file.replace(EXT, '');
    const src = path.join(SRC, file);
    const img = sharp(src, { failOn: 'none' }).rotate(); // respect EXIF orientation
    const meta = await img.metadata();
    const swap = (meta.orientation ?? 1) >= 5;
    const w = swap ? meta.height : meta.width;
    const h = swap ? meta.width : meta.height;

    let widths = WIDTHS.filter((x) => x < w);
    if (!widths.length || w <= 2400) widths.push(Math.min(w, 2400));
    widths = [...new Set(widths)].sort((a, b) => a - b);

    const largest = path.join(OUT, `${key}-${widths.at(-1)}.jpg`);
    const upToDate = !FORCE && old[key] && (await mtime(largest)) > (await mtime(src));

    if (!upToDate) {
      for (const width of widths) {
        const base = img.clone().resize({ width, withoutEnlargement: true });
        await Promise.all([
          base.clone().avif(QUALITY.avif).toFile(path.join(OUT, `${key}-${width}.avif`)),
          base.clone().webp(QUALITY.webp).toFile(path.join(OUT, `${key}-${width}.webp`)),
          base.clone().jpeg(QUALITY.jpg).toFile(path.join(OUT, `${key}-${width}.jpg`)),
        ]);
      }
      encoded++;
      console.log(`✓ ${key}  ${w}×${h}  → ${widths.join(', ')}`);
    }

    const lqip = upToDate
      ? old[key].lqip
      : 'data:image/webp;base64,' +
        (await img.clone().resize({ width: 24 }).blur(1.2).webp({ quality: 40 }).toBuffer()).toString('base64');

    manifest[key] = { w, h, widths, lqip };
  }

  // Remove outputs whose original was deleted.
  for (const key of Object.keys(old)) {
    if (!manifest[key]) {
      for (const f of await readdir(OUT)) if (f.startsWith(`${key}-`)) await rm(path.join(OUT, f));
      console.log(`✗ removed ${key}`);
    }
  }

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`\n${files.length} images in manifest, ${encoded} (re)encoded.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
