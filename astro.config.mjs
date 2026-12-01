import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { base, site } from './site.config.mjs';
import { rewriteLocalLinks, wrapTables } from './src/plugins/markdown.mjs';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  markdown: {
    processor: satteri({
      features: {
        smartPunctuation: false,
      },
      mdastPlugins: [rewriteLocalLinks()],
      hastPlugins: [wrapTables()],
    }),
  },
});
