import {
  type RouteExtensionDefinition,
  routeExtensionRegistry,
} from './route-extension-registry.js';

export function registerRoute(config: RouteExtensionDefinition) {
  if (config.path) {
    routeExtensionRegistry.set(config.path, config);
  }
}
