import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/demos/react': {
        target: 'http://localhost:5174',
        changeOrigin: true,
      },
      '/demos/angular': {
        target: 'http://localhost:4200',
        changeOrigin: true,
      },
      '/demos/vanilla': {
        target: 'http://localhost:5175',
        changeOrigin: true,
      },
    },
  },
});
