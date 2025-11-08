// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://dinerstack.pixetrix.com',
  base: '/',
  trailingSlash: 'ignore',
  build: {
    assets: 'assets'
  },
  vite: {
    optimizeDeps: {
      include: ['@picocss/pico']
    }
  }
});
