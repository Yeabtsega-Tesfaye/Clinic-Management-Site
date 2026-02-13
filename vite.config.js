// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  // Optional: Add these for better DX in 2026
  server: {
    open: true, // Auto-open browser
    port: 3000,
  },
  build: {
    target: 'es2022', // Modern JS
    sourcemap: true, // Debug in production
  },
});