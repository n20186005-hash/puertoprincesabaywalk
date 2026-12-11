import { copyFile, readdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config';

// Expose a direct URL list for small sites and keep the generated index and chunks.
const stableSitemap = {
  name: 'stable-sitemap',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const chunks = (await readdir(dir)).filter((name) => /^sitemap-\d+\.xml$/.test(name));
      if (chunks.length === 0) throw new Error('Sitemap generation produced no URL lists');
      const source = chunks.length === 1 ? chunks[0] : 'sitemap-index.xml';
      await copyFile(new URL(source, dir), new URL('sitemap.xml', dir));
    },
  },
};
const integrations = siteConfig.baseUrl
  ? [sitemap({ filter: (page) => page !== `${siteConfig.baseUrl}/` }), stableSitemap]
  : [];

export default defineConfig({
  site: siteConfig.baseUrl || undefined,
  trailingSlash: 'always',
  integrations,
  vite: {
    plugins: [tailwindcss()],
  },
});
