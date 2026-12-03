# Ximena Xolalpa — Portfolio

Static, bilingual (ES-MX / EN) portfolio site built with [Astro](https://astro.build).
`npm run build` outputs plain HTML/CSS/JS to `dist/`. Upload that folder to any static host or CDN. There is no server, no environment config and nothing secret in it.

```
/                 Home (Spanish, default)       /en/             Home (English)
/portfolio/       Portfolio (Spanish)           /en/portfolio/   Portfolio (English)
/portfolio/#film  · #photography · #<project-slug>   ← deep links used by the home page
```

---

## 1. Run locally

Requires Node 20+ (tested on Node 24).

```bash
npm install
npm run dev          # http://localhost:4321  (live reload)
npm run build        # → dist/
npm run preview      # serve dist/ locally to check the production build
```

---

## 2. Where everything lives

| What | File |
| --- | --- |
| Name, role, tagline, SEO description, email, socials, hero/about video paths, quote, bio, CV rows | **`src/content/site.ts`** |
| Projects (Highlights + Portfolio page) | **`src/content/projects.ts`** |
| Interface labels (buttons, nav, headings) in both languages | `src/i18n/ui.ts` |
| Original images (you drop files here) | `assets/originals/` |
| Raw video masters (you drop files here) | `assets/video-src/` |
| Encoded background videos (served) | `public/media/video/` |
| Generated responsive images (served, don't edit by hand) | `public/media/img/` + `src/content/image-manifest.json` |
| Social share image (1200×630: WhatsApp, LinkedIn, X previews) | `public/og-image.jpg`. Regenerate its text from `site.ts` with `npm run og`, or replace the file with your own 1200×630 JPG (<300 KB). Then bump `?v=2` → `?v=3` in `src/layouts/Base.astro` (`ogImage`) because apps cache previews by URL, and redeploy. |
| Favicon | `public/favicon.svg` (PNG variants are generated from it by `npm run placeholders`) |
| Colors, type scale, spacing | top of `src/styles/global.css` |
| Production domain (canonical URLs, sitemap, OG) | `site.url` in `src/content/site.ts` **and** the `Sitemap:` line in `public/robots.txt` |

Every placeholder value is commented `PLACEHOLDER` in the two content files.

---

## 3. Replacing images

Images are referenced by **key**, meaning the file name without its extension. For example, `poster: 'agua-de-sal-poster'` points to `assets/originals/agua-de-sal-poster.jpg`.

1. Put the full-resolution file in `assets/originals/` with the **same name** as the placeholder. Use `.jpg`, `.png`, `.webp`, `.tif` or `.avif`, at least 2400 px wide if possible.
   - Or give it a new name and update the key in `site.ts` / `projects.ts`.
   - Delete the old placeholder file if its extension was different.
2. Run:

   ```bash
   npm run images            # only re-encodes files that changed
   npm run images -- --force # re-encode everything
   ```

   This writes AVIF + WebP + JPEG renditions at 480/800/1200/1800/2400 px, plus a tiny blurred preview, to `public/media/img/`. It also updates `src/content/image-manifest.json`. Originals you delete get their outputs removed.

Expected aspect ratios. The layout crops to these, so other ratios still work, but they get cropped:

| Image | Ratio |
| --- | --- |
| `hero-poster`, `about-poster` (first frame of each video) | 16:9 |
| Project `poster` | 2:3 (vertical one-sheet) |
| Project `still` (video thumbnail) | 16:9 |
| `split-film`, `split-photography`, `portrait` | 4:5 |
| Gallery images | 1st shown 3:2, others 4:5 on the page (lightbox shows full uncropped image) |

> `npm run placeholders` regenerates gray labelled placeholders for any **missing** key. It never overwrites existing files unless you pass `--force`.

---

## 4. Replacing the background videos

Each background video needs 4 files in `public/media/video/`:

| File | Use | Target |
| --- | --- | --- |
| `hero.webm` / `hero.mp4` | desktop & tablet (≥768 px) | 1920 px wide, **≤ 5 MB** |
| `hero-mobile.webm` / `hero-mobile.mp4` | phones (<768 px) | 960 px wide, **≤ 1.5 MB** |

(The same set applies to `about.*`.) Keep loops short (8–15 s), silent and calm. Slow camera moves compress far better than handheld or grain.

**Easiest:** drop your master as `assets/video-src/hero.mov` (or `.mp4/.mkv/.webm`) and `assets/video-src/about.mov`, then run:

```bash
node scripts/make-placeholder-videos.mjs --force
```

It uses the ffmpeg binary bundled with the `ffmpeg-static` npm package, so you don't need a global install. It runs exactly the commands below.

**Manual ffmpeg commands** (install with `brew install ffmpeg` if you prefer the system binary):

```bash
IN=assets/video-src/hero.mov   # your master
OUT=public/media/video/hero

# Desktop — WebM (VP9), ~2 Mbps, no audio, first 15 s
ffmpeg -i "$IN" -t 15 -an -vf "hqdn3d=0:0:3:3,scale=1920:-2:flags=lanczos,fps=24,format=yuv420p" \
  -c:v libvpx-vp9 -crf 34 -b:v 2M -maxrate 2.6M -bufsize 5M -row-mt 1 -deadline good -cpu-used 4 \
  "$OUT.webm"

# Desktop — MP4 (H.264) fallback, fast start for streaming
ffmpeg -i "$IN" -t 15 -an -vf "hqdn3d=0:0:3:3,scale=1920:-2:flags=lanczos,fps=24,format=yuv420p" \
  -c:v libx264 -preset slow -crf 26 -maxrate 2.5M -bufsize 5M -profile:v high -movflags +faststart \
  "$OUT.mp4"

# Mobile — WebM, 960 px, ~0.7 Mbps
ffmpeg -i "$IN" -t 15 -an -vf "hqdn3d=0:0:3:3,scale=960:-2:flags=lanczos,fps=24,format=yuv420p" \
  -c:v libvpx-vp9 -crf 38 -b:v 700k -maxrate 900k -bufsize 1800k -row-mt 1 -deadline good -cpu-used 4 \
  "$OUT-mobile.webm"

# Mobile — MP4
ffmpeg -i "$IN" -t 15 -an -vf "hqdn3d=0:0:3:3,scale=960:-2:flags=lanczos,fps=24,format=yuv420p" \
  -c:v libx264 -preset slow -crf 28 -maxrate 900k -bufsize 1800k -profile:v main -movflags +faststart \
  "$OUT-mobile.mp4"

# Poster = first frame, saved as an ORIGINAL so the image pipeline optimizes it
ffmpeg -ss 0 -i "$IN" -frames:v 1 -q:v 2 assets/originals/hero-poster.jpg
npm run images

# Check sizes
ls -lh public/media/video/
```

If a file comes out too big, raise `-crf` (+2 at a time) or lower `-b:v` / `-maxrate`. Heavy film grain is expensive; the light `hqdn3d` denoise above helps.
If it looks soft, lower `-crf`.

**How the videos load:** the poster image shows instantly and is the LCP element. The `<video>` gets its sources from JS only *after* the page has loaded, and only while on screen. Phones get the `-mobile` files. Video is skipped completely, leaving the poster, when the visitor has **Save-Data** on, a 2G connection, or **prefers-reduced-motion**. Each video has a pause/play button. Clicking play overrides those conditions because that's an explicit choice.

---

## 5. Adding / removing a project

Open `src/content/projects.ts`. Each project is one object in the `projects` array:

```ts
{
  slug: 'nombre-del-proyecto',          // unique, url-safe → /portfolio/#nombre-del-proyecto
  category: 'film',                     // 'film' | 'photography'
  featured: true,                       // show in home "Highlights" (first 3 featured, in array order)
  title: { es: 'Título', en: 'Title' },
  year: '2026',
  role: { es: 'Dirección de fotografía', en: 'Director of Photography' },
  format: { es: 'Cortometraje · 15 min', en: 'Short film · 15 min' },     // optional
  synopsis: { es: '…', en: '…' },
  credits: [{ label: { es: 'Dirección', en: 'Director' }, value: 'Nombre' }], // optional
  screenings: 'Festival A 2026 · Festival B',                              // optional
  poster: 'nombre-del-proyecto-poster',                 // image key, 2:3
  still: 'nombre-del-proyecto-still',                   // image key, 16:9 — video thumbnail
  video: { provider: 'vimeo', id: '123456789' },        // or { provider: 'youtube', id: 'dQw4w9WgXcQ' }
  // photography projects use a gallery instead of still/video:
  // gallery: ['serie-1', 'serie-2', 'serie-3'],
},
```

Then add its images to `assets/originals/` and run `npm run images`. To remove a project, delete its object. Project order on the page follows array order.

- **Vimeo ID:** the number in `vimeo.com/123456789`. **YouTube ID:** the `v=` value in `youtube.com/watch?v=XXXXXXXXXXX`.
- The embed loads **only when someone clicks play** (facade pattern). Until then the page shows your own `still` image and makes no request to Vimeo or YouTube. YouTube uses the privacy-enhanced `youtube-nocookie.com` domain, and Vimeo uses `dnt=1`.

---

## 6. Project structure

```
astro.config.mjs        static output, sitemap, CSS inlined
scripts/
  optimize-images.mjs   sharp pipeline (npm run images)
  make-placeholders.mjs placeholder originals + og-image + icon PNGs
  make-placeholder-videos.mjs  encodes assets/video-src/* or generates placeholder loops
src/
  content/              ⭐ site.ts, projects.ts, image-manifest.json (generated)
  i18n/ui.ts            interface strings
  components/           Header, Hero, BgVideo, Highlights, PortfolioSplit, About, Footer,
                        Picture, ProjectEntry, Lightbox, HomePage, PortfolioPage
  layouts/Base.astro    <head>: SEO, Open Graph, JSON-LD, font preload
  pages/                thin route files (es at /, en at /en/)
  scripts/main.ts       all client JS (~8 KB gzipped incl. Lenis)
  styles/global.css     tokens + base styles
public/                 fonts, media, icons, robots.txt (copied as-is to dist/)
```

## 7. Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve `dist/` |
| `npm run images` | Optimize `assets/originals/` → `public/media/img/` |
| `npm run placeholders` | Create missing placeholder images & videos, then optimize |
| `npm run deploy` | Build, then upload `dist/` to Cloudflare (production) |

---

## 8. Deploying (Cloudflare Workers Static Assets)

The site is served by a Cloudflare **Worker with static assets** (no Worker code), configured in `wrangler.jsonc`. `npm run deploy` builds the site and uploads `dist/`. **GitHub only holds code**: `assets/` and `public/media/` are git-ignored, so images and videos never touch the repo. Pushing to GitHub does **not** deploy anything.

```bash
npx wrangler login      # one time, opens the browser
npm run deploy          # astro build + wrangler deploy
```

- Live at https://ximena-xolalpa.sebasmorandez.workers.dev (Worker name `ximena-xolalpa` in `wrangler.jsonc`; the name and the `workers.dev` account subdomain decide the URL).
- Deploy from a machine that has `public/media/` and `src/content/image-manifest.json` up to date. If you changed originals, run `npm run images` first, or the live site gets old media.
- Free tier limits: 25 MiB per file and 20,000 files (we're at ~450 files, largest ~4.5 MB).
- **Back up `assets/`** (originals and raw video masters) somewhere other than this computer. It is git-ignored, so GitHub doesn't have it.
- Custom domain: Cloudflare dashboard → Workers & Pages → `ximena-xolalpa` → Settings → Domains & Routes. Then set `site.url` in `src/content/site.ts` and the `Sitemap:` line in `public/robots.txt` to that domain and redeploy, so canonical links, social cards and the sitemap point at the right address.
- Why not Pages: wrangler 4.169 can no longer create classic Cloudflare Pages projects, and Cloudflare recommends Workers for new sites. The dashboard's "upload assets" flow also creates a Worker, not a Pages project.
