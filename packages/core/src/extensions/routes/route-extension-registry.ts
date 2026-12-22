import type { AnyRoute, RouteOptions } from '@tanstack/react-router';
import type React from 'react';

export interface RouteExtensionDefinition {
  /**
   * @description
   * The path to this route. e.g. '/custom-page'
   */
  path: string;
  /**
   * @description
   * The react component to be rendered on this route.
   */
  component: (route: AnyRoute) => React.ReactNode;
  /**
   * @description
   * loader function that fetches data before rendering the route.
   * [loader function](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#route-loaders)
   */
  loader?: RouteOptions<any>['loader'];
  /**
   * @description
   * search parameters validation function.
   * [validateSearch function](https://tanstack.com/router/latest/docs/framework/react/guide/search-params#search-param-validation)
   */
  validateSearch?: RouteOptions<any>['validateSearch'];
  /**
   * @description
   * determines if the route should be nested under an authenticated context.
   * @default true
   */
  protected?: boolean;
}

export const routeExtensionRegistry = new Map<string, RouteExtensionDefinition>();
