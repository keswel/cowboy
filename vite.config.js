import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteCompression from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    react(),
    viteCompression({
      algorithm: 'brotliCompress', // or 'gzip' if you prefer
      ext: '.br',
      threshold: 0,               // compress all files
    }),
  ],
});
