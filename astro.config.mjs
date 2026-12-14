// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tinkeredwith.com',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'vitesse-dark', wrap: false },
  },
});
