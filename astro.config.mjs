// @ts-check
/* global process */
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production domain (also in public/CNAME and public/robots.txt)
const SITE_URL = process.env.SITE_URL ?? 'https://jakubparczynski.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pl: 'pl' } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
