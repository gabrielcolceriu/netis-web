import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://netis.ro',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
