import path from 'node:path';
import type { Plugin, UserConfig } from 'vite';
import { getAppEntry } from '../shared/app-entry-utils.js';
import { resolveUserRoot } from '../shared/vite-config-utils.js';

export interface ExtensionEntryPluginOptions {
  entry: string;
}

export function extensionEntryPlugin(
  options: ExtensionEntryPluginOptions,
  corePackageRoot: string,
): Plugin {
  const appEntry = getAppEntry(corePackageRoot);
  let extensionEntry: string;

  return {
    name: 'dashi:extension-entry',
    config(config: UserConfig) {
      const userRoot = resolveUserRoot(config.root);
      extensionEntry = path.resolve(userRoot, options.entry);
    },
    transform(code, id) {
      const filePath = id.split('?')[0];
      if (path.resolve(filePath) !== appEntry) return null;

      return `import ${JSON.stringify(extensionEntry)};\n${code}`;
    },
  };
}
