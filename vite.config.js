import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  css: {
    devSourcemap: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest-setup.js'],
  },
});
