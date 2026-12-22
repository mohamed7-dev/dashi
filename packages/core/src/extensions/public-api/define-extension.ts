import type { RouteExtensionDefinition } from '../routes/route-extension-registry.js';
import { registerRoutes } from './register-routes.js';

interface ExtensionDefinition {
  routes?: RouteExtensionDefinition[];
}

// publicly exported from the plugin
export function defineExtension(extension: ExtensionDefinition) {
  registerRoutes(extension.routes);
}
