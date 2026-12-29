// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const blogDir = new URL('./src/content/blog/', import.meta.url);
const hasBlogFiles =
  fs.existsSync(blogDir) && fs.readdirSync(blogDir).some((file) => /\.(md|mdx)$/i.test(file));

export default defineConfig({
  site: 'https://wahyukurnia.com',
  output: 'static',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => (hasBlogFiles ? true : !page.endsWith('/blog/')),
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
    server: {
      allowedHosts: ['branding-site.test'],
    },
  },
});
