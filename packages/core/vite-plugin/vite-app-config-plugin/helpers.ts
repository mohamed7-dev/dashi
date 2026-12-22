import path from 'node:path';
import type { ConfigEnv } from 'vite';

export function getDefaultPublicDirectory(packageRoot: string): string {
  return path.join(packageRoot, 'public');
}

export function resolveOutputDirectory(outDir: string | undefined, userRoot: string): string {
  if (typeof outDir !== 'string' || outDir.length === 0) {
    return path.resolve(userRoot, 'dist');
  }

  return path.isAbsolute(outDir) ? outDir : path.resolve(userRoot, outDir);
}

export function shouldResolveOutputDirectory(env: ConfigEnv): boolean {
  return env.command === 'build' || !!env.isPreview;
}
