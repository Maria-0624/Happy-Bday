import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the built site work from any folder or sub-path
// (GitHub Pages, Netlify, a shared drive, etc.)
export default defineConfig({
  base: './',
  plugins: [react()],
});
