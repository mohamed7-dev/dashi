import { defineExtension } from '@dashi/core';

defineExtension({ routes: [{ path: '/test', component: TestPage, protected: false }] });
defineExtension({ routes: [{ path: '/secure', component: SecurePage }] });

function TestPage() {
  return <h1>Test Content</h1>;
}

function SecurePage() {
  return <h1>Secure Content</h1>;
}
