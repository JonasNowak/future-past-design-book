// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jonasnowak.github.io',
  base: '/future-past-design-book',
  server: {
    host: true,
    port: 4321,
  },
  vite: {
    server: {
      fs: {
        strict: false,
      },
    },
  },
});
