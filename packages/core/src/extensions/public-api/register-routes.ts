import { registerRoute } from '../routes/route-extension.api.js';
import type { RouteExtensionDefinition } from '../routes/route-extension-registry.js';

export function registerRoutes(routes?: RouteExtensionDefinition[]) {
  if (!routes) return undefined;
  for (const route of routes) {
    if (route.path) {
      registerRoute(route);
    }
  }
}
