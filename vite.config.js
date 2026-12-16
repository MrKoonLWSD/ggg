import { defineConfig } from 'vite';

// Relative base so the built app works when index.html is served from any
// path (root, subdirectory, or file://) instead of only from the server root.
export default defineConfig({
  base: './',
});
