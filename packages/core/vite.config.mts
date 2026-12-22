import { defineConfig } from 'vite';
import { dashiVitePlugin } from './vite-plugin/dashi-vite-plugin.js';

export default defineConfig({
  plugins: [dashiVitePlugin({})],
});
