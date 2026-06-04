import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  cacheDir: './work/astro-cache',
  integrations: [mdx()],
  devToolbar: {
    enabled: false,
  },
  site: process.env.SITE_URL,
});
