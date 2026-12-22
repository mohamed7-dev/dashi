import type { ConfigEnv, Plugin, UserConfig } from 'vite';
import { CORE_PACKAGE_NAME } from '../shared/constants.js';
import { resolveUserRoot } from '../shared/vite-config-utils.js';
import {
  getDefaultPublicDirectory,
  resolveOutputDirectory,
  shouldResolveOutputDirectory,
} from './helpers.js';

interface ViteAppConfigPluginOptions {
  corePackageRoot: string;
}

export function viteAppConfigPlugin(options: ViteAppConfigPluginOptions): Plugin {
  return {
    name: 'dashi:vite-app-config',
    config: (config: UserConfig, env: ConfigEnv) => {
      // Keep the caller's root before setting the package root; relative output paths use it.
      const userRoot = resolveUserRoot(config.root);

      // The core package owns both index.html and the application entry point.
      config.root = options.corePackageRoot;
      config.publicDir = config.publicDir ?? getDefaultPublicDirectory(options.corePackageRoot);

      if (shouldResolveOutputDirectory(env)) {
        config.build = withResolvedOutputDirectory(config.build, userRoot);
      }

      // Keep the core package source out of Vite's dependency pre-bundling.
      config.optimizeDeps = excludeCorePackage(config.optimizeDeps);

      return config;
    },
  };
}

function withResolvedOutputDirectory(
  buildConfig: UserConfig['build'] = {},
  userRoot: string,
): NonNullable<UserConfig['build']> {
  return {
    ...buildConfig,
    outDir: resolveOutputDirectory(buildConfig.outDir, userRoot),
  };
}

function excludeCorePackage(
  optimizeDeps: UserConfig['optimizeDeps'],
): NonNullable<UserConfig['optimizeDeps']> {
  return {
    ...optimizeDeps,
    exclude: [...(optimizeDeps?.exclude || []), CORE_PACKAGE_NAME],
  };
}
