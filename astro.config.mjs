import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aminul01-g.github.io',
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/work/spector': '/work/',
  },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      // GitHub's default dark theme keeps every token above 6:1 on #0d1117,
      // unlike the legacy github-dark theme whose comments sit at 3:1.
      theme: 'github-dark-default',
    },
  },
  build: {
    format: 'directory',
  },
});
