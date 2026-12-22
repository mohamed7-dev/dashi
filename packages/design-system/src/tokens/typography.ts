/**
 * Font families used across the interface.
 * Variable Fontsource names are preferred; plain family names provide static-font fallbacks.
 */
export const fontFamily = {
  sans: '"Inter Variable", "Inter", system-ui, sans-serif',
  display: '"Public Sans Variable", "Public Sans", system-ui, sans-serif',
  heading: '"Public Sans Variable", "Public Sans", system-ui, sans-serif',
  body: '"Inter Variable", "Inter", system-ui, sans-serif',
  mono: '"Geist Mono Variable", "Geist Mono", ui-monospace, monospace',
} as const;

/** A fluid, predictable type scale for data-dense and editorial interfaces. */
export const fontSize = {
  '2xs': '0.625rem',
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem',
  '7xl': '4.5rem',
} as const;

/** Semantic weight values from regular prose through strong display emphasis. */
export const fontWeight = {
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

/** Line-height values tuned for compact labels, readable prose, and expressive display copy. */
export const lineHeight = {
  none: '1',
  tight: '1.2',
  snug: '1.35',
  normal: '1.5',
  relaxed: '1.625',
  loose: '2',
} as const;

/** Letter-spacing values for balancing compact UI labels and larger headlines. */
export const letterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0em',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const;

/**
 * Named text compositions for reusable interface roles.
 * These tokens describe typography only; color remains a separate semantic concern.
 */
export const textStyles = {
  body: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  code: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
} as const;
