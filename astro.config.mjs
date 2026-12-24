// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // The guide is served at lasaladitarentals.com/guide: the main site proxies
  // /guide/* to this build, which Hostinger keeps under public_html/guide/
  // (scripts/stage-deploy.mjs). Canonicals, hreflang and the sitemap all say
  // lasaladitarentals.com/guide/..., so the authority lands on the main domain.
  site: 'https://lasaladitarentals.com',
  base: '/guide',
  // Same rule as the main site: /guide/es, never /guide/es/.
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/secrets'),
    }),
  ],
});
