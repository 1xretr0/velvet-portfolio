// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/content/site.ts';

// Fully static build → ./dist (plain HTML/CSS/JS, deployable to any CDN).
export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline all CSS in <head>: no render-blocking stylesheet requests.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => site.portfolioLive || !page.includes('/portfolio/'),
      i18n: { defaultLocale: 'es', locales: { es: 'es-MX', en: 'en' } },
    }),
  ],
  devToolbar: { enabled: false },
});
