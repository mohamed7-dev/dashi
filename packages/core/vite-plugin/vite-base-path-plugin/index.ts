import type { PluginOption, ResolvedConfig } from 'vite';
import { injectBaseElement, removeBaseFromAssetUrls } from './helpers.js';

export function viteBasePathPlugin(): PluginOption {
  let basePath: ResolvedConfig['base'];

  return {
    name: 'dashi:base-path',
    configResolved(config) {
      basePath = config.base;
    },
    apply: 'build',
    transformIndexHtml(html) {
      return transformHtmlForBasePath(html, basePath);
    },
  };
}

function transformHtmlForBasePath(html: string, basePath: string | undefined): string {
  if (!basePath || basePath === '/') {
    return html;
  }

  const htmlWithoutInjectedBase = removeBaseFromAssetUrls(html, basePath);
  return injectBaseElement(htmlWithoutInjectedBase, basePath);
}
