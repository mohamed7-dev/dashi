import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dashiVitePlugin } from '@dashi/core/plugin';
import { defineConfig } from 'vite';

const playgroundRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  server: {
    port: 3010,
  },
  plugins: [
    dashiVitePlugin({
      extensionEntryPluginOptions: {
        entry: path.join(playgroundRoot, 'src/index.tsx'),
      },
    }),
  ],
});
