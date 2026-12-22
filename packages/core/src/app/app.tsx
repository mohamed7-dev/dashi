import { RouterProvider } from '@tanstack/react-router';
import { useRegisterRoutes } from '../extensions/routes/use-register-routes.js';
import { routerOptions } from './main.js';
import { routeTree } from './routeTree.gen.js';

function InnerApp() {
  const router = useRegisterRoutes(routeTree, routerOptions);

  return <RouterProvider router={router} />;
}

export function App() {
  return <InnerApp />;
}
