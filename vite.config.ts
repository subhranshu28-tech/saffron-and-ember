import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// The site is deployed to GitHub Pages at /<repo-name>/.
// Override with VITE_BASE=/ for a custom domain or root deployment.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/saffron-and-ember/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './test/setup.ts',
    css: false,
  },
});
