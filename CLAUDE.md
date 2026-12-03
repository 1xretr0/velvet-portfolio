# CLAUDE.md

Static, bilingual (es-MX default / en) portfolio for filmmaker Ximena Xolalpa. Astro 7, `output: 'static'`, plain CSS, one client script. User-facing docs (running, swapping assets, ffmpeg commands, adding projects) live in `README.md`; don't duplicate them here.

## Commands

```bash
npm run dev | build | preview     # build → dist/ (must stay fully static, no adapters)
npm run images                    # assets/originals/* → public/media/img/* + src/content/image-manifest.json (--force re-encodes all)
npm run placeholders              # create MISSING placeholder images/videos, then optimize
node scripts/make-placeholder-videos.mjs --force   # (re)encode hero/about videos (uses ffmpeg-static; system ffmpeg not installed)
npm run og                        # regenerate public/og-image.jpg (1200×630) from site.ts name/role/location
npx astro check                   # type check (currently 0 errors/warnings/hints)
```

Node 24 runs `.ts` natively: `scripts/make-placeholders.mjs` imports `src/content/projects.ts` directly. Keep that file free of Astro/Vite-only imports.

## Architecture

- **Content is data, not markup.** `src/content/site.ts` (identity, contact, video paths, quote, bio, CV) and `src/content/projects.ts` (all projects; `featured` → home Highlights, first 3 only) drive everything. UI strings in `src/i18n/ui.ts`. Bilingual fields are `{ es, en }`.
- **Routes:** `pages/index.astro`, `portfolio.astro`, `en/index.astro`, `en/portfolio.astro` are 1-line wrappers around `components/HomePage.astro` / `PortfolioPage.astro` with a `lang` prop. Use `localePath(lang, '/x/')` and `otherLang()` from `i18n/ui.ts` for links; never hardcode `/en/`. Page-level SEO + JSON-LD are assembled in those two page components and rendered by `layouts/Base.astro`.
- **Images are referenced by key** (file name in `assets/originals/` minus extension). `components/Picture.astro` reads the generated manifest and **throws at build time on an unknown key**: a new key needs an original + `npm run images`. `lib/images.ts` has `img/imgUrl/imgSrcset` helpers (used for preload and JSON-LD).
- **Deep links:** home posters → `/portfolio/#<slug>`; split images → `/portfolio/#film|#photography`. Slugs are element ids on `ProjectEntry`; category ids are on `PortfolioPage` sections.
- **All client JS is `src/scripts/main.ts`** (Lenis, header hide/menu, reveal-on-scroll, bg-video manager, about disclosure, shared `<dialog>` lightbox for video facades + galleries, portfolio tab highlighting). Everything is progressive enhancement; the site must work without JS (`.js` class on `<html>` gates reveal/collapse styles).
- Styles: tokens + base in `src/styles/global.css`; component styles are scoped in each `.astro` file. Styling elements rendered by a child component needs `:global(...)` (e.g. `Picture` output inside `.frame`).

## Non-obvious rules / gotchas

