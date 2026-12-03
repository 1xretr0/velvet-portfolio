#!/usr/bin/env node
/**
 * Generates the social-share card (public/og-image.jpg, 1200×630) used by
 * WhatsApp / iMessage / LinkedIn / X previews.
 *
 * Text comes from src/content/site.ts (name, English role, location), so editing
 * the site content and re-running this keeps the card in sync:
 *
 *     npm run og
 *
 * Want a photo instead of this typographic card? Skip this script and simply
 * replace public/og-image.jpg with your own 1200×630 JPG (keep it under ~300 KB).
 *
 * After changing the card, bump the `?v=` number in src/layouts/Base.astro:
 * WhatsApp and others cache preview images aggressively by URL.
 */
import path from 'node:path';
import sharp from 'sharp';
import { site } from '../src/content/site.ts';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(ROOT, 'public/og-image.jpg');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const font = 'Helvetica, Arial, sans-serif';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="100%" height="100%" fill="#121212"/>
  <rect x="84" y="160" width="60" height="3" fill="#a74d4a"/>
  <text x="80" y="420" fill="#f5f5f5" font-family="${font}" font-size="96" font-weight="700" letter-spacing="-3">${esc(site.name)}</text>
  <text x="84" y="490" fill="#b8beb5" font-family="${font}" font-size="30" letter-spacing="4">${esc(site.role.en.toUpperCase())}</text>
  <text x="84" y="570" fill="#818b7e" font-family="${font}" font-size="20" letter-spacing="3">${esc(site.location.en.toUpperCase())}</text>
</svg>`;

await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile(out);
console.log(`✓ ${path.relative(ROOT, out)} — "${site.name}" / "${site.role.en}"`);
