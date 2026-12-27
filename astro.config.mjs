import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://muhammedesatdemir.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
