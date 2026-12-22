import { createRootRoute, HeadContent, Outlet } from '@tanstack/react-router';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  document.title = 'Test Page Title';
  return (
    <>
      <HeadContent />
      <Outlet />
    </>
  );
}