- **Background videos have no `<source>` in HTML.** `main.ts` attaches `-mobile` or desktop webm/mp4 after `load`, only while on screen, and skips on Save-Data / 2G / `prefers-reduced-motion` (poster stays). The pause/play button overrides those on purpose. Don't add `autoplay`/sources in markup or you'll lose the Lighthouse/LCP behavior.
- **Video embeds must stay facades.** Vimeo/YouTube iframes are created only on click inside the lightbox and removed on close; never add an iframe to page HTML. YouTube uses `youtube-nocookie.com`, Vimeo `dnt=1`.
- `[hidden] { display: none !important }` is global because component CSS (`display:grid/flex`) otherwise overrides the `hidden` attribute (lightbox arrows, video toggle).
- Decorative text that must not be contrast-audited (footer wordmark) is rendered via CSS `::before { content: attr(data-text) }`; axe still audits `aria-hidden` text nodes.
- Muted text colors: `--muted` for light backgrounds, `--muted-dark` on ink. `--sage` is for rules/fills only (fails contrast as body text on paper).
- `.brand` link must not carry an `aria-label` that omits its visible text (label-content-name-mismatch).
- Placeholder video encoding: don't add synthetic per-frame noise: VP9 balloons to hundreds of MB. Keep `-crf` + `-b:v` + `-maxrate` together for VP9.
- Size budgets: desktop video ≤ ~5 MB, mobile ≤ ~1.5 MB, one preloaded font (`/fonts/bricolage.woff2`), JS ≈ 8 KB gz. Hero poster is the only `priority`/preloaded image.
- Fonts are copied from `@fontsource-variable/*` into `public/fonts/` (latin only) and declared in `global.css`; the npm packages are not imported at runtime.
- `site.url` (`https://ximenaxolalpa.com`) and the `Sitemap:` line in `public/robots.txt` are placeholders and must be changed together.
- **Never run `make-placeholders.mjs --force`** now that real images exist: it overwrites same-named originals in `assets/originals/` (e.g. the real `portrait.jpg`). Without `--force` it only fills in missing files.
- The OG card is `public/og-image.jpg`, referenced as `og-image.jpg?v=N` in `Base.astro`. Bump `N` whenever the card changes (WhatsApp caches by URL). It is not generated by the placeholder script.
- Everything marked `PLACEHOLDER` (copy, emails, socials, Vimeo/YouTube IDs, generated images) is to be replaced by real assets; `npm run placeholders` never overwrites existing files without `--force`.

## Verifying changes

1. `npx astro check && npm run build`
2. Visual/interaction checks need a real browser. The user's Chrome has remote debugging blocked, so use Playwright's cached headless shell:
   `~/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-mac-arm64/chrome-headless-shell --remote-debugging-port=9333 --user-data-dir=/tmp/xx-chrome --autoplay-policy=no-user-gesture-required`, then `BU_CDP_URL=http://127.0.0.1:9333 BU_NAME=xxtest browser-use <<'PY' … PY` (screenshot helper is `capture_screenshot(path, max_dim=…)`), against `npm run preview` (`astro preview --port 4329`; stop with `npx astro preview stop`).
3. Lighthouse mobile: `CHROME_PATH=<Playwright "Google Chrome for Testing" binary> npx -y lighthouse@12 http://localhost:4329/ --chrome-flags="--headless=new"`. Last result: 100/100/100/100 on `/`, `/en/`, `/portfolio/`; LCP ≈ 1.7 s, CLS ≈ 0. Keep ≥ 90.
4. Check at 360, ~820, 1440 and 2560 px wide; check `prefers-reduced-motion` and keyboard Tab order.

## Status

Git repo on GitHub (`origin`, public). `assets/` and `public/media/` are git-ignored on purpose to keep media out of GitHub, so **a fresh clone has no images/videos and can't build a complete site or run `npm run images`**. Originals live only on the owner's machine.

## Deploying

Cloudflare **Workers Static Assets** (free tier), not classic Pages: `wrangler.jsonc` (Worker `ximena-xolalpa`, `assets.directory: ./dist`, `not_found_handling: 404-page`); `npm run deploy` = `astro build && wrangler deploy` → https://ximena-xolalpa.sebasmorandez.workers.dev. Do **not** use `wrangler pages ...`: wrangler 4.169 can't create Pages projects (it delegates to a Workers deploy and fails), and its output suggests a `--force` flag; that is unverified, so don't use it. `git push` does not deploy. `wrangler` is a devDependency; auth is `npx wrangler login` (OAuth, interactive: the user must run it themselves with `! npx wrangler login`). Limits to respect: 25 MiB/file, 20,000 files. Deploying publishes to the public internet: confirm with the user before running it. `dist/` contains no secrets or env config. `site.url` and the `Sitemap:` line in `public/robots.txt` must match the live URL (change both when a custom domain is attached).
