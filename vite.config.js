import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,        // Run ShopZen on its own dedicated port
    strictPort: false, // Try next port if 3000 is also busy
    open: true,        // Auto-open in browser on start
  },
});
