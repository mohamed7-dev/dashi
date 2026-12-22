import type { Config } from '@tanstack/router-plugin/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import type { PluginOption } from 'vite';
import { buildTanstackRouterConfig } from './build-tanstack-router-config.js';

export type TanstackRouterPluginOptions = Partial<Config>;

export function tanstackRouterPlugin(
  options: TanstackRouterPluginOptions = {},
  corePackageRoot: string,
): PluginOption {
  const routerOptions = buildTanstackRouterConfig(options, corePackageRoot);

  return tanstackRouter(routerOptions);
}
