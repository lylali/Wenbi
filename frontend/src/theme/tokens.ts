// All design tokens in one place.
// Update here to change the whole app.

export const Colors = {
  // ─── Base surfaces ──────────────────────────────────────────────
  bg: '#FAFAF8',          // app background
  bg1: '#F4F3F0',         // card surface
  bg2: '#EDECEA',         // input background
  bg3: '#E3E2DE',         // border / divider

  // ─── Text ───────────────────────────────────────────────────────
  t0: '#1A1917',          // primary text
  t1: '#5A5856',          // secondary text
  t2: '#9C9A96',          // tertiary / placeholder

  // ─── Accent: Dark purple ─────────────────────────────────────────
  purple: '#4A3F9F',
  purpleLt: '#EEEDFB',
  purpleMd: '#C5C1F0',

  // ─── Accent: Gold ────────────────────────────────────────────────
  gold: '#96700A',
  goldLt: '#FBF6E5',
  goldMd: '#E8C96A',

  // ─── Hero (inverted card) ────────────────────────────────────────
  heroBase: '#1A1917',
  heroOrb: '#2D2560',
  heroOrb2: '#3D3480',

  // ─── Semantic ───────────────────────────────────────────────────
  error: '#C0392B',
  errorLt: '#FDEDEC',
  success: '#1E8449',
  successLt: '#EAFAF1',

  // ─── Common ─────────────────────────────────────────────────────
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export const Typography = {
  // Geist loaded via Expo Google Fonts or custom font loading
  // Fallback to system sans-serif
  regular: {
    fontFamily: 'System',
    fontWeight: '400' as const,
  },
  light: {
    fontFamily: 'System',
    fontWeight: '300' as const,
  },
  medium: {
    fontFamily: 'System',
    fontWeight: '500' as const,
  },
  sizes: {
    xs: 10,
    sm: 11,
    base: 13,
    md: 14,
    lg: 15,
    xl: 17,
    '2xl': 19,
    '3xl': 22,
  },
  lineHeights: {
    tight: 1.3,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2.0,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
} as const;

export const Radii = {
  sm: 8,
  md: 10,
  lg: 14,
  xl: 18,
  pill: 100,
  full: 9999,
} as const;
