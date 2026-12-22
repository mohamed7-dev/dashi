import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { PluginOption } from 'vite';
import {
  type ExtensionEntryPluginOptions,
  extensionEntryPlugin,
} from './extension-entry-plugin/index.js';
import { CORE_PACKAGE_NAME } from './shared/constants.js';
import {
  type TanstackRouterPluginOptions,
  tanstackRouterPlugin,
} from './tanstack-router-plugin/index.js';
import { type ThemePluginOptions, themePlugin } from './theme-plugin/index.js';
import { viteAppConfigPlugin } from './vite-app-config-plugin/index.js';
import { viteBasePathPlugin } from './vite-base-path-plugin/index.js';

interface CorePaths {
  packageRoot: string;
}

interface DashiPlugins {
  router: PluginOption;
  extensionEntry: PluginOption[];
  theme: PluginOption;
  viteAppConfig: PluginOption;
  basePath: PluginOption;
}

interface DashiVitePluginOptions {
  extensionEntryPluginOptions?: ExtensionEntryPluginOptions;
  themePluginOptions?: ThemePluginOptions;
  tanstackRouterPluginOptions?: TanstackRouterPluginOptions;
}

export function dashiVitePlugin(options: DashiVitePluginOptions): PluginOption[] {
  const paths = resolveCorePaths();
  const dashi = createDashiPlugins(options, paths);

  // Keep the current order: plugin ordering can affect Vite hook behavior.
  return [
    dashi.router,
    ...dashi.extensionEntry,
    react(),
    dashi.theme,
    tailwindcss(),
    dashi.viteAppConfig,
    dashi.basePath,
  ];
}

function createDashiPlugins(options: DashiVitePluginOptions, paths: CorePaths): DashiPlugins {
  return {
    router: tanstackRouterPlugin(options.tanstackRouterPluginOptions, paths.packageRoot),
    extensionEntry: options.extensionEntryPluginOptions
      ? [extensionEntryPlugin(options.extensionEntryPluginOptions, paths.packageRoot)]
      : [],
    theme: themePlugin(options.themePluginOptions),
    viteAppConfig: viteAppConfigPlugin({ corePackageRoot: paths.packageRoot }),
    basePath: viteBasePathPlugin(),
  };
}

function resolveCorePaths(): CorePaths {
  return { packageRoot: getCorePackageRoot() };
}

export function findPackageRoot(fromFile: string, packageName: string): string {
  let directory = path.dirname(fromFile);

  while (true) {
    const manifestPath = path.join(directory, 'package.json');
    if (fs.existsSync(manifestPath)) {
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
      if (manifest.name === packageName) return directory;
    }

    const parent = path.dirname(directory);
    if (parent === directory) break;
    directory = parent;
  }

  throw new Error(`Could not find the root of the "${packageName}" package above ${fromFile}`);
}

function getCorePackageRoot(): string {
  const resolvedPath = import.meta.resolve(CORE_PACKAGE_NAME);
  const packagePath = resolvedPath.startsWith('file:') ? fileURLToPath(resolvedPath) : resolvedPath;
  return findPackageRoot(packagePath, CORE_PACKAGE_NAME);
}
