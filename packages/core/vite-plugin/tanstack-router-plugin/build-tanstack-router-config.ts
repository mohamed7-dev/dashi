import path from 'node:path';
import type { TanstackRouterPluginOptions } from './index.js';

export function buildTanstackRouterConfig(
  options: TanstackRouterPluginOptions = {},
  packageRoot: string,
): TanstackRouterPluginOptions {
  const coreOptions = {
    routeFileIgnorePattern: 'components|hooks|utils',
    routesDirectory: path.join(packageRoot, 'src/app/pages'),
    generatedRouteTree: path.join(packageRoot, 'src/app/routeTree.gen.ts'),
  } satisfies Pick<
    TanstackRouterPluginOptions,
    'routeFileIgnorePattern' | 'routesDirectory' | 'generatedRouteTree'
  >;
  const overriddenOptions = Object.keys(coreOptions).filter((key) => key in options);

  if (overriddenOptions.length > 0) {
    console.warn(
      `[dashi:core] Ignoring tanstackRouterPluginOptions managed by the core: ` +
        `${overriddenOptions.join(', ')}. These are fixed to ensure route generation works.`,
    );
  }

  return {
    autoCodeSplitting: true,
    ...options,
    ...coreOptions,
  };
}
