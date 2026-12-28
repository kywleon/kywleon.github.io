import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: { port: 4321 },
  preview: { port: 4321 },
  build: {
    // GitHub Pages serves this folder.
    outDir: 'docs',
    copyPublicDir: !isSsrBuild,
  },
}));
