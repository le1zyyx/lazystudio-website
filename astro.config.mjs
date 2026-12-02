// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://lazystudio.dev',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // IMPORTANT: inline CSS would break `style-src 'self'`.
    inlineStylesheets: 'never',
  },
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // IMPORTANT: keep scripts external for `script-src 'self'`.
      assetsInlineLimit: 0,
    },
  },
});
