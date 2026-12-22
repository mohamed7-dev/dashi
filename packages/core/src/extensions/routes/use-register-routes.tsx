import {
  type AnyRoute,
  createRoute,
  createRouter,
  type RouterOptions,
} from '@tanstack/react-router';
import { useMemo } from 'react';
import {
  type RouteExtensionDefinition,
  routeExtensionRegistry,
} from './route-extension-registry.js';

const PROTECTED_ROUTE_PREFIX = '/_protected';

interface RoutePlan {
  rootRoutes: AnyRoute[];
  protectedRoutes: AnyRoute[];
}

export function useRegisterRoutes(
  baseRouteTree: AnyRoute,
  routerOptions: Omit<RouterOptions<AnyRoute, any>, 'routeTree'>,
) {
  return useMemo(() => {
    const extendedRouteTree = extendRouteTree(baseRouteTree, routeExtensionRegistry.entries());

    return createExtendedRouter(routerOptions, extendedRouteTree);
  }, [baseRouteTree, routerOptions]);
}

function extendRouteTree(
  baseRouteTree: AnyRoute,
  registrations: Iterable<[string, RouteExtensionDefinition]>,
): AnyRoute {
  const protectedRoute = baseRouteTree.children.find(
    (route: AnyRoute) => route.id === PROTECTED_ROUTE_PREFIX,
  );

  if (!protectedRoute) {
    warnMissingProtectedRoute();
    return baseRouteTree;
  }

  const plan = planExtensionRoutes(baseRouteTree, protectedRoute, registrations);
  if (plan.rootRoutes.length === 0 && plan.protectedRoutes.length === 0) {
    return baseRouteTree;
  }

  return applyRoutePlan(baseRouteTree, protectedRoute, plan);
}

function planExtensionRoutes(
  baseRouteTree: AnyRoute,
  protectedRoute: AnyRoute,
  registrations: Iterable<[string, RouteExtensionDefinition]>,
): RoutePlan {
  const plan: RoutePlan = { rootRoutes: [], protectedRoutes: [] };

  for (const [path, definition] of registrations) {
    const relativePath = path.startsWith('/') ? path.slice(1) : path;

    if (definition.protected === false) {
      if (hasRootRouteCollision(baseRouteTree, plan.rootRoutes, relativePath)) {
        warnRouteCollision(path);
        continue;
      }

      plan.rootRoutes.push(createExtensionRoute(relativePath, definition, baseRouteTree));
      continue;
    }

    if (hasProtectedRouteCollision(protectedRoute, relativePath)) {
      warnRouteCollision(path);
      continue;
    }

    plan.protectedRoutes.push(createExtensionRoute(relativePath, definition, protectedRoute));
  }

  return plan;
}

function hasRootRouteCollision(
  baseRouteTree: AnyRoute,
  plannedRootRoutes: AnyRoute[],
  relativePath: string,
): boolean {
  const routePath = `/${relativePath}`;
  return (
    baseRouteTree.children.some(
      (route: AnyRoute) =>
        route.path === routePath || route.path === relativePath || route.id === routePath,
    ) ||
    plannedRootRoutes.some((route: AnyRoute) => route.path === routePath || route.id === routePath)
  );
}

function hasProtectedRouteCollision(protectedRoute: AnyRoute, relativePath: string): boolean {
  return protectedRoute.children.some((route: AnyRoute) => route.path === relativePath);
}

function createExtensionRoute(
  relativePath: string,
  definition: RouteExtensionDefinition,
  parentRoute: AnyRoute,
): AnyRoute {
  let extensionRoute: AnyRoute;

  extensionRoute = createRoute({
    path: `/${relativePath}`,
    getParentRoute: () => parentRoute,
    loader: definition.loader,
    validateSearch: definition.validateSearch,
    component: () => definition.component(extensionRoute),
  });

  return extensionRoute;
}

function applyRoutePlan(
  baseRouteTree: AnyRoute,
  protectedRoute: AnyRoute,
  plan: RoutePlan,
): AnyRoute {
  const extendedProtectedRoute = withChildren(protectedRoute, [
    ...protectedRoute.children,
    ...plan.protectedRoutes,
  ]);

  const otherRootRoutes = baseRouteTree.children.filter(
    (route: AnyRoute) => route !== protectedRoute,
  );

  // Keep the generated branch ahead of extension root routes, matching the existing route order.
  return withChildren(baseRouteTree, [
    ...otherRootRoutes,
    extendedProtectedRoute,
    ...plan.rootRoutes,
  ]);
}

function warnMissingProtectedRoute(): void {
  if (process.env.NODE_ENV !== 'production') {
    console.error(
      `[Dashi] Cannot register extension routes: required protected parent route ` +
        `"${PROTECTED_ROUTE_PREFIX}" was not found in the generated route tree. ` +
        `Check that src/app/pages/_protected.tsx exists and is included in route generation.`,
    );
  }
}

function warnRouteCollision(path: string): void {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(
      `[Dashi] Skipping extension route "${path}": a route with the same path already exists ` +
        `in this route branch. Choose a unique path.`,
    );
  }
}

function createExtendedRouter(
  routerOptions: Omit<RouterOptions<AnyRoute, any>, 'routeTree'>,
  routeTree: AnyRoute,
) {
  return createRouter({
    ...routerOptions,
    dehydrate: routerOptions.dehydrate as any,
    hydrate: routerOptions.hydrate as any,
    routeTree,
  });
}

/**
 * Creates a child-list view without mutating route objects shared with the generated tree.
 */
function withChildren(route: AnyRoute, children: AnyRoute[]): AnyRoute {
  return new Proxy(route, {
    get: (target, property) => (property === 'children' ? children : Reflect.get(target, property)),
  });
}
