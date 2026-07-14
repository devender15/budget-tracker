/**
 * Ledger — "Modern Ledger" design tokens.
 *
 * The calm precision of a well-kept account book, not a casino.
 * Warm off-white paper with near-black ink; a single confident India-green for
 * money coming in, a muted clay for money going out. Full OLED-friendly dark theme.
 *
 * Numbers are the hero of a money app, so figures get tabular alignment and weight.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    // Surfaces
    background: '#FAF8F3', // warm paper
    backgroundElement: '#F1EEE6', // raised card
    backgroundSelected: '#E7E3D8',
    // Ink
    text: '#14150F', // near-black ink
    textSecondary: '#6B6B63', // graphite
    // Lines
    border: '#E3DFD3',
    // Semantic money colors
    income: '#1F7A54', // India green — money in
    expense: '#C05C36', // muted clay — money out
    accent: '#1F7A54', // brand accent
    accentMuted: '#E3EFE8',
    danger: '#B4402A',
  },
  dark: {
    background: '#14150F',
    backgroundElement: '#1E1F18',
    backgroundSelected: '#2A2B22',
    text: '#FAF8F3',
    textSecondary: '#9A9A90',
    border: '#2C2D24',
    income: '#4BAE82',
    expense: '#D97E5C',
    accent: '#4BAE82',
    accentMuted: '#1C2A22',
    danger: '#E06A50',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

/** 4pt spacing scale. */
export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** Corner radii — restrained, ledger-like, never pill-round on cards. */
export const Radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  full: 999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
