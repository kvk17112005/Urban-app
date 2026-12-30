import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  build: {
    outDir: 'urban-spring/src/main/resources/static',
    emptyOutDir: true,
    rollupOptions: {
      output: { manualChunks: { react: ['react', 'react-dom/client'] } }
    }
  },
  server: {
    port: 5173,
    watch: {
      ignored: ['**/.local/**', '**/urban-spring/target/**', '**/urban-spring/src/main/resources/static/**']
    },
    proxy: {
      '/api': 'http://127.0.0.1:' + (loadEnv(mode, process.cwd(), 'PORT').PORT || 3000)
    }
  }
}));
