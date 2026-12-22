import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { type AnyRoute, createRouter, type RouterOptions } from '@tanstack/react-router';
import { App } from './app.js';
import { deriveBaseUrl } from './get-base-path.js';
import { routeTree } from './routeTree.gen.js';

const processedBaseUrl = deriveBaseUrl(
  typeof import.meta?.url === 'string' ? import.meta.url : '',
  import.meta.env.BASE_URL,
);

export const routerOptions: RouterOptions<AnyRoute, any> = {
  defaultPreload: 'intent' as const,
  scrollRestoration: true,
  basepath: processedBaseUrl,
  // Wait a short moment before showing the pending UI on navigation, so
  // fast transitions (cached / preloaded routes) don't flash a spinner.
  // After 200ms the route hasn't resolved → show a non-jumpy fallback.
  defaultPendingMs: 200,
  defaultPendingMinMs: 300,
  defaultErrorComponent: ({ error }) => (
    <div className="text-destructive p-6">An error occurred: {(error as Error).message}</div>
  ),
};

// Create a type-only router instance for TypeScript type registration
// The actual runtime router is created in InnerApp component
const typeRouter = createRouter({
  ...routerOptions,
  routeTree,
});

// Register the router type for TypeScript
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof typeRouter;
  }
}

const rootElement = document.getElementById('app') as HTMLDivElement;

if (!rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
