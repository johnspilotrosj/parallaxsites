import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const page = (p: string) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1500, rollupOptions: { input: { home: page('index.html'), pricing: page('pricing/index.html'), about: page('about/index.html') } } },
});
