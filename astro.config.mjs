// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://rogerthatrolloff.com',
  // Match the WordPress permalinks exactly (/about/, /dumpsters/15-yard-dumpster-rentals/, …)
  trailingSlash: 'always',
  // One small stylesheet per page: inline it so it doesn't block the first paint
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/thank-you-(order|quote)\/$/.test(page),
    }),
  ],
});
