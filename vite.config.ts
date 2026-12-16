import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'), // Mapea cada alias apuntando a su carpeta real
    },
  },
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    allowedHosts: ['.trycloudflare.com', '.lhr.life', '.ts.net'],
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
