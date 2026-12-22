import { borderRadii, fontFamily, lightTheme, shadows, textStyles } from '@dashi/design-system';
import type { ThemeTokens } from './index.js';

export function isDashiThemeImport(code: string) {
  return (
    code.includes('@import "virtual:dashi-theme";') ||
    code.includes("@import 'virtual:dashi-theme';")
  );
}

export function isDashiThemeInlineImport(code: string) {
  return (
    code.includes("@import 'virtual:dashi-inline-theme'") ||
    code.includes('@import "virtual:dashi-inline-theme"')
  );
}

export function generateCSSVariables(tokens: ThemeTokens): string {
  return Object.entries(tokens)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `    --${key}: ${value};`)
    .join('\n');
}

export function generateInlineThemeBlock(): string {
  const variables = [
    ...Object.keys(lightTheme)
      .filter((key) => key !== 'radius')
      .map((key) => `    --color-${key}: var(--${key});`),
    ...Object.entries(borderRadii).map(([key, value]) => `    --radius-${key}: ${value};`),
    ...Object.entries(shadows).map(([key, value]) => `    --shadow-${key}: ${value};`),
    ...Object.keys(fontFamily).map((key) => `    --font-${key}: var(--font-${key});`),
  ];

  return `@theme inline {\n${variables.join('\n')}\n}`;
}

export function generateTextStyleUtilities(): string {
  return Object.entries(textStyles)
    .map(([name, properties]) => {
      const declarations = Object.entries(properties)
        .map(
          ([property, value]) =>
            `    ${property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}: ${value};`,
        )
        .join('\n');
      return `@utility text-style-${name} {\n${declarations}\n}`;
    })
    .join('\n\n');
}
