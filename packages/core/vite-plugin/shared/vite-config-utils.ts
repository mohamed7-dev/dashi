import path from 'node:path';
import type { UserConfig } from 'vite';

export function resolveUserRoot(root: UserConfig['root']): string {
  return root ? path.resolve(root) : process.cwd();
}
