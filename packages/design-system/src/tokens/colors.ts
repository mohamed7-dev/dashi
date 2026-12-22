import { aqua, blue, gray, green, red, yellow } from './palette.js';

// Ocean blue — a confident, dimensional brand with enough contrast for data-heavy UI.
export const brand = {
  50: aqua['50'],
  100: aqua['100'],
  200: aqua['200'],
  300: aqua['300'],
  400: aqua['400'],
  500: aqua['500'],
  600: aqua['600'],
  700: aqua['700'],
  800: aqua['800'],
  900: aqua['900'],
  950: aqua['950'],
} as const;

// Slate-neutral — cool enough for technical UI, warm enough to avoid a clinical feel.
export const neutral = {
  50: gray['50'],
  100: gray['100'],
  200: gray['200'],
  300: gray['300'],
  400: gray['400'],
  500: gray['500'],
  600: gray['600'],
  700: gray['700'],
  800: gray['800'],
  900: gray['900'],
  950: gray['950'],
} as const;

export const success = {
  50: green['50'],
  100: green['100'],
  200: green['200'],
  300: green['300'],
  400: green['400'],
  500: green['500'],
  600: green['600'],
  700: green['700'],
  800: green['800'],
  900: green['900'],
  950: green['950'],
} as const;

export const warning = {
  50: yellow['50'],
  100: yellow['100'],
  200: yellow['200'],
  300: yellow['300'],
  400: yellow['400'],
  500: yellow['500'],
  600: yellow['600'],
  700: yellow['700'],
  800: yellow['800'],
  900: yellow['900'],
  950: yellow['950'],
} as const;

export const destructive = {
  50: red['50'],
  100: red['100'],
  200: red['200'],
  300: red['300'],
  400: red['400'],
  500: red['500'],
  600: red['600'],
  700: red['700'],
  800: red['800'],
  900: red['900'],
  950: red['950'],
} as const;

// Info — hue 250, clearly distinct from brand 231
export const info = {
  50: blue['50'],
  100: blue['100'],
  200: blue['200'],
  300: blue['300'],
  400: blue['400'],
  500: blue['500'],
  600: blue['600'],
  700: blue['700'],
  800: blue['800'],
  900: blue['900'],
  950: blue['950'],
} as const;

export const viz = {
  1: blue['500'], // blue
  2: green['400'], // green
  3: 'oklch(0.51 0.13 320)', // violet
  4: 'oklch(0.66 0.12 85)', // gold
  5: red['500'], // red
} as const;
