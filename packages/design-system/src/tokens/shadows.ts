export const shadows = {
  '2xs': '0 1px 1px 0 oklch(0 0 0 / 0.05)',
  xs: '0 1px 2px 0 oklch(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 oklch(0 0 0 / 0.1), 0 1px 2px -1px oklch(0 0 0 / 0.1)',
  md: '0 4px 6px -1px oklch(0 0 0 / 0.1), 0 2px 4px -2px oklch(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px oklch(0 0 0 / 0.1), 0 4px 6px -4px oklch(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px oklch(0 0 0 / 0.1), 0 8px 10px -6px oklch(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px oklch(0 0 0 / 0.25)',
  /** An inner highlight for recessed fields and pressed states. */
  inset: 'inset 0 1px 2px oklch(0 0 0 / 0.08)',
  /** A narrow focus ring for keyboard and accessibility states. */
  ring: '0 0 0 3px oklch(0.61 0.17 231 / 0.22)',
  /** A colored ambient shadow reserved for primary actions and brand highlights. */
  brand: '0 10px 24px -8px oklch(0.61 0.17 231 / 0.38)',
  /** No shadow; used to explicitly reset elevation. */
  none: 'none',
} as const;
