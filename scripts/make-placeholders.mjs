#!/usr/bin/env node
/**
 * Generates clearly-labelled PLACEHOLDER originals in assets/originals/ with the
 * correct aspect ratios, plus public/og-image.jpg and icon PNGs.
 * Never overwrites an existing file unless you pass --force, so it is safe to
 * run after you have started adding real images.
 */
import { mkdir, access, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { projects } from '../src/content/projects.ts';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'assets/originals');
const FORCE = process.argv.includes('--force');

// Muted, filmic tones (placeholder "frames" — real work will bring the color).
const TONES = [
  ['#3d4a44', '#a08a6e'], ['#2a3340', '#8c7f6a'], ['#4a3a32', '#b9a58a'],
  ['#384238', '#9aa38c'], ['#2f2b2a', '#8f7a66'], ['#3e4652', '#b5ab98'],
  ['#4b4438', '#c2b59d'], ['#2c3a3a', '#7f938c'],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function svg(w, h, [a, b], label, sub, i) {
  const fs = Math.round(Math.min(w, h) * 0.055);
  const angle = (i * 37) % 360;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" gradientTransform="rotate(${angle} .5 .5)">
      <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
    </linearGradient>
    <radialGradient id="v" cx=".5" cy=".5" r=".75">
      <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="${w * (0.3 + (i % 3) * 0.2)}" cy="${h * 0.42}" r="${Math.min(w, h) * 0.22}" fill="#f5f5f5" opacity=".08"/>
  <rect width="100%" height="100%" fill="url(#v)"/>
  <g fill="#f5f5f5" font-family="Helvetica, Arial, sans-serif" text-anchor="middle">
    <text x="${w / 2}" y="${h / 2}" font-size="${fs}" font-weight="700" letter-spacing="${fs * 0.08}">${esc(label)}</text>
    <text x="${w / 2}" y="${h / 2 + fs * 1.4}" font-size="${fs * 0.45}" opacity=".75" letter-spacing="${fs * 0.06}">${esc(sub)}</text>
  </g>
</svg>`;
}

async function exists(p) { try { await access(p); return true; } catch { return false; } }

let n = 0;
async function make(key, w, h, label, sub) {
  const out = path.join(SRC, `${key}.jpg`);
  if (!FORCE && (await exists(out))) return;
  await sharp(Buffer.from(svg(w, h, TONES[n % TONES.length], label, sub, n))).jpeg({ quality: 90 }).toFile(out);
  n++;
  console.log(`+ ${key}.jpg (${w}×${h})`);
}

await mkdir(SRC, { recursive: true });

await make('hero-poster', 2400, 1350, 'HERO VIDEO POSTER', 'PLACEHOLDER · 16:9 · first frame of hero video');
await make('about-poster', 2400, 1350, 'ABOUT VIDEO POSTER', 'PLACEHOLDER · 16:9 · first frame of about video');
await make('split-film', 1600, 2000, 'FILM STILL', 'PLACEHOLDER · 4:5');
await make('split-photography', 1600, 2000, 'PHOTOGRAPHY STILL', 'PLACEHOLDER · 4:5');
await make('portrait', 1200, 1500, 'PORTRAIT', 'PLACEHOLDER · 4:5');

const galleryRatios = [[2000, 1333], [1333, 2000], [1600, 2000]];
for (const p of projects) {
  await make(p.poster, 1200, 1800, p.title.en.toUpperCase(), 'POSTER PLACEHOLDER · 2:3');
  if (p.still) await make(p.still, 1920, 1080, p.title.en.toUpperCase(), 'STILL PLACEHOLDER · 16:9');
  for (const [i, g] of (p.gallery ?? []).entries()) {
    const [w, h] = galleryRatios[i % galleryRatios.length];
    await make(g, w, h, `${p.title.en.toUpperCase()} — ${i + 1}`, `PHOTO PLACEHOLDER · ${w > h ? '3:2' : h / w === 1.5 ? '2:3' : '4:5'}`);
  }
}

// Social card + icons (written straight to /public, they are not responsive images).
const pub = path.join(ROOT, 'public');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="100%" height="100%" fill="#121212"/>
  <text x="80" y="420" fill="#f5f5f5" font-family="Helvetica, Arial, sans-serif" font-size="96" font-weight="700" letter-spacing="-3">Ximena Xolalpa</text>
  <text x="84" y="490" fill="#b8beb5" font-family="Helvetica, Arial, sans-serif" font-size="30" letter-spacing="4">CINEMATOGRAPHY · PRODUCTION · PHOTOGRAPHY</text>
  <rect x="84" y="160" width="60" height="3" fill="#a74d4a"/>
  <text x="84" y="590" fill="#818b7e" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="3">PLACEHOLDER OG IMAGE · 1200×630</text>
</svg>`;
if (FORCE || !(await exists(path.join(pub, 'og-image.jpg'))))
  await sharp(Buffer.from(og)).jpeg({ quality: 85 }).toFile(path.join(pub, 'og-image.jpg'));

const iconBuf = await readFile(path.join(pub, 'favicon.svg'));
await sharp(iconBuf, { density: 600 }).resize(180, 180).png().toFile(path.join(pub, 'apple-touch-icon.png'));
await sharp(iconBuf, { density: 300 }).resize(32, 32).png().toFile(path.join(pub, 'favicon-32.png'));

console.log(`\n${n} placeholder originals created.`);
