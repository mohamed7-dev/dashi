import path from 'node:path';

export function getAppEntry(corePackageRoot: string) {
  const appEntry = path.join(corePackageRoot, 'src/app/main.tsx');
  return appEntry;
}
