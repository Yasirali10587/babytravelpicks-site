import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import placeholderReport from './integrations/placeholder-report.mjs';

// The ONE place the domain lives. Canonical URLs, sitemap, Open Graph and
// schema all read it from here (Astro.site / import.meta.env.SITE).
export default defineConfig({
  site: 'https://babytravelpicks.com',
  // Clean URLs: /about/ instead of /about.html
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.includes('/404') }),
    placeholderReport(),
  ],
  vite: { plugins: [tailwindcss()] },
});
