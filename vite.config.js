import { defineConfig } from 'vite';

// Relative base so the built app works when index.html is served from any
// path (root, subdirectory, or file://) instead of only from the server root.
export default defineConfig({
  base: './',
  server: {
    // Dev server proxies the arena WebSocket to the game server (`npm run server`).
    proxy: {
      '/ws': {
        target: 'ws://localhost:8080',
        ws: true,
        changeOrigin: true,
      },
    },
  },
});
