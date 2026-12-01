#!/usr/bin/env node
/**
 * Encodes background videos for the hero and about sections.
 *
 *   - If assets/video-src/<name>.(mp4|mov|mkv|webm) exists → encodes it.
 *   - Otherwise → generates a short, slow PLACEHOLDER loop (soft moving gradient).
 *
 * Output (public/media/video/):
 *   <name>.webm / <name>.mp4                 desktop, 1920w, ≤ ~5 MB
 *   <name>-mobile.webm / <name>-mobile.mp4   mobile, 960w, ≤ ~1.5 MB
 *
 * Uses the ffmpeg binary bundled by `ffmpeg-static` (no global install needed),
 * or $FFMPEG if set. The exact commands are documented in README.md.
 *
 * Usage: node scripts/make-placeholder-videos.mjs [--force]
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import ffmpegStatic from 'ffmpeg-static';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'assets/video-src');
const OUT = path.join(ROOT, 'public/media/video');
const FFMPEG = process.env.FFMPEG || ffmpegStatic;
const FORCE = process.argv.includes('--force');

const VIDEOS = {
  hero: ['0x2f3a36', '0x8a7a62'],
  about: ['0x2a2f3a', '0x7d8577'],
};

mkdirSync(OUT, { recursive: true });

function run(args) {
  const r = spawnSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${args.join(' ')}`);
}

const mb = (f) => (statSync(f).size / 1024 / 1024).toFixed(2) + ' MB';

for (const [name, [c0, c1]] of Object.entries(VIDEOS)) {
  const target = path.join(OUT, `${name}.mp4`);
  if (!FORCE && existsSync(target)) { console.log(`= ${name} exists (use --force)`); continue; }

  const real = existsSync(SRC) && readdirSync(SRC).find((f) => new RegExp(`^${name}\\.(mp4|mov|mkv|webm)$`, 'i').test(f));
  const input = real
    ? ['-i', path.join(SRC, real), '-t', '15']
    : ['-f', 'lavfi', '-i', `gradients=s=1920x1080:c0=${c0}:c1=${c1}:x0=0:y0=0:x1=1920:y1=1080:speed=0.004:d=12:r=24`];
  console.log(real ? `▶ encoding ${real}` : `▶ generating placeholder for ${name}`);

  const v = (w) => `hqdn3d=0:0:3:3,scale=${w}:-2:flags=lanczos,fps=24,format=yuv420p`;

  // Desktop
  run([...input, '-an', '-vf', v(1920), '-c:v', 'libvpx-vp9', '-crf', '34', '-b:v', '2M', '-maxrate', '2.6M', '-bufsize', '5M', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '4', path.join(OUT, `${name}.webm`)]);
  run([...input, '-an', '-vf', v(1920), '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-maxrate', '2.5M', '-bufsize', '5M', '-movflags', '+faststart', '-profile:v', 'high', path.join(OUT, `${name}.mp4`)]);
  // Mobile
  run([...input, '-an', '-vf', v(960), '-c:v', 'libvpx-vp9', '-crf', '38', '-b:v', '700k', '-maxrate', '900k', '-bufsize', '1800k', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '4', path.join(OUT, `${name}-mobile.webm`)]);
  run([...input, '-an', '-vf', v(960), '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-maxrate', '900k', '-bufsize', '1800k', '-movflags', '+faststart', '-profile:v', 'main', path.join(OUT, `${name}-mobile.mp4`)]);

  for (const f of [`${name}.webm`, `${name}.mp4`, `${name}-mobile.webm`, `${name}-mobile.mp4`])
    console.log(`  ${f.padEnd(20)} ${mb(path.join(OUT, f))}`);
}
