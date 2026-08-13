/**
 * SureCure Design Tokens
 * Systematic design values for consistent, polished UI
 */

// Spacing scale (4px base)
export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
} as const;

// Border radius
export const radius = {
  sm: '8px',
  md: '10px',
  lg: '12px',
  xl: '14px',
  '2xl': '16px',
  full: '9999px',
} as const;

// Shadows - subtle and restrained
export const shadow = {
  none: 'none',
  subtle: '0 1px 2px rgba(0, 0, 0, 0.04)',
  card: '0 2px 8px rgba(0, 0, 0, 0.04)',
  elevated: '0 4px 12px rgba(0, 0, 0, 0.06)',
  dropdown: '0 8px 24px rgba(0, 0, 0, 0.08)',
} as const;

// Typography scale
export const typography = {
  display: {
    fontSize: '32px',
    lineHeight: '40px',
    fontWeight: 600,
  },
  'h1': {
    fontSize: '28px',
    lineHeight: '36px',
    fontWeight: 600,
  },
  'h2': {
    fontSize: '22px',
    lineHeight: '30px',
    fontWeight: 600,
  },
  'h3': {
    fontSize: '18px',
    lineHeight: '26px',
    fontWeight: 600,
  },
  'h4': {
    fontSize: '16px',
    lineHeight: '24px',
    fontWeight: 550,
  },
  body: {
    fontSize: '14px',
    lineHeight: '22px',
    fontWeight: 400,
  },
  bodyLarge: {
    fontSize: '15px',
    lineHeight: '24px',
    fontWeight: 400,
  },
  small: {
    fontSize: '13px',
    lineHeight: '20px',
    fontWeight: 400,
  },
  xsmall: {
    fontSize: '12px',
    lineHeight: '18px',
    fontWeight: 400,
  },
  label: {
    fontSize: '13px',
    lineHeight: '18px',
    fontWeight: 500,
  },
  button: {
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: 500,
  },
} as const;

// Transitions
export const transition = {
  fast: '120ms ease-out',
  normal: '150ms ease-out',
  slow: '180ms ease-out',
} as const;

// Z-index scale
export const zIndex = {
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  modal: 400,
  toast: 500,
} as const;

// Component-specific dimensions
export const dimensions = {
  header: {
    height: '64px',
  },
  sidebar: {
    width: '260px',
  },
  input: {
    height: '42px',
    heightSm: '38px',
    heightLg: '48px',
  },
  button: {
    heightSm: '34px',
    heightMd: '40px',
    heightLg: '44px',
  },
  iconButton: {
    size: '36px',
    sizeSm: '32px',
    sizeLg: '40px',
  },
  avatar: {
    xs: '24px',
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '64px',
  },
} as const;
