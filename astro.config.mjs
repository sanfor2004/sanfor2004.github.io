// @ts-check
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { legacyRedirects } from './src/data/redirects.mjs';

// Astro marks its redirect pages "noindex". Google then drops the old address instead of passing its
// ranking to the new page, so the tag is taken out of them. The instant refresh alone means "moved for good".
const cleanRedirects = {
  name: 'clean-redirects',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const file of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
        if (!file.endsWith('.html')) continue;
        const path = join(root, file);
        const html = readFileSync(path, 'utf8');
        if (html.includes('http-equiv="refresh"')) writeFileSync(path, html.replace('<meta name="robots" content="noindex">', ''));
      }
    },
  },
};

export default defineConfig({
  site: 'https://sanfor2004.com',
  // Old live-site URLs (old /blog/ posts and tags, /learning/patterns/..., /tags/..., old /projects/<slug>/) -> new pages.
  redirects: legacyRedirects,
  integrations: [react(), sitemap({ filter: (page) => !page.endsWith('/kit/') && !page.includes('/articles/') }), cleanRedirects],
  vite: { plugins: [tailwindcss()] },
});
