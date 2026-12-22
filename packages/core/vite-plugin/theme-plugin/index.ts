import { darkTheme, lightTheme } from '@dashi/design-system';
import type { Plugin } from 'vite';
import {
  generateCSSVariables,
  generateInlineThemeBlock,
  generateTextStyleUtilities,
  isDashiThemeImport,
  isDashiThemeInlineImport,
} from './helpers.js';

export type ThemeTokens = Record<string, string | undefined>;

export interface ThemeVariables {
  light?: ThemeTokens;
  dark?: ThemeTokens;
}

const defaultVariables: ThemeVariables = {
  light: lightTheme,
  dark: darkTheme,
};

export interface ThemePluginOptions {
  themeVariables?: ThemeVariables;
}

export function themePlugin(options?: ThemePluginOptions): Plugin {
  return {
    name: 'dashi:theme',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('styles.css')) return null;

      let result = code;
      if (isDashiThemeImport(result)) {
        const light = { ...defaultVariables.light, ...options?.themeVariables?.light };
        const dark = { ...defaultVariables.dark, ...options?.themeVariables?.dark };
        result = result.replace(
          /@import ['"]virtual:dashi-theme['"];?/,
          `:root {\n${generateCSSVariables(light)}\n}\n\n.dark {\n${generateCSSVariables(dark)}\n}`,
        );
      }

      if (isDashiThemeInlineImport(result)) {
        result = result.replace(
          /@import ['"]virtual:dashi-inline-theme['"];?/,
          `${generateInlineThemeBlock()}\n\n${generateTextStyleUtilities()}`,
        );
      }

      return result === code ? null : result;
    },
  };
}
