import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // relative paths so the site works on GitHub Pages under /<repo-name>/
  server: {
    port: 5173,
    host: true
  }
});
